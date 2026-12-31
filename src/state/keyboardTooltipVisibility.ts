import { RechartsRootState } from './store';
import { Coordinate, PolarCoordinate, TooltipEventType } from '../util/types';
import { selectCoordinateForDefaultIndex } from './selectors/selectors';
import { selectPlaceTooltipIndex, selectTooltipAxisTicks } from './selectors/tooltipSelectors';

export type VisibleKeyboardIndex = {
  index: number;
  /** Where the tooltip sits, or `undefined` when the chart cannot place this point. */
  coordinate: Coordinate | PolarCoordinate | undefined;
};

/**
 * The keyboard tooltip target for `index`, or `undefined` when that point has no position on the
 * tooltip axis or has been zoomed or panned out of view. The rendered tooltip uses the same rule,
 * see `selectPlaceTooltipIndex`.
 */
export function selectVisibleKeyboardIndex(
  state: RechartsRootState,
  tooltipEventType: TooltipEventType | undefined,
  index: number,
): VisibleKeyboardIndex | undefined {
  if (tooltipEventType === 'axis') {
    const tooltipTicks = selectTooltipAxisTicks(state);
    if (tooltipTicks != null && tooltipTicks.length > 0 && !tooltipTicks.some(tick => tick.index === index)) {
      return undefined;
    }
  }
  const placement = selectPlaceTooltipIndex(state)(String(index));
  if (placement != null && !placement.inView) {
    return undefined;
  }
  return { index, coordinate: selectCoordinateForDefaultIndex(state, tooltipEventType, 'hover', String(index)) };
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
