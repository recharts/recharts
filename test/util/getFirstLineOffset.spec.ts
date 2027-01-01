import { describe, expect, it } from 'vitest';
import { getFirstLineOffset } from '../../src/util/getFirstLineOffset';

describe('getFirstLineOffset', () => {
  describe('verticalAnchor="start"', () => {
    it.each([
      ['0.71em', '0.71em'],
      ['.5em', '0.5em'],
      ['-.5em', '-0.5em'],
      ['+2px', '2px'],
      [' 2px ', '2px'],
      [10, '10'],
      ['50%', '50%'],
      ['20PX', '20px'],
      ['1cap', '1cap'],
      // `e` starts an exponent only if digits follow it
      ['1e1px', '10px'],
      ['1E-1em', '0.1em'],
      ['1em', '1em'],
      ['1ex', '1ex'],
    ])('moves the first line down by capHeight %s', (capHeight, dy) => {
      expect(getFirstLineOffset('start', 3, '1em', capHeight)).toEqual({ dy, y: 0 });
    });

    it.each([
      ['1in', 96],
      ['1pc', 16],
      ['72pt', 96],
      ['2.54cm', 96],
      ['25.4mm', 96],
      ['101.6Q', 96],
      ['101.6q', 96],
    ])('converts the absolute length %s to px', (capHeight, expected) => {
      const { dy, y } = getFirstLineOffset('start', 1, '1em', capHeight);
      expect(dy).toMatch(/px$/);
      expect(parseFloat(dy ?? '')).toBeCloseTo(expected, 8);
      expect(y).toBe(0);
    });
  });

  describe('verticalAnchor="end"', () => {
    it.each([
      [1, '1em', '0em'],
      [3, '1em', '-2em'],
      [3, 20, '-40'],
      [3, '20px', '-40px'],
      [3, '-1em', '2em'],
    ])('moves %s lines with lineHeight %s up', (lineCount, lineHeight, dy) => {
      expect(getFirstLineOffset('end', lineCount, lineHeight, '0.71em')).toEqual({ dy, y: 0 });
    });

    it('ignores a capHeight that is not a length', () => {
      expect(getFirstLineOffset('end', 2, '1em', 'nonsense')).toEqual({ dy: '-1em', y: 0 });
    });
  });

  describe('verticalAnchor="middle"', () => {
    it.each([
      ['same unit', 3, '1em', '0.5em', '-0.75em'],
      ['number and px', 3, 20, '10px', '-15px'],
      ['px and number', 3, '20px', 10, '-15px'],
      ['two numbers', 3, 20, 10, '-15'],
      ['two absolute units', 3, '1in', '10px', '-91px'],
      ['a single line, where lineHeight does not matter', 1, '20px', '0.71em', '0.355em'],
      ['zero capHeight', 3, '1em', 0, '-1em'],
      ['zero lineHeight', 3, 0, '1em', '0.5em'],
    ])('returns a single length for %s', (_, lineCount, lineHeight, capHeight, dy) => {
      expect(getFirstLineOffset('middle', lineCount, lineHeight, capHeight)).toEqual({ dy, y: 0 });
    });

    it.each([
      [20, '0.71em', { dy: '0.355em', y: -20 }],
      ['20px', '0.71em', { dy: '0.355em', y: -20 }],
      ['1in', '0.71em', { dy: '0.355em', y: -96 }],
      ['1em', '10px', { dy: '-1em', y: 5 }],
      ['1em', 10, { dy: '-1em', y: 5 }],
    ])('moves the px part to y for lineHeight %s and capHeight %s', (lineHeight, capHeight, expected) => {
      expect(getFirstLineOffset('middle', 3, lineHeight, capHeight)).toEqual(expected);
    });

    it('returns no dy for two different relative units', () => {
      expect(getFirstLineOffset('middle', 3, '1rem', '0.71em')).toEqual({ dy: undefined, y: 0 });
    });
  });

  it.each(['', '.', '.em', 'em', '10px + 4px', '10px6px', '--1em', 'calc(1em)', '$&', NaN, Infinity])(
    'returns no dy if the input is not a plain length: %s',
    input => {
      const expected = { dy: undefined, y: 0 };
      expect(getFirstLineOffset('start', 2, '1em', input)).toEqual(expected);
      expect(getFirstLineOffset('middle', 2, '1em', input)).toEqual(expected);
      expect(getFirstLineOffset('middle', 2, input, '1em')).toEqual(expected);
      expect(getFirstLineOffset('end', 2, input, '1em')).toEqual(expected);
    },
  );
});
