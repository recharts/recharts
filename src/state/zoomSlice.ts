import { createSlice, PayloadAction, Reducer } from '@reduxjs/toolkit';
import { castDraft } from './castDraft';
import type { ZoomGestureSettings } from '../chart/zoom/zoomGestureSettings';
import { AxisViewport, FULL_VIEWPORT, ZoomViewport } from '../util/zoom/viewport';
import type { RechartsRootState } from './store';
import type { AxisId } from './cartesianAxisSlice';
import type { ChartData } from './chartDataSlice';
import type { ZoomAnimation } from '../animation/zoomAnimationRegistry';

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
 * Selects the chart data that is visible in the viewport of the categorical axis, for the value axis
 * to fit. A `Brush` registers it, so that only charts with a Brush bundle the code, and the zoom
 * synchronisation hands it to the charts with the same `syncId`.
 */
export type ValueAxisFit = {
  /** The indexes of the visible data points, in ascending order. Not always a range: the data may not be sorted. */
  readonly selectVisibleIndexes: (state: RechartsRootState) => ReadonlyArray<number>;
  /** The category axis supplying the Brush steps, when they come from the series. */
  readonly selectSeriesAxisId: (state: RechartsRootState) => AxisId | undefined;
};

/** Steps on the main axis. A tick with no data at it can leave a gap between two steps. */
export type BrushSteps = {
  data: ChartData;
  categories?: { count: number; categoryOfIndex: ReadonlyArray<number> };
};

/** What a `Brush` needs to know about a `ZoomAndPan` in the same chart. */
export type ZoomControl = {
  /** How far the Brush may zoom in, as a zoom factor. */
  maxZoom: number;
  /** The axes whose data and direction the Brush follows. */
  xAxisId: AxisId;
  yAxisId: AxisId;
  /** With no chart rows, a Brush can step through the values of this control's axis. */
  selectBrushSteps: (state: RechartsRootState, axisType: 'xAxis' | 'yAxis', axisId: AxisId) => BrushSteps | undefined;
};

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
   * `selectZoomGestureSettings` in `chart/zoom/zoomGestureSelectors.ts`.
   */
  gestures: Record<string, ZoomGestureRegistration>;
  /**
   * The `ZoomAndPan` components in the chart by their id, in the order they mounted. While there is one,
   * the value axis keeps the domain of all the data when the chart is zoomed. Without one, the chart zooms
   * the way a `Brush` always has: the value axis fits the data that is visible.
   */
  controls: Record<string, ZoomControl>;
  /**
   * How the value axis fits the visible data, or `null` when it keeps the domain of all the data.
   * Code, not data: it is registered once and stays.
   */
  valueAxisFit: ValueAxisFit | null;
  /**
   * How the series animate through zoom, or `null` when they animate every zoom change. Code like
   * `valueAxisFit`: the zoom controls register it, see `useRegisterZoomAnimation`.
   */
  animation: ZoomAnimation | null;
};

const initialState: ZoomSliceState = {
  viewport: {
    x: FULL_VIEWPORT,
    y: FULL_VIEWPORT,
  },
  gestures: {},
  controls: {},
  valueAxisFit: null,
  animation: null,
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
    /** Adds the control, or replaces the one with the same id, which keeps its place. */
    setZoomControl(state: ZoomSliceState, action: PayloadAction<{ id: string; control: ZoomControl }>) {
      state.controls[action.payload.id] = action.payload.control;
    },
    /** Removes the control with this id. */
    removeZoomControl(state: ZoomSliceState, action: PayloadAction<string>) {
      delete state.controls[action.payload];
    },
    setValueAxisFit(state: ZoomSliceState, action: PayloadAction<ValueAxisFit>) {
      state.valueAxisFit = castDraft(action.payload);
    },
    setZoomAnimation(state: ZoomSliceState, action: PayloadAction<ZoomAnimation>) {
      state.animation = castDraft(action.payload);
    },
  },
});

export const {
  setAxisViewport,
  setZoom,
  removeZoomGestureRegistration,
  setZoomControl,
  removeZoomControl,
  setValueAxisFit,
  setZoomAnimation,
  setZoomGestureRegistration: setAnyZoomGestureRegistration,
} = zoomSlice.actions;
export const setZoomGestureRegistration: SetZoomGestureRegistration = setAnyZoomGestureRegistration;

export const zoomReducer: Reducer<ZoomSliceState> = zoomSlice.reducer;
