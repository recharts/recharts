import type { AxisViewport } from './viewport';
import { FULL_VIEWPORT, isFullViewport } from './viewport';

/*
 * A Brush selects data by index, and the chart zooms by viewport. These functions translate between
 * the two, so that the viewport is the only zoom state while `startIndex`, `endIndex` and `onChange`
 * keep working with indexes. Only the Brush and `useVisibleDataRange` import this module.
 */

/** Absorbs rounding errors, so that a viewport edge on a data point counts as exactly there. */
const TOLERANCE = 1e-9;

function dataLength(placement: DataPlacement): number {
  if (placement.kind === 'points') {
    return placement.positions.length;
  }
  return placement.bandOfIndex?.length ?? placement.count;
}

function clampIndex(index: number, length: number): number {
  return Math.min(Math.max(Math.round(index), 0), Math.max(length - 1, 0));
}

/**
 * Where the chart data is along the categorical axis, as fractions of that axis like a viewport:
 * - `bands`: each data point fills one cell of `1 / count`, as on a band axis, such as with a Bar. They are in
 *   the order of the data, unless `bandOfIndex` says which band each one is in, or `NaN` when it is in none.
 *   Data points that share a category share its band.
 * - `points`: each data point is at one position, or `NaN` when it has none.
 */
export type DataPlacement =
  | { readonly kind: 'bands'; readonly count: number; readonly bandOfIndex?: ReadonlyArray<number> }
  | { readonly kind: 'points'; readonly positions: ReadonlyArray<number> };

/**
 * A range of rows in the chart `data`, as returned by `useVisibleDataRange`.
 *
 * @experimental
 * @public
 */
export type DataIndexRange = {
  /** Index of the first row in the range. */
  readonly startIndex: number;
  /** Index of the last row in the range, included. */
  readonly endIndex: number;
};

export function isSameDataIndexes(a: DataIndexRange | undefined, b: DataIndexRange | undefined): boolean {
  return a === b || (a != null && b != null && a.startIndex === b.startIndex && a.endIndex === b.endIndex);
}

/**
 * Where a Brush without an `endIndex` prop ends after the data changed. An end on the last data point follows
 * the data, so that new points are shown. Any other end was chosen by the user and stays.
 */
export function endIndexAfterDataChange(previousEndIndex: number, previousLength: number, length: number): number {
  return previousEndIndex < previousLength - 1 ? previousEndIndex : length - 1;
}

/** The part of the axis that a data point takes: its band, or its position as an empty range. `NaN` when it has none. */
export function dataIndexExtent(placement: DataPlacement, index: number): AxisViewport {
  if (placement.kind === 'bands') {
    const { count, bandOfIndex } = placement;
    const band = bandOfIndex == null ? index : (bandOfIndex[index] ?? NaN);
    return { start: band / count, end: (band + 1) / count };
  }
  const position = placement.positions[index] ?? NaN;
  return { start: position, end: position };
}

/**
 * The next place in `direction` where the `edge` of a viewport is on a data index that is a multiple of
 * `gap`, or on the last one: on the point, or at that edge of its band. After the last such place, the
 * end of the axis.
 */
export function nextDataEdge(
  placement: DataPlacement,
  edge: keyof AxisViewport,
  from: number,
  direction: -1 | 1,
  gap: number,
): number {
  const length = dataLength(placement);
  let nearest = direction > 0 ? 1 : 0;
  for (let index = 0; index < length; index++) {
    if (index % gap === 0 || index === length - 1) {
      const place = dataIndexExtent(placement, index)[edge];
      // Never true for a data point that is not on the axis, because its place is `NaN`.
      if (direction * (place - from) > TOLERANCE && direction * (nearest - place) > 0) {
        nearest = place;
      }
    }
  }
  return nearest;
}

/** The width of a viewport that fits one data point: a band, or the distance between the two closest points. */
export function narrowestDataWidth(placement: DataPlacement): number {
  if (placement.kind === 'bands') {
    return 1 / Math.max(placement.count, 1);
  }
  const sorted = placement.positions.filter(Number.isFinite).sort((a, b) => a - b);
  return sorted.reduce((narrowest, position, index) => {
    const distance = position - (sorted[index - 1] ?? NaN);
    return distance > TOLERANCE ? Math.min(narrowest, distance) : narrowest;
  }, 1);
}

/** Whether a data point is visible. One without a position or a band is not. */
export function isDataIndexInViewport(placement: DataPlacement, index: number, viewport: AxisViewport): boolean {
  if (placement.kind === 'bands') {
    const { count, bandOfIndex } = placement;
    const band = bandOfIndex == null ? index : (bandOfIndex[index] ?? NaN);
    return (band + 1) / count > viewport.start + TOLERANCE && band / count < viewport.end - TOLERANCE;
  }
  const position = placement.positions[index] ?? NaN;
  return position >= viewport.start - TOLERANCE && position <= viewport.end + TOLERANCE;
}

/** Whether at least one data point has a place on the axis. */
export function hasDataOnAxis(placement: DataPlacement): boolean {
  if (placement.kind === 'bands') {
    return placement.bandOfIndex == null ? placement.count > 0 : placement.bandOfIndex.some(Number.isFinite);
  }
  return placement.positions.some(Number.isFinite);
}

/** The middle of a data point, or `NaN` when it is not on the axis. */
function middleOfDataIndex(placement: DataPlacement, index: number): number {
  if (placement.kind === 'bands') {
    return ((placement.bandOfIndex?.[index] ?? NaN) + 0.5) / placement.count;
  }
  return placement.positions[index] ?? NaN;
}

/**
 * The data points inside the viewport, as the range of indexes that a Brush selects: a band counts
 * when part of it is visible, a point when it is visible. A viewport between two points selects the
 * one nearest to its middle.
 */
export function dataIndexesInViewport(placement: DataPlacement, viewport: AxisViewport): DataIndexRange {
  const length = dataLength(placement);
  if (length === 0) {
    return { startIndex: 0, endIndex: 0 };
  }
  if (isFullViewport(viewport)) {
    return { startIndex: 0, endIndex: length - 1 };
  }
  if (placement.kind === 'bands' && placement.bandOfIndex == null) {
    const { count } = placement;
    const startIndex = clampIndex(Math.floor(viewport.start * count + TOLERANCE), count);
    const endIndex = clampIndex(Math.ceil(viewport.end * count - TOLERANCE) - 1, count);
    return startIndex <= endIndex ? { startIndex, endIndex } : { startIndex: endIndex, endIndex: startIndex };
  }
  let startIndex = -1;
  let endIndex = -1;
  let nearestIndex = 0;
  let nearestDistance = Infinity;
  const middle = (viewport.start + viewport.end) / 2;
  for (let index = 0; index < length; index++) {
    if (isDataIndexInViewport(placement, index, viewport)) {
      if (startIndex === -1) {
        startIndex = index;
      }
      endIndex = index;
    }
    // Never true for a data point that is not on the axis, because its distance is `NaN`.
    const distance = Math.abs(middleOfDataIndex(placement, index) - middle);
    if (distance < nearestDistance) {
      nearestIndex = index;
      nearestDistance = distance;
    }
  }
  if (startIndex === -1) {
    return { startIndex: nearestIndex, endIndex: nearestIndex };
  }
  return { startIndex, endIndex };
}

/** How far the viewport reaches around a single selected point: half of the way to its nearest neighbour. */
function singlePointHalfWidth(positions: ReadonlyArray<number>, position: number): number {
  let nearest = Infinity;
  positions.forEach(other => {
    const distance = Math.abs(other - position);
    if (Number.isFinite(distance) && distance > TOLERANCE) {
      nearest = Math.min(nearest, distance);
    }
  });
  return Number.isFinite(nearest) ? nearest / 2 : 0.5;
}

/**
 * The viewport that shows the data points from `startIndex` to `endIndex`, both included, the way a
 * Brush that slices the data would show them: the first and the last point at the edges of the plot,
 * or the first and the last band filling it. The inverse of {@link dataIndexesInViewport}.
 */
export function viewportOfDataIndexes(placement: DataPlacement, range: DataIndexRange): AxisViewport {
  const length = dataLength(placement);
  if (length === 0) {
    return FULL_VIEWPORT;
  }
  const first = clampIndex(Math.min(range.startIndex, range.endIndex), length);
  const last = clampIndex(Math.max(range.startIndex, range.endIndex), length);
  if (first === 0 && last === length - 1) {
    return FULL_VIEWPORT;
  }
  const positions = placement.kind === 'bands' ? placement.bandOfIndex : placement.positions;
  let start = first;
  let end = last;
  if (positions != null) {
    // A selection can contain more positions than Math.min and Math.max accept as arguments.
    start = Infinity;
    end = -Infinity;
    for (let index = first; index <= last; index++) {
      const position = positions[index] ?? NaN;
      if (Number.isFinite(position)) {
        start = Math.min(start, position);
        end = Math.max(end, position);
      }
    }
    if (start === Infinity) {
      return FULL_VIEWPORT;
    }
  }
  if (placement.kind === 'bands') {
    return { start: start / placement.count, end: (end + 1) / placement.count };
  }
  if (end - start <= TOLERANCE) {
    const halfWidth = singlePointHalfWidth(placement.positions, start);
    start -= halfWidth;
    end += halfWidth;
  }
  /*
   * The ends of the data reach the ends of the axis, also when the axis domain is wider than the data.
   * They are found by position, not by index: on a number axis the first data point can be the highest.
   */
  const isLowest = !placement.positions.some(position => position < start - TOLERANCE);
  const isHighest = !placement.positions.some(position => position > end + TOLERANCE);
  return {
    start: isLowest ? 0 : Math.max(start, 0),
    end: isHighest ? 1 : Math.min(end, 1),
  };
}
