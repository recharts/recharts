import { describe, expect, it } from 'vitest';
import {
  DataPlacement,
  dataIndexesInViewport,
  viewportOfDataIndexes,
  endIndexAfterDataChange,
} from '../../../src/util/zoom/dataIndexViewport';
import { FULL_VIEWPORT } from '../../../src/util/zoom/viewport';

const bands: DataPlacement = { kind: 'bands', count: 10 };
const evenPoints: DataPlacement = { kind: 'points', positions: [0, 0.25, 0.5, 0.75, 1] };
const unevenPoints: DataPlacement = { kind: 'points', positions: [0.1, 0.2, 0.6, NaN, 0.9] };

describe('viewportOfDataIndexes', () => {
  it('is the full viewport for all the data', () => {
    expect(viewportOfDataIndexes(bands, { startIndex: 0, endIndex: 9 })).toBe(FULL_VIEWPORT);
    expect(viewportOfDataIndexes(evenPoints, { startIndex: 0, endIndex: 4 })).toBe(FULL_VIEWPORT);
    expect(viewportOfDataIndexes({ kind: 'bands', count: 0 }, { startIndex: 0, endIndex: 0 })).toBe(FULL_VIEWPORT);
  });

  it('fills the plot with the selected bands', () => {
    expect(viewportOfDataIndexes(bands, { startIndex: 2, endIndex: 4 })).toEqual({ start: 0.2, end: 0.5 });
  });

  it('puts the first and the last selected point at the edges of the plot', () => {
    expect(viewportOfDataIndexes(evenPoints, { startIndex: 1, endIndex: 3 })).toEqual({ start: 0.25, end: 0.75 });
  });

  it('reaches the end of the axis from the first and the last data point', () => {
    expect(viewportOfDataIndexes(unevenPoints, { startIndex: 0, endIndex: 2 })).toEqual({ start: 0, end: 0.6 });
    expect(viewportOfDataIndexes(unevenPoints, { startIndex: 1, endIndex: 4 })).toEqual({ start: 0.2, end: 1 });
  });

  it('reaches the end of the axis by position when the data descends', () => {
    const descending: DataPlacement = { kind: 'points', positions: [0.9, 0.6, 0.2, 0.1] };
    expect(viewportOfDataIndexes(descending, { startIndex: 0, endIndex: 1 })).toEqual({ start: 0.6, end: 1 });
    expect(viewportOfDataIndexes(descending, { startIndex: 2, endIndex: 3 })).toEqual({ start: 0, end: 0.2 });
  });

  it('shows a single point in the middle, half way to its nearest neighbours', () => {
    expect(viewportOfDataIndexes(evenPoints, { startIndex: 2, endIndex: 2 })).toEqual({ start: 0.375, end: 0.625 });
  });

  it('accepts the indexes in either order, and clamps them to the data', () => {
    expect(viewportOfDataIndexes(bands, { startIndex: 4, endIndex: 2 })).toEqual({ start: 0.2, end: 0.5 });
    expect(viewportOfDataIndexes(bands, { startIndex: 5, endIndex: 40 })).toEqual({ start: 0.5, end: 1 });
  });
});

describe('dataIndexesInViewport', () => {
  it('selects all the data in the full viewport', () => {
    expect(dataIndexesInViewport(bands, FULL_VIEWPORT)).toEqual({ startIndex: 0, endIndex: 9 });
    expect(dataIndexesInViewport({ kind: 'points', positions: [] }, FULL_VIEWPORT)).toEqual({
      startIndex: 0,
      endIndex: 0,
    });
  });

  it('selects every band that is partly visible', () => {
    expect(dataIndexesInViewport(bands, { start: 0.25, end: 0.51 })).toEqual({ startIndex: 2, endIndex: 5 });
  });

  it('selects the visible points, and skips points without a position', () => {
    expect(dataIndexesInViewport(evenPoints, { start: 0.2, end: 0.8 })).toEqual({ startIndex: 1, endIndex: 3 });
    expect(dataIndexesInViewport(unevenPoints, { start: 0.5, end: 1 })).toEqual({ startIndex: 2, endIndex: 4 });
  });

  it('selects the point nearest to the middle of a viewport between two points', () => {
    expect(dataIndexesInViewport(evenPoints, { start: 0.3, end: 0.48 })).toEqual({ startIndex: 2, endIndex: 2 });
  });

  it.each([
    ['bands', bands, 10],
    ['even points', evenPoints, 5],
    ['uneven points', unevenPoints, 5],
    ['descending points', { kind: 'points', positions: [0.9, 0.6, 0.2, 0.1] }, 4],
  ] as const)('reads back the indexes it was given, on %s', (_name, placement, length) => {
    for (let startIndex = 0; startIndex < length; startIndex++) {
      for (let endIndex = startIndex; endIndex < length; endIndex++) {
        if (placement.kind === 'points' && !Number.isFinite(placement.positions[endIndex])) {
          continue;
        }
        if (placement.kind === 'points' && !Number.isFinite(placement.positions[startIndex])) {
          continue;
        }
        const viewport = viewportOfDataIndexes(placement, { startIndex, endIndex });
        expect(dataIndexesInViewport(placement, viewport)).toEqual({ startIndex, endIndex });
      }
    }
  });
});

describe('bands shared by several data points', () => {
  // the last data point has no category
  const shared: DataPlacement = { kind: 'bands', count: 3, bandOfIndex: [0, 0, 1, 2, 0, NaN] };

  it('selects the data points in the visible bands', () => {
    expect(dataIndexesInViewport(shared, { start: 1 / 3, end: 2 / 3 })).toEqual({ startIndex: 2, endIndex: 2 });
    expect(dataIndexesInViewport(shared, { start: 1 / 3, end: 1 })).toEqual({ startIndex: 2, endIndex: 3 });
    // the first band has data points that are not next to each other
    expect(dataIndexesInViewport(shared, { start: 0, end: 1 / 3 })).toEqual({ startIndex: 0, endIndex: 4 });
  });

  it('shows the bands of the selected data points', () => {
    expect(viewportOfDataIndexes(shared, { startIndex: 2, endIndex: 3 })).toEqual({ start: 1 / 3, end: 1 });
    expect(viewportOfDataIndexes(shared, { startIndex: 0, endIndex: 1 })).toEqual({ start: 0, end: 1 / 3 });
    expect(viewportOfDataIndexes(shared, { startIndex: 5, endIndex: 5 })).toEqual(FULL_VIEWPORT);
  });
});

describe('endIndexAfterDataChange', () => {
  it.each([
    ['follows the data from the last point', 4, 5, 8, 7],
    ['keeps an end before the last point', 2, 5, 8, 2],
    ['follows the data from the only point', 0, 1, 3, 2],
    ['goes to the last point when there was no data before', 0, 0, 3, 2],
  ])('%s', (_name, previousEndIndex, previousLength, length, expected) => {
    expect(endIndexAfterDataChange(previousEndIndex, previousLength, length)).toBe(expected);
  });
});
