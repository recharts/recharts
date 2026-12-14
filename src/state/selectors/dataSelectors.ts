import { createSelector } from 'reselect';
import { RechartsRootState } from '../store';
import { ChartData, ChartDataState } from '../chartDataSlice';

/*
 * Zoom never slices the data: a chart, its Brush panorama, its tooltip and its legend all see every
 * data point, and the zoom viewport decides which part of it is visible. Only the domain of a value
 * axis can follow the visible part, see `selectChartDataInAxisDomain`.
 */

/**
 * @param state RechartsRootState
 * @returns data defined on the chart root element, such as BarChart or ScatterChart
 */
export const selectChartDataState = (state: RechartsRootState): ChartDataState => state.chartData;

const emptyChartData: ChartData = [];

/**
 * Returns the chart-level data, or an empty array when the chart has none. Memoized by the data
 * reference, so a spurious change elsewhere in the chart data state does not reach downstream selectors.
 */
export const selectChartDataArray: (state: RechartsRootState) => ChartData = createSelector(
  [(state: RechartsRootState): ChartData | undefined => state.chartData.chartData],
  (chartData: ChartData | undefined): ChartData => chartData ?? emptyChartData,
);

/**
 * The chart-level data with the range of indexes that an axis domain covers, inclusive on both ends.
 * The end can be `Infinity`, which means "until the end of the data".
 */
export type ChartDataInRange = {
  chartData: ChartData | undefined;
  dataStartIndex: number;
  dataEndIndex: number;
};

/**
 * The chart-level data with the full range of indexes.
 */
export const selectChartDataInFullRange: (state: RechartsRootState) => ChartDataInRange = createSelector(
  [(state: RechartsRootState): ChartData | undefined => state.chartData.chartData],
  (chartData: ChartData | undefined): ChartDataInRange => ({ chartData, dataStartIndex: 0, dataEndIndex: Infinity }),
);
