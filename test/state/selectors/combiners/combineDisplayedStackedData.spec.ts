import { describe, it, expect } from 'vitest';
import {
  combineDisplayedStackedData,
  DisplayedStackedItem,
  StackedCategoryAxis,
} from '../../../../src/state/selectors/combiners/combineDisplayedStackedData';
import { ChartDataState } from '../../../../src/state/chartDataSlice';
import { BaseCartesianAxis } from '../../../../src/state/cartesianAxisSlice';
import { DefinitelyStackedGraphicalItem } from '../../../../src/state/types/StackedGraphicalItem';

const emptyAxisSettings: BaseCartesianAxis = {
  type: 'number',
  id: 'emptyAxis',
  domain: [],
  dataKey: undefined,
  scale: 'sequential',
  unit: '',
  name: '',
  allowDuplicatedCategory: false,
  allowDataOverflow: false,
  reversed: false,
  includeHidden: false,
};

function createMockBaseCartesianAxis(partialBaseAxis: Partial<BaseCartesianAxis>): BaseCartesianAxis {
  return {
    ...emptyAxisSettings,
    ...partialBaseAxis,
  };
}

function withCategoryAxis(
  item: DefinitelyStackedGraphicalItem,
  categoryAxis: StackedCategoryAxis,
): DisplayedStackedItem {
  return { item, categoryAxis };
}

describe('combineDisplayedStackedData', () => {
  const emptyChartDataState: ChartDataState = {
    chartData: [],
    computedData: undefined,
  };

  it('should return no rows when no cartesian items are provided', () => {
    const result = combineDisplayedStackedData([], emptyChartDataState);
    expect(result).toEqual({ rows: [], rowIndexes: {} });
  });

  it('should stack data points by stack identifier', () => {
    const cartesianItems: ReadonlyArray<DefinitelyStackedGraphicalItem> = [
      {
        data: [
          { value: 10, name: 'a' },
          { value: 20, name: 'b' },
        ],
        id: 'id1',
        dataKey: 'value',
        hide: false,
        stackId: 'a',
        barSize: '',
      },
      {
        data: [
          { value: 30, name: 'a' },
          { value: 40, name: 'b' },
        ],
        id: 'id2',
        dataKey: 'value',
        hide: false,
        stackId: 'a',
        barSize: '',
      },
    ];
    const categoryAxis = createMockBaseCartesianAxis({ dataKey: 'name' });

    const result = combineDisplayedStackedData(
      cartesianItems.map(item => withCategoryAxis(item, categoryAxis)),
      emptyChartDataState,
    );

    expect(result).toEqual({
      rows: [
        { id1: 10, id2: 30 },
        { id1: 20, id2: 40 },
      ],
      rowIndexes: { id1: [0, 1], id2: [0, 1] },
    });
  });

  it('should ignore stackIds because another selected down the road handles that', () => {
    const cartesianItems: ReadonlyArray<DefinitelyStackedGraphicalItem> = [
      {
        data: [
          { value: 10, name: 'a' },
          { value: 20, name: 'b' },
        ],
        id: 'id1',
        dataKey: 'value',
        hide: false,
        stackId: 'a',
        barSize: '',
      },
      {
        data: [
          { value: 30, name: 'a' },
          { value: 40, name: 'b' },
        ],
        id: 'id2',
        dataKey: 'value',
        hide: false,
        stackId: 'b',
        barSize: '',
      },
    ];
    const categoryAxis = createMockBaseCartesianAxis({ dataKey: 'name' });

    const result = combineDisplayedStackedData(
      cartesianItems.map(item => withCategoryAxis(item, categoryAxis)),
      emptyChartDataState,
    );

    // merged anyway, stackId will be figured out later
    expect(result).toEqual({
      rows: [
        { id1: 10, id2: 30 },
        { id1: 20, id2: 40 },
      ],
      rowIndexes: { id1: [0, 1], id2: [0, 1] },
    });
  });

  describe('when a category repeats', () => {
    const createItem = (id: string, names: ReadonlyArray<string>): DefinitelyStackedGraphicalItem => ({
      data: names.map((name, index) => ({ name, value: index + 1 })),
      id,
      dataKey: 'value',
      hide: false,
      stackId: 'a',
      barSize: '',
    });
    const items = [createItem('id1', ['a', 'b', 'a']), createItem('id2', ['b', 'a', 'a', 'a', 'c'])];

    it('should stack the nth entries of a category on each other when allowDuplicatedCategory=false', () => {
      const categoryAxis = createMockBaseCartesianAxis({ dataKey: 'name', allowDuplicatedCategory: false });
      const result = combineDisplayedStackedData(
        items.map(item => withCategoryAxis(item, categoryAxis)),
        emptyChartDataState,
      );
      expect(result).toEqual({
        rows: [{ id1: 1, id2: 2 }, { id1: 2, id2: 1 }, { id1: 3, id2: 3 }, { id2: 4 }, { id2: 5 }],
        rowIndexes: { id1: [0, 1, 2], id2: [1, 0, 2, 3, 4] },
      });
    });

    it('should stack by index when allowDuplicatedCategory=true', () => {
      const categoryAxis = createMockBaseCartesianAxis({ dataKey: 'name', allowDuplicatedCategory: true });
      const result = combineDisplayedStackedData(
        items.map(item => withCategoryAxis(item, categoryAxis)),
        emptyChartDataState,
      );
      expect(result).toEqual({
        rows: [{ id1: 1, id2: 1 }, { id1: 2, id2: 2 }, { id1: 3, id2: 3 }, { id2: 4 }, { id2: 5 }],
        rowIndexes: { id1: [0, 1, 2], id2: [0, 1, 2, 3, 4] },
      });
    });
  });

  it('should align rows from different category axes by data index', () => {
    const item1: DefinitelyStackedGraphicalItem = {
      data: [{ value: 10, name: 'a' }],
      id: 'id1',
      dataKey: 'value',
      hide: false,
      stackId: 'a',
      barSize: '',
    };
    const item2: DefinitelyStackedGraphicalItem = {
      data: [{ value: 30, name: 'a', other: 'x' }],
      id: 'id2',
      dataKey: 'value',
      hide: false,
      stackId: 'a',
      barSize: '',
    };

    const result = combineDisplayedStackedData(
      [
        withCategoryAxis(item1, createMockBaseCartesianAxis({ dataKey: 'name' })),
        withCategoryAxis(item2, createMockBaseCartesianAxis({ dataKey: 'other' })),
      ],
      emptyChartDataState,
    );

    expect(result).toEqual({ rows: [{ id1: 10, id2: 30 }], rowIndexes: { id1: [0], id2: [0] } });
  });

  it('should keep every series aligned with its own data rows when category dataKeys differ', () => {
    const item1: DefinitelyStackedGraphicalItem = {
      data: undefined,
      id: 'id1',
      dataKey: 'uv',
      hide: false,
      stackId: 'uv',
      barSize: '',
    };
    const item2: DefinitelyStackedGraphicalItem = {
      data: undefined,
      id: 'id2',
      dataKey: 'pv',
      hide: false,
      stackId: 'pv',
      barSize: '',
    };
    const chartDataState: ChartDataState = {
      ...emptyChartDataState,
      chartData: [
        { name: 'A', other: 'x', uv: 10, pv: 20 },
        { name: 'B', other: 'y', uv: 30, pv: 40 },
      ],
    };

    const result = combineDisplayedStackedData(
      [
        withCategoryAxis(item1, createMockBaseCartesianAxis({ dataKey: 'name' })),
        withCategoryAxis(item2, createMockBaseCartesianAxis({ dataKey: 'other' })),
      ],
      chartDataState,
    );

    expect(result).toEqual({
      rows: [
        { id1: 10, id2: 20 },
        { id1: 30, id2: 40 },
      ],
      rowIndexes: { id1: [0, 1], id2: [0, 1] },
    });
  });

  it('should keep every row when the shared category axis repeats labels', () => {
    const item1: DefinitelyStackedGraphicalItem = {
      data: undefined,
      id: 'id1',
      dataKey: 'uv',
      hide: false,
      stackId: 'a',
      barSize: '',
    };
    const item2: DefinitelyStackedGraphicalItem = {
      data: undefined,
      id: 'id2',
      dataKey: 'pv',
      hide: false,
      stackId: 'a',
      barSize: '',
    };
    const chartDataState: ChartDataState = {
      ...emptyChartDataState,
      chartData: [
        { name: 'A', uv: 10, pv: 20 },
        { name: 'A', uv: 30, pv: 40 },
        { name: 'B', uv: 50, pv: 60 },
      ],
    };
    const categoryAxis = createMockBaseCartesianAxis({ dataKey: 'name', allowDuplicatedCategory: false });

    const result = combineDisplayedStackedData(
      [withCategoryAxis(item1, categoryAxis), withCategoryAxis(item2, categoryAxis)],
      chartDataState,
    );

    expect(result).toEqual({
      rows: [
        { id1: 10, id2: 20 },
        { id1: 30, id2: 40 },
        { id1: 50, id2: 60 },
      ],
      rowIndexes: { id1: [0, 1, 2], id2: [0, 1, 2] },
    });
  });

  it('should align a series with its own categories when another series repeats a category', () => {
    const item1: DefinitelyStackedGraphicalItem = {
      data: undefined,
      id: 'id1',
      dataKey: 'uv',
      hide: false,
      stackId: 'a',
      barSize: '',
    };
    const item2: DefinitelyStackedGraphicalItem = {
      data: [
        { value: 100, name: 'A' },
        { value: 200, name: 'B' },
      ],
      id: 'id2',
      dataKey: 'value',
      hide: false,
      stackId: 'a',
      barSize: '',
    };
    const chartDataState: ChartDataState = {
      ...emptyChartDataState,
      chartData: [
        { name: 'A', uv: 10 },
        { name: 'A', uv: 20 },
        { name: 'B', uv: 30 },
      ],
    };
    const categoryAxis = createMockBaseCartesianAxis({ dataKey: 'name', allowDuplicatedCategory: false });

    const result = combineDisplayedStackedData(
      [withCategoryAxis(item1, categoryAxis), withCategoryAxis(item2, categoryAxis)],
      chartDataState,
    );

    expect(result).toEqual({
      rows: [{ id1: 10, id2: 100 }, { id1: 20 }, { id1: 30, id2: 200 }],
      rowIndexes: { id1: [0, 1, 2], id2: [0, 2] },
    });
  });

  it('should group rows by category when series list the same categories in a different order', () => {
    const item1: DefinitelyStackedGraphicalItem = {
      data: [
        { value: 10, name: 'A' },
        { value: 20, name: 'B' },
      ],
      id: 'id1',
      dataKey: 'value',
      hide: false,
      stackId: 'a',
      barSize: '',
    };
    const item2: DefinitelyStackedGraphicalItem = {
      data: [
        { value: 30, name: 'B' },
        { value: 40, name: 'A' },
      ],
      id: 'id2',
      dataKey: 'value',
      hide: false,
      stackId: 'a',
      barSize: '',
    };
    const categoryAxis = createMockBaseCartesianAxis({ dataKey: 'name', allowDuplicatedCategory: false });

    const result = combineDisplayedStackedData(
      [withCategoryAxis(item1, categoryAxis), withCategoryAxis(item2, categoryAxis)],
      emptyChartDataState,
    );

    expect(result).toEqual({
      rows: [
        { id1: 10, id2: 40 },
        { id1: 20, id2: 30 },
      ],
      rowIndexes: { id1: [0, 1], id2: [1, 0] },
    });
  });

  it('should keep category matching per axis group when another item uses a different axis', () => {
    const item1: DefinitelyStackedGraphicalItem = {
      data: [
        { value: 10, name: 'A' },
        { value: 20, name: 'B' },
      ],
      id: 'id1',
      dataKey: 'value',
      hide: false,
      stackId: 'a',
      barSize: '',
    };
    const item2: DefinitelyStackedGraphicalItem = {
      data: [
        { value: 30, name: 'B' },
        { value: 40, name: 'A' },
      ],
      id: 'id2',
      dataKey: 'value',
      hide: false,
      stackId: 'a',
      barSize: '',
    };
    const item3: DefinitelyStackedGraphicalItem = {
      data: [
        { value: 50, other: 'x' },
        { value: 60, other: 'y' },
      ],
      id: 'id3',
      dataKey: 'value',
      hide: false,
      stackId: 'b',
      barSize: '',
    };
    const categoryAxis = createMockBaseCartesianAxis({ dataKey: 'name', allowDuplicatedCategory: false });
    const otherCategoryAxis = createMockBaseCartesianAxis({ dataKey: 'other', allowDuplicatedCategory: false });

    const result = combineDisplayedStackedData(
      [
        withCategoryAxis(item1, categoryAxis),
        withCategoryAxis(item2, categoryAxis),
        withCategoryAxis(item3, otherCategoryAxis),
      ],
      emptyChartDataState,
    );

    expect(result).toEqual({
      rows: [
        { id1: 10, id2: 40, id3: 50 },
        { id1: 20, id2: 30, id3: 60 },
      ],
      rowIndexes: { id1: [0, 1], id2: [1, 0], id3: [0, 1] },
    });
  });

  it('should keep the entries after a hole in the data on their own rows', () => {
    const item: DefinitelyStackedGraphicalItem = {
      data: undefined,
      id: 'id1',
      dataKey: 'v',
      hide: false,
      stackId: 'a',
      barSize: '',
    };
    const sparse: Array<{ m: string; v: number }> = [];
    sparse[0] = { m: 'Jan', v: 1 };
    sparse[2] = { m: 'Jan', v: 3 };
    sparse[3] = { m: 'Mar', v: 4 };
    const categoryAxis = createMockBaseCartesianAxis({ dataKey: 'm', allowDuplicatedCategory: false });

    const result = combineDisplayedStackedData([withCategoryAxis(item, categoryAxis)], {
      ...emptyChartDataState,
      chartData: sparse,
    });

    expect(result).toEqual({
      rows: [{ id1: 1 }, { id1: 0 }, { id1: 3 }, { id1: 4 }],
      rowIndexes: { id1: [0, 1, 2, 3] },
    });
  });
});
