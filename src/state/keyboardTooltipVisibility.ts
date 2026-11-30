import { RechartsRootState } from './store';
import { Coordinate, PolarCoordinate, TooltipEventType } from '../util/types';
import { selectCoordinateForDefaultIndex } from './selectors/selectors';
import { selectPlaceTooltipIndex } from './selectors/tooltipSelectors';

export type VisibleKeyboardIndex = {
  index: number;
  /** Where the tooltip sits, or `undefined` when the chart cannot place this point. */
  coordinate: Coordinate | PolarCoordinate | undefined;
};

/**
 * The position in the tooltip ticks that places the entry at an index. Every index places its own entry, except the
 * entries of an `item` interaction: Line, Area and Bar place those by the tick of their category. A position below
 * zero means that no tick places the entry.
 */
export type IndexPositionOf = (index: number) => number;

const positionIsIndex: IndexPositionOf = index => index;

/**
 * The keyboard tooltip target for `index`, or `undefined` when that point has been zoomed or panned
 * out of view. The rendered tooltip uses the same rule, see `selectPlaceTooltipIndex`: it places an
 * interaction by its index, so the index is read as a position in the ticks here, whatever `positionOf`
 * says. `positionOf` only chooses the coordinate, which the rendered tooltip keeps while the chart is not zoomed.
 */
export function selectVisibleKeyboardIndex(
  state: RechartsRootState,
  tooltipEventType: TooltipEventType | undefined,
  index: number,
  positionOf: IndexPositionOf = positionIsIndex,
): VisibleKeyboardIndex | undefined {
  const placement = selectPlaceTooltipIndex(state)(String(index));
  if (placement != null && !placement.inView) {
    return undefined;
  }
  const position = positionOf(index);
  return {
    index,
    coordinate:
      position < 0 ? undefined : selectCoordinateForDefaultIndex(state, tooltipEventType, 'hover', String(position)),
  };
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
  positionOf: IndexPositionOf = positionIsIndex,
): VisibleKeyboardIndex | undefined {
  for (let index = from + step; index >= 0 && index < count; index += step) {
    const visible = selectVisibleKeyboardIndex(state, tooltipEventType, index, positionOf);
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
  positionOf: IndexPositionOf = positionIsIndex,
): VisibleKeyboardIndex | undefined {
  const maxDistance = Math.max(from, count - 1 - from);
  for (let distance = 0; distance <= maxDistance; distance++) {
    const candidates = distance === 0 ? [from] : [from - distance, from + distance];
    for (const index of candidates) {
      if (index >= 0 && index < count) {
        const visible = selectVisibleKeyboardIndex(state, tooltipEventType, index, positionOf);
        if (visible != null) {
          return visible;
        }
      }
    }
  }
  return undefined;
}
