import { createSelector } from 'reselect';
import type { RechartsRootState } from '../store';
import { AxisId, defaultAxisId } from '../cartesianAxisSlice';
import type { BrushSteps, ValueAxisFit, ZoomControl } from '../zoomSlice';
import { selectChartLayout } from '../../context/chartLayoutContext';
import {
  AllAxisSettings,
  selectAxisDomain,
  selectAxisRangeWithReverse,
  selectAxisScale,
  selectBaseAxis,
  selectCategoricalViewport,
  toCategoryKey,
} from './axisSelectors';
import { selectChartDataArray } from './dataSelectors';
import { getValueByDataKey } from '../../util/ChartUtils';
import type { CategoricalDomain, NumberDomain } from '../../util/types';
import { isNumber } from '../../util/DataUtils';
import { isFullViewport } from '../../util/zoom/viewport';
import { MIN_VIEWPORT_WIDTH } from '../../util/zoom/viewportMath';
import {
  DataIndexRange,
  dataIndexesInViewport,
  DataPlacement,
  isDataIndexInViewport,
  narrowestDataWidth,
} from '../../util/zoom/dataIndexViewport';
import type { RechartsScale } from '../../util/scale/RechartsScale';

/*
 * The data visible in the zoom viewport of the categorical axis, as data indexes. A Brush selects
 * data by index, and its value axis fits the visible data, so only the Brush imports this module.
 */

/** The `ZoomAndPan` that the Brush follows, or `undefined` when the chart has none. The one mounted last wins. */
export const selectActiveZoomControl = (state: RechartsRootState): ZoomControl | undefined =>
  Object.values(state.zoom.controls).pop();

/**
 * The categorical axis that the visible data is measured along, or `undefined` in a chart that cannot
 * zoom. A Brush does not name an axis, so this is the axis that `ZoomAndPan` names, then the axis with the
 * default id, like the axes use, and then the first one.
 */
type CategoricalZoomAxis = { axisType: 'xAxis' | 'yAxis'; axisId: AxisId };

const pickAxisId = (axes: Record<AxisId, { id: AxisId }>, controlAxisId: AxisId = defaultAxisId): AxisId =>
  (axes[controlAxisId] ?? axes[defaultAxisId] ?? Object.values(axes)[0])?.id ?? defaultAxisId;

const selectCategoricalZoomAxis: (state: RechartsRootState) => CategoricalZoomAxis | undefined = createSelector(
  [
    selectChartLayout,
    (state: RechartsRootState) => state.cartesianAxis.xAxis,
    (state: RechartsRootState) => state.cartesianAxis.yAxis,
    selectActiveZoomControl,
  ],
  (layout, xAxes, yAxes, control): CategoricalZoomAxis | undefined => {
    if (layout === 'horizontal') {
      return { axisType: 'xAxis', axisId: pickAxisId(xAxes, control?.xAxisId) };
    }
    if (layout === 'vertical') {
      return { axisType: 'yAxis', axisId: pickAxisId(yAxes, control?.yAxisId) };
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

/** Keep the existing row indexes whenever the chart supplies data, including mixed charts. */
function selectBrushSteps(state: RechartsRootState): BrushSteps | undefined {
  if (selectChartDataArray(state).length > 0) {
    return undefined;
  }
  const axis = selectCategoricalZoomAxis(state);
  return axis == null ? undefined : selectActiveZoomControl(state)?.selectBrushSteps(state, axis.axisType, axis.axisId);
}

export type BrushData = BrushSteps & { isAxisData: boolean };

export const selectBrushData: (state: RechartsRootState) => BrushData = createSelector(
  [selectChartDataArray, selectBrushSteps],
  (rows, steps) => ({ data: steps?.data ?? rows, isAxisData: steps != null, categories: steps?.categories }),
);

/** Whether the axis starts at its right or bottom end: a reversed x axis, or a number y axis that is not reversed. */
const selectIsCategoricalZoomAxisFlipped = (state: RechartsRootState): boolean => {
  const axis = selectCategoricalZoomAxis(state);
  const range = axis == null ? undefined : selectAxisRangeWithReverse(state, axis.axisType, axis.axisId, false);
  return range != null && range[0] > range[1];
};

/**
 * Whether the start of the axis is at the right end of the Brush. A Brush in a horizontal chart mirrors
 * the x axis. In a vertical chart it is not parallel to the axis, and always starts at its left end.
 */
export const selectIsBrushFlipped = (state: RechartsRootState): boolean =>
  selectChartLayout(state) === 'horizontal' && selectIsCategoricalZoomAxisFlipped(state);

/** Positions are fractions of the axis; this is far below a pixel and far above rounding errors. */
const POSITION_TOLERANCE = 1e-9;

const isSameNumbers = (a: ReadonlyArray<number> | undefined, b: ReadonlyArray<number> | undefined): boolean =>
  a === b ||
  (a != null &&
    a.length === b?.length &&
    // `findIndex` visits the holes of a sparse array, and `every` skips them.
    a.findIndex((maybeValue: number | undefined, index) => {
      const value = maybeValue ?? NaN;
      const other = b[index] ?? NaN;
      return Number.isNaN(value) ? !Number.isNaN(other) : !(Math.abs(value - other) <= POSITION_TOLERANCE);
    }) === -1);

/**
 * Whether the data points are in the same places. The positions come from the zoomed scale, so each zoom
 * step can change their last bits. Only a difference larger than rounding means that the data moved. Two
 * gaps (`NaN`) are equal.
 */
export function isSamePlacement(a: DataPlacement | undefined, b: DataPlacement | undefined): boolean {
  if (a === b) {
    return true;
  }
  if (a?.kind === 'bands' && b?.kind === 'bands') {
    return Math.abs(a.count - b.count) <= POSITION_TOLERANCE && isSameNumbers(a.bandOfIndex, b.bandOfIndex);
  }
  return a?.kind === 'points' && b?.kind === 'points' && isSameNumbers(a.positions, b.positions);
}

/**
 * With `allowDuplicatedCategory={false}`, the data points with the same category share one place on the axis.
 * Finds the place of each data point, or `undefined` when each has its own, in the order of the data.
 */
const selectSharedCategories: (
  state: RechartsRootState,
) => { count: number; categoryOfIndex: ReadonlyArray<number> } | undefined = createSelector(
  [selectChartDataArray, selectCategoricalZoomAxisSettings, selectCategoricalZoomAxisDomain],
  (data, axis, domain) => {
    if (
      data.length === 0 ||
      axis?.type !== 'category' ||
      axis.dataKey == null ||
      axis.allowDuplicatedCategory ||
      domain == null
    ) {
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
 * viewport. Series steps on an explicit scale follow its positions, including padding and alignment.
 * Returns the same object until the data points move.
 */
export const selectDataPlacement: (state: RechartsRootState) => DataPlacement | undefined = createSelector(
  [
    selectBrushData,
    selectCategoricalZoomAxisSettings,
    selectCategoricalZoomAxisScale,
    selectIsCategoricalZoomAxisFlipped,
    selectSharedCategories,
  ],
  ({ data, isAxisData, categories }, axis, scale, isFlipped, chartCategories): DataPlacement | undefined => {
    if (axis == null || scale == null) {
      return undefined;
    }
    // Built-in point and band scales have no inner or outer padding. Keep their ordinal
    // mapping, including the serial ticks of an automatic scale with duplicate labels.
    const useSeriesScale = isAxisData && (typeof axis.scale === 'function' || scale.bandwidth == null);
    if (axis.type === 'number' ? axis.dataKey != null : useSeriesScale) {
      const [rangeStart = 0, rangeEnd = 0] = scale.range();
      const span = rangeEnd - rangeStart;
      // Point scales have a bandwidth of zero. A positive bandwidth gives the extent
      // of a category, excluding the gaps on either side.
      const width = axis.type === 'category' ? (scale.bandwidth?.() ?? 0) : 0;
      const unit = width || span;
      const positions = Array.from(data, entry => {
        const value = isAxisData ? entry : getValueByDataKey(entry, axis.dataKey);
        const pixel = value == null || span === 0 ? undefined : scale.map(value);
        if (!isNumber(pixel)) {
          return NaN;
        }
        // scale.map returns the lower pixel of a band, even on a reversed axis.
        const start = isFlipped ? rangeEnd - pixel - width : pixel - rangeStart;
        return start / unit;
      });
      if (width > 0 && span > 0) {
        return { kind: 'bands', count: span / width, bandOfIndex: positions };
      }
      return { kind: 'points', positions };
    }
    const sharedCategories = categories ?? chartCategories;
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

const selectNarrowestDataWidth: (state: RechartsRootState) => number = createSelector(
  [selectDataPlacement],
  placement => (placement == null ? 1 : narrowestDataWidth(placement)),
);

/** How narrow the user can make the viewport with a Brush: up to `maxZoom` of `ZoomAndPan`, or else one data point. */
export const selectNarrowestBrushWidth = (state: RechartsRootState): number => {
  const control = selectActiveZoomControl(state);
  return Math.max(control == null ? selectNarrowestDataWidth(state) : 1 / control.maxZoom, MIN_VIEWPORT_WIDTH);
};

const selectFullDataIndexes: (state: RechartsRootState) => DataIndexRange = createSelector(
  [selectBrushData],
  ({ data }): DataIndexRange => ({ startIndex: 0, endIndex: Math.max(data.length - 1, 0) }),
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

const selectVisibleIndexes: (state: RechartsRootState) => ReadonlyArray<number> = createSelector(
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
export const valueAxisFit: ValueAxisFit = {
  selectVisibleIndexes,
  selectSeriesAxisId: state =>
    selectBrushData(state).isAxisData ? selectCategoricalZoomAxis(state)?.axisId : undefined,
};
