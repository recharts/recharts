import { createSelector } from 'reselect';
import type { RechartsRootState } from '../store';
import type { NormalizedStackId } from '../../util/ChartUtils';
import type { BarSettings } from '../types/BarSettings';
import {
  implicitXAxis,
  implicitYAxis,
  selectUnfilteredCartesianItems,
  selectXAxisRange,
  selectXAxisSettings,
  selectYAxisRange,
  selectYAxisSettings,
} from './axisSelectors';
import type { CartesianGraphicalItemSettings } from '../graphicalItemsSlice';
import { selectBarRectangles } from './barSelectors';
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

const clampRectangleToAxisRanges = (
  rect: BarStackItem,
  xRange: readonly [number, number] | undefined,
  yRange: readonly [number, number] | undefined,
): BarStackItem | undefined => {
  let minX = Math.min(rect.x, rect.x + rect.width);
  let maxX = Math.max(rect.x, rect.x + rect.width);
  let minY = Math.min(rect.y, rect.y + rect.height);
  let maxY = Math.max(rect.y, rect.y + rect.height);

  if (xRange != null) {
    const boundMinX = Math.min(xRange[0], xRange[1]);
    const boundMaxX = Math.max(xRange[0], xRange[1]);
    if (maxX < boundMinX || minX > boundMaxX) {
      return undefined;
    }
    minX = clampToBounds(minX, boundMinX, boundMaxX);
    maxX = clampToBounds(maxX, boundMinX, boundMaxX);
  }

  if (yRange != null) {
    const boundMinY = Math.min(yRange[0], yRange[1]);
    const boundMaxY = Math.max(yRange[0], yRange[1]);
    if (maxY < boundMinY || minY > boundMaxY) {
      return undefined;
    }
    minY = clampToBounds(minY, boundMinY, boundMaxY);
    maxY = clampToBounds(maxY, boundMinY, boundMaxY);
  }

  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
};

const combineStackRects: (
  state: RechartsRootState,
  stackId: NormalizedStackId,
  isPanorama: boolean,
) => ReadonlyArray<BarStackItem | undefined> = (state, stackId, isPanorama) => {
  const allBars = selectAllBarsInStack(state, stackId, isPanorama);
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
    const rectangles = selectBarRectangles(state, bar.id, isPanorama, undefined);
    rectangles?.forEach(rect => {
      const boundedRect = clampRectangleToAxisRanges(rect, xRange, yRange);
      if (boundedRect == null) {
        return;
      }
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
