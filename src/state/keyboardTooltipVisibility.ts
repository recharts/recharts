import { RechartsRootState } from './store';
import { Coordinate, PolarCoordinate, TooltipEventType } from '../util/types';
import { selectCoordinateForDefaultIndex, selectTooltipPayloadConfigurations } from './selectors/selectors';
import {
  selectPlaceTooltipIndex,
  selectTooltipAxisTicks,
  selectTooltipDisplayedData,
} from './selectors/tooltipSelectors';
import { findTickByIndex } from '../util/TickUtils';

export type VisibleKeyboardIndex = {
  index: number;
  /** Where the tooltip sits, or `undefined` when the chart cannot place this point. */
  coordinate: Coordinate | PolarCoordinate | undefined;
};

/**
 * How many indexes the keyboard can walk through. Points without a position on the axis have no tick,
 * so this is not the number of ticks.
 */
export function selectKeyboardIndexCount(state: RechartsRootState): number {
  const ticks = selectTooltipAxisTicks(state);
  const lastTick = ticks?.[ticks.length - 1];
  return lastTick == null ? selectTooltipDisplayedData(state).length : lastTick.index + 1;
}

/**
 * Whether the point at `index` has a tick, or a position of its own. A chart without ticks has nothing to tell
 * its points apart by, so there every point counts.
 *
 * The search for a visible point asks this for every point it skips. `selectCoordinateForDefaultIndex` has the same
 * answer, but it runs all of its input selectors again for each new index, and that is slow when it skips thousands.
 */
function hasPosition(state: RechartsRootState, tooltipEventType: TooltipEventType | undefined, index: number): boolean {
  const ticks = selectTooltipAxisTicks(state);
  if (!ticks?.length || findTickByIndex(ticks, index) != null) {
    return true;
  }
  const tooltipIndex = String(index);
  const configurations = selectTooltipPayloadConfigurations(state, tooltipEventType, 'hover', tooltipIndex);
  return configurations[0]?.getPosition(tooltipIndex) != null;
}

/**
 * The keyboard tooltip target for `index`, or `undefined` when that point has been zoomed or panned
 * out of view, or when it has no position on the axis. The rendered tooltip uses the same rule for the
 * view, see `selectPlaceTooltipIndex`.
 */
export function selectVisibleKeyboardIndex(
  state: RechartsRootState,
  tooltipEventType: TooltipEventType | undefined,
  index: number,
): VisibleKeyboardIndex | undefined {
  const placement = selectPlaceTooltipIndex(state)(String(index));
  if (placement != null && !placement.inView) {
    return undefined;
  }
  if (!hasPosition(state, tooltipEventType, index)) {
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
