import { describe, expect, it } from 'vitest';
import { zoomedLineLengths } from '../../src/cartesian/zoomedLineLength';
import { IDENTITY_PROJECTION, ZoomProjection } from '../../src/util/zoom/projection';

// x stretched twice around the middle of a 0-100 plot, y left alone
const ZOOM_X: ZoomProjection = { x: { scale: 2, offset: -50 }, y: { scale: 1, offset: 0 } };

// a steep segment (length 50) followed by a flat one (length 30): only the flat one stretches with x
const points = [
  { x: 0, y: 0 },
  { x: 0, y: 50 },
  { x: 30, y: 50 },
];

describe('zoomedLineLengths', () => {
  it('passes the measured length through when not zoomed', () => {
    const lengths = zoomedLineLengths(80, points, IDENTITY_PROJECTION, IDENTITY_PROJECTION, false);
    expect(lengths.unzoomed).toBe(80);
    expect(lengths.zoomed).toBe(80);
    expect(lengths.toZoomed(25)).toBe(25);
  });

  it('maps a length to the zoomed length that ends at the same place in the data', () => {
    const lengths = zoomedLineLengths(80, points, IDENTITY_PROJECTION, ZOOM_X, false);
    expect(lengths.unzoomed).toBe(80);
    expect(lengths.zoomed).toBe(110);
    // halfway up the steep segment, which the zoom does not stretch
    expect(lengths.toZoomed(25)).toBeCloseTo(25);
    // the end of the steep segment
    expect(lengths.toZoomed(50)).toBeCloseTo(50);
    // halfway along the flat segment, which is twice as long when zoomed
    expect(lengths.toZoomed(65)).toBeCloseTo(80);
  });

  it('reads the measured length with the zoom the path was rendered with', () => {
    // the DOM still holds the zoomed path, measured at 110, while rendering without zoom
    const lengths = zoomedLineLengths(110, points, ZOOM_X, IDENTITY_PROJECTION, false);
    expect(lengths.unzoomed).toBeCloseTo(80);
    expect(lengths.zoomed).toBeCloseTo(80);
    expect(lengths.toZoomed(65)).toBeCloseTo(65);
  });

  it('does not count a gap in the line, unless it is connected', () => {
    const withGap = [
      { x: 0, y: 0 },
      { x: 0, y: 50 },
      { x: null, y: null },
      { x: 30, y: 50 },
      { x: 60, y: 50 },
    ];
    expect(zoomedLineLengths(80, withGap, IDENTITY_PROJECTION, ZOOM_X, false).zoomed).toBeCloseTo(80 * (110 / 80));
    expect(zoomedLineLengths(80, withGap, IDENTITY_PROJECTION, ZOOM_X, true).zoomed).toBeCloseTo(80 * (170 / 110));
  });
});
