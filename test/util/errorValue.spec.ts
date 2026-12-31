import { describe, it, expect } from 'vitest';
import { scaleLinear, scaleLog, scalePow, scaleSymlog } from 'victory-vendor/d3-scale';
import { getErrorDomainByDataKey } from '../../src/state/selectors/axisSelectors';
import { ErrorBarsSettings } from '../../src/state/errorBarSlice';

describe('getErrorDomainByDataKey', () => {
  describe.each([null, undefined])('when entry = %s', entry => {
    it('should return empty array when errorBar.dataKey is string', () => {
      const errorBars: ReadonlyArray<ErrorBarsSettings> = [{ dataKey: 'uv', direction: 'x' }];
      expect(getErrorDomainByDataKey(entry, 1, errorBars)).toEqual([]);
    });

    it(`should return empty array even when errorBars.dataKey returns a number anyway;
              this behaviour is inherited from getValueByDataKey and is not technically required here but here we are`, () => {
      const errorBars: ReadonlyArray<ErrorBarsSettings> = [{ dataKey: () => 7, direction: 'x' }];
      expect(getErrorDomainByDataKey(entry, 1, errorBars)).toEqual([]);
    });
  });

  it('should return empty array when errorBars is empty', () => {
    expect(getErrorDomainByDataKey(1, 1, [])).toEqual([]);
  });

  it.each([null, undefined])('should return empty array when errorBars.dataKey is %s', dataKey => {
    // @ts-expect-error typescript is correct here, but we are testing runtime behavior with invalid input
    const errorBars: ReadonlyArray<ErrorBarsSettings> = [{ dataKey, direction: 'x' }];
    expect(getErrorDomainByDataKey(1, 1, errorBars)).toEqual([]);
  });

  it('should return all ErrorValues in a single array when the errorBar.dataKey results in a number', () => {
    const entry = {
      val: 2,
      errX: 3,
      errY: 7,
    };
    const errorBars: ReadonlyArray<ErrorBarsSettings> = [
      { dataKey: 'errX', direction: 'x' },
      { dataKey: 'errY', direction: 'y' },
    ];
    expect(getErrorDomainByDataKey(entry, 2, errorBars)).toEqual([-1, 5, -5, 9]);
  });

  it('should return array of all errors when the errorBar.dataKey results in an array', () => {
    const entry = {
      val: 2,
      errX: [3, 7],
      errY: [11, 13],
    };
    const errorBars: ReadonlyArray<ErrorBarsSettings> = [
      { dataKey: 'errX', direction: 'x' },
      { dataKey: 'errY', direction: 'y' },
    ];
    expect(getErrorDomainByDataKey(entry, 2, errorBars)).toEqual([-1, 9, -9, 15]);
  });

  it('should read numeric strings as numbers, the same as the data value', () => {
    const entry = {
      val: '2',
      errX: '3',
      errY: ['11', '13'],
    };
    const errorBars: ReadonlyArray<ErrorBarsSettings> = [
      { dataKey: 'errX', direction: 'x' },
      { dataKey: 'errY', direction: 'y' },
    ];
    expect(getErrorDomainByDataKey(entry, '2', errorBars)).toEqual([-1, 5, -9, 15]);
  });

  it('should read a ranged value of numeric strings by its larger end', () => {
    const entry = {
      val: ['1', '5'],
      errY: '3',
    };
    const errorBars: ReadonlyArray<ErrorBarsSettings> = [{ dataKey: 'errY', direction: 'y' }];
    expect(getErrorDomainByDataKey(entry, ['1', '5'], errorBars)).toEqual([2, 8]);
  });

  it('should return empty array if errorBars are undefined', () => {
    const entry = {
      val: 2,
      errX: [3, 7],
      errY: [11, 13],
    };
    const errorBars: ReadonlyArray<ErrorBarsSettings> | undefined = undefined;
    expect(getErrorDomainByDataKey(entry, 2, errorBars)).toEqual([]);
  });

  describe('on a log scale', () => {
    const errorBars: ReadonlyArray<ErrorBarsSettings> = [
      { dataKey: 'small', direction: 'y' },
      { dataKey: 'big', direction: 'y' },
    ];
    const entry = { small: 5, big: 12 };

    it('should replace an end that reaches zero or below with the value', () => {
      expect(getErrorDomainByDataKey(entry, 10, errorBars, 'log')).toEqual([5, 15, 10, 22]);
      expect(getErrorDomainByDataKey(entry, 12, errorBars, 'log')).toEqual([7, 17, 12, 24]);
      expect(getErrorDomainByDataKey(entry, 10, errorBars, scaleLog())).toEqual([5, 15, 10, 22]);
    });

    it('should keep the other end of an asymmetric error bar', () => {
      const asymmetric: ReadonlyArray<ErrorBarsSettings> = [{ dataKey: 'err', direction: 'y' }];
      expect(getErrorDomainByDataKey({ err: [12, 5] }, 10, asymmetric, 'log')).toEqual([10, 15]);
    });

    it('should keep the ends of very small values', () => {
      const [low, high] = getErrorDomainByDataKey({ small: 5e-201 }, 1e-200, [errorBars[0]], 'log');
      expect(low).toBeLessThan(1e-200);
      expect(high).toBeGreaterThan(1e-200);
    });

    it('should apply the same rule to negative values', () => {
      expect(getErrorDomainByDataKey(entry, -10, errorBars, 'log')).toEqual([-15, -5, -22, -10]);
    });

    it.each([undefined, 'auto', 'linear', 'symlog', scaleLinear(), scaleSymlog(), scalePow()] as const)(
      'should keep every error bar on scale %s',
      scale => {
        expect(getErrorDomainByDataKey(entry, 10, errorBars, scale)).toEqual([5, 15, -2, 22]);
      },
    );
  });
});
