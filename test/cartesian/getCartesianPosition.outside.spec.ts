import { describe, expect, it } from 'vitest';
import { getCartesianPosition, isOutsidePosition } from '../../src/cartesian/getCartesianPosition';

const viewBox = { x: 100, y: 50, width: 200, height: 100 };
const offset = 5;

describe('edge-aligned outside label positions', () => {
  it.each([
    ['topLeft', 100, 45, 'start', 'end'],
    ['topRight', 300, 45, 'end', 'end'],
    ['rightTop', 305, 50, 'start', 'start'],
    ['rightBottom', 305, 150, 'start', 'end'],
    ['bottomRight', 300, 155, 'end', 'start'],
    ['bottomLeft', 100, 155, 'start', 'start'],
    ['leftBottom', 95, 150, 'end', 'end'],
    ['leftTop', 95, 50, 'end', 'start'],
  ] as const)('positions %s outside the rectangle', (position, x, y, horizontalAnchor, verticalAnchor) => {
    expect(getCartesianPosition({ viewBox, position, offset })).toEqual({ x, y, horizontalAnchor, verticalAnchor });
    expect(isOutsidePosition(position)).toBe(true);
  });

  it.each([
    ['topLeft', 100, 45],
    ['topRight', 300, 45],
    ['rightTop', 305, 50],
    ['rightBottom', 265, 150],
    ['bottomRight', 260, 155],
    ['bottomLeft', 140, 155],
    ['leftBottom', 135, 150],
    ['leftTop', 95, 50],
  ] as const)('positions %s relative to the edges of a trapezoid', (position, x, y) => {
    expect(
      getCartesianPosition({
        viewBox: { ...viewBox, upperWidth: 200, lowerWidth: 120 },
        position,
        offset,
      }),
    ).toMatchObject({ x, y });
  });

  it('accounts for negative rectangle dimensions', () => {
    expect(
      getCartesianPosition({ viewBox: { ...viewBox, width: -200, height: -100 }, position: 'bottomRight', offset }),
    ).toEqual({ x: -100, y: -55, horizontalAnchor: 'start', verticalAnchor: 'end' });
    expect(
      getCartesianPosition({ viewBox: { ...viewBox, width: -200, height: -100 }, position: 'rightTop', offset }),
    ).toEqual({ x: -105, y: 50, horizontalAnchor: 'end', verticalAnchor: 'end' });
  });

  it.each([
    ['topRight', 200, 50],
    ['bottomLeft', 200, 100],
    ['leftTop', 95, 100],
    ['rightBottom', 95, 100],
  ] as const)('retains clamped space for %s', (position, width, height) => {
    expect(
      getCartesianPosition({
        viewBox,
        parentViewBox: { x: 0, y: 0, width: 400, height: 250 },
        position,
        offset,
        clamp: true,
      }),
    ).toMatchObject({ width, height });
  });
});
