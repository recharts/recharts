import { CartesianTickItem, CartesianViewBoxRequired, Size } from '../util/types';
import { mathSign, isNumber } from '../util/DataUtils';
import { getStringSize } from '../util/DOMUtils';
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

const getSizeKey = (orientation: GetTicksInput['orientation']) =>
  orientation === 'top' || orientation === 'bottom' ? 'width' : 'height';

/** Sizes of the labels that were already measured, by their text and font. */
export type LabelSizeCache = Map<string, Size>;

/** Returns a function that measures how much space the label of a tick takes along the axis. */
export function createTickSizeGetter(
  { orientation, tickFormatter, unit, angle }: GetTicksInput,
  fontSize?: string,
  letterSpacing?: string,
  sizeCache?: LabelSizeCache,
): (content: CartesianTickItem, index: number) => number {
  const sizeKey = getSizeKey(orientation);
  const unitSize: Size =
    unit && sizeKey === 'width' ? getStringSize(unit, { fontSize, letterSpacing }) : { width: 0, height: 0 };

  const measure = (value: string | number): Size => {
    if (sizeCache == null) {
      return getStringSize(value, { fontSize, letterSpacing });
    }
    const key = `${fontSize}|${letterSpacing}|${value}`;
    const size = sizeCache.get(key) ?? getStringSize(value, { fontSize, letterSpacing });
    sizeCache.set(key, size);
    return size;
  };

  return (content, index) => {
    const value = typeof tickFormatter === 'function' ? tickFormatter(content.value, index) : content.value;
    // Recharts only supports angles when sizeKey === 'width'
    return sizeKey === 'width' ? getAngledTickWidth(measure(value), unitSize, angle) : measure(value)[sizeKey];
  };
}

export function getTicks(
  props: GetTicksInput,
  fontSize?: string,
  letterSpacing?: string,
  sizeCache?: LabelSizeCache,
): ReadonlyArray<CartesianTickItem> {
  const { tick, ticks, viewBox, minTickGap, orientation, interval } = props;

  if (!ticks || !ticks.length || !tick) {
    return [];
  }

  if (isNumber(interval) || Global.isSsr) {
    return getNumberIntervalTicks(ticks, isNumber(interval) ? interval : 0) ?? [];
  }

  let candidates: ReadonlyArray<CartesianTickItem> = [];

  const sizeKey = getSizeKey(orientation);
  const getTickSize = createTickSizeGetter(props, fontSize, letterSpacing, sizeCache);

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
