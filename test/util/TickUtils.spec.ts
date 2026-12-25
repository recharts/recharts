import { getAngledTickWidth, isVisible } from '../../src/util/TickUtils';

describe('isVisible', () => {
  test.each([
    { sign: 1, position: 50, size: 10, start: 0, end: 100 },
    { sign: 1, position: 50, size: 50, start: 0, end: 100 },
    { sign: 1, position: 50, size: 100, start: 0, end: 100 },
    { sign: 0, position: 50, size: 10, start: 0, end: 100 },
    { sign: 0, position: 50, size: 50, start: 0, end: 100 },
    { sign: 0, position: 50, size: 100, start: 0, end: 100 },
  ])('is returns true if tick is inside limits: (%o)', ({ sign, position, size, start, end }) => {
    expect(isVisible(sign, position, () => size, start, end)).toBeTruthy();
  });

  test.each([
    { sign: -1, position: 50, size: 10, start: 0, end: 100 },
    { sign: -1, position: 50, size: 50, start: 0, end: 100 },
    { sign: -1, position: 50, size: 100, start: 0, end: 100 },
    { sign: 1, position: 50, size: 101, start: 0, end: 100 },
    { sign: 1, position: 10, size: 10_000, start: 50, end: 100 },
    { sign: 1, position: 110, size: 10_000, start: 50, end: 100 },
    { sign: -1, position: 50, size: 101, start: 0, end: 100 },
    { sign: -1, position: 10, size: 10_000, start: 50, end: 100 },
    { sign: -1, position: 110, size: 10_000, start: 50, end: 100 },
  ])('is returns false if tick is outside limits: (%o)', ({ sign, position, size, start, end }) => {
    expect(isVisible(sign, position, () => size, start, end)).toBeFalsy();
  });
});

describe('getAngledTickWidth', () => {
  const value = { width: 40, height: 16 };
  const unit = { width: 10, height: 16 };

  test('adds the width of the unit, because the unit follows the value on the same line', () => {
    expect(getAngledTickWidth(value, unit, 0)).toBeCloseTo(50);
  });

  test('does not add the height of the unit, because the unit is not on a line of its own', () => {
    expect(getAngledTickWidth(value, unit, 90)).toBeCloseTo(16);
    expect(getAngledTickWidth(value, unit, 60)).toBeCloseTo(16 / Math.sin(Math.PI / 3));
  });

  test('is the same as the tick without a unit when there is no unit', () => {
    expect(getAngledTickWidth(value, { width: 0, height: 0 }, 60)).toBeCloseTo(16 / Math.sin(Math.PI / 3));
  });
});
