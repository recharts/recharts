import { describe, expect, it } from 'vitest';
import { axisProjectionBetween, geometriesEqual, invertProjection } from '../../../src/util/zoom/projectionMath';
import {
  IDENTITY_PROJECTION,
  isIdentityProjection,
  projectLength,
  projectNullablePosition,
  projectPosition,
  ZoomProjection,
} from '../../../src/util/zoom/projection';
import { applyViewportToRange } from '../../../src/util/zoom/viewport';

describe('axisProjectionBetween', () => {
  it('is the identity when the range is too small for a finite scale', () => {
    expect(axisProjectionBetween([0, Number.MIN_VALUE], [0, 100])).toEqual({ scale: 1, offset: 0 });
  });

  it('maps every position of the un-zoomed range to where the zoomed range puts it', () => {
    const range: [number, number] = [5, 95];
    const zoomed = applyViewportToRange(range, { start: 0.25, end: 0.75 });
    const projection = axisProjectionBetween(range, zoomed);

    expect(projection).toEqual({ scale: 2, offset: -50 });
    // the visible quarter-to-three-quarters fills the plot
    expect(projection.scale * 27.5 + projection.offset).toBe(5);
    expect(projection.scale * 72.5 + projection.offset).toBe(95);
  });

  it('works on a reversed range, such as a value y axis', () => {
    const range: [number, number] = [95, 5];
    const zoomed = applyViewportToRange(range, { start: 0, end: 0.5 });
    const projection = axisProjectionBetween(range, zoomed);

    expect(projection.scale * 95 + projection.offset).toBe(95);
    expect(projection.scale * 50 + projection.offset).toBe(5);
  });

  it('is the identity when not zoomed, or when a range is missing or empty', () => {
    expect(axisProjectionBetween([5, 95], [5, 95])).toEqual({ scale: 1, offset: 0 });
    expect(axisProjectionBetween(undefined, [5, 95])).toEqual({ scale: 1, offset: 0 });
    expect(axisProjectionBetween([5, 95], undefined)).toEqual({ scale: 1, offset: 0 });
    expect(axisProjectionBetween([5, 5], [0, 10])).toEqual({ scale: 1, offset: 0 });
  });
});

describe('projecting positions and lengths', () => {
  const projection: ZoomProjection = { x: { scale: 2, offset: -50 }, y: { scale: 1, offset: 0 } };

  it('moves positions and stretches lengths along a dimension', () => {
    expect(projectPosition(projection, 'x', 30)).toBe(10);
    expect(projectPosition(projection, 'y', 30)).toBe(30);
    expect(projectLength(projection, 'x', 10)).toBe(20);
  });

  it('passes missing positions through', () => {
    expect(projectNullablePosition(projection, 'x', null)).toBeNull();
    expect(projectNullablePosition(projection, 'x', undefined)).toBeUndefined();
    expect(projectNullablePosition(projection, 'x', 30)).toBe(10);
  });

  it('undoes a projection with its inverse', () => {
    const inverse = invertProjection(projection);
    expect(projectPosition(inverse, 'x', projectPosition(projection, 'x', 30))).toBeCloseTo(30);
    expect(projectLength(inverse, 'x', projectLength(projection, 'x', 10))).toBeCloseTo(10);
  });

  it('keeps the identity as it is', () => {
    expect(isIdentityProjection(IDENTITY_PROJECTION)).toBe(true);
    expect(isIdentityProjection(projection)).toBe(false);
    expect(invertProjection(IDENTITY_PROJECTION)).toBe(IDENTITY_PROJECTION);
  });
});

describe('geometriesEqual', () => {
  it('compares one object with each of several others', () => {
    const shared = { x: 1 };
    expect(geometriesEqual([shared, shared], [{ x: 1 }, { x: 1 }])).toBe(true);
    expect(geometriesEqual([shared, shared], [{ x: 1 }, { x: 2 }])).toBe(false);
  });

  const payload = { name: 'A' };

  it('ignores the floating point noise of a projection round trip', () => {
    expect(geometriesEqual([{ x: 0.1 + 0.2, y: 5, payload }], [{ x: 0.3, y: 5, payload }])).toBe(true);
    expect(
      geometriesEqual({ points: [{ x: 1000.0000000001 }], baseLine: 95 }, { points: [{ x: 1000 }], baseLine: 95 }),
    ).toBe(true);
  });

  it('tells apart geometries that really differ', () => {
    expect(geometriesEqual([{ x: 1, y: 5 }], [{ x: 1.01, y: 5 }])).toBe(false);
    expect(geometriesEqual([{ x: 1 }], [{ x: 1 }, { x: 2 }])).toBe(false);
    expect(geometriesEqual({ x: 1 }, { x: 1, y: 2 })).toBe(false);
    expect(geometriesEqual({ x: 1, fill: 'red' }, { x: 1, fill: 'blue' })).toBe(false);
    expect(geometriesEqual(5, undefined)).toBe(false);
  });

  it('compares data payloads and other objects by reference', () => {
    expect(geometriesEqual([{ payload }], [{ payload }])).toBe(true);
    expect(geometriesEqual([{ payload }], [{ payload: { name: 'A' } }])).toBe(true);
    class Node {
      constructor(public readonly value: number) {}
    }
    expect(geometriesEqual([{ node: new Node(1) }], [{ node: new Node(1) }])).toBe(false);
  });
});

describe('geometriesEqual on cyclic data', () => {
  type Row = { name: string; self?: Row };
  const cyclic = (name: string): Row => {
    const row: Row = { name };
    row.self = row;
    return row;
  };

  it('terminates, and still tells the rows apart', () => {
    expect(geometriesEqual([{ payload: cyclic('A') }], [{ payload: cyclic('A') }])).toBe(true);
    expect(geometriesEqual([{ payload: cyclic('A') }], [{ payload: cyclic('B') }])).toBe(false);
  });
});
