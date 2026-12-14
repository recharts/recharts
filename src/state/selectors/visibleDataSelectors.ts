import { createSelector } from 'reselect';
import type { RechartsRootState } from '../store';
import { AxisId, defaultAxisId } from '../cartesianAxisSlice';
import type { ChartData } from '../chartDataSlice';
import type { ValueAxisFit } from '../zoomSlice';
import { selectChartLayout } from '../../context/chartLayoutContext';
import { AllAxisSettings, selectAxisScale, selectBaseAxis, selectCategoricalViewport } from './axisSelectors';
import { ChartDataInRange, selectChartDataArray } from './dataSelectors';
import { getValueByDataKey } from '../../util/ChartUtils';
import { isNumber } from '../../util/DataUtils';
import { isFullViewport } from '../../util/zoom/viewport';
import { DataIndexRange, dataIndexesInViewport, DataPlacement } from '../../util/zoom/dataIndexViewport';
import type { RechartsScale } from '../../util/scale/RechartsScale';

/*
 * The data visible in the zoom viewport of the categorical axis, as data indexes. A Brush selects
 * data by index, and its value axis fits the visible data, so only the Brush imports this module.
 */

/**
 * The categorical axis that the visible data is measured along, or `undefined` in a chart that cannot
 * zoom. A Brush does not name an axis, so this is the axis with the default id, like the axes use.
 */
type CategoricalZoomAxis = { axisType: 'xAxis' | 'yAxis'; axisId: AxisId };

const selectCategoricalZoomAxis: (state: RechartsRootState) => CategoricalZoomAxis | undefined = createSelector(
  [selectChartLayout],
  (layout): CategoricalZoomAxis | undefined => {
    if (layout === 'horizontal') {
      return { axisType: 'xAxis', axisId: defaultAxisId };
    }
    if (layout === 'vertical') {
      return { axisType: 'yAxis', axisId: defaultAxisId };
    }
    return undefined;
  },
);

const selectCategoricalZoomAxisSettings = (state: RechartsRootState): AllAxisSettings | undefined => {
  const axis = selectCategoricalZoomAxis(state);
  return axis == null ? undefined : selectBaseAxis(state, axis.axisType, axis.axisId);
};

const selectCategoricalZoomAxisScale = (state: RechartsRootState): RechartsScale | undefined => {
  const axis = selectCategoricalZoomAxis(state);
  return axis == null ? undefined : selectAxisScale(state, axis.axisType, axis.axisId, false);
};

/**
 * Where the chart data is along the categorical axis, for translating between data indexes and the
 * viewport. Points on a number axis are where their values are; data on a category axis is evenly
 * spaced, in bands when the axis has them.
 */
export const selectDataPlacement: (state: RechartsRootState) => DataPlacement | undefined = createSelector(
  [selectChartDataArray, selectCategoricalZoomAxisSettings, selectCategoricalZoomAxisScale],
  (data, axis, scale): DataPlacement | undefined => {
    if (axis == null || scale == null) {
      return undefined;
    }
    if (axis.type === 'number' && axis.dataKey != null) {
      const [rangeStart = 0, rangeEnd = 0] = scale.range();
      const span = rangeEnd - rangeStart;
      // The scale is zoomed, but its range is the whole axis stretched, so these fractions do not change with zoom.
      const positions = Array.from(data, entry => {
        const value = getValueByDataKey(entry, axis.dataKey);
        const pixel = value == null || span === 0 ? undefined : scale.map(value);
        return isNumber(pixel) ? (pixel - rangeStart) / span : NaN;
      });
      return { kind: 'points', positions };
    }
    if ((scale.bandwidth?.() ?? 0) > 0) {
      return { kind: 'bands', count: data.length };
    }
    return { kind: 'points', positions: data.map((_, index) => (data.length > 1 ? index / (data.length - 1) : 0.5)) };
  },
);

const selectFullDataIndexes: (state: RechartsRootState) => DataIndexRange = createSelector(
  [selectChartDataArray],
  (data): DataIndexRange => ({ startIndex: 0, endIndex: Math.max(data.length - 1, 0) }),
);

const selectZoomedDataIndexes: (state: RechartsRootState) => DataIndexRange = createSelector(
  [selectDataPlacement, selectCategoricalViewport, selectFullDataIndexes],
  (placement, viewport, fullDataIndexes): DataIndexRange =>
    placement == null ? fullDataIndexes : dataIndexesInViewport(placement, viewport),
  {
    memoizeOptions: {
      resultEqualityCheck: (a: DataIndexRange, b: DataIndexRange) =>
        a.startIndex === b.startIndex && a.endIndex === b.endIndex,
    },
  },
);

/**
 * The indexes of the first and the last data point visible in the viewport of the categorical axis:
 * what a Brush selects. All the data when the chart is not zoomed.
 */
export function selectVisibleDataIndexes(state: RechartsRootState): DataIndexRange {
  if (isFullViewport(selectCategoricalViewport(state))) {
    return selectFullDataIndexes(state);
  }
  return selectZoomedDataIndexes(state);
}

const selectChartDataInVisibleRange: (state: RechartsRootState) => ChartDataInRange = createSelector(
  [(state: RechartsRootState) => state.chartData.chartData, selectZoomedDataIndexes],
  (chartData, { startIndex, endIndex }): ChartDataInRange => ({
    chartData,
    dataStartIndex: startIndex,
    dataEndIndex: endIndex,
  }),
);

const selectChartDataArrayInVisibleRange: (state: RechartsRootState) => ChartData = createSelector(
  [selectChartDataInVisibleRange],
  ({ chartData = [], dataStartIndex, dataEndIndex }): ChartData => chartData.slice(dataStartIndex, dataEndIndex + 1),
);

/**
 * Makes the value axis fit the data visible in the zoom viewport. A Brush registers it.
 */
export const valueAxisFit: ValueAxisFit = {
  selectDataInRange: selectChartDataInVisibleRange,
  selectDataArray: selectChartDataArrayInVisibleRange,
};
