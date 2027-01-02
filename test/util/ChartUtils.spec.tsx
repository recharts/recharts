import { scaleBand, scaleLinear, scalePoint } from 'victory-vendor/d3-scale';
import {
  getBandSizeOfAxis,
  getCateCoordinateOfBar,
  getDomainOfStackGroups,
  getTooltipNameProp,
  getValueByDataKey,
  MAX_VALUE_REG,
  MIN_VALUE_REG,
  getTicksOfAxis,
  AxisPropsNeededForTicksGenerator,
  isCategoricalAxis,
} from '../../src/util/ChartUtils';
import { AxisType, DataKey, LayoutType, TickItem } from '../../src/util/types';
import { BaseAxisWithScale } from '../../src/state/selectors/axisSelectors';
import { calculateActiveTickIndex } from '../../src/util/getActiveCoordinate';
import { defaultAxisId } from '../../src/state/cartesianAxisSlice';
import { CustomScaleDefinition } from '../../src';
import { rechartsScaleFactory } from '../../src/util/scale/RechartsScale';

describe('getTicksForAxis', () => {
  const Y_AXIS_EXAMPLE: AxisPropsNeededForTicksGenerator = {
    scale: rechartsScaleFactory<number>(scaleLinear()),
    tickCount: 5,
    type: 'number' as const,
    axisType: 'yAxis' as const,
    isCategorical: false,
    niceTicks: [0, 400, 800, 1200, 1600] as const,
    realScaleType: 'linear' as const,
  };

  it('Returns null for null', () => {
    expect(getTicksOfAxis(null as never)).toBeNull();
  });

  it(`Ticks without a valid coordinate are filtered out,
  such as with a PointScale and an active Brush, filtering the domain.`, () => {
    const stringScalePoint: CustomScaleDefinition<string> = scalePoint()
      .domain(['13', '14', '15', '16', '17'])
      .range([5, 866]);
    const XAxisWithActiveBrush: AxisPropsNeededForTicksGenerator = {
      scale: rechartsScaleFactory(stringScalePoint),
      ticks: ['12', '13', '14', '15', '16', '17', '18', '19'] as const,
      tickCount: 5,
      type: 'category' as const,
      axisType: 'xAxis' as const,
      isCategorical: true,
      realScaleType: 'point' as const,
    };

    expect(getTicksOfAxis(XAxisWithActiveBrush, true, undefined)).toEqual([
      {
        coordinate: 5,
        index: 1,
        offset: 0,
        value: '13',
      },
      {
        coordinate: 220.25,
        index: 2,
        offset: 0,
        value: '14',
      },
      {
        coordinate: 435.5,
        index: 3,
        offset: 0,
        value: '15',
      },
      {
        coordinate: 650.75,
        index: 4,
        offset: 0,
        value: '16',
      },
      {
        coordinate: 866,
        index: 5,
        offset: 0,
        value: '17',
      },
    ]);
  });

  it('Works for yAxis', () => {
    expect(getTicksOfAxis(Y_AXIS_EXAMPLE, true, undefined)).toEqual([
      { coordinate: 0, offset: 0, value: 0, index: 0 },
      { coordinate: 400, offset: 0, value: 400, index: 1 },
      { coordinate: 800, offset: 0, value: 800, index: 2 },
      { coordinate: 1200, offset: 0, value: 1200, index: 3 },
      { coordinate: 1600, offset: 0, value: 1600, index: 4 },
    ]);
  });

  it('Tick coordinates depend on scale', () => {
    const axis: AxisPropsNeededForTicksGenerator = {
      ...Y_AXIS_EXAMPLE,
      scale: rechartsScaleFactory<number>(scaleLinear().domain([0, 1600]).range([0, 1000])),
    };

    expect(getTicksOfAxis(axis, true, undefined)).toEqual([
      { coordinate: 0, offset: 0, value: 0, index: 0 },
      { coordinate: 250, offset: 0, value: 400, index: 1 },
      { coordinate: 500, offset: 0, value: 800, index: 2 },
      { coordinate: 750, offset: 0, value: 1200, index: 3 },
      { coordinate: 1000, offset: 0, value: 1600, index: 4 },
    ]);
  });
});

describe('getBandSizeOfAxis', () => {
  it('DataUtils.getBandSizeOfAxis() should return 0 ', () => {
    expect(getBandSizeOfAxis()).toBe(0);
  });

  it('should return band size of scale, if available', () => {
    const axis: BaseAxisWithScale = {
      allowDataOverflow: false,
      allowDuplicatedCategory: false,
      dataKey: undefined,
      domain: undefined,
      id: defaultAxisId,
      includeHidden: false,
      name: undefined,
      reversed: false,
      unit: undefined,
      type: 'category',
      scale: rechartsScaleFactory<string>(scaleBand().domain(['0', '1', '2', '3']).range([0, 100])),
    };
    expect(getBandSizeOfAxis(axis)).toBe(25);
  });

  it('should compute band size from data if scale does not return explicit band size', () => {
    const axis: BaseAxisWithScale = {
      allowDataOverflow: false,
      allowDuplicatedCategory: false,
      dataKey: undefined,
      domain: undefined,
      id: defaultAxisId,
      includeHidden: false,
      name: undefined,
      reversed: false,
      unit: undefined,
      type: 'number',
      scale: rechartsScaleFactory<number>(scaleLinear()),
    };
    const ticks: ReadonlyArray<TickItem> = [
      { coordinate: 13, index: 0, value: 'a' },
      { coordinate: 15, index: 1, value: 'b' },
      { coordinate: 20, index: 2, value: 'c' },
    ];
    expect(getBandSizeOfAxis(axis, ticks)).toBe(2);
  });

  it('should not collapse band size when high-precision values place two ticks at nearly the same pixel (#4043)', () => {
    const axis: BaseAxisWithScale = {
      allowDataOverflow: false,
      allowDuplicatedCategory: false,
      dataKey: undefined,
      domain: undefined,
      id: defaultAxisId,
      includeHidden: false,
      name: undefined,
      reversed: false,
      unit: undefined,
      type: 'number',
      scale: rechartsScaleFactory<number>(scaleLinear()),
    };
    // Categories are evenly spaced 10px apart, but a high-precision float value
    // produces an extra tick that is a sub-pixel distance from an existing one.
    // That spurious tiny gap must not become the band size (it used to collapse
    // every bar to ~0.00008px wide).
    const ticks: ReadonlyArray<TickItem> = [
      { coordinate: 0, index: 0, value: 'a' },
      { coordinate: 10, index: 1, value: 'b' },
      { coordinate: 20, index: 2, value: 'c' },
      { coordinate: 30, index: 3, value: 'd' },
      { coordinate: 30.00008318614652580436, index: 4, value: 'e' },
    ];
    expect(getBandSizeOfAxis(axis, ticks)).toBe(10);
  });
});

describe('getValueByDataKey', () => {
  const data: Record<string, unknown> = {
    a: 1,
    b: 2,
    c: 3,
    1: 4,
    u: undefined,
    n: null,
    nested: { obj: { children: 7 } },
    arr: [{ x: 6 }, { y: 5 }],
    nan: NaN,
  };

  it('should call dataKey if it is a function', () => {
    const fn: DataKey<typeof data> = entry => entry.a;
    expect(getValueByDataKey(data, fn)).toBe(1);
    expect(getValueByDataKey(data, fn, 9)).toBe(1);
  });

  it('should return the default for an undefined function result', () => {
    const getter = (entry: typeof data): unknown => entry.u;
    expect(getValueByDataKey(data, getter, 9)).toBe(9);
    expect(getValueByDataKey(data, getter)).toBeUndefined();
  });

  test.each([0, false, '', null, NaN])('should preserve a defined function result of %s', value => {
    expect(getValueByDataKey(data, () => value, 9)).toBe(value);
  });

  it('should return data from object root', () => {
    expect(getValueByDataKey(data, 'a')).toEqual(1);
    expect(getValueByDataKey(data, 'a', 9)).toEqual(1);
  });

  it('should return data nested in the object', () => {
    expect(getValueByDataKey(data, 'nested.obj.children')).toEqual(7);
    expect(getValueByDataKey(data, 'nested.obj.children', 9)).toEqual(7);
  });

  it('should return data nested in the object inside array', () => {
    expect(getValueByDataKey(data, 'arr[1].y')).toEqual(5);
    expect(getValueByDataKey(data, 'arr[1].y', 9)).toEqual(5);
  });

  it('should read numeric keys', () => {
    expect(getValueByDataKey(data, 1)).toEqual(4);
    expect(getValueByDataKey(data, 1, 9)).toEqual(4);
    expect(getValueByDataKey(data, '1')).toEqual(4);
    expect(getValueByDataKey(data, '1', 9)).toEqual(4);
  });

  it('should return default value if the data object path is not defined', () => {
    expect(getValueByDataKey(data, 'foo', 0)).toBe(0);
    expect(getValueByDataKey(data, 'foo')).toBe(undefined);
  });

  it('should return default value if the data object path exists but contains undefined', () => {
    expect(getValueByDataKey(data, 'd', 0)).toBe(0);
    expect(getValueByDataKey(data, 'd')).toBe(undefined);
  });

  it('should return default value if the data object path exists but contains null', () => {
    expect(getValueByDataKey(data, 'd', 0)).toBe(0);
    expect(getValueByDataKey(data, 'd')).toBe(undefined);
  });

  it('should return NaN if the data object path exists and contains NaN', () => {
    expect(getValueByDataKey(data, 'nan', 0)).toBe(NaN);
    expect(getValueByDataKey(data, 'nan')).toBe(NaN);
  });

  it('should return defaultValue if dataKey is undefined', () => {
    /*
     * The function does not really make sense without the dataKey
     * and so the type says it's mandatory.
     *
     * However! Lots of props have the dataKey as optional, the "strictNullChecks" typescript config is turned off,
     * and many places do not have null runtime checks.
     */
    expect(getValueByDataKey(data, undefined as never, 7)).toEqual(7);
  });

  it('should return undefined if both dataKey and defaultValue are undefined', () => {
    expect(getValueByDataKey(data, undefined as never, undefined)).toEqual(undefined);
  });

  test.each([null, undefined])('should return defaultValue if data object is %s', d => {
    expect(getValueByDataKey(d, () => 1, 7)).toEqual(7);
  });

  test.each([
    NaN,
    [],
    {},
    function anon() {
      return 8;
    },
  ])('should return result of function getter if data object is %s', d => {
    expect(getValueByDataKey(d, () => 1, 7)).toEqual(1);
  });
});

describe('calculateActiveTickIndex', () => {
  const ticks: ReadonlyArray<TickItem> = [
    { coordinate: 0, index: 0, value: 'a', offset: 0 },
    { coordinate: 12, index: 1, value: 'b', offset: 0 },
    { coordinate: 14, index: 2, value: 'c', offset: 0 },
    { coordinate: 15, index: 3, value: 'd', offset: 0 },
  ];
  it('calculateActiveTickIndex(12, ticks) should return 1', () => {
    expect(calculateActiveTickIndex(12, ticks, ticks, 'radiusAxis', [0, 100])).toBe(1);
  });

  it('calculateActiveTickIndex(-1, ticks) should return 0', () => {
    expect(calculateActiveTickIndex(-1, ticks, ticks, 'radiusAxis', [0, 100])).toBe(0);
  });

  it('calculateActiveTickIndex(16, ticks) should return 3', () => {
    expect(calculateActiveTickIndex(16, ticks, ticks, 'radiusAxis', [0, 100])).toBe(3);
  });

  describe('with ticks that tick generation has dropped entries from', () => {
    /*
     * The ticks of a `type="number"` axis with the values `['bad', 5, 20, 6]` and the domain `[0, 10]`:
     * `'bad'` cannot be mapped and is dropped, so `TickItem.index` is no longer the position in the array,
     * and the coordinates are not in the array order either because `20` lies beyond the domain.
     */
    const unsortedTicks: ReadonlyArray<TickItem> = [
      { coordinate: 280, index: 1, value: 5, offset: 0 },
      { coordinate: 910, index: 2, value: 20, offset: 0 },
      { coordinate: 322, index: 3, value: 6, offset: 0 },
    ];
    const sortedTicks = [...unsortedTicks].sort((a, b) => a.coordinate - b.coordinate);

    it('should return the position in the unsorted ticks, not the tick index', () => {
      expect(calculateActiveTickIndex(281, sortedTicks, unsortedTicks, 'xAxis', [0, 500])).toBe(0);
      expect(calculateActiveTickIndex(323, sortedTicks, unsortedTicks, 'xAxis', [0, 500])).toBe(2);
    });
  });

  describe('on a full-circle angle axis with offset-shifted ticks', () => {
    /*
     * The tick coordinates the tooltip selector produces for a 4-sector PieChart:
     * band starts (0, 90, 180, 270) shifted by the band offset of -4.
     * https://github.com/recharts/recharts/issues/5099
     */
    const angleTicks: ReadonlyArray<TickItem> = [
      { coordinate: -4, index: 0, value: 'a', offset: -4 },
      { coordinate: 86, index: 1, value: 'b', offset: -4 },
      { coordinate: 176, index: 2, value: 'c', offset: -4 },
      { coordinate: 266, index: 3, value: 'd', offset: -4 },
    ];

    it.each([{ coordinate: 357 }, { coordinate: 358 }, { coordinate: 359.9 }])(
      'should return the first sector for pointer angle $coordinate inside the wrap-around gap',
      ({ coordinate }) => {
        expect(calculateActiveTickIndex(coordinate, angleTicks, angleTicks, 'angleAxis', [0, 360])).toBe(0);
      },
    );

    it.each([
      { coordinate: 20, expected: 0 },
      { coordinate: 100, expected: 1 },
      { coordinate: 200, expected: 2 },
      { coordinate: 300, expected: 3 },
      { coordinate: 330, expected: 0 },
    ])('should return sector $expected for pointer angle $coordinate', ({ coordinate, expected }) => {
      expect(calculateActiveTickIndex(coordinate, angleTicks, angleTicks, 'angleAxis', [0, 360])).toBe(expected);
    });
  });
});

describe('getDomainOfStackGroups', () => {
  let stackData: any;

  beforeEach(() => {
    stackData = {
      a: {
        stackedData: [
          [
            [10, 14],
            [12, 16],
          ],
          [
            [8, 14],
            [34, 11],
          ],
        ],
      },
      b: {
        stackedData: [
          [
            [9, 13],
            [11, 15],
          ],
          [
            [12, 14],
            [25, 22],
          ],
        ],
      },
    };
  });

  it('correctly calculates the highest and lowest values in a stack of many values', () => {
    expect(getDomainOfStackGroups(stackData)).toEqual([8, 34]);
  });

  it('includes only the data points at the given indexes', () => {
    const series = [
      [0, 1],
      [0, 100],
      [0, 3],
    ];
    stackData = { a: { stackedData: [series] } };
    expect(getDomainOfStackGroups(stackData, [0, 2])).toEqual([0, 3]);
  });

  it('deals with a null value without assuming it should be === 0', () => {
    stackData.a.stackedData[0][0][0] = null;

    expect(getDomainOfStackGroups(stackData)).toEqual([8, 34]);
  });

  it('domain of all nulls should return [0, 0]', () => {
    stackData = {
      a: { stackedData: [[[null, null]]] },
    };

    expect(getDomainOfStackGroups(stackData)).toEqual([0, 0]);
  });

  // https://github.com/recharts/recharts/issues/6235
  it('returns undefined for empty stack groups', () => {
    expect(getDomainOfStackGroups({})).toBeUndefined();
  });

  // https://github.com/recharts/recharts/issues/6235
  it('returns [0, 0] when all stacked values are zero', () => {
    stackData = {
      a: {
        stackedData: [
          [
            [0, 0],
            [0, 0],
          ],
        ],
      },
    };

    expect(getDomainOfStackGroups(stackData)).toEqual([0, 0]);
  });

  it('does not overflow the call stack for a series with many points', () => {
    const pointCount = 200_000;
    const series = Array.from({ length: pointCount }, (_, i) => [i, i + 1]);
    stackData = {
      a: { stackedData: [series] },
    };

    expect(getDomainOfStackGroups(stackData)).toEqual([0, pointCount]);
  });
});

describe('MIN_VALUE_REG ', () => {
  it('.exec("dataMin - 0.233") is true', () => {
    expect(MIN_VALUE_REG.test('dataMin - 0.233')).toBe(true);
  });

  it('.exec("dataMin - 233") is true', () => {
    expect(MIN_VALUE_REG.test('dataMin - 233')).toBe(true);
  });

  it('.exec("dataMin - 233,") is false', () => {
    expect(MIN_VALUE_REG.test('dataMin - 233,')).toBe(false);
  });
});

describe('MAX_VALUE_REG ', () => {
  it('.exec("dataMax + 0.233") is true', () => {
    expect(MAX_VALUE_REG.test('dataMax + 0.233')).toBe(true);
  });

  it('.exec("dataMax + 233") is true', () => {
    expect(MAX_VALUE_REG.test('dataMax + 233')).toBe(true);
  });

  it('.exec("dataMax + 233,") is false', () => {
    expect(MAX_VALUE_REG.test('dataMax + 233,')).toBe(false);
  });
});

describe('isCategoricalAxis', () => {
  const casesWhereTrue: {
    name: string;
    layout: LayoutType;
    axisType: AxisType;
  }[] = [
    {
      name: 'xAxis in horizontal layout',
      layout: 'horizontal',
      axisType: 'xAxis',
    },
    {
      name: 'yAxis in vertical layout',
      layout: 'vertical',
      axisType: 'yAxis',
    },
    {
      name: 'angleAxis in centric layout',
      layout: 'centric',
      axisType: 'angleAxis',
    },
    {
      name: 'radiusAxis in radial layout',
      layout: 'radial',
      axisType: 'radiusAxis',
    },
  ];

  const casesWhereFalse: {
    name: string;
    layout: LayoutType;
    axisType: AxisType;
  }[] = [
    {
      name: 'xAxis in vertical layout',
      layout: 'vertical',
      axisType: 'xAxis',
    },
    {
      name: 'yAxis in horizontal layout',
      layout: 'horizontal',
      axisType: 'yAxis',
    },
    {
      name: 'angleAxis in radial layout',
      layout: 'radial',
      axisType: 'angleAxis',
    },
    {
      name: 'radiusAxis in centric layout',
      layout: 'centric',
      axisType: 'radiusAxis',
    },
    {
      name: 'xAxis in radial layout',
      layout: 'radial',
      axisType: 'xAxis',
    },
    {
      name: 'yAxis in centric layout',
      layout: 'centric',
      axisType: 'yAxis',
    },
    {
      name: 'angleAxis in horizontal layout',
      layout: 'horizontal',
      axisType: 'angleAxis',
    },
    {
      name: 'radiusAxis in vertical layout',
      layout: 'vertical',
      axisType: 'radiusAxis',
    },
    {
      name: 'xAxis in centric layout',
      layout: 'centric',
      axisType: 'xAxis',
    },
    {
      name: 'yAxis in radial layout',
      layout: 'radial',
      axisType: 'yAxis',
    },
  ];
  test.each(casesWhereTrue)('it should return true for $axisType axis in $layout chart', ({ axisType, layout }) => {
    expect(isCategoricalAxis(layout, axisType)).toBe(true);
  });

  test.each(casesWhereFalse)('it should return false for $axisType axis in $layout chart', ({ axisType, layout }) => {
    expect(isCategoricalAxis(layout, axisType)).toBe(false);
  });
});

describe('getTooltipNameProp', () => {
  it('should return string name when provided', () => {
    expect(getTooltipNameProp('revenue', 'dataKey')).toBe('revenue');
  });

  it('should return stringified number name when provided', () => {
    expect(getTooltipNameProp(42, 'dataKey')).toBe('42');
  });

  it('should preserve name={0} instead of falling back to dataKey', () => {
    expect(getTooltipNameProp(0, 'dataKey')).toBe('0');
  });

  it('should preserve name="" instead of falling back to dataKey', () => {
    expect(getTooltipNameProp('', 'dataKey')).toBe('');
  });

  it('should fall back to string dataKey when name is undefined', () => {
    expect(getTooltipNameProp(undefined, 'revenue')).toBe('revenue');
  });

  it('should return undefined when name is undefined and dataKey is a function', () => {
    expect(getTooltipNameProp(undefined, (entry: unknown) => entry)).toBeUndefined();
  });

  it('should return undefined when both name and dataKey are undefined', () => {
    expect(getTooltipNameProp(undefined, undefined)).toBeUndefined();
  });
});

describe('getCateCoordinateOfBar', () => {
  const axis: BaseAxisWithScale = {
    allowDataOverflow: false,
    allowDuplicatedCategory: true,
    dataKey: 'name',
    domain: undefined,
    id: defaultAxisId,
    includeHidden: false,
    name: undefined,
    reversed: false,
    unit: undefined,
    type: 'category',
    scale: rechartsScaleFactory<string>(scaleBand().domain(['A', 'C']).range([0, 100])),
  };
  const ticks: ReadonlyArray<TickItem> = [
    { coordinate: 0, index: 0, value: 'A' },
    { coordinate: 50, index: 1, value: 'C' },
  ];

  it.each([
    { entry: { name: 'A', uv: 10 }, index: 0, expected: 5 },
    { entry: { uv: 20 }, index: 1, expected: null },
    { entry: { name: 'C', uv: 30 }, index: 2, expected: 55 },
  ])('should put the row at index $index on the tick of its own category', ({ entry, index, expected }) => {
    expect(getCateCoordinateOfBar({ axis, ticks, offset: 5, bandSize: 50, entry, index })).toBe(expected);
  });
});
