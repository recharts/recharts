import { getAngledRectangleWidth } from './CartesianUtils';
import { getEveryNth } from './getEveryNth';
import { Size, CartesianTickItem, CartesianViewBoxRequired } from './types';

export function getAngledTickWidth(contentSize: Size, unitSize: Size, angle: number | undefined) {
  /*
   * The unit renders on the same line, right after the value,
   * so it adds to the width of the tick but not to its height.
   */
  const size = { width: contentSize.width + unitSize.width, height: Math.max(contentSize.height, unitSize.height) };

  return getAngledRectangleWidth(size, angle);
}

export function getTickBoundaries(viewBox: CartesianViewBoxRequired, sign: number, sizeKey: string) {
  const isWidth = sizeKey === 'width';
  const { x, y, width, height } = viewBox;
  if (sign === 1) {
    return {
      start: isWidth ? x : y,
      end: isWidth ? x + width : y + height,
    };
  }
  return {
    start: isWidth ? x + width : y + height,
    end: isWidth ? x : y,
  };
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
