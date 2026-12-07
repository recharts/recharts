import { createSlice, PayloadAction, Reducer } from '@reduxjs/toolkit';
import { DEFAULT_ZOOM_LIMITS, ResolvedZoomLimits } from '../util/zoom/zoomActions';
import { viewportsEqual } from '../util/zoom/viewport';
import { ZoomAxis, ZoomState } from './zoomSlice';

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
  /** Precomputed ARIA shortcuts for each installed keyboard gesture, keyed by its ID. */
  keyboardShortcutsByGesture: Record<string, string>;
  controlledViewport: ZoomState | null;
};

const initialState: ZoomSettingsState = {
  limits: DEFAULT_ZOOM_LIMITS,
  axis: 'xy',
  keyboardShortcutsByGesture: {},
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
    setKeyboardShortcutsForGesture(
      state: ZoomSettingsState,
      action: PayloadAction<{ id: string; shortcuts: string | null }>,
    ) {
      const { id, shortcuts } = action.payload;
      if (shortcuts == null) {
        delete state.keyboardShortcutsByGesture[id];
      } else {
        state.keyboardShortcutsByGesture[id] = shortcuts;
      }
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

export const { setZoomAxis, setZoomLimits, setKeyboardShortcutsForGesture, setControlledZoomViewport } =
  zoomSettingsSlice.actions;
export const zoomSettingsReducer: Reducer<ZoomSettingsState> = zoomSettingsSlice.reducer;
