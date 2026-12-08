import { createSelector } from 'reselect';
import { RechartsRootState } from '../store';
import type { ZoomGestureSettings } from '../../chart/zoom/zoomGestureSettings';
import { AxisViewport, isFullViewport } from '../../util/zoom/viewport';
import { ZoomDimension, ZoomState } from '../zoomSlice';
import type { ZoomGestureKind, ZoomGestureRegistration } from '../zoomSettingsSlice';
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

const noGestures: ZoomGestureSettings = {
  wheel: null,
  pointer: null,
  keyboard: null,
  touch: null,
};

function withGestureSettings<Kind extends ZoomGestureKind>(
  gestures: ZoomGestureSettings,
  { kind, settings }: ZoomGestureRegistration<Kind>,
): ZoomGestureSettings {
  return { ...gestures, [kind]: settings };
}

const selectZoomGestureRegistrations = (state: RechartsRootState) => state.zoomSettings.gestures;

/**
 * The settings of the zoom gestures installed on the chart; a gesture that is not installed is `null`.
 *
 * When more than one component installs the same gesture, which settings show here is not
 * defined: today the latest registration wins.
 */
export const selectZoomGestureSettings: (state: RechartsRootState) => ZoomGestureSettings = createSelector(
  [selectZoomGestureRegistrations],
  (registrations): ZoomGestureSettings => Object.values(registrations).reduce(withGestureSettings, noGestures),
);

/**
 * The `aria-keyshortcuts` value for the installed keyboard zoom gesture, or `null` when that
 * gesture is not installed. A `null` here means the chart surface must not carry the attribute.
 */
export const selectAriaKeyShortcuts = (state: RechartsRootState): string | null =>
  selectZoomGestureSettings(state).keyboard?.ariaKeyShortcuts ?? null;

export const selectControlledZoomViewport = (state: RechartsRootState) => state.zoomSettings.controlledViewport;
