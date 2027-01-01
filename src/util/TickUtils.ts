import { getAngledRectangleWidth } from './CartesianUtils';
import { getEveryNth } from './getEveryNth';
import { Size, CartesianTickItem, CartesianViewBoxRequired, TickItem } from './types';

export function getAngledTickWidth(contentSize: Size, unitSize: Size, angle: number | undefined) {
  const size = { width: contentSize.width + unitSize.width, height: contentSize.height + unitSize.height };

  return getAngledRectangleWidth(size, angle);
}

export function getTickBoundaries(viewBox: CartesianViewBoxRequired, sign: number, sizeKey: string) {
  const isWidth = sizeKey === 'width';
  const start = isWidth ? viewBox.x : viewBox.y;
  const end = start + (isWidth ? viewBox.width : viewBox.height);
  return sign === 1 ? { start, end } : { start: end, end: start };
}

export function isVisible(
  sign: number,
  tickPosition: number,
  getSize: () => number,
  start: number,
  end: number,
): boolean {
  /* Since getSize() is expensive (it reads the ticks' size from the DOM), we do this check first to avoid calculating
   * the tick's size. */
  if (sign * tickPosition < sign * start || sign * tickPosition > sign * end) {
    return false;
  }

  const size = getSize();

  return sign * (tickPosition - (sign * size) / 2 - start) >= 0 && sign * (tickPosition + (sign * size) / 2 - end) <= 0;
}

export function getNumberIntervalTicks(
  ticks: ReadonlyArray<CartesianTickItem>,
  interval: number,
): ReadonlyArray<CartesianTickItem> | undefined {
  return getEveryNth(ticks, interval + 1);
}

const ticksByIndexCache = new WeakMap<ReadonlyArray<TickItem>, ReadonlyMap<number, TickItem>>();

function getTicksByIndex(ticks: ReadonlyArray<TickItem>): ReadonlyMap<number, TickItem> {
  let ticksByIndex = ticksByIndexCache.get(ticks);
  if (ticksByIndex == null) {
    ticksByIndex = new Map(ticks.map(tick => [tick.index, tick]));
    ticksByIndexCache.set(ticks, ticksByIndex);
  }
  return ticksByIndex;
}

/**
 * Finds the tick of the point at `index`.
 *
 * Points without a position on the axis, for example with a missing value or with a zero on a log scale,
 * have no tick. After such a point, the ticks are at other places in the array than their `index` says.
 */
export function findTickByIndex(ticks: ReadonlyArray<TickItem> | undefined, index: number): TickItem | undefined {
  if (ticks == null) {
    return undefined;
  }
  const tickAtIndex = ticks[index];
  return tickAtIndex?.index === index ? tickAtIndex : getTicksByIndex(ticks).get(index);
}
