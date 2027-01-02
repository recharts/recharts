import { reduceCSSCalc, safeEvaluateExpression } from '../../src/util/ReduceCSSCalc';

describe('number calculate', () => {
  const evaluateExpressionFloat = (str: string) => parseFloat(safeEvaluateExpression(str));
  it('without parentheses, simple', () => {
    expect(evaluateExpressionFloat('1 + 2 + 3')).toEqual(6);
    expect(evaluateExpressionFloat('1 - 2 - 3')).toEqual(-4);
    expect(evaluateExpressionFloat('1 * 2 * 3')).toEqual(6);
    expect(evaluateExpressionFloat('1 / 2 / 3')).toBeCloseTo(0.16666666, 5);

    expect(evaluateExpressionFloat('1.1 + 2.2 + 3.3')).toEqual(6.6);
    expect(evaluateExpressionFloat('1.1 - 2.2 - 3.3')).toEqual(-4.4);
    expect(evaluateExpressionFloat('1.1 * 2.2 * 3.3')).toBeCloseTo(7.986, 5);
    expect(evaluateExpressionFloat('1.1 / 2.2 / 3.3')).toBeCloseTo(0.15151515, 5);

    expect(evaluateExpressionFloat('1.111 + 2 + 3.333')).toEqual(6.444);
    expect(evaluateExpressionFloat('1.111 - 2 - 3.333')).toEqual(-4.222);
    expect(evaluateExpressionFloat('1.111 * 2 * 3.333')).toBeCloseTo(7.405926, 5);
    expect(evaluateExpressionFloat('1.111 / 2 / 3.333')).toBeCloseTo(0.16666666, 5);

    expect(evaluateExpressionFloat('zxcvdf + asdqwe')).toEqual(NaN);
    expect(evaluateExpressionFloat('zxcvdf - asdqwe')).toEqual(NaN);
    expect(evaluateExpressionFloat('zxcvdf * asdqwe')).toEqual(NaN);
    expect(evaluateExpressionFloat('zxcvdf / asdqwe')).toEqual(NaN);
  });

  it('without parentheses, composite', () => {
    expect(evaluateExpressionFloat('1 + 2 - 3 / 4 * 5')).toEqual(-0.75);
    expect(evaluateExpressionFloat('1 * 2 + 3 - 4 / 5')).toEqual(4.2);
    expect(evaluateExpressionFloat('1 / 2 * 3 + 4 - 5')).toEqual(0.5);
    expect(evaluateExpressionFloat('1 - 2 / 3 * 4 + 5')).toBeCloseTo(3.3333333, 5);

    expect(evaluateExpressionFloat('1.1 + 2.2 - 3.3 / 4.4 * 5.5')).toBeCloseTo(-0.825, 5);
    expect(evaluateExpressionFloat('1.1 * 2.2 + 3.3 - 4.4 / 5.5')).toBeCloseTo(4.92, 5);
    expect(evaluateExpressionFloat('1.1 / 2.2 * 3.3 + 4.4 - 5.5')).toBeCloseTo(0.55, 5);
    expect(evaluateExpressionFloat('1.1 - 2.2 / 3.3 * 4.4 + 5.5')).toBeCloseTo(3.6666666, 5);

    expect(evaluateExpressionFloat('1.111 + 2.222 - 3.333 / 4.444 * 5.555')).toBeCloseTo(-0.83325, 5);
    expect(evaluateExpressionFloat('1.111 * 2.222 + 3.333 - 4.444 / 5.555')).toBeCloseTo(5.001642, 5);
    expect(evaluateExpressionFloat('1.111 / 2.222 * 3.333 + 4.444 - 5.555')).toBeCloseTo(0.5555, 5);
    expect(evaluateExpressionFloat('1.111 - 2.222 / 3.333 * 4.444 + 5.555')).toBeCloseTo(3.70333, 5);

    expect(evaluateExpressionFloat('1.3 + asdqwe - 1 / qwea * zxcv')).toEqual(NaN);
    expect(evaluateExpressionFloat('1.3 * asdqwe + 1 - qwea / zxcv')).toEqual(NaN);
    expect(evaluateExpressionFloat('1.3 / asdqwe * 1 + qwea - zxcv')).toEqual(NaN);
    expect(evaluateExpressionFloat('1.3 - asdqwe / 1 * qwea + zxcv')).toEqual(NaN);
  });

  it('with parentheses', () => {
    expect(evaluateExpressionFloat('(2 + 3) * 5')).toEqual(25);
    expect(evaluateExpressionFloat('6 / (2 + 1)')).toEqual(2);
    expect(evaluateExpressionFloat('4 * (6 - (3 + 2))')).toEqual(4);
    expect(evaluateExpressionFloat('5 + ((3 - 1) * (6 / 2))')).toEqual(11);
    expect(evaluateExpressionFloat('((10 + 5) / 3) * (2 - 1)')).toEqual(5);
    expect(evaluateExpressionFloat('3 + 4 * (2 / (1 - 5))')).toEqual(1);
    expect(evaluateExpressionFloat('((3 + 2) * 5) / (4 - 1)')).toBeCloseTo(8.333333, 5);

    expect(evaluateExpressionFloat('(2.1 + 3.1) * 5.1')).toEqual(26.52);
    expect(evaluateExpressionFloat('6.11 / (2.11 + 1.11)')).toBeCloseTo(1.89751552, 5);
    expect(evaluateExpressionFloat('4.111 * (6.111 - (3.111 + 2.111))')).toBeCloseTo(3.654679, 5);
    expect(evaluateExpressionFloat('5.241 + ((3.1 - 1.9) * (6.0 / 2.00))')).toBeCloseTo(8.841, 5);
    expect(evaluateExpressionFloat('((10.00001 + 5.1) / 3) * (2 - 1.232)')).toBeCloseTo(3.865602, 5);
    expect(evaluateExpressionFloat('3 + 4 * (2.123 / (1 - 5))')).toBeCloseTo(0.8769999, 5);
    expect(evaluateExpressionFloat('((3 + 2.3) * 5.3) / (4 - 1.3)')).toBeCloseTo(10.403703, 5);

    expect(evaluateExpressionFloat('((asd + 2.3) * 5.d) / (4 - d.3)')).toEqual(NaN);
    expect(evaluateExpressionFloat('3 + 4 * (2.123 / (1.d - 5))')).toEqual(NaN);
  });

  it('with unit', () => {
    expect(evaluateExpressionFloat('1.111px + 2.222rem - 3.333 / 4.444 * 5.555')).toEqual(NaN);
    expect(evaluateExpressionFloat('1.111worn * 2.222 + 3.333 - 4.444 / 5.555')).toEqual(NaN);
    expect(safeEvaluateExpression('1.111px * 2.222px + 3.333px - 4.444 / 5.555')).toEqual('NaN');
  });
});

const cssLengthUnits = ['', 'ch', 'em', 'rem', 'vh', 'vw', 'px', '%'];
const cssLengthPair = cssLengthUnits.reduce<string[][]>((result, unit1, index1) => {
  cssLengthUnits.slice(index1).forEach(unit2 => {
    result.push([unit1, unit2]);
  });
  return result;
}, []);

describe('reduceCSSCalc', () => {
  it.each([
    ['calc(123px)', '123px'],
    ['calc(0px)', '0px'],
    ['calc(50% + 25%)', '75%'],
    ['calc(10px - 5px)', '5px'],
    ['calc(2 * 3px)', '6px'],
    ['calc(10px / 2)', '5px'],
    ['calc(1rem + 2rem - 3rem)', '0rem'],
    ['calc(100vw - 50vw)', '50vw'],
    ['calc(10px + 5%)', ''], // Invalid mixed units return empty string instead of NaN
    ['calc(10px * 2%)', ''], // Invalid mixed units return empty string instead of NaN
    ['calc(10px / 0)', 'Infinitypx'], // Division by zero doesn't look like it returns anything useful
    // test cases with nested parentheses
    ['calc((10px + 5px) * 2)', '30px'],
    ['calc(10px + (5px - 2px))', '13px'],
    ['calc(10px + (5px * 2))', '20px'],
    ['calc(10px / (2 + 3))', '2px'],
    ['calc(1in + 0px)', '96px'], // a fixed unit other than px is converted to px
  ])('should transform %s -> %s', (input, expected) => {
    expect(reduceCSSCalc(input)).toEqual(expected);
  });

  cssLengthPair.forEach(([unit1, unit2]) => {
    [
      { capHeight: `123${unit1}`, lineHeight: `456${unit2}`, wordsByLines: 3 },
      { capHeight: `0.123${unit1}`, lineHeight: `0.456${unit2}`, wordsByLines: 3 },
      { capHeight: `0.123${unit1}`, lineHeight: `0.456${unit2}`, wordsByLines: 0 },
      { capHeight: `123${unit1}`, lineHeight: `0.456${unit2}`, wordsByLines: 0 },
    ].forEach(({ capHeight, lineHeight, wordsByLines }) => {
      it(`${capHeight} ${lineHeight} ${wordsByLines}`, () => {
        [
          `calc(${capHeight})`,
          `calc(${(wordsByLines - 1) / 2} * -${lineHeight} + (${capHeight} / 2))`,
          `calc(${wordsByLines - 1} * -${lineHeight})`,
          `calc(${wordsByLines - 1} - -${lineHeight})`,
          `calc(${capHeight} * -${lineHeight})`,
          `calc(${capHeight} / -${lineHeight})`,
        ].forEach(calcString => {
          expect(() => reduceCSSCalc(calcString)).not.toThrow();
        });
      });
    });
  });

  // CSS numbers may omit the integer part: https://www.w3.org/TR/css-syntax-3/#number-token-diagram
  it.each([
    ['calc(.5em)', '.5em'],
    ['calc(.5em + 1em)', '1.5em'],
    ['calc(1em + .5em)', '1.5em'],
    ['calc(1em - .5em)', '0.5em'],
    ['calc(.5em - .25em)', '0.25em'],
    ['calc(-.5em + 1em)', '0.5em'],
    ['calc(1em - -.5em)', '1.5em'],
    ['calc(.5 * 4px)', '2px'],
    ['calc(4px * .5)', '2px'],
    ['calc(2 * -.5em)', '-1em'],
    ['calc(.5em / 2)', '0.25em'],
    ['calc(1px / .5)', '2px'],
    ['calc(0 * -1em + (.5em / 2))', '0.25em'],
    ['calc(1 * -.5em)', '-0.5em'],
    // numbers with an integer part keep working as before
    ['calc(0.5em + 1em)', '1.5em'],
    ['calc(1em - 0.5em)', '0.5em'],
    ['calc(10.5px + 0.5px)', '11px'],
  ])('should accept numbers with a leading dot: %s -> %s', (input, expected) => {
    expect(reduceCSSCalc(input)).toEqual(expected);
  });

  // A zero term has no meaningful unit, so it can be combined with any unit.
  // Text builds `calc(0 * -20px + (0.71em / 2))` for a single line with a px or numeric lineHeight.
  it.each([
    ['calc(0px + 1em)', '1em'],
    ['calc(1em + 0px)', '1em'],
    ['calc(1em - 0px)', '1em'],
    ['calc(0px - 1em)', '-1em'],
    ['calc(0 + 1em)', '1em'],
    ['calc(0 * -20px + (0.71em / 2))', '0.355em'],
    ['calc(0 * -20 + (0.71em / 2))', '0.355em'],
    ['calc(0.5 * -20px + (0.71em / 2))', ''], // non-zero mixed units still can't be reduced
  ])('should combine a zero term with any unit: %s -> %s', (input, expected) => {
    expect(reduceCSSCalc(input)).toEqual(expected);
  });

  it.each([
    ['calc(.em + 1em)', ''],
    ['calc(1em + .)', ''],
    ['calc(1 * .)', ''],
  ])('should not treat a lone dot as a number: %s -> %s', (input, expected) => {
    expect(reduceCSSCalc(input)).toEqual(expected);
  });

  it.each([
    ['calc(1px / 10000000)', '1e-7px'],
    ['calc(0.0001px * 0.001)', '1.0000000000000001e-7px'],
    ['calc(1e-7px + 2e-7px)', '3e-7px'],
    ['calc(1e2px + 50px)', '150px'],
    ['calc(10px + 5e-1px)', '10.5px'],
    ['calc(10ex + 5ex)', '15ex'],
    ['calc(1000000000000px * 1000000000000)', '1e+24px'],
    ['calc(1e-7px)', '1e-7px'],
    ['calc(1 - 1e-7 * 0)', '1'],
    ['calc(1 - 1e-7 / -1)', '1.0000001'],
    ['calc(1 - 2 * 0)', '1'],
    ['calc(1 - 2 / -1)', '3'],
    ['calc(1 - 2 / -1 * 3)', '7'],
    ['calc(1 - 2 / -1 * -3)', '-5'],
    ['calc(-1e-7 * 2)', '-2e-7'],
  ])('should handle scientific notation in CSS calc: %s -> %s', (input, expected) => {
    expect(reduceCSSCalc(input)).toEqual(expected);
  });

  // https://github.com/recharts/recharts/issues/7609
  it.each(['$&', '$`', "$'", '$1', '$$'])(
    'should terminate when the expression contains the replacement pattern %s',
    pattern => {
      expect(reduceCSSCalc(`calc((${pattern}))`)).toEqual(pattern);
    },
  );

  it.each([
    () => `calc(${'9'.repeat(50000)}+)`,
    () => `calc(${'9'.repeat(50000)}*)`,
    () => `calc(${'9'.repeat(50000)}+@)`,
    () => `calc(.${'9'.repeat(50000)}+)`,
    () => `calc(${'.9'.repeat(25000)}*)`,
  ])('should resolve quickly for a pathological digit run followed by an operator (ReDoS guard)', getInput => {
    const input = getInput();
    const start = Date.now();
    expect(reduceCSSCalc(input)).toEqual('');
    // Without the length guard this backtracks quadratically and takes many seconds.
    expect(Date.now() - start).toBeLessThan(1000);
  });
});
