import { ZoomState } from '../../state/zoomSlice';
import { AxisViewport, clampViewport, FULL_VIEWPORT } from './viewport';

/**
 * A visible window along a single axis, expressed as fractions in `[0, 1]` of the axis.
 * `{ start: 0, end: 1 }` is the whole axis (not zoomed).
 *
 * @experimental
 * @public
 */
export type AxisWindow = { start: number; end: number };

/**
 * The zoom viewport: the visible window of each axis. Omitting a dimension means it is not zoomed.
 *
 * @experimental
 * @public
 */
export type ZoomViewport = { x?: AxisWindow; y?: AxisWindow };

/* ---------------------------------------------------------------------------------------------- *
 * Mapping between the public `[0, 1]` window form and the internal AxisViewport / ZoomState.
 * ---------------------------------------------------------------------------------------------- */

export function windowToViewport(window: AxisWindow): AxisViewport {
  return clampViewport({ startRatio: window.start, endRatio: window.end });
}

export function viewportToWindow(viewport: AxisViewport): AxisWindow {
  return { start: viewport.startRatio, end: viewport.endRatio };
}

/**
 * Converts a public viewport into a full {@link ZoomState}; omitted dimensions become the full view.
 */
export function zoomStateFromViewport(viewport: ZoomViewport): ZoomState {
  return {
    x: viewport.x ? windowToViewport(viewport.x) : FULL_VIEWPORT,
    y: viewport.y ? windowToViewport(viewport.y) : FULL_VIEWPORT,
  };
}

export function zoomStateToViewport(state: ZoomState): Required<ZoomViewport> {
  return { x: viewportToWindow(state.x), y: viewportToWindow(state.y) };
}
