import { describe } from 'vitest';
import Decimal from 'decimal.js-light';
import {
  calculateStep,
  getAdaptiveStep,
  getSnap125Step,
  getNiceTickValues,
  getTickOfSingleValue,
  getTickValuesFixedDomain,
  getValidInterval,
} from '../../../src/util/scale/getNiceTickValues';

describe('getNiceTickValues', () => {
  describe('getValidInterval', () => {
    it('should return correct interval', () => {
      const [min, max] = getValidInterval([0, 10]);
      expect(min).toBe(0);
      expect(max).toBe(10);
    });
  });

  describe('getAdaptiveStep', () => {
    it('should return 0 when roughStep is less than 0', () => {
      const roughStep = new Decimal(-0.5);
      const formattedStep = getAdaptiveStep(roughStep, true, 0);
      expect(formattedStep.toNumber()).toBe(0);
    });

    it('should return correct step', () => {
      const roughStep = new Decimal(0.5);
      const formattedStep = getAdaptiveStep(roughStep, true, 0);
      expect(formattedStep.toNumber()).toBe(0.5);
    });

    it('should return bigger step for bigger numbers', () => {
      const roughStep = new Decimal(3.45687e9);
      const formattedStep = getAdaptiveStep(roughStep, true, 0);
      expect(formattedStep.toNumber()).toBe(3.5e9);
    });

    it('should return smaller step for small numbers', () => {
      const roughStep = new Decimal(9.6341e-9);
      const formattedStep = getAdaptiveStep(roughStep, true, 0);
      expect(formattedStep.toNumber()).toBe(1e-8);
    });

    it('should return correct step without decimals', () => {
      const roughStep = new Decimal(0.5);
      const formattedStep = getAdaptiveStep(roughStep, false, 0);
      expect(formattedStep.toNumber()).toBe(1);
    });
  });

  describe('getTickOfSingleValue', () => {
    it('should generate ticks for single value', () => {
      const ticks = getTickOfSingleValue(5, 5, true);
      expect(ticks).toEqual([3, 4, 5, 6, 7]);
    });

    it('should generate ticks for single decimal value', () => {
      const ticks = getTickOfSingleValue(5.5, 5, true);
      expect(ticks).toEqual([3, 4, 5, 6, 7]);
    });

    it('should generate ticks for single value with decimals and allowDecimals false', () => {
      const ticks = getTickOfSingleValue(5.5, 5, false);
      expect(ticks).toEqual([3, 4, 5, 6, 7]);
    });

    it('should generate ticks for single value with decimals', () => {
      const ticks = getTickOfSingleValue(0.5, 5, true);
      expect(ticks).toEqual([0.3, 0.4, 0.5, 0.6, 0.7]);
    });

    it('should generate ticks for single value with decimals and allowDecimals false', () => {
      const ticks = getTickOfSingleValue(0.5, 5, false);
      expect(ticks).toEqual([-2, -1, +0, 1, 2]);
    });

    it('should generate 3 ticks for single value with decimal between 0 and 1', () => {
      const ticks = getTickOfSingleValue(0.5, 3, false);
      expect(ticks).toEqual([-1, +0, 1]);
    });
  });

  describe('calculateStep', () => {
    it('should return zeros for non-finite calculations', () => {
      const step = calculateStep(Infinity, Infinity, 5, true, 0);
      expect(step.step.toNumber()).toBe(0);
      expect(step.tickMin.toNumber()).toBe(0);
      expect(step.tickMax.toNumber()).toBe(0);
    });

    it('should calculate step correctly', () => {
      const step = calculateStep(100, 200, 5, true, 0);
      expect(step.step.toNumber()).toBe(25);
      expect(step.tickMin.toNumber()).toBe(100);
      expect(step.tickMax.toNumber()).toBe(200);
    });

    it('should contains 0 when min <= 0 and max >= 0', () => {
      const step = calculateStep(-100, 100, 5, true, 0);
      expect(step.step.toNumber()).toBe(50);
      expect(step.tickMin.toNumber()).toBe(-100);
      expect(step.tickMax.toNumber()).toBe(100);
    });

    it('should use 3 ticks when the interval contains 0 but fewer are requested', () => {
      const step = calculateStep(-100, 100, 2, true, 0);
      expect(step.step.toNumber()).toBe(100);
      expect(step.tickMin.toNumber()).toBe(-100);
      expect(step.tickMax.toNumber()).toBe(100);
    });
  });

  describe('getNiceTickValues', () => {
    it('should return correct ticks with positive integer and odd tick count', () => {
      const scales = getNiceTickValues([5, 5], 3);
      expect(scales).toEqual([4, 5, 6]);
    });

    it('should return correct ticks with positive integer and even tick count', () => {
      const scales = getNiceTickValues([5, 5], 4);
      expect(scales).toEqual([4, 5, 6, 7]);
    });

    it('should return correct ticks with negative integer and odd tick count', () => {
      const scales = getNiceTickValues([-5, -5], 5);
      expect(scales).toEqual([-7, -6, -5, -4, -3]);
    });

    it('should return correct ticks with negative integer and even tick count', () => {
      const scales = getNiceTickValues([-5, -5], 2);
      expect(scales).toEqual([-5, -4]);
    });

    it('should return correct ticks with all zeros and odd tick count', () => {
      const scales = getNiceTickValues([0, 0], 5);
      expect(scales).toEqual([0, 1, 2, 3, 4]);
    });

    it('should return correct ticks with all zeros and even tick count', () => {
      const scales = getNiceTickValues([0, 0], 4);
      expect(scales).toEqual([0, 1, 2, 3]);
    });

    it('should return correct ticks with positive pure decimal and odd tick count', () => {
      const scales = getNiceTickValues([0.05, 0.05], 3);
      expect(scales).toEqual([0.04, 0.05, 0.06]);
    });

    it('should return correct ticks with positive pure decimal and odd tick count not allow decimals', () => {
      const scales = getNiceTickValues([0.05, 0.05], 3, false);
      expect(scales).toEqual([-1, 0, 1]);
    });

    it('should return correct ticks with positive pure decimal and even tick count', () => {
      const scales = getNiceTickValues([0.8, 0.8], 4);
      expect(scales).toEqual([0.7, 0.8, 0.9, 1]);
    });

    it('should return correct ticks with positive unpure decimal and odd tick count', () => {
      const scales = getNiceTickValues([5.2, 5.2], 3);
      expect(scales).toEqual([4, 5, 6]);
    });

    it('should return correct ticks with positive unpure decimal and odd tick count not allow decimals', () => {
      const scales = getNiceTickValues([5.2, 5.2], 3, false);
      expect(scales).toEqual([4, 5, 6]);
    });

    it('should return correct ticks with positive unpure decimal and even tick count', () => {
      const scales = getNiceTickValues([3.92, 3.92], 2);
      expect(scales).toEqual([3, 4]);
    });

    it('should return correct ticks with negative pure decimal and odd tick count', () => {
      const scales = getNiceTickValues([-0.053, -0.053], 5);
      expect(scales).toEqual([-0.08, -0.07, -0.06, -0.05, -0.04]);
    });

    it('should return correct ticks with negative pure decimal and odd tick count not allow decimals', () => {
      const scales = getNiceTickValues([-0.053, -0.053], 5, false);
      expect(scales).toEqual([-3, -2, -1, 0, 1]);
    });

    it('should return correct ticks with negative pure decimal and even tick count', () => {
      const scales = getNiceTickValues([-0.832, -0.832], 4);
      expect(scales).toEqual([-1, -0.9, -0.8, -0.7]);
    });

    it('should return correct ticks with negative unpure decimal and odd tick count', () => {
      const scales = getNiceTickValues([-5.2, -5.2], 3);
      expect(scales).toEqual([-7, -6, -5]);
    });

    it('should return correct ticks with negative unpure decimal and even tick count', () => {
      const scales = getNiceTickValues([-3.92, -3.92], 2);
      expect(scales).toEqual([-4, -3]);
    });

    it('should return correct ticks with Infinity values', () => {
      const scales = getNiceTickValues([Infinity, Infinity], 5);
      expect(scales).toEqual([Infinity, Infinity, Infinity, Infinity, Infinity]);
    });

    it('should return correct ticks with -Infinity values', () => {
      const scales = getNiceTickValues([-Infinity, -Infinity], 5);
      expect(scales).toEqual([-Infinity, -Infinity, -Infinity, -Infinity, -Infinity]);
    });

    it('should return correct ticks with unequal values of positive integer', () => {
      const scales = getNiceTickValues([1, 5], 5);
      expect(scales).toEqual([1, 2, 3, 4, 5]);
    });

    it('should return correct ticks with unequal values of negative to positive integer & has odd ticks', () => {
      const scales = getNiceTickValues([-5, 95], 7);
      expect(scales).toEqual([-20, 0, 20, 40, 60, 80, 100]);
    });

    it('should return correct ticks with unequal values of negative integer', () => {
      const scales = getNiceTickValues([-105, -25], 6);
      expect(scales).toEqual([-120, -100, -80, -60, -40, -20]);
    });

    it('should return correct ticks with min is bigger than max & has odd ticks', () => {
      const scales = getNiceTickValues([67, 5], 5);
      expect(scales).toEqual([80, 60, 40, 20, 0]);
    });

    it('should return correct ticks with min is bigger than max & has even ticks', () => {
      const scales = getNiceTickValues([67, 5], 4);
      expect(scales).toEqual([75, 50, 25, 0]);
    });

    it('should return correct ticks with float [39.9156, 42.5401, 5]', () => {
      const scales = getNiceTickValues([39.9156, 42.5401], 5);
      expect(scales).toEqual([39.9, 40.6, 41.3, 42, 42.7]);
    });

    it('should return correct ticks with float [0.3885416666666666, 0.04444444444444451, 5]', () => {
      const scales = getNiceTickValues([0.3885416666666666, 0.04444444444444451], 5);
      expect(scales).toEqual([0.4, 0.3, 0.2, 0.1, 0]);
    });

    it('should return correct ticks with float [-4.10389, 0.59414, 7]', () => {
      const scales = getNiceTickValues([-4.10389, 0.59414], 7);
      expect(scales).toEqual([-4.25, -3.4, -2.55, -1.7, -0.85, 0, 0.85]);
    });

    it('should return correct ticks with float [-4.10389, 0.59414, 7] not allow decimals', () => {
      const scales = getNiceTickValues([-4.10389, 0.59414], 7, false);
      expect(scales).toEqual([-5, -4, -3, -2, -1, 0, 1]);
    });

    it('should return correct ticks with integers [0, 14, 5]', () => {
      const scales = getNiceTickValues([0, 14], 5);
      expect(scales).toEqual([0, 4, 8, 12, 16]);
    });

    it('should return correct ticks with integers [0, 1, 5]', () => {
      const scales = getNiceTickValues([0, 1], 5);
      expect(scales).toEqual([0, 0.25, 0.5, 0.75, 1]);
    });

    it('should return correct ticks with integers [0, 1e+100, 6]', () => {
      const scales = getNiceTickValues([0, 1e100], 6);
      expect(scales).toEqual([0, 2e99, 4e99, 6e99, 8e99, 1e100]);
    });

    it('should return correct ticks with Infinity values [-Infinity, Infinity, 5]', () => {
      const scales = getNiceTickValues([-Infinity, Infinity], 5);
      expect(scales).toEqual([-Infinity, Infinity, Infinity, Infinity, Infinity]);
    });

    it('should return correct ticks with Infinity values [-Infinity, 100, 5]', () => {
      const scales = getNiceTickValues([-Infinity, 100], 5);
      expect(scales).toEqual([-Infinity, -Infinity, -Infinity, -Infinity, 100]);
    });

    it('should return correct ticks with Infinity values [-100, Infinity, 5]', () => {
      const scales = getNiceTickValues([-100, Infinity], 5);
      expect(scales).toEqual([-100, Infinity, Infinity, Infinity, Infinity]);
    });

    it('should always return at least two ticks for an infinite domain', () => {
      // `count` is clamped to a minimum of 2, so the Infinity branch must use it too.
      // Passing 0 or 1 used to build Array(-1) (RangeError) or a single-element array.
      expect(getNiceTickValues([0, Infinity], 0)).toEqual([0, Infinity]);
      expect(getNiceTickValues([0, Infinity], 1)).toEqual([0, Infinity]);
      expect(getNiceTickValues([-Infinity, 100], 0)).toEqual([-Infinity, 100]);
      expect(getNiceTickValues([-Infinity, 100], 1)).toEqual([-Infinity, 100]);
    });

    it('should return correct ticks with very small values [0, 0.000013202017268238587, 5]', () => {
      const scales = getNiceTickValues([0, 0.000013202017268238587], 5);
      expect(scales).toEqual([0, 0.0000035, 0.000007, 0.0000105, 0.000014]);
    });

    it('should return 3 ticks when the interval contains 0 and only 2 ticks are requested', () => {
      expect(getNiceTickValues([-10, 10], 2)).toEqual([-10, 0, 10]);
      expect(getNiceTickValues([-1, 100], 2)).toEqual([-100, 0, 100]);
    });

    it('should return 3 ticks when the interval contains 0, 2 ticks are requested and decimals are not allowed', () => {
      expect(getNiceTickValues([-0.5, 0.5], 2, false)).toEqual([-1, 0, 1]);
    });

    it('should return 3 reversed ticks when min is bigger than max, the interval contains 0 and 2 ticks are requested', () => {
      expect(getNiceTickValues([10, -10], 2)).toEqual([10, 0, -10]);
    });

    it("should return 3 ticks when the interval contains 0, 2 ticks are requested and niceTicks is 'snap125'", () => {
      expect(getNiceTickValues([-10, 10], 2, true, 'snap125')).toEqual([-10, 0, 10]);
    });

    it('should still return 2 ticks when the interval only touches 0 at an end', () => {
      expect(getNiceTickValues([0, 10], 2)).toEqual([0, 10]);
      expect(getNiceTickValues([-10, 0], 2)).toEqual([-10, 0]);
      expect(getNiceTickValues([0, 10], 2, true, 'snap125')).toEqual([0, 10]);
      expect(getNiceTickValues([-10, 0], 2, true, 'snap125')).toEqual([-10, 0]);
      expect(getNiceTickValues([0, 10], 2, false)).toEqual([0, 10]);
      expect(getNiceTickValues([-10, 0], 2, false, 'snap125')).toEqual([-10, 0]);
    });
  });

  describe('getSnap125Step', () => {
    it('should return 0 when roughStep is less than 0', () => {
      const roughStep = new Decimal(-0.5);
      const formattedStep = getSnap125Step(roughStep, true, 0);
      expect(formattedStep.toNumber()).toBe(0);
    });

    it('should snap to the nearest nice number', () => {
      const roughStep = new Decimal(3.5);
      const formattedStep = getSnap125Step(roughStep, true, 0);
      expect(formattedStep.toNumber()).toBe(5);
    });

    it('should return 0.25 for roughStep of 0.25', () => {
      const formattedStep = getSnap125Step(new Decimal(0.25), true, 0);
      expect(formattedStep.toNumber()).toBe(0.25);
    });

    it('should return 0.5 for roughStep of 0.5', () => {
      const formattedStep = getSnap125Step(new Decimal(0.5), true, 0);
      expect(formattedStep.toNumber()).toBe(0.5);
    });

    it('should snap up to next order of magnitude when normalized > 5', () => {
      const formattedStep = getSnap125Step(new Decimal(7.3), true, 0);
      expect(formattedStep.toNumber()).toBe(10);
    });

    it('should return bigger step for bigger numbers', () => {
      const roughStep = new Decimal(3.45687e9);
      const formattedStep = getSnap125Step(roughStep, true, 0);
      expect(formattedStep.toNumber()).toBe(5e9);
    });

    it('should return smaller step for small numbers', () => {
      const roughStep = new Decimal(9.6341e-9);
      const formattedStep = getSnap125Step(roughStep, true, 0);
      expect(formattedStep.toNumber()).toBe(1e-8);
    });

    it('should return correct step without decimals', () => {
      const roughStep = new Decimal(0.5);
      const formattedStep = getSnap125Step(roughStep, false, 0);
      expect(formattedStep.toNumber()).toBe(1);
    });
  });

  describe("getNiceTickValues with niceTicks='snap125'", () => {
    it('should produce nicer ticks for [0, 14], 5 (step of 5 instead of 4)', () => {
      const scales = getNiceTickValues([0, 14], 5, true, 'snap125');
      expect(scales).toEqual([0, 5, 10, 15, 20]);
    });

    it('should return correct ticks with [0, 1], 5', () => {
      const scales = getNiceTickValues([0, 1], 5, true, 'snap125');
      expect(scales).toEqual([0, 0.25, 0.5, 0.75, 1]);
    });

    it('should produce nice ticks for [-5, 95], 7', () => {
      const scales = getNiceTickValues([-5, 95], 7, true, 'snap125');
      expect(scales).toEqual([-20, 0, 20, 40, 60, 80, 100]);
    });

    it('should produce nice ticks for negative ranges [-105, -25], 6', () => {
      const scales = getNiceTickValues([-105, -25], 6, true, 'snap125');
      expect(scales).toEqual([-120, -100, -80, -60, -40, -20]);
    });

    it('should produce nice ticks when min > max (reversed) [67, 5], 5', () => {
      const scales = getNiceTickValues([67, 5], 5, true, 'snap125');
      expect(scales).toEqual([80, 60, 40, 20, 0]);
    });

    it('should return correct ticks with small range [1, 5], 5', () => {
      const scales = getNiceTickValues([1, 5], 5, true, 'snap125');
      expect(scales).toEqual([1, 2, 3, 4, 5]);
    });

    it('should produce nicer integer ticks for float range [39.9156, 42.5401], 5', () => {
      const scales = getNiceTickValues([39.9156, 42.5401], 5, true, 'snap125');
      expect(scales).toEqual([39, 40, 41, 42, 43]);
    });

    it('should produce nicer integer ticks for negative-to-positive float range [-4.10389, 0.59414], 7', () => {
      const scales = getNiceTickValues([-4.10389, 0.59414], 7, true, 'snap125');
      expect(scales).toEqual([-5, -4, -3, -2, -1, 0, 1]);
    });

    it('should produce nice ticks for very small values [0, 0.000013202017268238587], 5', () => {
      const scales = getNiceTickValues([0, 0.000013202017268238587], 5, true, 'snap125');
      expect(scales).toEqual([0, 0.000005, 0.00001, 0.000015, 0.00002]);
    });

    it('should handle very large numbers [0, 1e100], 6', () => {
      const scales = getNiceTickValues([0, 1e100], 6, true, 'snap125');
      expect(scales).toEqual([0, 2e99, 4e99, 6e99, 8e99, 1e100]);
    });

    it('should return 3 ticks when the interval contains 0 and only 2 ticks are requested', () => {
      expect(getNiceTickValues([-10, 10], 2, true, 'snap125')).toEqual([-10, 0, 10]);
      expect(getNiceTickValues([-10, 10], 2, false, 'snap125')).toEqual([-10, 0, 10]);
    });
  });

  describe("getTickValuesFixedDomain with niceTicks='snap125'", () => {
    it('should produce nice step ticks constrained to domain [0, 14], 5', () => {
      const scales = getTickValuesFixedDomain([0, 14], 5, true, 'snap125');
      expect(scales).toEqual([0, 5, 10, 14]);
    });

    it('should return correct ticks with [0, 1], 5', () => {
      const scales = getTickValuesFixedDomain([0, 1], 5, true, 'snap125');
      expect(scales).toEqual([0, 0.25, 0.5, 0.75, 1]);
    });

    it('should produce nice step ticks constrained to domain [-5, 95], 7', () => {
      const scales = getTickValuesFixedDomain([-5, 95], 7, true, 'snap125');
      expect(scales).toEqual([-5, 15, 35, 55, 75, 95]);
    });

    it('should produce nice round step ticks for [0, 100], 6', () => {
      const scales = getTickValuesFixedDomain([0, 100], 6, true, 'snap125');
      expect(scales).toEqual([0, 20, 40, 60, 80, 100]);
    });

    it('should produce stable ticks for log-like positive domains', () => {
      const scales = getTickValuesFixedDomain([1, 1000], 5, true, 'snap125');
      expect(scales).toEqual([1, 251, 501, 751, 1000]);
    });
  });

  describe("getNiceTickValues with niceTicks='snap125' for symlog-like domains", () => {
    it('should include zero when domain spans negative and positive values', () => {
      const scales = getNiceTickValues([-1000, 1000], 5, true, 'snap125');
      expect(scales).toEqual([-1000, -500, 0, 500, 1000]);
    });
  });
});

describe('ticks of a domain that is only float noise wide', () => {
  // 0.1 + 0.2 is 0.30000000000000004, the next number after 0.3 that JavaScript can represent.
  const domain: [number, number] = [0.3, 0.1 + 0.2];

  it.each(['auto', 'snap125'] as const)('should not repeat a tick with niceTicks=%s', niceTicks => {
    expect(getNiceTickValues(domain, 5, true, niceTicks)).toEqual([0.3, 0.30000000000000004]);
    expect(getTickValuesFixedDomain(domain, 5, true, niceTicks)).toEqual([0.3, 0.30000000000000004]);
  });

  it('should not repeat a tick in a reversed domain', () => {
    expect(getNiceTickValues([0.1 + 0.2, 0.3], 5)).toEqual([0.30000000000000004, 0.3]);
  });
});
