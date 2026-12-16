import { createSelector } from 'reselect';
import { RechartsRootState } from '../store';
import type { ZoomGestureSettings } from '../../chart/zoom/zoomGestureSettings';
import { AxisViewport, isFullViewport } from '../../util/zoom/viewport';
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
 * Returns `true` when the chart is zoomed on either dimension, `false` when fully zoomed out.
 * Useful as a cheap gate before doing any zoom-related work.
 */
export const selectIsZoomed = (state: RechartsRootState): boolean =>
  !isFullViewport(state.zoom.viewport.x) || !isFullViewport(state.zoom.viewport.y);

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
  return gestures[kind] == null ? { ...gestures, [kind]: settings } : gestures;
}

const selectZoomGestureRegistrations = (state: RechartsRootState) => state.zoom.gestures;

export const selectInstalledZoomGestures = createSelector([selectZoomGestureRegistrations], registrations =>
  Object.values(registrations).map(registration => ({
    id: registration.id,
    gestures: withGestureSettings(noGestures, registration),
  })),
);

/**
 * The settings of the zoom gestures installed on the chart; a gesture that is not installed is `null`.
 *
 * When more than one component installs the same gesture, the one installed first handles its
 * input, and its settings show here.
 */
export const selectZoomGestureSettings: (state: RechartsRootState) => ZoomGestureSettings = createSelector(
  [selectZoomGestureRegistrations],
  (registrations): ZoomGestureSettings => Object.values(registrations).reduce(withGestureSettings, noGestures),
);

/**
 * The `aria-keyshortcuts` value for the installed keyboard zoom gesture, or `null` when that
 * gesture is not installed. A `null` here means the chart surface must not carry the attribute.
 */
export const selectAriaKeyShortcuts = createSelector([selectInstalledZoomGestures], registrations => {
  const shortcuts = new Set<string>();
  let installed = false;
  for (const { gestures } of registrations) {
    if (gestures.keyboard != null) {
      installed = true;
      gestures.keyboard.ariaKeyShortcuts
        .split(' ')
        .filter(Boolean)
        .forEach(key => shortcuts.add(key));
    }
  }
  return installed ? Array.from(shortcuts).join(' ') : null;
});
