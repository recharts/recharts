import { createSelector } from 'reselect';
import type { RechartsRootState } from '../store';
import { AxisId, defaultAxisId } from '../cartesianAxisSlice';
import type { ChartData } from '../chartDataSlice';
import type { ValueAxisFit } from '../zoomSlice';
import { selectChartLayout } from '../../context/chartLayoutContext';
import {
  AllAxisSettings,
  selectAxisRangeWithReverse,
  selectAxisScale,
  selectBaseAxis,
  selectCategoricalViewport,
} from './axisSelectors';
import { ChartDataInRange, selectChartDataArray } from './dataSelectors';
import { getValueByDataKey } from '../../util/ChartUtils';
import { isNumber } from '../../util/DataUtils';
import { isFullViewport } from '../../util/zoom/viewport';
import {
  DataIndexRange,
  dataIndexesInViewport,
  DataPlacement,
  isPositionInViewport,
} from '../../util/zoom/dataIndexViewport';
import type { RechartsScale } from '../../util/scale/RechartsScale';

/*
 * The data visible in the zoom viewport of the categorical axis, as data indexes. A Brush selects
 * data by index, and its value axis fits the visible data, so only the Brush imports this module.
 */

/**
 * The categorical axis that the visible data is measured along, or `undefined` in a chart that cannot
 * zoom. A Brush does not name an axis, so this is the axis with the default id, like the axes use, or
 * the first one when the chart has only axes with other ids.
 */
type CategoricalZoomAxis = { axisType: 'xAxis' | 'yAxis'; axisId: AxisId };

const pickAxisId = (axes: Record<AxisId, { id: AxisId }>): AxisId =>
  (axes[defaultAxisId] ?? Object.values(axes)[0])?.id ?? defaultAxisId;

const selectCategoricalZoomAxis: (state: RechartsRootState) => CategoricalZoomAxis | undefined = createSelector(
  [
    selectChartLayout,
    (state: RechartsRootState) => state.cartesianAxis.xAxis,
    (state: RechartsRootState) => state.cartesianAxis.yAxis,
  ],
  (layout, xAxes, yAxes): CategoricalZoomAxis | undefined => {
    if (layout === 'horizontal') {
      return { axisType: 'xAxis', axisId: pickAxisId(xAxes) };
    }
    if (layout === 'vertical') {
      return { axisType: 'yAxis', axisId: pickAxisId(yAxes) };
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

/** Whether the axis starts at its right or bottom end: a reversed x axis, or a number y axis that is not reversed. */
const selectIsCategoricalZoomAxisFlipped = (state: RechartsRootState): boolean => {
  const axis = selectCategoricalZoomAxis(state);
  const range = axis == null ? undefined : selectAxisRangeWithReverse(state, axis.axisType, axis.axisId, false);
  return range != null && range[0] > range[1];
};

/** Positions are fractions of the axis; this is far below a pixel and far above rounding errors. */
const POSITION_TOLERANCE = 1e-9;

/**
 * The positions come from the zoomed scale, so each zoom step can change their last bits. Only a
 * difference larger than rounding means that the data moved. Two gaps (`NaN`) are equal.
 */
function isSamePlacement(a: DataPlacement | undefined, b: DataPlacement | undefined): boolean {
  if (a === b) {
    return true;
  }
  if (a?.kind === 'bands' && b?.kind === 'bands') {
    return a.count === b.count;
  }
  if (a?.kind !== 'points' || b?.kind !== 'points' || a.positions.length !== b.positions.length) {
    return false;
  }
  return a.positions.every((position, index) => {
    const other = b.positions[index] ?? NaN;
    return Number.isNaN(position) ? Number.isNaN(other) : Math.abs(position - other) <= POSITION_TOLERANCE;
  });
}

/**
 * Where the chart data is along the categorical axis, for translating between data indexes and the
 * viewport. Points on a number axis are where their values are; data on a category axis is evenly
 * spaced, in bands when the axis has them. Returns the same object until the data points move.
 */
export const selectDataPlacement: (state: RechartsRootState) => DataPlacement | undefined = createSelector(
  [
    selectChartDataArray,
    selectCategoricalZoomAxisSettings,
    selectCategoricalZoomAxisScale,
    selectIsCategoricalZoomAxisFlipped,
  ],
  (data, axis, scale, isFlipped): DataPlacement | undefined => {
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
        if (!isNumber(pixel)) {
          return NaN;
        }
        // The range of a scale always runs up in pixels, but the viewport follows the axis.
        const position = (pixel - rangeStart) / span;
        return isFlipped ? 1 - position : position;
      });
      return { kind: 'points', positions };
    }
    if ((scale.bandwidth?.() ?? 0) > 0) {
      return { kind: 'bands', count: data.length };
    }
    return { kind: 'points', positions: data.map((_, index) => (data.length > 1 ? index / (data.length - 1) : 0.5)) };
  },
  { memoizeOptions: { resultEqualityCheck: isSamePlacement } },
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
  [selectChartDataArray, selectZoomedDataIndexes, selectDataPlacement, selectCategoricalViewport],
  (data, { startIndex, endIndex }, placement, viewport): ChartData => {
    const dataInRange = data.slice(startIndex, endIndex + 1);
    // One data point is there also when none is inside of the viewport: then it is the nearest one.
    if (placement?.kind !== 'points' || startIndex === endIndex) {
      return dataInRange;
    }
    // When the data is not sorted along the axis, points outside of the viewport can be between visible ones.
    return dataInRange.filter((_, index) => isPositionInViewport(placement.positions[startIndex + index], viewport));
  },
  {
    // Most steps of a pan or a zoom show the same data points, and then the value axis stays as it is.
    memoizeOptions: {
      resultEqualityCheck: (a: ChartData, b: ChartData) =>
        a.length === b.length && a.every((entry, index) => entry === b[index]),
    },
  },
);

/**
 * Makes the value axis fit the data visible in the zoom viewport. A Brush registers it.
 */
export const valueAxisFit: ValueAxisFit = {
  selectDataInRange: selectChartDataInVisibleRange,
  selectDataArray: selectChartDataArrayInVisibleRange,
};
