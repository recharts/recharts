import { describe, test, expect, vi } from 'vitest';
import { minPointSizeCallback } from '../../src/util/BarUtils';

describe('BarUtils', () => {
  describe('minPointSizeCallback', () => {
    test('should return a number if number is passed', () => {
      const minPointSize = minPointSizeCallback(5)(1, 0);
      expect(minPointSize).toEqual(5);
    });

    test('should return a number if a function is passed that returns a number', () => {
      const spy = vi.fn().mockReturnValue(10);
      const minPointSize = minPointSizeCallback(spy)(200, 0);
      expect(spy).toHaveBeenCalledWith(200, 0);
      expect(minPointSize).toEqual(10);
    });

    test('should return a number if a function is passed that takes null and returns a number', () => {
      const spy = vi.fn().mockReturnValue(10);
      const minPointSize = minPointSizeCallback(spy)(null, 0);
      expect(spy).toHaveBeenCalledWith(null, 0);
      expect(minPointSize).toEqual(10);
    });

    test('should return a number if a function is passed that takes undefined and returns a number', () => {
      const spy = vi.fn().mockReturnValue(10);
      const minPointSize = minPointSizeCallback(spy)(undefined, 0);
      expect(spy).toHaveBeenCalledWith(undefined, 0);
      expect(minPointSize).toEqual(10);
    });

    test('should throw an error when any other datatype is passed as value', () => {
      const spy = vi.fn().mockReturnValue(10);
      expect(() => minPointSizeCallback(spy)('100', 0)).toThrow(
        new Error(
          'minPointSize callback function received a value with type of string. Currently only numbers or null/undefined are supported.',
        ),
      );
      expect(spy).not.toHaveBeenCalled();
    });

    test('should not call the function or throw when minPointSize is a number', () => {
      expect(minPointSizeCallback(3)('100', 0)).toEqual(3);
    });
  });
});
