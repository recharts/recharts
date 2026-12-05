import { CartesianTickItem, CartesianViewBoxRequired, Size } from '../util/types';
import { mathSign, isNumber } from '../util/DataUtils';
import { getStringSizes } from '../util/DOMUtils';
import { Global } from '../util/Global';
import { isVisible, getTickBoundaries, getNumberIntervalTicks, getAngledTickWidth } from '../util/TickUtils';
import { getEquidistantTicks, getEquidistantPreserveEndTicks } from './getEquidistantTicks';
import { CartesianAxisSettings, XAxisOrientation, YAxisOrientation } from '../state/cartesianAxisSlice';

export type Sign = 0 | 1 | -1;

function getTicksEnd(
  sign: Sign,
  boundaries: { start: number; end: number },
  getTickSize: (tick: CartesianTickItem, index: number) => number,
  ticks: ReadonlyArray<CartesianTickItem>,
  minTickGap: number,
): ReadonlyArray<CartesianTickItem> {
  const result = (ticks || []).slice();
  const len = result.length;

  const { start } = boundaries;
  let { end } = boundaries;

  for (let i = len - 1; i >= 0; i--) {
    const initialEntry = result[i];
    if (initialEntry == null) {
      continue;
    }
    let entry = initialEntry;
    let size: number | undefined;
    const getSize = () => {
      if (size === undefined) {
        size = getTickSize(initialEntry, i);
      }

      return size;
    };

    if (i === len - 1) {
      const gap = sign * (entry.coordinate + (sign * getSize()) / 2 - end);
      result[i] = entry = {
        ...entry,
        tickCoord: gap > 0 ? entry.coordinate - gap * sign : entry.coordinate,
      };
    } else {
      result[i] = entry = { ...entry, tickCoord: entry.coordinate };
    }

    if (entry.tickCoord != null) {
      const isShow = isVisible(sign, entry.tickCoord, getSize, start, end);

      if (isShow) {
        end = entry.tickCoord - sign * (getSize() / 2 + minTickGap);
        result[i] = { ...entry, isShow: true };
      }
    }
  }

  return result;
}

function getTicksStart(
  sign: Sign,
  boundaries: { start: number; end: number },
  getTickSize: (tick: CartesianTickItem, index: number) => number,
  ticks: ReadonlyArray<CartesianTickItem>,
  minTickGap: number,
  preserveEnd?: boolean,
): ReadonlyArray<CartesianTickItem> {
  // This method is mutating the array so clone is indeed necessary here
  const result: Array<CartesianTickItem> = (ticks || []).slice();
  const len = result.length;

  let { start, end } = boundaries;

  if (preserveEnd) {
    // Try to guarantee the tail to be displayed
    let tail = ticks[len - 1];
    if (tail != null) {
      const tailSize = getTickSize(tail, len - 1);
      const tailGap = sign * (tail.coordinate + (sign * tailSize) / 2 - end);
      result[len - 1] = tail = {
        ...tail,
        tickCoord: tailGap > 0 ? tail.coordinate - tailGap * sign : tail.coordinate,
      };

      if (tail.tickCoord != null) {
        const isTailShow = isVisible(sign, tail.tickCoord, () => tailSize, start, end);

        if (isTailShow) {
          end = tail.tickCoord - sign * (tailSize / 2 + minTickGap);
          result[len - 1] = { ...tail, isShow: true };
        }
      }
    }
  }

  const count = preserveEnd ? len - 1 : len;
  for (let i = 0; i < count; i++) {
    const initialEntry = result[i];
    if (initialEntry == null) {
      continue;
    }
    let entry = initialEntry;
    let size: number | undefined;
    const getSize = () => {
      if (size === undefined) {
        size = getTickSize(initialEntry, i);
      }

      return size;
    };

    if (i === 0) {
      const gap = sign * (entry.coordinate - (sign * getSize()) / 2 - start);
      result[i] = entry = {
        ...entry,
        tickCoord: gap < 0 ? entry.coordinate - gap * sign : entry.coordinate,
      };
    } else {
      result[i] = entry = { ...entry, tickCoord: entry.coordinate };
    }

    if (entry.tickCoord != null) {
      const isShow = isVisible(sign, entry.tickCoord, getSize, start, end);

      if (isShow) {
        start = entry.tickCoord + sign * (getSize() / 2 + minTickGap);
        result[i] = { ...entry, isShow: true };
      }
    }
  }

  return result;
}

export type GetTicksInput = {
  angle?: number;
  interval: CartesianAxisSettings['interval'] | undefined;
  minTickGap: number;
  orientation: XAxisOrientation | YAxisOrientation;
  tick: CartesianAxisSettings['tick'];
  tickFormatter?: CartesianAxisSettings['tickFormatter'];
  ticks: ReadonlyArray<CartesianTickItem> | null;
  unit?: CartesianAxisSettings['unit'];
  viewBox: CartesianViewBoxRequired;
};

export function getTicks(
  props: GetTicksInput,
  fontSize?: string,
  letterSpacing?: string,
  measureTexts: typeof getStringSizes = getStringSizes,
): ReadonlyArray<CartesianTickItem> {
  const { tick, ticks, viewBox, minTickGap, orientation, interval, tickFormatter, unit, angle } = props;

  if (!ticks || !ticks.length || !tick) {
    return [];
  }

  if (isNumber(interval) || Global.isSsr) {
    return getNumberIntervalTicks(ticks, isNumber(interval) ? interval : 0) ?? [];
  }

  let candidates: ReadonlyArray<CartesianTickItem> = [];

  const sizeKey = orientation === 'top' || orientation === 'bottom' ? 'width' : 'height';
  const unitSize: Size = (unit && sizeKey === 'width' && measureTexts([unit], { fontSize, letterSpacing })[0]) || {
    width: 0,
    height: 0,
  };

  /*
   * Measure every label in one go: measuring them one by one forces a browser layout per label,
   * and the tick selection below can ask for thousands of them on a dense category axis.
   */
  const tickSizes = measureTexts(
    ticks.map((content, index) =>
      typeof tickFormatter === 'function' ? tickFormatter(content.value, index) : content.value,
    ),
    { fontSize, letterSpacing },
  );

  const getTickSize = (_content: CartesianTickItem, index: number) => {
    const size = tickSizes[index] ?? { width: 0, height: 0 };
    // Recharts only supports angles when sizeKey === 'width'
    return sizeKey === 'width' ? getAngledTickWidth(size, unitSize, angle) : size[sizeKey];
  };

  const tick0 = ticks[0];
  const tick1 = ticks[1];
  const sign = ticks.length >= 2 && tick0 != null && tick1 != null ? mathSign(tick1.coordinate - tick0.coordinate) : 1;
  const boundaries = getTickBoundaries(viewBox, sign, sizeKey);

  if (interval === 'equidistantPreserveStart') {
    return getEquidistantTicks(sign, boundaries, getTickSize, ticks, minTickGap);
  }
  if (interval === 'equidistantPreserveEnd') {
    return getEquidistantPreserveEndTicks(sign, boundaries, getTickSize, ticks, minTickGap);
  }

  if (interval === 'preserveStart' || interval === 'preserveStartEnd') {
    candidates = getTicksStart(sign, boundaries, getTickSize, ticks, minTickGap, interval === 'preserveStartEnd');
  } else {
    candidates = getTicksEnd(sign, boundaries, getTickSize, ticks, minTickGap);
  }

  return candidates.filter(entry => entry.isShow);
}
