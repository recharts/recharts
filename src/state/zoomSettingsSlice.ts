import { createSlice, PayloadAction, Reducer } from '@reduxjs/toolkit';
import isEqual from 'es-toolkit/compat/isEqual';
import type { ZoomGestureSettings } from '../chart/zoom/zoomGestureSettings';

export type ZoomGestureKind = keyof ZoomGestureSettings;

/**
 * The settings of one installed gesture, registered under the `id` of the component that installed
 * it. Each `ZoomAndPan` registers its own gestures, so removing one leaves the others' in place.
 */
export type ZoomGestureRegistration<Kind extends ZoomGestureKind = ZoomGestureKind> = {
  id: string;
  kind: Kind;
  settings: NonNullable<ZoomGestureSettings[Kind]>;
};

/**
 * The type of {@link setZoomGestureSettings}: unlike the slice's own action creator, it only
 * accepts the settings of the gesture `kind` names.
 */
type SetZoomGestureSettings = <Kind extends ZoomGestureKind>(
  registration: ZoomGestureRegistration<Kind>,
) => PayloadAction<ZoomGestureRegistration>;

/**
 * The zoom gestures installed on the chart.
 *
 * The viewport itself lives in the `zoom` slice. How far and in which dimensions a control may zoom
 * are settings of that control (`ZoomAndPan` props, `useZoom` options), not of the chart.
 */
export type ZoomSettingsState = {
  /**
   * The settings of the installed zoom gestures, registered by the gestures themselves and keyed by
   * the id of the registering component, in the order they were registered. Read them merged, with
   * `selectZoomGestureSettings`.
   */
  gestures: Record<string, ZoomGestureRegistration>;
};

const initialState: ZoomSettingsState = {
  gestures: {},
};

const zoomSettingsSlice = createSlice({
  name: 'zoomSettings',
  initialState,
  reducers: {
    setZoomGestureSettings(state: ZoomSettingsState, action: PayloadAction<ZoomGestureRegistration>) {
      const next = action.payload;
      // Settings are often rebuilt from inline props on every render. Ignoring equal ones keeps the
      // state, so components that read the gestures do not render again, and cannot loop.
      if (isEqual(state.gestures[next.id], next)) {
        return;
      }
      state.gestures[next.id] = next;
    },
    /** Removes the registration with this id. */
    removeZoomGestureSettings(state: ZoomSettingsState, action: PayloadAction<string>) {
      delete state.gestures[action.payload];
    },
  },
});

export const { removeZoomGestureSettings, setZoomGestureSettings: setAnyZoomGestureSettings } =
  zoomSettingsSlice.actions;
export const setZoomGestureSettings: SetZoomGestureSettings = setAnyZoomGestureSettings;
export const zoomSettingsReducer: Reducer<ZoomSettingsState> = zoomSettingsSlice.reducer;
