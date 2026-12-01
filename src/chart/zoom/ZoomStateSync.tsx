import { useLayoutEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector, useAppStateReader } from '../../state/hooks';
import { selectZoom } from '../../state/selectors/zoomSelectors';
import { setZoom, ZoomAxis, ZoomState } from '../../state/zoomSlice';
import { setZoomAxis, setZoomLimits } from '../../state/zoomSettingsSlice';
import { useIsPanorama } from '../../context/PanoramaContext';
import { FULL_VIEWPORT, viewportsEqual } from '../../util/zoom/viewport';
import { clampDimensionToLimits, resetDimensionWithLimits } from '../../util/zoom/zoomActions';
import { ZoomViewport, zoomStateFromViewport, zoomStateToViewport } from '../../util/zoom/ZoomOptions';
import { axisIncludes } from './ZoomGestureApi';

export type ZoomStateSyncProps = {
  axis: ZoomAxis;
  minZoom: number;
  maxZoom: number;
  viewport?: ZoomViewport;
  initialZoom?: ZoomViewport;
  onZoomChange?: (viewport: Required<ZoomViewport>) => void;
};

function zoomStatesEqual(a: ZoomState, b: ZoomState): boolean {
  return viewportsEqual(a.x, b.x) && viewportsEqual(a.y, b.y);
}

/**
 * Headless bridge between the public zoom props (`viewport`, `initialZoom`, `onZoomChange`) and the
 * internal zoom slice. Renders nothing. Mounted on the main chart only (never the brush panorama).
 *
 * - `initialZoom`: applied once on mount (ignored when `viewport` is controlled).
 * - `viewport` (controlled): reasserted into the store whenever prop and store diverge; gestures
 *   may propose changes through the store, but a parent that rejects them keeps the rendered
 *   viewport authoritative.
 * - `onZoomChange`: reports uncontrolled changes or controlled proposals, with both dimensions in
 *   `[0, 1]` form; controlled prop applications and rollbacks stay silent.
 *
 * Uses layout effects (like the axis reporters) so cross-chart sync, scrollbars, minimap, etc. that
 * follow a controlled viewport resolve in the same commit - before paint - with no one-frame lag.
 */
export function ZoomStateSync(options: ZoomStateSyncProps): null {
  const { viewport, initialZoom, onZoomChange } = options;
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  const zoom = useAppSelector(selectZoom);
  const isPanorama = useIsPanorama();
  const limits = { minZoom: options.minZoom, maxZoom: options.maxZoom };

  // 0. Register the chart-wide limits and axis, which the gestures and the useZoom hooks read.
  useLayoutEffect(() => {
    if (isPanorama) {
      return undefined;
    }
    dispatch(setZoomLimits({ minZoom: options.minZoom, maxZoom: options.maxZoom }));
    dispatch(setZoomAxis(options.axis));
    return () => {
      dispatch(setZoomLimits(null));
      dispatch(setZoomAxis(null));
    };
  }, [dispatch, isPanorama, options.axis, options.minZoom, options.maxZoom]);

  // 1. Initial (uncontrolled) viewport, applied once.
  const didApplyInitial = useRef(false);
  useLayoutEffect(() => {
    if (isPanorama || didApplyInitial.current) {
      return;
    }
    didApplyInitial.current = true;
    if (initialZoom != null && viewport == null) {
      // Initial values obey the same limits as gestures, per zoom-enabled dimension.
      const initial = zoomStateFromViewport(initialZoom);
      dispatch(
        setZoom({
          x: axisIncludes(options.axis, 'x') ? clampDimensionToLimits(initial.x, limits) : initial.x,
          y: axisIncludes(options.axis, 'y') ? clampDimensionToLimits(initial.y, limits) : initial.y,
        }),
      );
    } else if (viewport == null && options.minZoom > 1) {
      // minZoom > 1 means the full view is not allowed: an un-zoomed mount starts at the most
      // zoomed-out viewport the limits permit.
      const floor = resetDimensionWithLimits(limits);
      dispatch(
        setZoom({
          x: axisIncludes(options.axis, 'x') ? floor : FULL_VIEWPORT,
          y: axisIncludes(options.axis, 'y') ? floor : FULL_VIEWPORT,
        }),
      );
    }
    // Only ever runs once - intentionally not reacting to later prop changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /*
   * 1b. Pull an uncontrolled viewport inside the limits when they change after mount, and when the
   * parent stops controlling it: a controlled window may sit outside the limits, and stays as the
   * parent passed it only while it is controlled.
   */
  const lastSyncRef = useRef({
    axis: options.axis,
    minZoom: options.minZoom,
    maxZoom: options.maxZoom,
    controlled: viewport != null,
  });
  useLayoutEffect(() => {
    const last = lastSyncRef.current;
    const controlled = viewport != null;
    const settingsChanged =
      last.axis !== options.axis || last.minZoom !== options.minZoom || last.maxZoom !== options.maxZoom;
    const leftControlledMode = last.controlled && !controlled;
    lastSyncRef.current = { axis: options.axis, minZoom: options.minZoom, maxZoom: options.maxZoom, controlled };
    const state = readState();
    if (isPanorama || controlled || state == null || (!settingsChanged && !leftControlledMode)) {
      return;
    }
    const current = selectZoom(state);
    const nextLimits = { minZoom: options.minZoom, maxZoom: options.maxZoom };
    const next = {
      x: axisIncludes(options.axis, 'x') ? clampDimensionToLimits(current.x, nextLimits) : current.x,
      y: axisIncludes(options.axis, 'y') ? clampDimensionToLimits(current.y, nextLimits) : current.y,
    };
    if (!zoomStatesEqual(current, next)) {
      dispatch(setZoom(next));
    }
  }, [dispatch, readState, isPanorama, viewport, options.axis, options.minZoom, options.maxZoom]);

  /*
   * 2. Synchronise controlled state and notify changes through one state machine.
   *
   * In controlled mode, a store update that differs from the prop is a proposal. Notify that
   * proposal once, then restore the controlled value. The restoring dispatch and later prop-driven
   * updates are implementation details and must not emit onZoomChange themselves.
   *
   * Keeping this in one effect also handles a parent accepting synchronously from onZoomChange: the
   * prop update becomes the new controlled target, while the short-lived rollback stays silent.
   */
  const controlledTargetRef = useRef<ZoomState | undefined>(undefined);
  const lastProposalRef = useRef<ZoomState | undefined>(undefined);
  const lastUncontrolledNotificationRef = useRef<ZoomState | undefined>(zoom);
  useLayoutEffect(() => {
    if (isPanorama || zoom == null) {
      return;
    }

    if (viewport == null) {
      controlledTargetRef.current = undefined;
      lastProposalRef.current = undefined;
      const lastNotification = lastUncontrolledNotificationRef.current;
      if (onZoomChange != null && (lastNotification == null || !zoomStatesEqual(lastNotification, zoom))) {
        lastUncontrolledNotificationRef.current = zoom;
        onZoomChange(zoomStateToViewport(zoom));
      }
      return;
    }

    const target = zoomStateFromViewport(viewport);
    const previousTarget = controlledTargetRef.current;
    const controlledPropChanged = previousTarget == null || !zoomStatesEqual(previousTarget, target);
    controlledTargetRef.current = target;
    lastUncontrolledNotificationRef.current = target;

    if (controlledPropChanged) {
      lastProposalRef.current = undefined;
      if (!zoomStatesEqual(target, zoom)) {
        dispatch(setZoom(target));
      }
      return;
    }

    if (zoomStatesEqual(target, zoom)) {
      // The proposal was rejected (rollback completed), or the parent accepted it as the new prop.
      lastProposalRef.current = undefined;
      return;
    }

    const lastProposal = lastProposalRef.current;
    if (onZoomChange != null && (lastProposal == null || !zoomStatesEqual(lastProposal, zoom))) {
      lastProposalRef.current = zoom;
      onZoomChange(zoomStateToViewport(zoom));
    }
    dispatch(setZoom(target));
  }, [viewport, zoom, isPanorama, onZoomChange, dispatch]);

  return null;
}
