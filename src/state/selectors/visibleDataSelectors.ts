import { createSelector } from 'reselect';
import type { RechartsRootState } from '../store';
import { AxisId, defaultAxisId } from '../cartesianAxisSlice';
import type { ValueAxisFit } from '../zoomSlice';
import { selectChartLayout } from '../../context/chartLayoutContext';
import {
  AllAxisSettings,
  selectAxisDomain,
  selectAxisRangeWithReverse,
  selectAxisScale,
  selectBaseAxis,
  selectCategoricalViewport,
} from './axisSelectors';
import { selectChartDataArray } from './dataSelectors';
import { getValueByDataKey } from '../../util/ChartUtils';
import type { CategoricalDomain, NumberDomain } from '../../util/types';
import { isNumber } from '../../util/DataUtils';
import { isFullViewport } from '../../util/zoom/viewport';
import {
  DataIndexRange,
  dataIndexesInViewport,
  DataPlacement,
  isDataIndexInViewport,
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

const selectCategoricalZoomAxis: (state: RechartsRootState) => CategoricalZoomAxis | undefined =
  /* @__PURE__ */ createSelector(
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

const selectCategoricalZoomAxisDomain = (state: RechartsRootState): NumberDomain | CategoricalDomain | undefined => {
  const axis = selectCategoricalZoomAxis(state);
  return axis == null ? undefined : selectAxisDomain(state, axis.axisType, axis.axisId, false);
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
    return a.count === b.count && a.bandOfIndex === b.bandOfIndex;
  }
  if (a?.kind !== 'points' || b?.kind !== 'points' || a.positions.length !== b.positions.length) {
    return false;
  }
  return a.positions.every((position, index) => {
    const other = b.positions[index] ?? NaN;
    return Number.isNaN(position) ? Number.isNaN(other) : Math.abs(position - other) <= POSITION_TOLERANCE;
  });
}

const toCategoryKey = (value: unknown): unknown => (value instanceof Date ? value.getTime() : value);

/**
 * With `allowDuplicatedCategory={false}`, the data points with the same category share one place on the axis.
 * Finds the place of each data point, or `undefined` when each has its own, in the order of the data.
 */
const selectSharedCategories: (
  state: RechartsRootState,
) => { count: number; categoryOfIndex: ReadonlyArray<number> } | undefined = /* @__PURE__ */ createSelector(
  [selectChartDataArray, selectCategoricalZoomAxisSettings, selectCategoricalZoomAxisDomain],
  (data, axis, domain) => {
    if (axis?.type !== 'category' || axis.dataKey == null || axis.allowDuplicatedCategory || domain == null) {
      return undefined;
    }
    const places = new Map<unknown, number>();
    domain.forEach((category: unknown) => {
      const key = toCategoryKey(category);
      if (!places.has(key)) {
        places.set(key, places.size);
      }
    });
    return {
      count: places.size,
      categoryOfIndex: data.map(entry => places.get(toCategoryKey(getValueByDataKey(entry, axis.dataKey))) ?? NaN),
    };
  },
);

/**
 * Where the chart data is along the categorical axis, for translating between data indexes and the
 * viewport. Points on a number axis are where their values are; data on a category axis is evenly
 * spaced, in bands when the axis has them. Returns the same object until the data points move.
 */
export const selectDataPlacement: (state: RechartsRootState) => DataPlacement | undefined =
  /* @__PURE__ */ createSelector(
    [
      selectChartDataArray,
      selectCategoricalZoomAxisSettings,
      selectCategoricalZoomAxisScale,
      selectIsCategoricalZoomAxisFlipped,
      selectSharedCategories,
    ],
    (data, axis, scale, isFlipped, sharedCategories): DataPlacement | undefined => {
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
        return sharedCategories == null
          ? { kind: 'bands', count: data.length }
          : { kind: 'bands', count: sharedCategories.count, bandOfIndex: sharedCategories.categoryOfIndex };
      }
      if (sharedCategories != null) {
        const { count, categoryOfIndex } = sharedCategories;
        return {
          kind: 'points',
          positions: categoryOfIndex.map(category => (count > 1 ? category / (count - 1) : category + 0.5)),
        };
      }
      return { kind: 'points', positions: data.map((_, index) => (data.length > 1 ? index / (data.length - 1) : 0.5)) };
    },
    { memoizeOptions: { resultEqualityCheck: isSamePlacement } },
  );

const selectFullDataIndexes: (state: RechartsRootState) => DataIndexRange = /* @__PURE__ */ createSelector(
  [selectChartDataArray],
  (data): DataIndexRange => ({ startIndex: 0, endIndex: Math.max(data.length - 1, 0) }),
);

const selectZoomedDataIndexes: (state: RechartsRootState) => DataIndexRange = /* @__PURE__ */ createSelector(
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

const selectVisibleIndexes: (state: RechartsRootState) => ReadonlyArray<number> = /* @__PURE__ */ createSelector(
  [selectChartDataArray, selectZoomedDataIndexes, selectDataPlacement, selectCategoricalViewport],
  (data, { startIndex, endIndex }, placement, viewport): ReadonlyArray<number> => {
    if (data.length === 0) {
      return [];
    }
    const indexes = Array.from({ length: endIndex - startIndex + 1 }, (_, offset) => startIndex + offset);
    // One data point is there also when none is inside of the viewport: then it is the nearest one.
    if (placement == null || startIndex === endIndex) {
      return indexes;
    }
    // When the data is not sorted along the axis, points outside of the viewport can be between visible ones.
    return indexes.filter(index => isDataIndexInViewport(placement, index, viewport));
  },
  {
    // Most steps of a pan or a zoom show the same data points, and then the value axis stays as it is.
    memoizeOptions: {
      resultEqualityCheck: (a: ReadonlyArray<number>, b: ReadonlyArray<number>) =>
        a.length === b.length && a.every((index, position) => index === b[position]),
    },
  },
);

/**
 * Makes the value axis fit the data visible in the zoom viewport. A Brush registers it.
 */
export const valueAxisFit: ValueAxisFit = { selectVisibleIndexes };
