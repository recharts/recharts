import type { AxisViewport } from './viewport';
import { FULL_VIEWPORT, isFullViewport } from './viewport';

/*
 * A Brush selects data by index, and the chart zooms by viewport. These functions translate between
 * the two, so that the viewport is the only zoom state while `startIndex`, `endIndex` and `onChange`
 * keep working with indexes. Only the Brush imports this module.
 */

/** Absorbs rounding errors, so that a viewport edge on a data point counts as exactly there. */
const TOLERANCE = 1e-9;

function dataLength(placement: DataPlacement): number {
  return placement.kind === 'bands' ? placement.count : placement.positions.length;
}

function clampIndex(index: number, length: number): number {
  return Math.min(Math.max(Math.round(index), 0), Math.max(length - 1, 0));
}

/**
 * Where the chart data is along the categorical axis, as fractions of that axis like a viewport:
 * - `bands`: each data point fills one cell of `1 / count`, as on a band axis, such as with a Bar.
 * - `points`: each data point is at one position, or `NaN` when it has none.
 */
export type DataPlacement =
  | { readonly kind: 'bands'; readonly count: number }
  | { readonly kind: 'points'; readonly positions: ReadonlyArray<number> };

export type DataIndexRange = { startIndex: number; endIndex: number };

/** Whether a data point at this position is visible. One without a position (`NaN`) is not. */
export function isPositionInViewport(position: number | undefined, viewport: AxisViewport): boolean {
  return position != null && position >= viewport.start - TOLERANCE && position <= viewport.end + TOLERANCE;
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
  if (placement.kind === 'bands') {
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
  placement.positions.forEach((position, index) => {
    if (!Number.isFinite(position)) {
      return;
    }
    if (isPositionInViewport(position, viewport)) {
      if (startIndex === -1) {
        startIndex = index;
      }
      endIndex = index;
    }
    const distance = Math.abs(position - middle);
    if (distance < nearestDistance) {
      nearestIndex = index;
      nearestDistance = distance;
    }
  });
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
  if (placement.kind === 'bands') {
    return { start: first / placement.count, end: (last + 1) / placement.count };
  }
  const selected = placement.positions.slice(first, last + 1).filter(Number.isFinite);
  if (selected.length === 0) {
    return FULL_VIEWPORT;
  }
  let start = Math.min(...selected);
  let end = Math.max(...selected);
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
