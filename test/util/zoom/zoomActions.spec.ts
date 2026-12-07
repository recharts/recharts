import { describe, it, expect } from 'vitest';
import {
  clampDimensionToLimits,
  clampDimensionToLimitsAnchored,
  panDimension,
  resetDimensionWithLimits,
  selectDimension,
  zoomDimension,
  ResolvedZoomLimits,
} from '../../../src/util/zoom/zoomActions';
import { AxisViewport, FULL_VIEWPORT, getViewportWidth } from '../../../src/util/zoom/viewport';

const NO_LIMITS: ResolvedZoomLimits = { minZoom: 1, maxZoom: 1000 };

function expectViewportCloseTo(actual: AxisViewport, expected: AxisViewport) {
  expect(actual.start).toBeCloseTo(expected.start, 10);
  expect(actual.end).toBeCloseTo(expected.end, 10);
}

describe('zoomActions', () => {
  describe('zoomDimension', () => {
    it('zooms in around the centre', () => {
      expectViewportCloseTo(zoomDimension(FULL_VIEWPORT, 2, 0.5, NO_LIMITS), { start: 0.25, end: 0.75 });
    });

    it('keeps the focus point fixed when zooming a sub-window', () => {
      const current: AxisViewport = { start: 0.2, end: 0.6 }; // width 0.4
      // focus at the left edge of the window (plotFocus 0) should stay put
      const result = zoomDimension(current, 2, 0, NO_LIMITS);
      expect(result.start).toBeCloseTo(0.2);
      expect(getViewportWidth(result)).toBeCloseTo(0.2);
    });

    it('clamps to maxZoom', () => {
      const result = zoomDimension(FULL_VIEWPORT, 1000, 0.5, { minZoom: 1, maxZoom: 4 });
      expect(getViewportWidth(result)).toBeCloseTo(0.25); // 1 / maxZoom
    });

    it('clamps to minZoom when zooming out', () => {
      const result = zoomDimension({ start: 0.4, end: 0.6 }, 0.001, 0.5, { minZoom: 1, maxZoom: 25 });
      expect(getViewportWidth(result)).toBeCloseTo(1); // cannot grow past the full axis
    });
  });

  describe('panDimension', () => {
    it('pans by a fraction of the visible window', () => {
      expectViewportCloseTo(panDimension({ start: 0.2, end: 0.5 }, 0.1), {
        start: 0.23,
        end: 0.53,
      });
    });

    it('cannot pan the full window', () => {
      expectViewportCloseTo(panDimension(FULL_VIEWPORT, 0.3), FULL_VIEWPORT);
    });
  });

  describe('selectDimension', () => {
    it('zooms into the selected fraction of the window', () => {
      expectViewportCloseTo(selectDimension(FULL_VIEWPORT, 0.25, 0.5, NO_LIMITS), { start: 0.25, end: 0.5 });
    });

    it('is order independent', () => {
      expectViewportCloseTo(selectDimension(FULL_VIEWPORT, 0.5, 0.25, NO_LIMITS), { start: 0.25, end: 0.5 });
    });

    it('maps the selection through the current window', () => {
      // window [0.2, 0.6] (width 0.4); select [0, 0.5] of it -> [0.2, 0.4]
      expectViewportCloseTo(selectDimension({ start: 0.2, end: 0.6 }, 0, 0.5, NO_LIMITS), {
        start: 0.2,
        end: 0.4,
      });
    });

    it('respects maxZoom for a tiny selection', () => {
      const result = selectDimension(FULL_VIEWPORT, 0.5, 0.5, { minZoom: 1, maxZoom: 4 });
      expect(getViewportWidth(result)).toBeCloseTo(0.25);
    });
  });
});

describe('clampDimensionToLimits', () => {
  const limits: ResolvedZoomLimits = { minZoom: 2, maxZoom: 10 };

  it('returns the viewport unchanged when already within the limits', () => {
    const viewport: AxisViewport = { start: 0.2, end: 0.5 };
    expect(clampDimensionToLimits(viewport, limits)).toBe(viewport);
  });

  it('shrinks an over-wide viewport around its centre', () => {
    const result = clampDimensionToLimits({ start: 0.1, end: 0.9 }, limits);
    expect(getViewportWidth(result)).toBeCloseTo(0.5);
    expect((result.start + result.end) / 2).toBeCloseTo(0.5);
  });

  it('grows an over-narrow viewport around its centre', () => {
    const result = clampDimensionToLimits({ start: 0.49, end: 0.51 }, limits);
    expect(getViewportWidth(result)).toBeCloseTo(0.1);
    expect((result.start + result.end) / 2).toBeCloseTo(0.5);
  });

  it('keeps the minimum width at an edge by shifting the window, not clipping it', () => {
    expectViewportCloseTo(clampDimensionToLimits({ start: 0, end: 0.01 }, limits), {
      start: 0,
      end: 0.1,
    });
    expectViewportCloseTo(clampDimensionToLimits({ start: 0.99, end: 1 }, limits), {
      start: 0.9,
      end: 1,
    });
  });

  it('stays within [0, 1] when the centre sits near an edge', () => {
    const result = clampDimensionToLimits({ start: 0, end: 0.9 }, limits);
    expect(result.start).toBeGreaterThanOrEqual(0);
    expect(getViewportWidth(result)).toBeCloseTo(0.5);
  });
});

describe('clampDimensionToLimitsAnchored', () => {
  const limits: ResolvedZoomLimits = { minZoom: 1, maxZoom: 4 };

  it('keeps the start edge when the end edge moved (traveller drag past maxZoom)', () => {
    const previous: AxisViewport = { start: 0.2, end: 0.6 };
    const next: AxisViewport = { start: 0.2, end: 0.3 }; // width 0.1 < 1/maxZoom
    const result = clampDimensionToLimitsAnchored(next, previous, limits);
    expect(result.start).toBeCloseTo(0.2);
    expect(getViewportWidth(result)).toBeCloseTo(0.25);
  });

  it('keeps the end edge when the start edge moved', () => {
    const previous: AxisViewport = { start: 0.2, end: 0.6 };
    const next: AxisViewport = { start: 0.55, end: 0.6 };
    const result = clampDimensionToLimitsAnchored(next, previous, limits);
    expect(result.end).toBeCloseTo(0.6);
    expect(getViewportWidth(result)).toBeCloseTo(0.25);
  });

  it('passes through a width-preserving move (slide) untouched', () => {
    const previous: AxisViewport = { start: 0.2, end: 0.6 };
    const next: AxisViewport = { start: 0.3, end: 0.7 };
    expect(clampDimensionToLimitsAnchored(next, previous, limits)).toBe(next);
  });
});

describe('resetDimensionWithLimits', () => {
  it('returns the full axis when minZoom allows it', () => {
    const result = resetDimensionWithLimits({ minZoom: 1, maxZoom: 25 });
    expect(result.start).toBe(0);
    expect(result.end).toBe(1);
  });

  it('returns a centered 1/minZoom window when the full view is not allowed', () => {
    const result = resetDimensionWithLimits({ minZoom: 4, maxZoom: 25 });
    expect(getViewportWidth(result)).toBeCloseTo(0.25);
    expect((result.start + result.end) / 2).toBeCloseTo(0.5);
  });
});
