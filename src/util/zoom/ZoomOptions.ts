import { ZoomState } from '../../state/zoomSlice';
import { AxisViewport, clampViewport, FULL_VIEWPORT } from './viewport';

/**
 * The zoom viewport: the visible window of each axis. Omitting a dimension means it is not zoomed.
 *
 * @experimental
 * @public
 */
export type ZoomViewport = { x?: AxisViewport; y?: AxisViewport };

/**
 * Converts a public viewport into a full {@link ZoomState}; omitted dimensions become the full view.
 */
export function zoomStateFromViewport(viewport: ZoomViewport): ZoomState {
  return {
    x: viewport.x ? clampViewport(viewport.x) : FULL_VIEWPORT,
    y: viewport.y ? clampViewport(viewport.y) : FULL_VIEWPORT,
  };
}

/**
 * A copy of the stored viewport that callers are free to change; the store itself is frozen.
 */
export function zoomStateToViewport(state: ZoomState): Required<ZoomViewport> {
  return { x: { ...state.x }, y: { ...state.y } };
}
