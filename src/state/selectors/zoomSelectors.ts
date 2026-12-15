import { createSelector } from 'reselect';
import { RechartsRootState } from '../store';
import type { ZoomGestureSettings } from '../../chart/zoom/zoomGestureSettings';
import { AxisViewport, FULL_VIEWPORT, isFullViewport } from '../../util/zoom/viewport';
import type { ZoomDimension, ZoomGestureKind, ZoomGestureRegistration, ZoomState } from '../zoomSlice';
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
 * Returns `true` when the viewport is zoomed on either dimension, `false` when fully zoomed out. This
 * includes a Brush that slices the data; see {@link selectIsZoomed} for whether the axes are stretched.
 */
export const selectHasZoomedViewport = (state: RechartsRootState): boolean =>
  !isFullViewport(state.zoom.viewport.x) || !isFullViewport(state.zoom.viewport.y);

/**
 * The viewport that stretches the axes. A Brush without `ZoomAndPan` zooms by slicing the data
 * instead, so the dimension that it slices stays at the full viewport here.
 */
export const selectStretchingZoom: (state: RechartsRootState) => ZoomState = createSelector(
  [selectZoom, (state: RechartsRootState) => state.zoom.slicedDimension],
  (viewport, slicedDimension): ZoomState =>
    slicedDimension == null || isFullViewport(viewport[slicedDimension])
      ? viewport
      : { ...viewport, [slicedDimension]: FULL_VIEWPORT },
);

/**
 * Returns `true` when the axes are stretched by zoom on either dimension, `false` when not. Data
 * then reaches past the plot area, and needs clipping.
 * Useful as a cheap gate before doing any zoom-related work.
 */
export const selectIsZoomed = (state: RechartsRootState): boolean => {
  const viewport = selectStretchingZoom(state);
  return !isFullViewport(viewport.x) || !isFullViewport(viewport.y);
};

/**
 * Returns `false` on charts whose drawing cannot follow the viewport. Zoom must stay inert there.
 */
export const selectIsZoomSupported = (state: RechartsRootState): boolean => isZoomSupported(state.options.chartName);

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

const selectZoomGestureRegistrations = (state: RechartsRootState) => state.zoom.gestures;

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
