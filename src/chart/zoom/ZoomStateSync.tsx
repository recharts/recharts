import * as React from 'react';
import { useLayoutEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector, useAppStateReader } from '../../state/hooks';
import { selectIsZoomSupported, selectZoom } from '../../state/selectors/zoomSelectors';
import { setZoom, ZoomAxis, ZoomState } from '../../state/zoomSlice';
import { setZoomAxis, setZoomLimits } from '../../state/zoomSettingsSlice';
import { useIsPanorama } from '../../context/PanoramaContext';
import { FULL_VIEWPORT, viewportsEqual } from '../../util/zoom/viewport';
import {
  clampDimensionToLimits,
  DEFAULT_ZOOM_LIMITS,
  resetDimensionWithLimits,
  ZoomLimits,
} from '../../util/zoom/zoomActions';
import { axisIncludes } from './ZoomGestureApi';

export type ZoomStateSyncProps = {
  zoomLimits: ZoomLimits;
  zoomAxis: ZoomAxis;
};

function zoomStatesEqual(a: ZoomState, b: ZoomState): boolean {
  return viewportsEqual(a.x, b.x) && viewportsEqual(a.y, b.y);
}

/**
 * Headless bridge between the chart's zoom settings and the internal zoom slices. Renders nothing.
 *
 * - `zoomLimits`, `zoomAxis`: registered for the gestures, `useZoom` and chart synchronisation to read.
 * - With `minZoom` above `1`, the full view is not allowed, so the chart starts at the most zoomed-out
 *   viewport the limits permit, and the viewport is pulled inside the limits whenever they change.
 *
 * The viewport itself is not a chart prop: `useZoom` reads and changes it.
 *
 * Uses layout effects (like the axis reporters) so the limits are in the store before the layout effects
 * of the chart's children run, for example one that calls `useZoom().setViewport` on mount.
 *
 * The effects depend on the numbers inside `zoomLimits`, so object literals written inline in JSX do not
 * re-run anything.
 */
function MainChartZoomStateSync(props: ZoomStateSyncProps): null {
  const { zoomAxis: axis } = props;
  const minZoom = props.zoomLimits.minZoom ?? DEFAULT_ZOOM_LIMITS.minZoom;
  const maxZoom = props.zoomLimits.maxZoom ?? DEFAULT_ZOOM_LIMITS.maxZoom;
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();

  // Register the chart-wide limits and axis, which the gestures, `useZoom` and chart synchronisation read.
  useLayoutEffect(() => {
    dispatch(setZoomLimits({ minZoom, maxZoom }));
    dispatch(setZoomAxis(axis));
  }, [dispatch, axis, minZoom, maxZoom]);

  // minZoom > 1 means the full view is not allowed: the chart starts at the most zoomed-out viewport the limits permit.
  const didApplyInitial = useRef(false);
  useLayoutEffect(() => {
    if (didApplyInitial.current) {
      return;
    }
    didApplyInitial.current = true;
    if (minZoom > 1) {
      const floor = resetDimensionWithLimits({ minZoom, maxZoom });
      dispatch(
        setZoom({
          x: axisIncludes(axis, 'x') ? floor : FULL_VIEWPORT,
          y: axisIncludes(axis, 'y') ? floor : FULL_VIEWPORT,
        }),
      );
    }
    // Only ever runs once - intentionally not reacting to later prop changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Pull the viewport inside the limits when they change after mount.
  const lastSettingsRef = useRef({ axis, minZoom, maxZoom });
  useLayoutEffect(() => {
    const last = lastSettingsRef.current;
    if (last.axis === axis && last.minZoom === minZoom && last.maxZoom === maxZoom) {
      return;
    }
    lastSettingsRef.current = { axis, minZoom, maxZoom };
    const state = readState();
    if (state == null) {
      return;
    }
    const current = selectZoom(state);
    const limits = { minZoom, maxZoom };
    const next = {
      x: axisIncludes(axis, 'x') ? clampDimensionToLimits(current.x, limits) : current.x,
      y: axisIncludes(axis, 'y') ? clampDimensionToLimits(current.y, limits) : current.y,
    };
    if (!zoomStatesEqual(current, next)) {
      dispatch(setZoom(next));
    }
  }, [dispatch, readState, axis, minZoom, maxZoom]);

  return null;
}

/**
 * Syncs the chart's zoom settings into its store. It mounts nothing on charts that cannot be zoomed, where
 * the viewport stays full, and on the Brush panorama, which shares the main chart's store.
 */
export function ZoomStateSync(props: ZoomStateSyncProps) {
  const isPanorama = useIsPanorama();
  const isZoomSupported = useAppSelector(selectIsZoomSupported);
  return isPanorama || !isZoomSupported ? null : <MainChartZoomStateSync {...props} />;
}
