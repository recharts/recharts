import { createSelector } from 'reselect';
import { RechartsRootState } from '../store';
import { ChartData, ChartDataState } from '../chartDataSlice';

/*
 * Zoom never slices the data: a chart, its Brush panorama, its tooltip and its legend all see every
 * data point, and the zoom viewport decides which part of it is visible. Only the domain of a value
 * axis can follow the visible part, see `selectDataIndexesInAxisDomain`.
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
export const selectChartDataArray: (state: RechartsRootState) => ChartData = /* @__PURE__ */ createSelector(
  [(state: RechartsRootState): ChartData | undefined => state.chartData.chartData],
  (chartData: ChartData | undefined): ChartData => chartData ?? emptyChartData,
);
