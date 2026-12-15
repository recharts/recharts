import { PayloadAction, createSlice, Reducer } from '@reduxjs/toolkit';
import { castDraft } from './castDraft';

/**
 * This is the data that's coming through main chart `data` prop
 * Recharts is very flexible in what it accepts so the type is very flexible too.
 * This will typically be an object, and various components will provide various `dataKey`
 * that dictates how to pull data from that object.
 *
 * TL;DR: before dataKey
 *
 * @inline
 */
export type ChartData<DataPointType = unknown> = ReadonlyArray<DataPointType>;

/**
 * So this is the same unknown type as ChartData but this is after the dataKey has been applied.
 * We still don't know what the type is - that depends on what exactly it was before the dataKey application,
 * and the dataKey can return whatever anyway - but let's keep it separate as a form of documentation.
 *
 * TL;DR: ChartData after dataKey.
 */
export type AppliedChartData = ReadonlyArray<{ value: unknown }>;

/**
 * What the `chartData` slice of the store holds.
 */
export type ChartDataStoreState = {
  chartData: ChartData | undefined;
  /**
   * store a copy of chart data after it has been processed by each chart's specific
   * compute functions. TODO: add other charts besides Sankey
   */
  computedData: unknown | undefined;
};

/**
 * The chart data with the indexes of the data that a Brush selects. The indexes are not stored: they
 * come from the zoom viewport, see `selectChartDataWithIndexes`.
 */
export type ChartDataState = ChartDataStoreState & {
  /**
   * Using Brush, users can choose where they want to zoom in.
   * This is zero-based index of the starting data point.
   */
  dataStartIndex: number;
  /**
   * Using Brush, users can choose where they want to zoom in.
   * This is zero-based index of the last data point.
   */
  dataEndIndex: number;
};

export const initialChartDataState: ChartDataStoreState = {
  chartData: undefined,
  computedData: undefined,
};

/**
 * Brush start and end indexes address the chart-level data array. Their initial value is
 * `0` and `0`, which is also a valid selection of the first data item, so they can only be
 * applied when the chart has data of its own. Charts where every graphical item brings its
 * own data leave the indexes at the initial value, and slicing with them would cut every
 * item array down to its first entry.
 *
 * @param chartDataState the chart data slice state
 * @returns a `[startIndex, endIndex]` pair, inclusive on both ends
 */
export function getBrushSliceIndexes({
  chartData,
  dataStartIndex,
  dataEndIndex,
}: ChartDataState): [startIndex: number, endIndex: number] {
  if (chartData == null || chartData.length === 0) {
    return [0, Infinity];
  }
  return [dataStartIndex, dataEndIndex];
}

const chartDataSlice = createSlice({
  name: 'chartData',
  initialState: initialChartDataState,
  reducers: {
    setChartData(state, action: PayloadAction<ChartData | undefined>) {
      state.chartData = castDraft(action.payload);
    },
    setComputedData(state, action: PayloadAction<unknown | undefined>) {
      state.computedData = action.payload;
    },
  },
});

export const { setChartData, setComputedData } = chartDataSlice.actions;

export const chartDataReducer: Reducer<ChartDataStoreState> = chartDataSlice.reducer;
