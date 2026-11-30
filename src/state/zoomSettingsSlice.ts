import { createSlice, PayloadAction, Reducer } from '@reduxjs/toolkit';
import { ZoomLimits } from '../util/zoom/zoomActions';
import { ZoomAxis } from './zoomSlice';

/**
 * Chart-level zoom configuration shared across zoom consumers.
 *
 * The geometric state (the viewport itself) lives in the `zoom` slice; this one holds the
 * configuration registered by the chart's zoom setup (`<ZoomAndPan />` or the `zoom` prop), so
 * window editors that come with their own defaults - Brush zoom mode, Minimap - can fall back to
 * the chart-wide `minZoom`/`maxZoom` instead of silently using different limits.
 */
export type ZoomSettingsState = {
  limits: ZoomLimits | null;
  axis: ZoomAxis | null;
  /**
   * The `aria-keyshortcuts` value describing the shortcuts of the installed keyboard zoom
   * gesture (see `getKeyboardGestureKeyShortcuts`), or `null` when that gesture is not installed.
   * The chart surface renders the attribute from this, and omits it while it is `null`.
   */
  keyboardShortcuts: string | null;
};

const initialState: ZoomSettingsState = {
  limits: null,
  axis: null,
  keyboardShortcuts: null,
};

const zoomSettingsSlice = createSlice({
  name: 'zoomSettings',
  initialState,
  reducers: {
    setZoomLimits(state: ZoomSettingsState, action: PayloadAction<ZoomLimits | null>) {
      const next = action.payload;
      if (state.limits?.minZoom === next?.minZoom && state.limits?.maxZoom === next?.maxZoom) {
        return;
      }
      state.limits = next;
    },
    setZoomAxis(state: ZoomSettingsState, action: PayloadAction<ZoomAxis | null>) {
      state.axis = action.payload;
    },
    setKeyboardShortcuts(state: ZoomSettingsState, action: PayloadAction<string | null>) {
      const next = action.payload;
      if (state.keyboardShortcuts === next) {
        return;
      }
      state.keyboardShortcuts = next;
    },
  },
});

export const { setZoomAxis, setZoomLimits, setKeyboardShortcuts } = zoomSettingsSlice.actions;
export const zoomSettingsReducer: Reducer<ZoomSettingsState> = zoomSettingsSlice.reducer;
