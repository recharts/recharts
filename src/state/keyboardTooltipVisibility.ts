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

/**
 * Where the keyboard tooltip would sit for `index`, or `undefined` when that point is outside the
 * plot area along the tooltip axis, for example because it has been zoomed or panned out of view.
 *
 * Only cartesian charts can be zoomed, so in polar charts every point is visible.
 */
export function selectVisibleKeyboardCoordinate(
  state: RechartsRootState,
  tooltipEventType: TooltipEventType | undefined,
  index: number,
): Coordinate | PolarCoordinate | undefined {
  const coordinate = selectCoordinateForDefaultIndex(state, tooltipEventType, 'hover', String(index));
  if (coordinate == null) {
    return undefined;
  }
  const layout = selectChartLayout(state);
  const offset = selectChartOffsetInternal(state);
  if (layout === 'horizontal') {
    const { x } = coordinate;
    return x >= offset.left - EDGE_TOLERANCE && x <= offset.left + offset.width + EDGE_TOLERANCE
      ? coordinate
      : undefined;
  }
  if (layout === 'vertical') {
    const { y } = coordinate;
    return y >= offset.top - EDGE_TOLERANCE && y <= offset.top + offset.height + EDGE_TOLERANCE
      ? coordinate
      : undefined;
  }
  return coordinate;
}

export type VisibleKeyboardIndex = {
  index: number;
  coordinate: Coordinate | PolarCoordinate;
};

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
    const coordinate = selectVisibleKeyboardCoordinate(state, tooltipEventType, index);
    if (coordinate != null) {
      return { index, coordinate };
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
        const coordinate = selectVisibleKeyboardCoordinate(state, tooltipEventType, index);
        if (coordinate != null) {
          return { index, coordinate };
        }
      }
    }
  }
  return undefined;
}
