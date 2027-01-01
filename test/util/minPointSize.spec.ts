import { describe, expect, it } from 'vitest';
import { scaleTime } from 'victory-vendor/d3-scale';
import { getMinPointSizeDelta, getSignedDomainLength } from '../../src/util/minPointSize';
import { rechartsScaleFactory } from '../../src/util/scale/RechartsScale';

describe('getSignedDomainLength', () => {
  it.each([
    { domain: [0, 1000], range: [0, 100], expected: 100 },
    { domain: [1000, 0], range: [0, 100], expected: -100 },
    { domain: [0, 1000], range: [100, 0], expected: -100 },
    { domain: [1000, 0], range: [100, 0], expected: 100 },
  ])('should return $expected for time scale with domain $domain and range $range', ({ domain, range, expected }) => {
    // @ts-expect-error the setters of a d3 time scale don't match CustomScaleDefinition
    const scale = rechartsScaleFactory(scaleTime().domain(domain).range(range));
    expect(getSignedDomainLength(scale)).toBe(expected);
  });
});

describe('getMinPointSizeDelta', () => {
  it.each([
    { size: 0, minPointSize: 5, positiveDirection: 100, expected: 5 },
    { size: 0, minPointSize: 5, positiveDirection: -100, expected: -5 },
    { size: 0, minPointSize: -5, positiveDirection: 100, expected: 5 },
    { size: 0, minPointSize: -5, positiveDirection: -100, expected: -5 },
    { size: 2, minPointSize: 5, positiveDirection: -100, expected: 3 },
    { size: -2, minPointSize: 5, positiveDirection: 100, expected: -3 },
    { size: 6, minPointSize: 5, positiveDirection: 100, expected: 0 },
  ])(
    'should return $expected for size=$size, minPointSize=$minPointSize and positiveDirection=$positiveDirection',
    ({ size, minPointSize, positiveDirection, expected }) => {
      expect(getMinPointSizeDelta(size, minPointSize, positiveDirection)).toBe(expected);
    },
  );
});
