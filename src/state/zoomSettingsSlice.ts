import { createSlice, PayloadAction, Reducer } from '@reduxjs/toolkit';
import isEqual from 'es-toolkit/compat/isEqual';
import { DEFAULT_ZOOM_LIMITS, ResolvedZoomLimits } from '../util/zoom/zoomActions';
import { viewportsEqual } from '../util/zoom/viewport';
import { ZoomAxis, ZoomState } from './zoomSlice';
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
 * Chart-level zoom configuration shared across zoom consumers.
 *
 * The geometric state (the viewport itself) lives in the `zoom` slice; this one holds the
 * configuration that gestures and the zoom hooks read. `limits` and `axis` come from the chart
 * props `zoomLimits` and `zoomAxis`; charts without those props keep the defaults.
 */
export type ZoomSettingsState = {
  limits: ResolvedZoomLimits;
  /** Which dimensions of the viewport may change. */
  axis: ZoomAxis;
  /**
   * The `aria-keyshortcuts` value describing the shortcuts of the installed keyboard zoom
   * gesture (see `getKeyboardGestureKeyShortcuts`), or `null` when that gesture is not installed.
   * The chart surface renders the attribute from this, and omits it while it is `null`. It is
   * stored rather than derived from `gestures.keyboard`, so charts without zoom do not bundle the
   * keyboard binding logic.
   */
  keyboardShortcuts: string | null;
  /**
   * The settings of the installed zoom gestures, registered by the gestures themselves and keyed by
   * the id of the registering component, in the order they were registered. Read them merged, with
   * `selectZoomGestureSettings`.
   */
  gestures: Record<string, ZoomGestureRegistration>;
  controlledViewport: ZoomState | null;
};

const initialState: ZoomSettingsState = {
  limits: DEFAULT_ZOOM_LIMITS,
  axis: 'xy',
  keyboardShortcuts: null,
  gestures: {},
  controlledViewport: null,
};

const zoomSettingsSlice = createSlice({
  name: 'zoomSettings',
  initialState,
  reducers: {
    setZoomLimits(state: ZoomSettingsState, action: PayloadAction<ResolvedZoomLimits>) {
      const next = action.payload;
      if (state.limits.minZoom === next.minZoom && state.limits.maxZoom === next.maxZoom) {
        return;
      }
      state.limits = next;
    },
    setZoomAxis(state: ZoomSettingsState, action: PayloadAction<ZoomAxis>) {
      state.axis = action.payload;
    },
    setKeyboardShortcuts(state: ZoomSettingsState, action: PayloadAction<string | null>) {
      const next = action.payload;
      if (state.keyboardShortcuts === next) {
        return;
      }
      state.keyboardShortcuts = next;
    },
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
    setControlledZoomViewport(state: ZoomSettingsState, action: PayloadAction<ZoomState | null>) {
      const next = action.payload;
      const current = state.controlledViewport;
      if (
        (current == null && next == null) ||
        (current != null && next != null && viewportsEqual(current.x, next.x) && viewportsEqual(current.y, next.y))
      ) {
        return;
      }
      state.controlledViewport = next;
    },
  },
});

export const {
  setZoomAxis,
  setZoomLimits,
  setKeyboardShortcuts,
  setControlledZoomViewport,
  removeZoomGestureSettings,
  setZoomGestureSettings: setAnyZoomGestureSettings,
} = zoomSettingsSlice.actions;
export const setZoomGestureSettings: SetZoomGestureSettings = setAnyZoomGestureSettings;
export const zoomSettingsReducer: Reducer<ZoomSettingsState> = zoomSettingsSlice.reducer;
