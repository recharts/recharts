import { createSlice, PayloadAction, Reducer } from '@reduxjs/toolkit';
import type { ZoomGestureSettings } from '../chart/zoom/zoomGestureSettings';
import { AxisViewport, FULL_VIEWPORT, ZoomViewport } from '../util/zoom/viewport';
import { dataIndexesOfViewport, viewportOfDataIndexes } from '../util/dataSlicing';
import type { BrushStartEndIndex } from '../context/brushUpdateContext';
import { setChartData } from './chartDataSlice';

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
  /**
   * The dimension whose viewport slices the chart data, or `null` when the viewport stretches the
   * axes instead. A Brush without `ZoomAndPan` slices the data: the chart then renders only the
   * selected data points, and the value axis fits them. The viewport of that dimension is then a
   * selection of data indexes, see `dataIndexesOfViewport`.
   */
  slicedDimension: ZoomDimension | null;
  /** The length of the chart data, for turning data indexes into a viewport and back. */
  dataLength: number;
};

const initialState: ZoomSliceState = {
  viewport: {
    x: FULL_VIEWPORT,
    y: FULL_VIEWPORT,
  },
  gestures: {},
  slicedDimension: null,
  dataLength: 0,
};

type SliceDataPayload = Partial<BrushStartEndIndex> & {
  /**
   * The dimension to slice when the chart does not slice its data yet: the categorical axis, `x` in a
   * horizontal chart and `y` in a vertical one.
   */
  dimension: ZoomDimension;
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
    /** Makes the viewport of this dimension slice the chart data, or stops slicing with `null`. */
    setSlicedDimension(state: ZoomSliceState, action: PayloadAction<ZoomDimension | null>) {
      state.slicedDimension = action.payload;
    },
    /**
     * Slices the chart data from `startIndex` to `endIndex`, inclusive, by setting the viewport of the
     * sliced dimension. An index that is left out keeps its current value; indexes outside the data
     * are clamped into it.
     */
    setDataStartEndIndexes(state: ZoomSliceState, action: PayloadAction<SliceDataPayload>) {
      const { startIndex, endIndex, dimension } = action.payload;
      state.slicedDimension ??= dimension;
      const sliced = state.slicedDimension;
      const current = dataIndexesOfViewport(state.viewport[sliced], state.dataLength);
      const next = viewportOfDataIndexes(
        { startIndex: startIndex ?? current.startIndex, endIndex: endIndex ?? current.endIndex },
        state.dataLength,
      );
      // Keep the stored viewport when it already selects these data points, so selectors see no change.
      const selected = dataIndexesOfViewport(next, state.dataLength);
      if (selected.startIndex !== current.startIndex || selected.endIndex !== current.endIndex) {
        state.viewport[sliced] = next;
      }
    },
  },
  extraReducers: builder => {
    builder.addCase(setChartData, (state, action) => {
      const dataLength = action.payload?.length ?? 0;
      const sliced = state.slicedDimension;
      if (sliced != null) {
        // New data keeps the start of the selection and extends it to the last data point.
        const { startIndex } = dataIndexesOfViewport(state.viewport[sliced], state.dataLength);
        state.viewport[sliced] =
          action.payload == null
            ? FULL_VIEWPORT
            : viewportOfDataIndexes({ startIndex, endIndex: dataLength - 1 }, dataLength);
      }
      state.dataLength = dataLength;
    });
  },
});

export const {
  setAxisViewport,
  setZoom,
  removeZoomGestureRegistration,
  setSlicedDimension,
  setDataStartEndIndexes,
  setZoomGestureRegistration: setAnyZoomGestureRegistration,
} = zoomSlice.actions;
export const setZoomGestureRegistration: SetZoomGestureRegistration = setAnyZoomGestureRegistration;

export const zoomReducer: Reducer<ZoomSliceState> = zoomSlice.reducer;
