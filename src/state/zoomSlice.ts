import { createSlice, PayloadAction, Reducer } from '@reduxjs/toolkit';
import { ViewportRatios, clampViewport, FULL_VIEWPORT, viewportsEqual } from '../util/zoom/viewport';

/**
 * The two spatial dimensions a cartesian chart can be zoomed along.
 * `x` is shared by every horizontal axis, `y` by every vertical axis.
 *
 * @experimental
 * @public
 */
export type ZoomDimension = 'x' | 'y';

/**
 * Which dimensions a zoom interaction acts on.
 *
 * @experimental
 * @public
 */
export type ZoomAxis = ZoomDimension | 'xy';

/**
 * Live zoom/pan state for a cartesian chart, expressed as a normalized {@link ViewportRatios}
 * per dimension.
 *
 * The default value is the full viewport on both dimensions, i.e. no zoom, which is why this
 * slice is completely inert until something dispatches a zoom action: every selector derived
 * from it sees "not zoomed" and the chart renders exactly as it does today.
 *
 * This slice intentionally holds only the *geometric* state. Configuration that comes from
 * props (whether zoom is enabled, min/max scale, drag-to-zoom, ...) lives elsewhere so the
 * runtime state and the user configuration stay decoupled.
 */
export type ZoomState = {
  x: ViewportRatios;
  y: ViewportRatios;
};

const initialState: ZoomState = {
  x: FULL_VIEWPORT,
  y: FULL_VIEWPORT,
};

const zoomSlice = createSlice({
  name: 'zoom',
  initialState,
  reducers: {
    /**
     * Replaces the viewport of a single dimension. The incoming viewport is normalized so
     * callers never have to worry about producing an out-of-range or inverted window.
     */
    setAxisViewport(state: ZoomState, action: PayloadAction<{ dimension: ZoomDimension; viewport: ViewportRatios }>) {
      const { dimension, viewport } = action.payload;
      const next = clampViewport(viewport);
      if (!viewportsEqual(state[dimension], next)) {
        state[dimension] = next;
      }
    },
    /**
     * Replaces both viewports at once, e.g. when restoring a saved zoom or syncing from a brush.
     */
    setZoom(state: ZoomState, action: PayloadAction<ZoomState>) {
      const nextX = clampViewport(action.payload.x);
      const nextY = clampViewport(action.payload.y);
      if (!viewportsEqual(state.x, nextX)) {
        state.x = nextX;
      }
      if (!viewportsEqual(state.y, nextY)) {
        state.y = nextY;
      }
    },
    /**
     * Resets the chart back to the fully zoomed-out state.
     */
    resetZoom(state: ZoomState) {
      if (!viewportsEqual(state.x, FULL_VIEWPORT)) {
        state.x = FULL_VIEWPORT;
      }
      if (!viewportsEqual(state.y, FULL_VIEWPORT)) {
        state.y = FULL_VIEWPORT;
      }
    },
  },
});

export const { setAxisViewport, setZoom, resetZoom } = zoomSlice.actions;

export const zoomReducer: Reducer<ZoomState> = zoomSlice.reducer;
