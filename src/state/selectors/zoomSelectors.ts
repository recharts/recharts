import { createSelector } from 'reselect';
import { RechartsRootState } from '../store';
import { AxisViewport, isFullViewport } from '../../util/zoom/viewport';
import { ZoomDimension, ZoomState } from '../zoomSlice';
import { isZoomSupported } from '../../util/zoom/zoomSupport';

/**
 * Selects the whole zoom state. Defaults to the full viewport on both dimensions.
 */
export const selectZoom = (state: RechartsRootState): ZoomState => state.zoom;

/**
 * Selects the current viewport for a single dimension.
 */
export const selectAxisViewport = (state: RechartsRootState, dimension: ZoomDimension): AxisViewport =>
  state.zoom[dimension];

/**
 * Returns `true` when the chart is zoomed on either dimension, `false` when fully zoomed out.
 * Useful as a cheap gate before doing any zoom-related work.
 */
export const selectIsZoomed = (state: RechartsRootState): boolean =>
  !isFullViewport(state.zoom.x) || !isFullViewport(state.zoom.y);

/**
 * Returns `false` on charts whose drawing cannot follow the viewport. Zoom must stay inert there.
 */
export const selectIsZoomSupported = (state: RechartsRootState): boolean => isZoomSupported(state.options.chartName);

/**
 * The chart-level zoom limits, from the chart's `zoomLimits` prop. Every zoom interaction obeys
 * them.
 */
export const selectSharedZoomLimits = (state: RechartsRootState) => state.zoomSettings.limits;

/**
 * Which dimensions of the viewport may change, from the chart's `zoomAxis` prop.
 */
export const selectSharedZoomAxis = (state: RechartsRootState) => state.zoomSettings.axis;

/**
 * Returns null when no keyboard gesture is installed and an empty string when the installed
 * gestures have no advertised shortcuts. The chart stays focusable in the latter case.
 */
export const selectKeyboardShortcuts = createSelector(
  [(state: RechartsRootState) => state.zoomSettings.keyboardShortcutsByGesture],
  (shortcutsByGesture): string | null => {
    const shortcuts = Object.values(shortcutsByGesture);
    if (shortcuts.length === 0) {
      return null;
    }
    const keys = new Set(shortcuts.flatMap(value => value.split(' ')).filter(Boolean));
    return Array.from(keys).join(' ');
  },
);

export const selectControlledZoomViewport = (state: RechartsRootState) => state.zoomSettings.controlledViewport;
