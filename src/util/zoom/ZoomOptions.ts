import { ZoomState } from '../../state/zoomSlice';
import { ViewportRatios, clampViewport, FULL_VIEWPORT } from './viewport';

/**
 * The viewport of a single axis: its visible window, expressed as fractions in `[0, 1]` of the axis.
 * `{ start: 0, end: 1 }` is the whole axis (not zoomed). `start` and `end` are positions, not zoom
 * factors: a window of width `0.25` is a zoom factor of `4`.
 *
 * @experimental
 * @public
 */
export type AxisViewport = { start: number; end: number };

/**
 * The zoom viewport: the visible window of each axis. Omitting a dimension means it is not zoomed.
 *
 * @experimental
 * @public
 */
export type ZoomViewport = { x?: AxisViewport; y?: AxisViewport };

/* ---------------------------------------------------------------------------------------------- *
 * Mapping between the public AxisViewport / ZoomViewport and the internal ViewportRatios / ZoomState.
 * ---------------------------------------------------------------------------------------------- */

export function axisViewportToRatios(viewport: AxisViewport): ViewportRatios {
  return clampViewport({ startRatio: viewport.start, endRatio: viewport.end });
}

export function ratiosToAxisViewport(ratios: ViewportRatios): AxisViewport {
  return { start: ratios.startRatio, end: ratios.endRatio };
}

/**
 * Converts a public viewport into a full {@link ZoomState}; omitted dimensions become the full view.
 */
export function zoomStateFromViewport(viewport: ZoomViewport): ZoomState {
  return {
    x: viewport.x ? axisViewportToRatios(viewport.x) : FULL_VIEWPORT,
    y: viewport.y ? axisViewportToRatios(viewport.y) : FULL_VIEWPORT,
  };
}

export function zoomStateToViewport(state: ZoomState): Required<ZoomViewport> {
  return { x: ratiosToAxisViewport(state.x), y: ratiosToAxisViewport(state.y) };
}
