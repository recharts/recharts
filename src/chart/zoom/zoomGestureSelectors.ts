import { createSelector } from 'reselect';
import type { RechartsRootState } from '../../state/store';
import type { ZoomGestureKind, ZoomGestureRegistration } from '../../state/zoomSlice';
import type { ZoomGestureSettings } from './zoomGestureSettings';

/*
 * Only the zoom hooks read the merged gesture settings, so they live here and not with the selectors
 * that every chart bundles. The chart itself only needs `selectAriaKeyShortcuts`.
 */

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

/** Every installed gesture on its own, in the order their listeners were added. */
export const selectInstalledZoomGestures = /* @__PURE__ */ createSelector(
  [selectZoomGestureRegistrations],
  registrations =>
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
export const selectZoomGestureSettings: (state: RechartsRootState) => ZoomGestureSettings =
  /* @__PURE__ */ createSelector([selectZoomGestureRegistrations], (registrations): ZoomGestureSettings =>
    Object.values(registrations).reduce(withGestureSettings, noGestures),
  );
