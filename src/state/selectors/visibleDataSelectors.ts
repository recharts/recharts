import { createSelector } from 'reselect';
import type { RechartsRootState } from '../store';
import { AxisId, defaultAxisId } from '../cartesianAxisSlice';
import type { ValueAxisFit } from '../zoomSlice';
import { selectIsZoomSupported } from './zoomSelectors';
import { selectChartLayout } from '../../context/chartLayoutContext';
import {
  AllAxisSettings,
  selectAxisDomain,
  selectAxisRangeWithReverse,
  selectAxisScale,
  selectBaseAxis,
  selectCartesianGraphicalItemsData,
  selectCategoricalViewport,
  selectDuplicateDomain,
} from './axisSelectors';
import { selectChartDataArray } from './dataSelectors';
import { getValueByDataKey } from '../../util/ChartUtils';
import type { CategoricalDomain } from '../../util/types';
import { isNumber, isNumOrStr } from '../../util/DataUtils';
import { isFullViewport } from '../../util/zoom/viewport';
import { MIN_VIEWPORT_WIDTH } from '../../util/zoom/viewportMath';
import {
  DataIndexRange,
  dataIndexesInViewport,
  DataPlacement,
  hasDataOnAxis,
  isDataIndexInViewport,
  isSameDataIndexes,
  narrowestDataWidth,
} from '../../util/zoom/dataIndexViewport';
import type { RechartsScale } from '../../util/scale/RechartsScale';

/*
 * The data visible in the zoom viewport of the categorical axis, as data indexes. A Brush selects
 * data by index, and its value axis fits the visible data. Only the Brush and `useVisibleDataRange` import
 * this module.
 */

/**
 * The axis id that the Brush follows on one dimension. Every zoom gesture has to name the same one.
 * When they name different ids, the Brush uses the default axis, the same as a chart with no gestures.
 * That does not depend on the order the gestures mounted.
 */
const selectBrushAxisId = (state: RechartsRootState, dimension: 'xAxisId' | 'yAxisId'): AxisId => {
  const controls = Object.values(state.zoom.controls);
  const first = controls[0];
  if (first == null) {
    return defaultAxisId;
  }
  const axisId = first[dimension];
  return controls.every(control => control[dimension] === axisId) ? axisId : defaultAxisId;
};

/**
 * How far the zoom gestures of the chart can zoom in, or `undefined` when it has none. The gestures can have
 * different limits, and the Brush can show every viewport that they reach, so the largest one counts.
 * A `NaN` limit is skipped, because it would win over every valid one.
 */
export const selectGesturesMaxZoom = (state: RechartsRootState): number | undefined => {
  const limits = Object.values(state.zoom.controls)
    .map(control => control.maxZoom)
    .filter(maxZoom => !Number.isNaN(maxZoom));
  return limits.length === 0 ? undefined : Math.max(...limits);
};

/**
 * The categorical axis that the visible data is measured along, or `undefined` in a chart that cannot
 * zoom. A Brush does not name an axis, so this is the axis that every zoom gesture names, then the axis with the
 * default id, like the axes use, and then the first one. When the gestures name different axes, the default id is used.
 */
type CategoricalZoomAxis = { axisType: 'xAxis' | 'yAxis'; axisId: AxisId };

const pickAxisId = (axes: Record<AxisId, { id: AxisId }>, controlAxisId: AxisId = defaultAxisId): AxisId =>
  (axes[controlAxisId] ?? axes[defaultAxisId] ?? Object.values(axes)[0])?.id ?? defaultAxisId;

const selectCategoricalZoomAxis: (state: RechartsRootState) => CategoricalZoomAxis | undefined =
  /* @__PURE__ */ createSelector(
    [
      selectChartLayout,
      (state: RechartsRootState) => state.cartesianAxis.xAxis,
      (state: RechartsRootState) => state.cartesianAxis.yAxis,
      (state: RechartsRootState) => selectBrushAxisId(state, 'xAxisId'),
      (state: RechartsRootState) => selectBrushAxisId(state, 'yAxisId'),
    ],
    (layout, xAxes, yAxes, xAxisId, yAxisId): CategoricalZoomAxis | undefined => {
      if (layout === 'horizontal') {
        return { axisType: 'xAxis', axisId: pickAxisId(xAxes, xAxisId) };
      }
      if (layout === 'vertical') {
        return { axisType: 'yAxis', axisId: pickAxisId(yAxes, yAxisId) };
      }
      return undefined;
    },
  );

const selectCategoricalZoomAxisSettings = (state: RechartsRootState): AllAxisSettings | undefined => {
  const axis = selectCategoricalZoomAxis(state);
  return axis == null ? undefined : selectBaseAxis(state, axis.axisType, axis.axisId);
};

const selectCategoryDomainForPlacement = (state: RechartsRootState): CategoricalDomain | undefined => {
  const axis = selectCategoricalZoomAxis(state);
  if (axis == null) {
    return undefined;
  }
  const { axisType, axisId } = axis;
  const settings = selectBaseAxis(state, axisType, axisId);
  if (settings?.type !== 'category' || settings.dataKey == null) {
    return undefined;
  }
  const domain = selectAxisDomain(state, axisType, axisId, false);
  if (domain == null || !settings.allowDuplicatedCategory) {
    return domain;
  }
  if (selectCartesianGraphicalItemsData(state, axisType, axisId).length === 0) {
    // A domain shorter than the chart data has the categories without the missing ones.
    return domain.length < selectChartDataArray(state).length ? domain : undefined;
  }
  // A series can have a different number of rows. Only a serial domain has one index for every
  // duplicated-domain entry, including the missing ones. Real categories can also be 0, 1, 2, ...
  const duplicates = selectDuplicateDomain(state, axisType, axisId, false);
  return duplicates?.length === domain.length ? undefined : domain;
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
    return a.count === b.count && isSameNumbers(a.bandOfIndex, b.bandOfIndex);
  }
  return a?.kind === 'points' && b?.kind === 'points' && isSameNumbers(a.positions, b.positions);
}

const toCategoryKey = (value: unknown): unknown => (value instanceof Date ? value.getTime() : value);

/**
 * The places of the data points on a category axis are not always one for each, in the order of the data:
 * - With `allowDuplicatedCategory={false}`, the data points with the same category share one place.
 * - A data point without a category, such as `null`, has no place, and the next ones move up. The exception is
 *   duplicated categories that do not share a place: then the axis has a place for each index of the data.
 *
 * Finds the place of each data point, or `undefined` when each has its own, in the order of the data.
 */
const selectCategoryPlaces: (
  state: RechartsRootState,
) => { count: number; categoryOfIndex: ReadonlyArray<number> } | undefined = /* @__PURE__ */ createSelector(
  [selectChartDataArray, selectCategoricalZoomAxisSettings, selectCategoryDomainForPlacement],
  (data, axis, domain) => {
    if (axis == null || domain == null || data.length === 0) {
      return undefined;
    }
    const places = new Map<unknown, number>();
    domain.forEach((category: unknown) => {
      const key = toCategoryKey(category);
      if (!places.has(key)) {
        places.set(key, places.size);
      }
    });
    const categoryOfIndex: number[] = [];
    let useChartOrder = false;
    for (const entry of data) {
      const key = toCategoryKey(getValueByDataKey(entry, axis.dataKey));
      const place = places.get(key);
      // A category omitted by a series still needs a place, unlike a row without a category.
      if (axis.allowDuplicatedCategory && place == null && isNumOrStr(key)) {
        useChartOrder = true;
        categoryOfIndex.push(-1);
      } else {
        categoryOfIndex.push(place ?? NaN);
      }
    }
    if (useChartOrder) {
      // The series domain cannot place all chart rows. Number the valid ones in chart order instead.
      let count = 0;
      for (let index = 0; index < categoryOfIndex.length; index++) {
        if (!Number.isNaN(categoryOfIndex[index])) {
          categoryOfIndex[index] = count;
          count += 1;
        }
      }
      return count === data.length ? undefined : { count, categoryOfIndex };
    }
    // The axis key may exist only on the series, not on any of the chart rows the Brush selects.
    if (axis.allowDuplicatedCategory && places.size > 0 && categoryOfIndex.every(Number.isNaN)) {
      return undefined;
    }
    return { count: places.size, categoryOfIndex };
  },
);

/**
 * Where the chart data is along the categorical axis, for translating between data indexes and the
 * viewport. Points on a number axis, or on a category axis with a continuous scale such as `linear`, are where
 * their values are; other data on a category axis is evenly spaced, in bands when the axis has them. Returns
 * the same object until the data points move.
 */
export const selectDataPlacement: (state: RechartsRootState) => DataPlacement | undefined =
  /* @__PURE__ */ createSelector(
    [
      selectChartDataArray,
      selectCategoricalZoomAxisSettings,
      selectCategoricalZoomAxisScale,
      selectIsCategoricalZoomAxisFlipped,
      selectCategoryPlaces,
    ],
    (data, axis, scale, isFlipped, categoryPlaces): DataPlacement | undefined => {
      if (axis == null || scale == null) {
        return undefined;
      }
      // Only band and point scales have a bandwidth. The others place categories by value too, not evenly.
      if (axis.dataKey != null && (axis.type === 'number' || scale.bandwidth == null)) {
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
        return categoryPlaces == null
          ? { kind: 'bands', count: data.length }
          : { kind: 'bands', count: categoryPlaces.count, bandOfIndex: categoryPlaces.categoryOfIndex };
      }
      if (categoryPlaces != null) {
        const { count, categoryOfIndex } = categoryPlaces;
        return {
          kind: 'points',
          positions: categoryOfIndex.map(category => (count > 1 ? category / (count - 1) : category + 0.5)),
        };
      }
      return { kind: 'points', positions: data.map((_, index) => (data.length > 1 ? index / (data.length - 1) : 0.5)) };
    },
    { memoizeOptions: { resultEqualityCheck: isSamePlacement } },
  );

const selectNarrowestDataWidth: (state: RechartsRootState) => number = /* @__PURE__ */ createSelector(
  [selectDataPlacement],
  placement => (placement == null ? 1 : narrowestDataWidth(placement)),
);

/** How narrow the user can make the viewport with a Brush: up to `maxZoom` of the zoom gestures, or else one data point. */
export const selectNarrowestBrushWidth = (state: RechartsRootState): number => {
  const maxZoom = selectGesturesMaxZoom(state);
  return Math.max(maxZoom == null ? selectNarrowestDataWidth(state) : 1 / maxZoom, MIN_VIEWPORT_WIDTH);
};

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
      resultEqualityCheck: isSameDataIndexes,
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

const selectHasDataOnAxis: (state: RechartsRootState) => boolean = /* @__PURE__ */ createSelector(
  [selectDataPlacement, selectCategoricalZoomAxisSettings],
  (placement, axis) => {
    // The rows have no value on a number axis without a `dataKey`. The Brush spaces them evenly there.
    if (axis?.type === 'number' && axis.dataKey == null) {
      return false;
    }
    return placement != null && hasDataOnAxis(placement);
  },
);

/**
 * Same as {@link selectVisibleDataIndexes}, but `undefined` when no index points to a visible row: when the
 * chart itself has no data, for example because its graphical items bring their own, when none of its data has
 * a place on the axis, or when it cannot zoom.
 */
export function selectVisibleDataRange(state: RechartsRootState): DataIndexRange | undefined {
  if (!selectIsZoomSupported(state) || !selectHasDataOnAxis(state)) {
    return undefined;
  }
  return selectVisibleDataIndexes(state);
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
