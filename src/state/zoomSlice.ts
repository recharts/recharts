import { createSlice, PayloadAction, Reducer } from '@reduxjs/toolkit';
import type { ZoomGestureSettings } from '../chart/zoom/zoomGestureSettings';
import { AxisViewport, FULL_VIEWPORT, ZoomViewport } from '../util/zoom/viewport';

/**
 * The two spatial dimensions a cartesian chart can be zoomed along.
 * `x` is shared by every horizontal axis, `y` by every vertical axis.
 *
 * @experimental
 * @public
 */
export type ZoomDimension = 'x' | 'y';

/**
 * Which dimensions a zoom interaction acts on. Pass one dimension or a list.
 * Handle returned dimensions without assuming the set of axis types is exhaustive.
 *
 * @experimental
 * @public
 */
export type ZoomAxis = ZoomDimension | ReadonlyArray<ZoomDimension>;

/**
 * The zoom viewport of a cartesian chart: a normalized {@link AxisViewport} per dimension.
 * The full viewport on both dimensions means the chart is not zoomed.
 */
export type ZoomState = Required<ZoomViewport>;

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
 * The zoom state of a chart.
 *
 * Every chart has this slice, so it holds only state and its setters only assign. Deciding what to
 * store (clamping a viewport, applying `maxZoom`, skipping a change equal to the stored value) is the
 * job of the code that writes it: `ZoomAndPan`, `useZoom` and the `syncId` receiver. That keeps the
 * zoom maths out of charts that never zoom.
 *
 * Until something writes to it, the viewport is full on both dimensions and every selector derived
 * from it sees "not zoomed".
 */
export type ZoomSliceState = {
  viewport: ZoomState;
  /**
   * The settings of the installed zoom gestures, registered by the gestures themselves and keyed by
   * the id of the registering component, in the order they were registered. Read them merged, with
   * `selectZoomGestureSettings`.
   */
  gestures: Record<string, ZoomGestureRegistration>;
};

const initialState: ZoomSliceState = {
  viewport: {
    x: FULL_VIEWPORT,
    y: FULL_VIEWPORT,
  },
  gestures: {},
};

/**
 * The type of {@link setZoomGestureRegistration}: unlike the slice's own action creator, it only
 * accepts the settings of the gesture `kind` names.
 */
type SetZoomGestureRegistration = <Kind extends ZoomGestureKind>(
  registration: ZoomGestureRegistration<Kind>,
) => PayloadAction<ZoomGestureRegistration>;

const zoomSlice = createSlice({
  name: 'zoom',
  initialState,
  reducers: {
    /** Replaces the viewport of one dimension. */
    setAxisViewport(
      state: ZoomSliceState,
      action: PayloadAction<{ dimension: ZoomDimension; viewport: AxisViewport }>,
    ) {
      state.viewport[action.payload.dimension] = action.payload.viewport;
    },
    /** Replaces the viewport of both dimensions. */
    setZoom(state: ZoomSliceState, action: PayloadAction<ZoomState>) {
      state.viewport = action.payload;
    },
    /** Adds the registration, or replaces the one with the same id. */
    setZoomGestureRegistration(state: ZoomSliceState, action: PayloadAction<ZoomGestureRegistration>) {
      state.gestures[action.payload.id] = action.payload;
    },
    /** Removes the registration with this id. */
    removeZoomGestureRegistration(state: ZoomSliceState, action: PayloadAction<string>) {
      delete state.gestures[action.payload];
    },
  },
});

export const {
  setAxisViewport,
  setZoom,
  removeZoomGestureRegistration,
  setZoomGestureRegistration: setAnyZoomGestureRegistration,
} = zoomSlice.actions;
export const setZoomGestureRegistration: SetZoomGestureRegistration = setAnyZoomGestureRegistration;

export const zoomReducer: Reducer<ZoomSliceState> = zoomSlice.reducer;
