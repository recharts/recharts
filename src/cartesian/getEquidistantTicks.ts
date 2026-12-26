import { isVisible } from '../util/TickUtils';
import { CartesianTickItem } from '../util/types';
import { getEveryNth } from '../util/getEveryNth';
import { Sign } from './getTicks';

export function getEquidistantTicks(
  sign: Sign,
  boundaries: { start: number; end: number },
  getTickSize: (tick: CartesianTickItem, index: number) => number,
  ticks: ReadonlyArray<CartesianTickItem>,
  minTickGap: number,
): ReadonlyArray<CartesianTickItem> {
  // If the ticks are readonly, then the slice might not be necessary
  const result = (ticks || []).slice();

  const { start: initialStart, end } = boundaries;
  let index = 0;
  // Premature optimisation idea 1: Estimate a lower bound, and start from there.
  // For now, start from every tick
  let stepsize = 1;
  let start = initialStart;
  let headCoord: number | undefined;

  while (stepsize <= result.length) {
    // Given stepsize, evaluate whether every stepsize-th tick can be shown.
    // If it can not, then increase the stepsize by 1, and try again.

    const entry = ticks?.[index];

    // Break condition - If we have evaluated all the ticks, then we are done.
    if (entry === undefined) {
      const shownTicks = getEveryNth(ticks, stepsize);
      const head = shownTicks[0];
      if (headCoord == null || head == null) {
        return shownTicks;
      }
      return [{ ...head, tickCoord: headCoord }, ...shownTicks.slice(1)];
    }

    // Check if the element collides with the next element
    const i = index;
    let size: number | undefined;
    const getSize = () => {
      if (size === undefined) {
        size = getTickSize(entry, i);
      }

      return size;
    };

    let tickCoord = entry.coordinate;

    if (index === 0) {
      // The first tick sits in the middle of the first band, so its label can hang over the start
      // boundary; move it inwards, the same way getTicksStart does for `preserveStart`.
      const headGap = sign * (tickCoord - (sign * getSize()) / 2 - start);
      if (headGap < 0) {
        tickCoord -= headGap * sign;
        headCoord = tickCoord;
      }
    }

    // We will always show the first tick.
    const isShow = index === 0 || isVisible(sign, tickCoord, getSize, start, end);

    if (!isShow) {
      // Start all over with a larger stepsize
      index = 0;
      start = initialStart;
      stepsize += 1;
    }

    if (isShow) {
      // If it can be shown, update the start
      start = tickCoord + sign * (getSize() / 2 + minTickGap);
      index += stepsize;
    }
  }

  return [];
}

export function getEquidistantPreserveEndTicks(
  sign: Sign,
  boundaries: { start: number; end: number },
  getTickSize: (tick: CartesianTickItem, index: number) => number,
  ticks: ReadonlyArray<CartesianTickItem>,
  minTickGap: number,
): ReadonlyArray<CartesianTickItem> {
  const len = ticks.length;
  const tail = ticks[len - 1];
  if (tail == null) {
    return [];
  }

  const { start: initialStart, end } = boundaries;

  // Every candidate ends with the same label. Shift it inside the axis before testing gaps.
  const tailSize = getTickSize(tail, len - 1);
  const tailGap = sign * (tail.coordinate + (sign * tailSize) / 2 - end);
  const tailCoord = tailGap > 0 ? tail.coordinate - tailGap * sign : tail.coordinate;
  const tailStart = tailCoord - (sign * tailSize) / 2;

  for (let stepsize = 1; stepsize <= len; stepsize++) {
    // Skip the whole sequence if even a zero-width penultimate label would overlap the last one.
    const previous = ticks[len - 1 - stepsize];
    if (previous != null && sign * (tailStart - (previous.coordinate + sign * minTickGap)) < 0) {
      continue;
    }

    const offset = (len - 1) % stepsize;
    let start = initialStart;
    let ok = true;
    for (let index = offset; index < len; index += stepsize) {
      const entry = ticks[index];
      if (entry == null) {
        continue;
      }
      const i = index;
      const tickCoord = i === len - 1 ? tailCoord : entry.coordinate;
      let size = i === len - 1 ? tailSize : undefined;
      const getSize = () => {
        size ??= getTickSize(entry, i);
        return size;
      };

      if (index !== offset && !isVisible(sign, tickCoord, getSize, start, end)) {
        ok = false;
        break;
      }

      start = tickCoord + sign * (getSize() / 2 + minTickGap);
    }

    if (ok) {
      // Build the final result array explicitly using the validated stepsize and offset.
      const finalTicks: CartesianTickItem[] = [];
      for (let index = offset; index < len; index += stepsize) {
        const tick = ticks[index];
        if (tick != null) {
          finalTicks.push(index === len - 1 ? { ...tick, tickCoord: tailCoord } : tick);
        }
      }
      return finalTicks;
    }
  }

  return [];
}
