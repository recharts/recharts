import { createSelector } from 'reselect';
import type { RechartsRootState } from '../store';
import type { NormalizedStackId } from '../../util/ChartUtils';
import type { BarSettings } from '../types/BarSettings';
import {
  implicitXAxis,
  implicitYAxis,
  selectAxisWithScale,
  selectUnfilteredCartesianItems,
  selectXAxisRange,
  selectXAxisSettings,
  selectYAxisRange,
  selectYAxisSettings,
} from './axisSelectors';
import type { CartesianGraphicalItemSettings } from '../graphicalItemsSlice';
import { selectBarRectangles, selectStackedMinPointSizeShift } from './barSelectors';
import { selectChartDataWithIndexesIfNotInPanoramaPosition3 } from './dataSelectors';
import { selectChartLayout } from '../../context/chartLayoutContext';
import { isNan, mathSign } from '../../util/DataUtils';
import { mapBarValueRange, minPointSizeCallback } from '../../util/BarUtils';
import { isFullViewport } from '../../util/zoom/viewport';

const pickStackId = (state: RechartsRootState, stackId: NormalizedStackId): NormalizedStackId => stackId;

const pickIsPanorama = (state: RechartsRootState, stackId: NormalizedStackId, isPanorama: boolean): boolean =>
  isPanorama;

export const selectAllBarsInStack: (
  state: RechartsRootState,
  stackId: NormalizedStackId,
  isPanorama: boolean,
) => ReadonlyArray<BarSettings> = createSelector(
  [pickStackId, selectUnfilteredCartesianItems, pickIsPanorama],
  (
    stackId: NormalizedStackId,
    allItems: ReadonlyArray<CartesianGraphicalItemSettings>,
    isPanorama: boolean,
  ): ReadonlyArray<BarSettings> => {
    return allItems
      .filter(i => i.type === 'bar')
      .filter(i => i.stackId === stackId)
      .filter(i => i.isPanorama === isPanorama)
      .filter(i => !i.hide);
  },
);

export type BarStackItem = {
  x: number;
  y: number;
  width: number;
  height: number;
};

/**
 * Takes two rectangles and returns a new rectangle that encompasses both.
 * It takes the minimum x and y, and the maximum width and height.
 * It handles overlapping rectangles, and rectangles with a gap between them.
 * @param rect1
 * @param rect2
 */
export const expandRectangle = (
  rect1: BarStackItem | undefined,
  rect2: BarStackItem | undefined,
): BarStackItem | undefined => {
  const first = rect1 ?? rect2;
  if (!first) {
    return undefined;
  }
  // A lone rectangle goes through the same normalization, so that negative values do not keep a negative height
  const second = rect2 ?? first;
  const x = Math.min(first.x, first.x + first.width, second.x, second.x + second.width);
  const y = Math.min(first.y, first.y + first.height, second.y, second.y + second.height);
  const maxX = Math.max(first.x, first.x + first.width, second.x, second.x + second.width);
  const maxY = Math.max(first.y, first.y + first.height, second.y, second.y + second.height);
  const width = maxX - x;
  const height = maxY - y;
  return { x, y, width, height };
};

const clampToBounds = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);

const clampIntervalToRange = (
  endpointA: number,
  endpointB: number,
  range: readonly [number, number] | undefined,
): [number, number] | undefined => {
  let min = Math.min(endpointA, endpointB);
  let max = Math.max(endpointA, endpointB);

  if (range != null) {
    const boundMin = Math.min(range[0], range[1]);
    const boundMax = Math.max(range[0], range[1]);
    if (max < boundMin || min > boundMax) {
      return undefined;
    }
    min = clampToBounds(min, boundMin, boundMax);
    max = clampToBounds(max, boundMin, boundMax);
  }

  return [min, max];
};

const combineStackRects: (
  state: RechartsRootState,
  stackId: NormalizedStackId,
  isPanorama: boolean,
) => ReadonlyArray<BarStackItem | undefined> = (state, stackId, isPanorama) => {
  const allBars = selectAllBarsInStack(state, stackId, isPanorama);
  const layout = selectChartLayout(state);
  const { dataStartIndex } = selectChartDataWithIndexesIfNotInPanoramaPosition3(state, stackId, isPanorama);
  const zoomedX = !isPanorama && !isFullViewport(state.zoom.viewport.x);
  const zoomedY = !isPanorama && !isFullViewport(state.zoom.viewport.y);
  const stackRects: Array<BarStackItem | undefined> = [];
  allBars.forEach(bar => {
    const xAxis = selectXAxisSettings(state, bar.xAxisId);
    const yAxis = selectYAxisSettings(state, bar.yAxisId);
    const needClipX = (xAxis?.allowDataOverflow ?? implicitXAxis.allowDataOverflow) || zoomedX;
    const needClipY = (yAxis?.allowDataOverflow ?? implicitYAxis.allowDataOverflow) || zoomedY;
    const xRange = needClipX ? selectXAxisRange(state, bar.xAxisId, isPanorama) : undefined;
    const yRange = needClipY ? selectYAxisRange(state, bar.yAxisId, isPanorama) : undefined;
    const numericAxis =
      layout === 'horizontal'
        ? selectAxisWithScale(state, 'yAxis', bar.yAxisId, isPanorama)
        : selectAxisWithScale(state, 'xAxis', bar.xAxisId, isPanorama);
    const stackedMinPointSizeShift = selectStackedMinPointSizeShift(state, bar.id, isPanorama);
    const rectangles = selectBarRectangles(state, bar.id, isPanorama, undefined);
    rectangles?.forEach(rect => {
      let xStart = rect.x;
      let xEnd = rect.x + rect.width;
      let yStart = rect.y;
      let yEnd = rect.y + rect.height;

      if (numericAxis?.scale != null && Array.isArray(rect.value)) {
        const mapped = mapBarValueRange(numericAxis.scale, rect.value);
        if (mapped != null) {
          const [baseValueScale, currentValueScale] = mapped;
          const shift = stackedMinPointSizeShift?.[rect.originalDataIndex + dataStartIndex] ?? 0;
          const minPointSize = minPointSizeCallback(bar.minPointSize)(rect.value[1], rect.originalDataIndex);
          if (layout === 'horizontal' && yRange != null) {
            const mappedBase = baseValueScale - shift;
            let mappedCurrent = currentValueScale - shift;
            const computedHeight = baseValueScale - currentValueScale;
            const height = isNan(computedHeight) ? 0 : computedHeight;
            if (Math.abs(minPointSize) > 0 && Math.abs(height) < Math.abs(minPointSize)) {
              const delta = mathSign(height || minPointSize) * (Math.abs(minPointSize) - Math.abs(height));
              mappedCurrent -= delta;
            }
            yStart = mappedBase;
            yEnd = mappedCurrent;
          } else if (layout === 'vertical' && xRange != null) {
            const mappedBase = baseValueScale + shift;
            let mappedCurrent = currentValueScale + shift;
            const width = currentValueScale - baseValueScale;
            if (Math.abs(minPointSize) > 0 && Math.abs(width) < Math.abs(minPointSize)) {
              const delta = mathSign(width || minPointSize) * (Math.abs(minPointSize) - Math.abs(width));
              mappedCurrent += delta;
            }
            xStart = mappedBase;
            xEnd = mappedCurrent;
          }
        }
      }

      const clampedX = clampIntervalToRange(xStart, xEnd, xRange);
      if (clampedX == null) {
        return;
      }
      const clampedY = clampIntervalToRange(yStart, yEnd, yRange);
      if (clampedY == null) {
        return;
      }
      const boundedRect: BarStackItem = {
        x: clampedX[0],
        y: clampedY[0],
        width: clampedX[1] - clampedX[0],
        height: clampedY[1] - clampedY[0],
      };
      const rectIndex = rect.originalDataIndex;
      stackRects[rectIndex] = expandRectangle(stackRects[rectIndex], boundedRect);
    });
  });
  return stackRects;
};

export const selectStackRects: (
  state: RechartsRootState,
  stackId: NormalizedStackId,
  isPanorama: boolean,
) => ReadonlyArray<BarStackItem | undefined> = createSelector(
  [state => state, pickStackId, pickIsPanorama],
  combineStackRects,
);

/** Complete non-negative number with an optional px suffix. Other units are rejected. */
const PIXEL_STROKE_WIDTH = /^\+?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?(?:px)?$/i;

const parseStrokeWidth = (strokeWidth: number | string | undefined): number => {
  if (typeof strokeWidth === 'string') {
    const trimmed = strokeWidth.trim();
    if (!PIXEL_STROKE_WIDTH.test(trimmed)) {
      return 0;
    }
    // '1e400' matches but overflows to Infinity
    const parsed = parseFloat(trimmed);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  if (strokeWidth == null || !Number.isFinite(strokeWidth) || strokeWidth < 0) {
    return 0;
  }
  return strokeWidth;
};

export const combineMaxStrokeWidthOfStack = (allBars: ReadonlyArray<Pick<BarSettings, 'strokeWidth'>>): number =>
  allBars.reduce(
    (max: number, bar: Pick<BarSettings, 'strokeWidth'>) => Math.max(max, parseStrokeWidth(bar.strokeWidth)),
    0,
  );

/**
 * Selects the largest strokeWidth of all bars in the stack.
 * The stack clip path grows by half of this value in every direction.
 */
export const selectMaxStrokeWidthOfStack: (
  state: RechartsRootState,
  stackId: NormalizedStackId,
  isPanorama: boolean,
) => number = createSelector([selectAllBarsInStack], combineMaxStrokeWidthOfStack);

/**
 * Grows the rectangle by the given amount in every direction.
 * Rectangles with negative width or height (stackOffset="sign") are normalized
 * so that the returned rectangle always has non-negative dimensions.
 */
export const inflateRectangle = (rect: BarStackItem, inflation: number): BarStackItem => {
  if (inflation === 0) {
    return rect;
  }
  return {
    x: Math.min(rect.x, rect.x + rect.width) - inflation,
    y: Math.min(rect.y, rect.y + rect.height) - inflation,
    width: Math.abs(rect.width) + 2 * inflation,
    height: Math.abs(rect.height) + 2 * inflation,
  };
};
