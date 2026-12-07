import * as React from 'react';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector, useAppStateReader } from '../../state/hooks';
import { selectIsZoomSupported, selectZoom } from '../../state/selectors/zoomSelectors';
import { setZoom, ZoomAxis, ZoomState } from '../../state/zoomSlice';
import { setControlledZoomViewport, setZoomAxis, setZoomLimits } from '../../state/zoomSettingsSlice';
import { useIsPanorama } from '../../context/PanoramaContext';
import { FULL_VIEWPORT, viewportsEqual, ZoomViewport, ZoomViewportDetails } from '../../util/zoom/viewport';
import {
  clampDimensionToLimits,
  DEFAULT_ZOOM_LIMITS,
  resetDimensionWithLimits,
  ZoomLimits,
} from '../../util/zoom/zoomActions';
import { zoomStateFromViewport, zoomStateToViewport } from '../../util/zoom/ZoomOptions';
import { axisIncludes } from './ZoomGestureApi';
import { EMPTY_ZOOM_VIEWPORT_DETAILS, getZoomViewportDetails } from './zoomViewportDetails';

export type ZoomStateSyncProps = {
  zoomViewport: ZoomViewport | undefined;
  defaultZoomViewport: ZoomViewport | undefined;
  onZoomViewportChange: ((viewport: Required<ZoomViewport>, details: ZoomViewportDetails) => void) | undefined;
  zoomLimits: ZoomLimits;
  zoomAxis: ZoomAxis;
};

function zoomStatesEqual(a: ZoomState, b: ZoomState): boolean {
  return viewportsEqual(a.x, b.x) && viewportsEqual(a.y, b.y);
}

/**
 * Headless bridge between the chart's zoom props and the internal zoom slices. Renders nothing.
 *
 * - `zoomLimits`, `zoomAxis`: registered for the gestures and the zoom hooks to read.
 * - `defaultZoomViewport`: applied once on mount (ignored when `zoomViewport` is controlled).
 * - `zoomViewport` (controlled): reasserted into the store whenever prop and store diverge; gestures
 *   may propose changes through the store, but a parent that rejects them keeps the rendered
 *   viewport authoritative.
 * - `onZoomViewportChange`: reports uncontrolled changes or controlled proposals, with both
 *   dimensions in `[0, 1]` form; controlled prop applications and rollbacks stay silent.
 *
 * Uses layout effects (like the axis reporters) so cross-chart sync, scrollbars, minimap, etc. that
 * follow a controlled viewport resolve in the same commit - before paint - with no one-frame lag.
 *
 * The effects depend on the numbers inside `zoomLimits`, and compare viewports by value, so object
 * literals written inline in JSX do not re-run or loop anything.
 */
function MainChartZoomStateSync(props: ZoomStateSyncProps): null {
  const { zoomViewport: viewport, defaultZoomViewport, onZoomViewportChange, zoomAxis: axis } = props;
  const minZoom = props.zoomLimits.minZoom ?? DEFAULT_ZOOM_LIMITS.minZoom;
  const maxZoom = props.zoomLimits.maxZoom ?? DEFAULT_ZOOM_LIMITS.maxZoom;
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  const zoom = useAppSelector(selectZoom);
  const limits = { minZoom, maxZoom };

  // 0. Register the chart-wide limits and axis, which the gestures and `useZoom` read.
  useLayoutEffect(() => {
    dispatch(setZoomLimits({ minZoom, maxZoom }));
    dispatch(setZoomAxis(axis));
  }, [dispatch, axis, minZoom, maxZoom]);

  const viewportIsControlled = viewport != null;
  const controlledXStart = viewport?.x?.start;
  const controlledXEnd = viewport?.x?.end;
  const controlledYStart = viewport?.y?.start;
  const controlledYEnd = viewport?.y?.end;
  useLayoutEffect(() => {
    const controlledViewport = viewportIsControlled
      ? zoomStateFromViewport({
          x:
            controlledXStart == null || controlledXEnd == null
              ? undefined
              : { start: controlledXStart, end: controlledXEnd },
          y:
            controlledYStart == null || controlledYEnd == null
              ? undefined
              : { start: controlledYStart, end: controlledYEnd },
        })
      : null;
    dispatch(setControlledZoomViewport(controlledViewport));
  }, [dispatch, viewportIsControlled, controlledXStart, controlledXEnd, controlledYStart, controlledYEnd]);
  useLayoutEffect(
    () => () => {
      dispatch(setControlledZoomViewport(null));
    },
    [dispatch],
  );

  // 1. Initial (uncontrolled) viewport, applied once.
  const didApplyInitial = useRef(false);
  const initialViewportNotificationPendingRef = useRef(false);
  useLayoutEffect(() => {
    if (didApplyInitial.current) {
      return;
    }
    didApplyInitial.current = true;
    if (defaultZoomViewport != null && viewport == null) {
      // Initial values obey the same limits as gestures, per zoom-enabled dimension.
      const initial = zoomStateFromViewport(defaultZoomViewport);
      const appliedInitial = {
        x: axisIncludes(axis, 'x') ? clampDimensionToLimits(initial.x, limits) : initial.x,
        y: axisIncludes(axis, 'y') ? clampDimensionToLimits(initial.y, limits) : initial.y,
      };
      initialViewportNotificationPendingRef.current = true;
      dispatch(setZoom(appliedInitial));
    } else if (viewport == null && minZoom > 1) {
      // minZoom > 1 means the full view is not allowed: an un-zoomed mount starts at the most
      // zoomed-out viewport the limits permit.
      const floor = resetDimensionWithLimits(limits);
      const appliedInitial = {
        x: axisIncludes(axis, 'x') ? floor : FULL_VIEWPORT,
        y: axisIncludes(axis, 'y') ? floor : FULL_VIEWPORT,
      };
      initialViewportNotificationPendingRef.current = true;
      dispatch(setZoom(appliedInitial));
    }
    // Only ever runs once - intentionally not reacting to later prop changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /*
   * 1b. Pull an uncontrolled viewport inside the limits when they change after mount, and when the
   * parent stops controlling it: a controlled window may sit outside the limits, and stays as the
   * parent passed it only while it is controlled.
   */
  const lastSyncRef = useRef({ axis, minZoom, maxZoom, controlled: viewport != null });
  useLayoutEffect(() => {
    const last = lastSyncRef.current;
    const controlled = viewport != null;
    const settingsChanged = last.axis !== axis || last.minZoom !== minZoom || last.maxZoom !== maxZoom;
    const leftControlledMode = last.controlled && !controlled;
    lastSyncRef.current = { axis, minZoom, maxZoom, controlled };
    const state = readState();
    if (controlled || state == null || (!settingsChanged && !leftControlledMode)) {
      return;
    }
    const current = selectZoom(state);
    const nextLimits = { minZoom, maxZoom };
    const next = {
      x: axisIncludes(axis, 'x') ? clampDimensionToLimits(current.x, nextLimits) : current.x,
      y: axisIncludes(axis, 'y') ? clampDimensionToLimits(current.y, nextLimits) : current.y,
    };
    if (!zoomStatesEqual(current, next)) {
      dispatch(setZoom(next));
    }
  }, [dispatch, readState, viewport, axis, minZoom, maxZoom]);

  /*
   * 2. Synchronise controlled state and notify changes through one state machine.
   *
   * In controlled mode, a store update that differs from the prop is a proposal. Notify that
   * proposal once, then restore the controlled value. The restoring dispatch and later prop-driven
   * updates are implementation details and must not emit onZoomViewportChange themselves.
   *
   * Keeping this in one effect also handles a parent accepting synchronously from
   * onZoomViewportChange: the prop update becomes the new controlled target, while the short-lived
   * rollback stays silent.
   */
  const controlledTargetRef = useRef<ZoomState | undefined>(undefined);
  const lastProposalRef = useRef<ZoomState | undefined>(undefined);
  const lastUncontrolledNotificationRef = useRef<ZoomState | undefined>(zoom);
  useLayoutEffect(() => {
    if (zoom == null) {
      return;
    }

    if (viewport == null) {
      controlledTargetRef.current = undefined;
      lastProposalRef.current = undefined;
      // The effects above may have replaced the rendered viewport in this commit: report what the store holds now.
      const latest = readState()?.zoom ?? zoom;
      if (initialViewportNotificationPendingRef.current) {
        return;
      }
      const lastNotification = lastUncontrolledNotificationRef.current;
      if (onZoomViewportChange != null && (lastNotification == null || !zoomStatesEqual(lastNotification, latest))) {
        lastUncontrolledNotificationRef.current = latest;
        const nextViewport = zoomStateToViewport(latest);
        const state = readState();
        onZoomViewportChange(
          nextViewport,
          state == null ? EMPTY_ZOOM_VIEWPORT_DETAILS : getZoomViewportDetails(state, nextViewport),
        );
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
    if (onZoomViewportChange != null && (lastProposal == null || !zoomStatesEqual(lastProposal, zoom))) {
      lastProposalRef.current = zoom;
      const proposedViewport = zoomStateToViewport(zoom);
      const state = readState();
      onZoomViewportChange(
        proposedViewport,
        state == null ? EMPTY_ZOOM_VIEWPORT_DETAILS : getZoomViewportDetails(state, proposedViewport),
      );
    }
    dispatch(setZoom(target));
  }, [viewport, zoom, onZoomViewportChange, dispatch, readState]);

  useEffect(() => {
    if (!initialViewportNotificationPendingRef.current) {
      return undefined;
    }
    // Let chart and axis reporters finish their layout updates before exposing the first details.
    const timeout = window.setTimeout(() => {
      if (!initialViewportNotificationPendingRef.current) {
        return;
      }
      if (viewport != null) {
        initialViewportNotificationPendingRef.current = false;
        return;
      }
      const state = readState();
      if (state == null) {
        initialViewportNotificationPendingRef.current = false;
        return;
      }
      initialViewportNotificationPendingRef.current = false;
      const latest = selectZoom(state);
      const lastNotification = lastUncontrolledNotificationRef.current;
      if (onZoomViewportChange != null && (lastNotification == null || !zoomStatesEqual(lastNotification, latest))) {
        lastUncontrolledNotificationRef.current = latest;
        const nextViewport = zoomStateToViewport(latest);
        onZoomViewportChange(nextViewport, getZoomViewportDetails(state, nextViewport));
      }
    }, 0);
    return () => window.clearTimeout(timeout);
  }, [viewport, zoom, onZoomViewportChange, readState]);

  return null;
}

/**
 * Syncs the chart's zoom props into its store. It mounts nothing on charts that cannot be zoomed,
 * where the viewport stays full, and on the Brush panorama, which shares the main chart's store and
 * is never zoomed by its own props.
 */
export function ZoomStateSync(props: ZoomStateSyncProps) {
  const isPanorama = useIsPanorama();
  const isZoomSupported = useAppSelector(selectIsZoomSupported);
  return isPanorama || !isZoomSupported ? null : <MainChartZoomStateSync {...props} />;
}
