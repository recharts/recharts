import { ZoomState } from '../../state/zoomSlice';
import { clampViewport, FULL_VIEWPORT, ZoomViewport } from './viewport';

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
