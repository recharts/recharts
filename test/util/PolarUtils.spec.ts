import {
  inRangeOfSector,
  RADIAN,
  degreeToRadian,
  getMaxRadius,
  polarToCartesian,
  radianToDegree,
} from '../../src/util/PolarUtils';

describe('degreeToRadian', () => {
  test.each([
    [0, 0],
    [180, Math.PI],
    [360, Math.PI * 2],
    [90, Math.PI / 2],
  ])('%d degrees should be %d rad', (deg: number, rad: number) => {
    expect(degreeToRadian(deg)).toEqual(rad);
    expect(radianToDegree(rad)).toEqual(deg);
  });
});

describe('polarToCartesian', () => {
  it('should convert zero', () => {
    expect(polarToCartesian(0, 0, 0, 0)).toEqual({ x: 0, y: 0 });
  });

  test.each([
    [0, 0, 1, RADIAN / 2, 1, 0],
    [0, 0, 1, RADIAN, 1, 0],
    [5, 7, 1, RADIAN, 6, 7],
    [0, 0, 15, 0, 15, 0],
  ])('should convert (%d, %d, %d, %d) => {x: %d, y: %d}', (cx, cy, radius, angle, x, y) => {
    const result = polarToCartesian(cx, cy, radius, angle);
    expect(result.x).toBeCloseTo(x, 3);
    expect(result.y).toBeCloseTo(y, 3);
  });
});

describe('getMaxRadius', () => {
  it('should return 0 in trivial case', () => {
    expect(getMaxRadius(0, 0)).toEqual(0);
  });

  test.each([
    [10, 10, 5],
    [4, 10, 2],
    [10, 6, 3],
    [-10, 10, 5],
    [-10, -10, 5],
  ])('w: %d h: %d => %d', (w, h, r) => {
    expect(getMaxRadius(w, h)).toEqual(r);
  });

  it('should include offset', () => {
    expect(getMaxRadius(10, 8, { top: 2, right: 2, bottom: 2, left: 2, width: 0, height: 0, brushBottom: 0 })).toEqual(
      2,
    );
  });
});

describe('inRangeOfSector', () => {
  const viewBox = {
    cx: 100,
    cy: 100,
    innerRadius: 20,
    outerRadius: 40,
    startAngle: 0,
    endAngle: 180,
    clockWise: false,
  };

  const pointerAt = (radius: number, angle: number) => {
    const point = polarToCartesian(100, 100, radius, angle);
    return { relativeX: point.x, relativeY: point.y };
  };

  it('should accept a reconstructed point on the outerRadius boundary', () => {
    expect(inRangeOfSector(pointerAt(40, 30), viewBox)).not.toBeNull();
  });

  it('should accept a reconstructed point on the innerRadius boundary', () => {
    expect(inRangeOfSector(pointerAt(20, 15), viewBox)).not.toBeNull();
  });

  it('should reject a point outside the sector bounds', () => {
    expect(inRangeOfSector(pointerAt(41, 30), viewBox)).toBeNull();
    expect(inRangeOfSector(pointerAt(30, 200), viewBox)).toBeNull();
  });

  it('should keep interior radii unchanged', () => {
    const result = inRangeOfSector(pointerAt(30, 30), viewBox);
    expect(result?.radius).toBeCloseTo(30, 6);
    expect(result?.angle).toBeCloseTo(30, 6);
  });

  it('should accept a point inside a descending sector', () => {
    const descendingViewBox = { ...viewBox, startAngle: 180, endAngle: 0 };
    expect(inRangeOfSector(pointerAt(30, 30), descendingViewBox)).not.toBeNull();
  });

  it('should reject a point outside a descending sector', () => {
    const descendingViewBox = { ...viewBox, startAngle: 180, endAngle: 0 };
    expect(inRangeOfSector(pointerAt(30, 200), descendingViewBox)).toBeNull();
  });

  it('should accept a point inside a sector that crosses the 360 degree seam', () => {
    const seamViewBox = { ...viewBox, startAngle: 350, endAngle: 370 };
    expect(inRangeOfSector(pointerAt(30, 5), seamViewBox)).not.toBeNull();
  });

  it('should reject a point outside a sector that crosses the 360 degree seam', () => {
    const seamViewBox = { ...viewBox, startAngle: 350, endAngle: 370 };
    expect(inRangeOfSector(pointerAt(30, 20), seamViewBox)).toBeNull();
  });
});
