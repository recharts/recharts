import { PayloadAction, createSlice, Reducer } from '@reduxjs/toolkit';
import { castDraft } from './castDraft';
import { BrushStartEndIndex } from '../context/brushUpdateContext';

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

export type ChartDataState = {
  chartData: ChartData | undefined;
  /**
   * store a copy of chart data after it has been processed by each chart's specific
   * compute functions. TODO: add other charts besides Sankey
   */
  computedData: unknown | undefined;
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

export const initialChartDataState: ChartDataState = {
  chartData: undefined,
  computedData: undefined,
  dataStartIndex: 0,
  dataEndIndex: 0,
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

type BrushStartEndIndexActionPayload = Partial<BrushStartEndIndex>;

const chartDataSlice = createSlice({
  name: 'chartData',
  initialState: initialChartDataState,
  reducers: {
    setChartData(state, action: PayloadAction<ChartData | undefined>) {
      // Only follow the end of the data when the brush end was already on the last data point.
      // Otherwise a brush range the user chose would snap to the end on every data update (streaming data).
      const wasEndOfDataSelected =
        state.chartData == null || state.chartData.length === 0 || state.dataEndIndex === state.chartData.length - 1;
      state.chartData = castDraft(action.payload);
      if (action.payload == null) {
        state.dataStartIndex = 0;
        state.dataEndIndex = 0;
        return;
      }
      if (action.payload.length > 0 && wasEndOfDataSelected) {
        state.dataEndIndex = action.payload.length - 1;
      }
      // Indexes from the previous data can point outside the new data.
      if (action.payload.length > 0) {
        const lastIndex = action.payload.length - 1;
        state.dataStartIndex = Math.min(Math.max(state.dataStartIndex, 0), lastIndex);
        state.dataEndIndex = Math.min(Math.max(state.dataEndIndex, 0), lastIndex);
      }
    },
    setComputedData(state, action: PayloadAction<unknown | undefined>) {
      state.computedData = action.payload;
    },
    setDataStartEndIndexes(state, action: PayloadAction<BrushStartEndIndexActionPayload>) {
      const { startIndex, endIndex } = action.payload;
      // Keep both indexes inside the data, so a brush range that is out of bounds cannot produce NaN positions.
      const lastIndex = state.chartData != null && state.chartData.length > 0 ? state.chartData.length - 1 : undefined;
      const clamp = (index: number): number => {
        if (lastIndex == null) {
          return index;
        }
        return Math.min(Math.max(index, 0), lastIndex);
      };
      if (startIndex != null) {
        state.dataStartIndex = clamp(startIndex);
      }
      if (endIndex != null) {
        state.dataEndIndex = clamp(endIndex);
      }
    },
  },
});

export const { setChartData, setDataStartEndIndexes, setComputedData } = chartDataSlice.actions;

export const chartDataReducer: Reducer<ChartDataState> = chartDataSlice.reducer;
