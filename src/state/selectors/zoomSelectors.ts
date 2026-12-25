import { RechartsRootState } from '../store';
import { AxisViewport, isFullViewport } from '../../util/zoom/viewport';
import type { ZoomDimension, ZoomState } from '../zoomSlice';
import { isZoomSupported } from '../../util/zoom/zoomSupport';

/**
 * Selects the whole zoom state. Defaults to the full viewport on both dimensions.
 */
export const selectZoom = (state: RechartsRootState): ZoomState => state.zoom.viewport;

/**
 * Selects the current viewport for a single dimension.
 */
export const selectAxisViewport = (state: RechartsRootState, dimension: ZoomDimension): AxisViewport =>
  state.zoom.viewport[dimension];

/**
 * Returns `true` when the chart is zoomed on either dimension, `false` when fully zoomed out.
 * Useful as a cheap gate before doing any zoom-related work.
 */
export const selectIsZoomed = (state: RechartsRootState): boolean =>
  !isFullViewport(state.zoom.viewport.x) || !isFullViewport(state.zoom.viewport.y);

/**
 * Returns `false` on charts whose drawing cannot follow the viewport. Zoom must stay inert there.
 */
export const selectIsZoomSupported = (state: RechartsRootState): boolean => isZoomSupported(state.options.chartName);

/**
 * The `aria-keyshortcuts` value for the installed keyboard zoom gesture, or `null` when that
 * gesture is not installed. A `null` here means the chart surface must not carry the attribute.
 *
 * Every chart reads this, so it walks the registrations itself instead of merging all gesture
 * settings with `selectZoomGestureSettings`, which only the zoom hooks bundle. Like that selector,
 * the latest keyboard registration wins.
 */
export const selectAriaKeyShortcuts = (state: RechartsRootState): string | null => {
  let ariaKeyShortcuts: string | null = null;
  for (const { kind, settings } of Object.values(state.zoom.gestures)) {
    // The type of a registration does not tie its settings to its kind, so `in` narrows them.
    if (kind === 'keyboard' && 'ariaKeyShortcuts' in settings) {
      ariaKeyShortcuts = settings.ariaKeyShortcuts;
    }
  }
  return ariaKeyShortcuts;
};
