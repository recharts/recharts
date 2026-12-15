import { describe, expect, it } from 'vitest';
import { dataIndexesOfViewport, slicedDimensionOfLayout, viewportOfDataIndexes } from '../../src/util/dataSlicing';
import { FULL_VIEWPORT } from '../../src/util/zoom/viewport';

describe('viewportOfDataIndexes', () => {
  it('gives each data point an equal part of the viewport', () => {
    expect(viewportOfDataIndexes({ startIndex: 1, endIndex: 2 }, 4)).toEqual({ start: 0.25, end: 0.75 });
  });

  it('gives a single data point its own part', () => {
    expect(viewportOfDataIndexes({ startIndex: 3, endIndex: 3 }, 4)).toEqual({ start: 0.75, end: 1 });
  });

  it('returns the full viewport for all the data', () => {
    expect(viewportOfDataIndexes({ startIndex: 0, endIndex: 9 }, 10)).toBe(FULL_VIEWPORT);
  });

  it('returns the full viewport without data', () => {
    expect(viewportOfDataIndexes({ startIndex: 2, endIndex: 5 }, 0)).toBe(FULL_VIEWPORT);
  });

  it('clamps indexes into the data and keeps the end after the start', () => {
    expect(viewportOfDataIndexes({ startIndex: -3, endIndex: 1 }, 4)).toEqual({ start: 0, end: 0.5 });
    expect(viewportOfDataIndexes({ startIndex: 3, endIndex: 1 }, 4)).toEqual({ start: 0.75, end: 1 });
  });
});

describe('dataIndexesOfViewport', () => {
  it('is the inverse of viewportOfDataIndexes', () => {
    for (let startIndex = 0; startIndex < 7; startIndex++) {
      for (let endIndex = startIndex; endIndex < 7; endIndex++) {
        const viewport = viewportOfDataIndexes({ startIndex, endIndex }, 7);
        expect(dataIndexesOfViewport(viewport, 7)).toEqual({ startIndex, endIndex });
      }
    }
  });

  it('selects every data point that the viewport touches', () => {
    expect(dataIndexesOfViewport({ start: 0.5, end: 1 }, 11)).toEqual({ startIndex: 5, endIndex: 10 });
    expect(dataIndexesOfViewport({ start: 0.2, end: 0.6 }, 11)).toEqual({ startIndex: 2, endIndex: 6 });
  });

  it('selects all the data for the full viewport', () => {
    expect(dataIndexesOfViewport(FULL_VIEWPORT, 5)).toEqual({ startIndex: 0, endIndex: 4 });
  });

  it('selects at least one data point', () => {
    expect(dataIndexesOfViewport({ start: 0.5, end: 0.5 }, 4)).toEqual({ startIndex: 2, endIndex: 2 });
  });

  it('returns 0 and 0 without data', () => {
    expect(dataIndexesOfViewport({ start: 0.2, end: 0.6 }, 0)).toEqual({ startIndex: 0, endIndex: 0 });
  });
});

describe('slicedDimensionOfLayout', () => {
  it('slices the categorical axis', () => {
    expect(slicedDimensionOfLayout('horizontal')).toBe('x');
    expect(slicedDimensionOfLayout('vertical')).toBe('y');
    expect(slicedDimensionOfLayout(undefined)).toBe('x');
  });
});
