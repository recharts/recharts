import { isValidElement } from 'react';
import { createSelector } from 'reselect';
import type { RechartsRootState } from '../store';
import type { AxisId } from '../cartesianAxisSlice';
import type { IsOffScreen, OffScreenBox } from '../../animation/zoomAnimationRegistry';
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

function readRadius(source: unknown): number {
  const radius = source != null && typeof source === 'object' && 'r' in source ? Number(source.r) : 0;
  return radius > 0 ? radius : 0;
}

/**
 * A custom shape can draw outside of the box it is given, for example a marker wider than its bar. Nobody
 * knows how far, so it is only skipped when it is further away than the whole visible area is large.
 */
const isCustomShape = (shape: unknown): boolean => typeof shape === 'function' || isValidElement(shape);

function isOutside(
  visible: VisibleRange,
  start: number | null | undefined,
  size: number | undefined,
  { payload }: OffScreenBox,
  shape: unknown,
): boolean {
  if (visible == null || start == null) {
    return false;
  }
  const [min, max] = visible;
  let margin = MARGIN;
  if (isCustomShape(shape)) {
    margin = Math.max(margin, max - min);
  }
  if (size == null) {
    // A dot: its radius comes from the `dot` option or from its data entry.
    margin += Math.max(readRadius(shape), readRadius(payload));
  }
  const end = start + (size ?? 0);
  return Math.max(start, end) < min - margin || Math.min(start, end) > max + margin;
}

const combineIsOffScreen = (visibleX: VisibleRange, visibleY: VisibleRange): IsOffScreen | undefined => {
  if (visibleX == null && visibleY == null) {
    return undefined;
  }
  return (box, shape) =>
    isOutside(visibleX, box.x, box.width, box, shape) || isOutside(visibleY, box.y, box.height, box, shape);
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
