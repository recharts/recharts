import { createSelector } from 'reselect';
import type { RechartsRootState } from '../store';
import type { NormalizedStackId } from '../../util/ChartUtils';
import type { BarSettings } from '../types/BarSettings';
import { selectDisplayedStackedData, selectUnfilteredCartesianItems } from './axisSelectors';
import type { CartesianGraphicalItemSettings } from '../graphicalItemsSlice';
import { selectBarRectangles } from './barSelectors';
import { selectChartLayout } from '../../context/chartLayoutContext';
import type { PanoramaId } from '../../context/PanoramaContext';

const pickStackId = (state: RechartsRootState, stackId: NormalizedStackId): NormalizedStackId => stackId;

const pickIsPanorama = (state: RechartsRootState, stackId: NormalizedStackId, isPanorama: PanoramaId): PanoramaId =>
  isPanorama;

export const selectAllBarsInStack: (
  state: RechartsRootState,
  stackId: NormalizedStackId,
  isPanorama: PanoramaId,
) => ReadonlyArray<BarSettings> = createSelector(
  [pickStackId, selectUnfilteredCartesianItems, pickIsPanorama],
  (
    stackId: NormalizedStackId,
    allItems: ReadonlyArray<CartesianGraphicalItemSettings>,
    isPanorama: PanoramaId,
  ): ReadonlyArray<BarSettings> => {
    return allItems
      .filter(i => i.type === 'bar')
      .filter(i => i.stackId === stackId)
      .filter(i => i.isPanorama === isPanorama)
      .filter(i => !i.hide);
  },
);

/** The same stack row can occur at different data indices in each Bar. */
export const selectBarStackRowIndexes = (
  state: RechartsRootState,
  bar: Pick<BarSettings, 'id' | 'xAxisId' | 'yAxisId'>,
  isPanorama: PanoramaId,
): ReadonlyArray<number> | undefined => {
  const stackedData =
    selectChartLayout(state) === 'horizontal'
      ? selectDisplayedStackedData(state, 'yAxis', bar.yAxisId, isPanorama)
      : selectDisplayedStackedData(state, 'xAxis', bar.xAxisId, isPanorama);
  return stackedData.rowIndexes[bar.id];
};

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

const combineStackRects: (
  state: RechartsRootState,
  stackId: NormalizedStackId,
  isPanorama: PanoramaId,
) => ReadonlyArray<BarStackItem | undefined> = (state, stackId, isPanorama) => {
  const bars = selectAllBarsInStack(state, stackId, isPanorama);
  const stackRects: Array<BarStackItem | undefined> = [];
  bars.forEach(bar => {
    const rectangles = selectBarRectangles(state, bar.id, isPanorama, undefined);
    const rowIndexes = selectBarStackRowIndexes(state, bar, isPanorama);
    rectangles?.forEach(rect => {
      const rectIndex = rowIndexes?.[rect.originalDataIndex] ?? rect.originalDataIndex;
      stackRects[rectIndex] = expandRectangle(stackRects[rectIndex], rect);
    });
  });
  return stackRects;
};

export const selectStackRects: (
  state: RechartsRootState,
  stackId: NormalizedStackId,
  isPanorama: PanoramaId,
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
  isPanorama: PanoramaId,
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
