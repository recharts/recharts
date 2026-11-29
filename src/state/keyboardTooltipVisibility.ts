import { RechartsRootState } from './store';
import { Coordinate, PolarCoordinate, TooltipEventType } from '../util/types';
import { selectCoordinateForDefaultIndex } from './selectors/selectors';
import { selectChartOffsetInternal } from './selectors/selectChartOffsetInternal';
import { selectChartLayout } from '../context/chartLayoutContext';

/**
 * Zoom stretches the axis range, so a point outside the zoomed window keeps a valid coordinate that
 * lies outside the plot area. Allows for rounding at the plot edges.
 */
const EDGE_TOLERANCE = 1e-6;

export type VisibleKeyboardIndex = {
  index: number;
  /** Where the tooltip sits, or `undefined` when the chart cannot place this point. */
  coordinate: Coordinate | PolarCoordinate | undefined;
};

/**
 * The keyboard tooltip target for `index`, or `undefined` when that point is placed outside the plot
 * area along the tooltip axis, for example because it has been zoomed or panned out of view.
 *
 * A point the chart cannot place counts as visible, so charts without positions keep their keyboard
 * navigation as before. Only cartesian charts can be zoomed, so in polar charts every point is visible.
 */
export function selectVisibleKeyboardIndex(
  state: RechartsRootState,
  tooltipEventType: TooltipEventType | undefined,
  index: number,
): VisibleKeyboardIndex | undefined {
  const coordinate = selectCoordinateForDefaultIndex(state, tooltipEventType, 'hover', String(index));
  if (coordinate == null) {
    return { index, coordinate };
  }
  const layout = selectChartLayout(state);
  const offset = selectChartOffsetInternal(state);
  if (layout === 'horizontal') {
    const { x } = coordinate;
    return x >= offset.left - EDGE_TOLERANCE && x <= offset.left + offset.width + EDGE_TOLERANCE
      ? { index, coordinate }
      : undefined;
  }
  if (layout === 'vertical') {
    const { y } = coordinate;
    return y >= offset.top - EDGE_TOLERANCE && y <= offset.top + offset.height + EDGE_TOLERANCE
      ? { index, coordinate }
      : undefined;
  }
  return { index, coordinate };
}

/**
 * The first visible index after `from`, walking by `step`, or `undefined` when there is none.
 */
export function findNextVisibleIndex(
  state: RechartsRootState,
  tooltipEventType: TooltipEventType | undefined,
  from: number,
  step: 1 | -1,
  count: number,
): VisibleKeyboardIndex | undefined {
  for (let index = from + step; index >= 0 && index < count; index += step) {
    const visible = selectVisibleKeyboardIndex(state, tooltipEventType, index);
    if (visible != null) {
      return visible;
    }
  }
  return undefined;
}

/**
 * The visible index closest to `from`, `from` itself included, or `undefined` when no point is
 * visible. On a tie the lower index wins.
 */
export function findNearestVisibleIndex(
  state: RechartsRootState,
  tooltipEventType: TooltipEventType | undefined,
  from: number,
  count: number,
): VisibleKeyboardIndex | undefined {
  const maxDistance = Math.max(from, count - 1 - from);
  for (let distance = 0; distance <= maxDistance; distance++) {
    const candidates = distance === 0 ? [from] : [from - distance, from + distance];
    for (const index of candidates) {
      if (index >= 0 && index < count) {
        const visible = selectVisibleKeyboardIndex(state, tooltipEventType, index);
        if (visible != null) {
          return visible;
        }
      }
    }
  }
  return undefined;
}
