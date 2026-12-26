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
  const head = ticks[0];
  if (head == null) {
    return [];
  }

  // Every candidate includes the first tick. Measure it and move its label inside
  // the start boundary once, then retry only the ticks that follow it.
  const headSize = getTickSize(head, 0);
  const headGap = sign * (head.coordinate - (sign * headSize) / 2 - boundaries.start);
  const headCoord = headGap < 0 ? head.coordinate - headGap * sign : head.coordinate;
  const initialStart = headCoord + sign * (headSize / 2 + minTickGap);

  let stepsize = 1;
  let index = stepsize;
  let start = initialStart;

  while (stepsize <= ticks.length) {
    const entry = ticks[index];
    if (entry === undefined) {
      const shownTicks = getEveryNth(ticks, stepsize);
      return headGap < 0 ? [{ ...head, tickCoord: headCoord }, ...shownTicks.slice(1)] : shownTicks;
    }

    const i = index;
    let size: number | undefined;
    const getSize = () => {
      if (size === undefined) {
        size = getTickSize(entry, i);
      }
      return size;
    };

    if (isVisible(sign, entry.coordinate, getSize, start, boundaries.end)) {
      start = entry.coordinate + sign * (getSize() / 2 + minTickGap);
      index += stepsize;
    } else {
      stepsize += 1;
      index = stepsize;
      start = initialStart;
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
  // If the ticks are readonly, then the slice might not be necessary
  // Reworked logic for getEquidistantPreserveEndTicks
  const result = (ticks || []).slice();
  const len = result.length;

  if (len === 0) {
    return [];
  }

  const { start: initialStart, end } = boundaries;

  // Start with stepsize = 1 (every tick) up to the maximum possible stepsize (len)
  for (let stepsize = 1; stepsize <= len; stepsize++) {
    // 1. Calculate the offset so the last tick (index len - 1) is always included in the sequence.
    const offset = (len - 1) % stepsize;
    let start = initialStart; // `start` tracks the coordinate of the last successfully drawn tick + gap
    let ok = true;
    let tailCoord: number | undefined;

    // 2. Iterate through the end-anchored sequence: offset, offset + stepsize, ..., len - 1
    for (let index = offset; index < len; index += stepsize) {
      const entry = ticks[index];
      if (entry == null) {
        continue;
      }
      const i = index;
      let size: number | undefined;

      // Use a function to get size, as in the original code
      const getSize = () => {
        if (size === undefined) {
          size = getTickSize(entry, i);
        }
        return size;
      };

      let tickCoord = entry.coordinate;

      // The last tick is centered on the last band, so its label usually overflows
      // the end boundary and fails the visibility check. Move it inwards, the same
      // way getTicksStart does for `preserveEnd`, instead of rejecting the stepsize
      // because of it - otherwise every stepsize below `len` gets rejected and the
      // axis ends up showing a single tick.
      if (index === len - 1) {
        const tailGap = sign * (tickCoord + (sign * getSize()) / 2 - end);
        if (tailGap > 0) {
          tickCoord -= tailGap * sign;
        }
        tailCoord = tickCoord;
      }

      // 3. Apply visibility logic (including the first tick special case)
      // The reviewer says *not* to unconditionally bypass checks for the last tick.
      const isShow = index === offset || isVisible(sign, tickCoord, getSize, start, end);

      if (!isShow) {
        // If any tick in this end-anchored sequence fails visibility/collision,
        // reject this stepsize and move to the next iteration (larger stepsize).
        ok = false;
        break;
      }

      // 4. If showable, update the 'start' coordinate for the next collision check
      if (isShow) {
        start = tickCoord + sign * (getSize() / 2 + minTickGap);
      }
    }

    // 5. If the entire sequence for this stepsize passed the visibility check, return the result
    if (ok) {
      // Build the final result array explicitly using the validated stepsize and offset.
      const finalTicks: CartesianTickItem[] = [];
      for (let index = offset; index < len; index += stepsize) {
        const tick = ticks[index];
        if (tick != null) {
          finalTicks.push(index === len - 1 && tailCoord != null ? { ...tick, tickCoord: tailCoord } : tick);
        }
      }
      return finalTicks;
    }
  }

  // If no stepsize works (this shouldn't happen unless minTickGap is huge), return an empty array.
  return [];
}
