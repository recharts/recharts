import { describe, it, expect } from 'vitest';
import {
  clampDimensionToMaxZoom,
  clampDimensionToMaxZoomAnchored,
  panDimension,
  selectDimension,
  zoomDimension,
} from '../../../src/util/zoom/zoomActions';
import { AxisViewport, FULL_VIEWPORT, getViewportWidth } from '../../../src/util/zoom/viewport';

const NO_LIMIT = 1000;

function expectViewportCloseTo(actual: AxisViewport, expected: AxisViewport) {
  expect(actual.start).toBeCloseTo(expected.start, 10);
  expect(actual.end).toBeCloseTo(expected.end, 10);
}

describe('zoomActions', () => {
  describe('zoomDimension', () => {
    it('zooms in around the centre', () => {
      expectViewportCloseTo(zoomDimension(FULL_VIEWPORT, 2, 0.5, NO_LIMIT), { start: 0.25, end: 0.75 });
    });

    it('keeps the focus point fixed when zooming a sub-window', () => {
      const current: AxisViewport = { start: 0.2, end: 0.6 }; // width 0.4
      // focus at the left edge of the window (plotFocus 0) should stay put
      const result = zoomDimension(current, 2, 0, NO_LIMIT);
      expect(result.start).toBeCloseTo(0.2);
      expect(getViewportWidth(result)).toBeCloseTo(0.2);
    });

    it('clamps to maxZoom', () => {
      const result = zoomDimension(FULL_VIEWPORT, 1000, 0.5, 4);
      expect(getViewportWidth(result)).toBeCloseTo(0.25); // 1 / maxZoom
    });

    it('cannot zoom out past the full axis', () => {
      const result = zoomDimension({ start: 0.4, end: 0.6 }, 0.001, 0.5, 25);
      expect(getViewportWidth(result)).toBeCloseTo(1);
    });

    it('does not pull back a viewport already zoomed in deeper than maxZoom', () => {
      const current: AxisViewport = { start: 0.45, end: 0.55 }; // zoom 10
      expect(zoomDimension(current, 2, 0.5, 4)).toEqual(current);
    });

    it('zooms out of a viewport zoomed in deeper than maxZoom', () => {
      const result = zoomDimension({ start: 0.45, end: 0.55 }, 0.5, 0.5, 4);
      expect(getViewportWidth(result)).toBeCloseTo(0.2);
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
      expectViewportCloseTo(selectDimension(FULL_VIEWPORT, 0.25, 0.5, NO_LIMIT), { start: 0.25, end: 0.5 });
    });

    it('is order independent', () => {
      expectViewportCloseTo(selectDimension(FULL_VIEWPORT, 0.5, 0.25, NO_LIMIT), { start: 0.25, end: 0.5 });
    });

    it('maps the selection through the current window', () => {
      // window [0.2, 0.6] (width 0.4); select [0, 0.5] of it -> [0.2, 0.4]
      expectViewportCloseTo(selectDimension({ start: 0.2, end: 0.6 }, 0, 0.5, NO_LIMIT), {
        start: 0.2,
        end: 0.4,
      });
    });

    it('respects maxZoom for a tiny selection', () => {
      const result = selectDimension(FULL_VIEWPORT, 0.5, 0.5, 4);
      expect(getViewportWidth(result)).toBeCloseTo(0.25);
    });

    it('keeps the minimum width when a tiny selection is at the start edge', () => {
      expectViewportCloseTo(selectDimension(FULL_VIEWPORT, 0.01, 0.03, 4), { start: 0, end: 0.25 });
    });

    it('keeps the minimum width when a tiny selection is at the end edge', () => {
      expectViewportCloseTo(selectDimension(FULL_VIEWPORT, 0.97, 0.99, 4), { start: 0.75, end: 1 });
    });

    it('never selects a window wider than the current one', () => {
      const result = selectDimension({ start: 0.45, end: 0.55 }, 0.5, 0.5, 4);
      expect(getViewportWidth(result)).toBeCloseTo(0.1);
    });
  });
});

describe('clampDimensionToMaxZoom', () => {
  const maxZoom = 10;

  it('returns the viewport unchanged when already within maxZoom', () => {
    const viewport: AxisViewport = { start: 0.2, end: 0.5 };
    expect(clampDimensionToMaxZoom(viewport, maxZoom)).toBe(viewport);
  });

  it('keeps the full axis', () => {
    expect(clampDimensionToMaxZoom(FULL_VIEWPORT, maxZoom)).toBe(FULL_VIEWPORT);
  });

  it('grows an over-narrow viewport around its centre', () => {
    const result = clampDimensionToMaxZoom({ start: 0.49, end: 0.51 }, maxZoom);
    expect(getViewportWidth(result)).toBeCloseTo(0.1);
    expect((result.start + result.end) / 2).toBeCloseTo(0.5);
  });

  it('keeps the minimum width at an edge by shifting the window, not clipping it', () => {
    expectViewportCloseTo(clampDimensionToMaxZoom({ start: 0, end: 0.01 }, maxZoom), {
      start: 0,
      end: 0.1,
    });
    expectViewportCloseTo(clampDimensionToMaxZoom({ start: 0.99, end: 1 }, maxZoom), {
      start: 0.9,
      end: 1,
    });
  });
});

describe('clampDimensionToMaxZoomAnchored', () => {
  const maxZoom = 4;

  it('keeps the start edge when the end edge moved (traveller drag past maxZoom)', () => {
    const previous: AxisViewport = { start: 0.2, end: 0.6 };
    const next: AxisViewport = { start: 0.2, end: 0.3 }; // width 0.1 < 1/maxZoom
    const result = clampDimensionToMaxZoomAnchored(next, previous, maxZoom);
    expect(result.start).toBeCloseTo(0.2);
    expect(getViewportWidth(result)).toBeCloseTo(0.25);
  });

  it('keeps the end edge when the start edge moved', () => {
    const previous: AxisViewport = { start: 0.2, end: 0.6 };
    const next: AxisViewport = { start: 0.55, end: 0.6 };
    const result = clampDimensionToMaxZoomAnchored(next, previous, maxZoom);
    expect(result.end).toBeCloseTo(0.6);
    expect(getViewportWidth(result)).toBeCloseTo(0.25);
  });

  it('keeps the minimum width by shifting the start when the anchored start is near the end edge', () => {
    const previous: AxisViewport = { start: 0.9, end: 1 };
    const next: AxisViewport = { start: 0.9, end: 0.92 };
    expectViewportCloseTo(clampDimensionToMaxZoomAnchored(next, previous, maxZoom), { start: 0.75, end: 1 });
  });

  it('keeps the minimum width by shifting the end when the anchored end is near the start edge', () => {
    const previous: AxisViewport = { start: 0, end: 0.1 };
    const next: AxisViewport = { start: 0.08, end: 0.1 };
    expectViewportCloseTo(clampDimensionToMaxZoomAnchored(next, previous, maxZoom), { start: 0, end: 0.25 });
  });

  it('passes through a width-preserving move (slide) untouched', () => {
    const previous: AxisViewport = { start: 0.2, end: 0.6 };
    const next: AxisViewport = { start: 0.3, end: 0.7 };
    expect(clampDimensionToMaxZoomAnchored(next, previous, maxZoom)).toBe(next);
  });
});
