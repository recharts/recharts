import { isValidElement } from 'react';
import { createSelector } from 'reselect';
import type { RechartsRootState } from '../store';
import type { AxisId } from '../cartesianAxisSlice';
import type { IsOffScreen } from '../../animation/zoomAnimationRegistry';
import type { AxisRange } from './axisSelectors';
import { selectXAxisRange, selectYAxisRange } from './axisSelectors';
import { isFullViewport } from '../../util/zoom/viewport';

/**
 * How far past the edge an element is still drawn, in pixels. Its position does not include its stroke,
 * or the shadow or the marker it may have, and those can still reach into the visible area.
 */
const MARGIN = 50;

/** The visible pixels of one dimension, or `null` when it is not zoomed: then everything on it is visible. */
type VisibleRange = readonly [min: number, max: number] | null;

const toVisibleRange = (range: AxisRange | undefined): VisibleRange =>
  range == null ? null : [Math.min(range[0], range[1]), Math.max(range[0], range[1])];

// These are the ranges that the clip path of the series is made of, see `useGraphicalItemClipArea`.
const selectVisibleXRange: (state: RechartsRootState, xAxisId: AxisId) => VisibleRange = createSelector(
  [
    (state: RechartsRootState, xAxisId: AxisId) =>
      isFullViewport(state.zoom.viewport.x) ? undefined : selectXAxisRange(state, xAxisId, false),
  ],
  toVisibleRange,
);

const selectVisibleYRange: (state: RechartsRootState, yAxisId: AxisId) => VisibleRange = createSelector(
  [
    (state: RechartsRootState, yAxisId: AxisId) =>
      isFullViewport(state.zoom.viewport.y) ? undefined : selectYAxisRange(state, yAxisId, false),
  ],
  toVisibleRange,
);

/** The props of a shape that decide where it is drawn. A shape option that sets one wins over the box. */
const GEOMETRY_PROPS = ['x', 'y', 'width', 'height', 'cx', 'cy', 'size', 'sizeType', 'transform'];

/**
 * How much further than its box an element can draw with this option.
 *
 * A custom shape, for example a marker wider than its bar, can draw anywhere, and nobody knows how far.
 * It is skipped only when it is further away than the whole visible area is large. An option that moves or
 * resizes the element makes the box meaningless, so then the element is never skipped.
 */
function getShapeMargin(shape: unknown, visibleSize: number): number {
  if (typeof shape === 'function') {
    return visibleSize;
  }
  if (shape == null || typeof shape !== 'object') {
    return 0;
  }
  const isElement = isValidElement<object>(shape);
  const props = isElement ? shape.props : shape;
  if (GEOMETRY_PROPS.some(prop => prop in props)) {
    return Infinity;
  }
  return isElement ? visibleSize : 0;
}

function isOutside(
  visible: VisibleRange,
  start: number | null | undefined,
  size: number | undefined,
  reach: number | undefined,
  shapes: ReadonlyArray<unknown>,
): boolean {
  if (visible == null || start == null) {
    return false;
  }
  const [min, max] = visible;
  const end = start + (size ?? 0);
  const distance = Math.max(min - Math.max(start, end), Math.min(start, end) - max) - (reach ?? 0);
  return distance > MARGIN && shapes.every(shape => distance > getShapeMargin(shape, max - min));
}

const combineIsOffScreen = (visibleX: VisibleRange, visibleY: VisibleRange): IsOffScreen | undefined => {
  if (visibleX == null && visibleY == null) {
    return undefined;
  }
  return ({ x, y, width, height, reach }, ...shapes) =>
    isOutside(visibleX, x, width, reach, shapes) || isOutside(visibleY, y, height, reach, shapes);
};

const selectIsOffScreenInChart: (
  state: RechartsRootState,
  xAxisId: AxisId,
  yAxisId: AxisId,
) => IsOffScreen | undefined = createSelector(
  [
    (state: RechartsRootState, xAxisId: AxisId) => selectVisibleXRange(state, xAxisId),
    (state: RechartsRootState, _xAxisId: AxisId, yAxisId: AxisId) => selectVisibleYRange(state, yAxisId),
  ],
  combineIsOffScreen,
);

/**
 * Tells which elements of a zoomed series are too far outside of the visible area to be seen, so that the
 * series does not have to render them. `undefined` when there is nothing to skip: the chart is not zoomed, or
 * this is the Brush panorama, which shares the store with its chart but always shows all the data.
 *
 * The function stays the same while the chart pans and zooms: the visible area does not move, the data does.
 */
export const selectIsOffScreen = (
  state: RechartsRootState,
  xAxisId: AxisId,
  yAxisId: AxisId,
  isPanorama: boolean,
): IsOffScreen | undefined => (isPanorama ? undefined : selectIsOffScreenInChart(state, xAxisId, yAxisId));
