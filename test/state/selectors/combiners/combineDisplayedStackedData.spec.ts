import { describe, it, expect } from 'vitest';
import { combineDisplayedStackedData } from '../../../../src/state/selectors/combiners/combineDisplayedStackedData';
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

describe('combineDisplayedStackedData', () => {
  const emptyChartDataState: ChartDataState = {
    chartData: [],
    computedData: undefined,
  };

  it('should return no rows when no cartesian items are provided', () => {
    const result = combineDisplayedStackedData(
      [],
      emptyChartDataState,
      createMockBaseCartesianAxis({ dataKey: undefined }),
    );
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

    const result = combineDisplayedStackedData(
      cartesianItems,
      emptyChartDataState,
      createMockBaseCartesianAxis({ dataKey: 'name' }),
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

    const result = combineDisplayedStackedData(
      cartesianItems,
      emptyChartDataState,
      createMockBaseCartesianAxis({ dataKey: 'name' }),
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
      const result = combineDisplayedStackedData(
        items,
        emptyChartDataState,
        createMockBaseCartesianAxis({ dataKey: 'name', allowDuplicatedCategory: false }),
      );
      expect(result).toEqual({
        rows: [{ id1: 1, id2: 2 }, { id1: 2, id2: 1 }, { id1: 3, id2: 3 }, { id2: 4 }, { id2: 5 }],
        rowIndexes: { id1: [0, 1, 2], id2: [1, 0, 2, 3, 4] },
      });
    });

    it('should stack by index when allowDuplicatedCategory=true', () => {
      const result = combineDisplayedStackedData(
        items,
        emptyChartDataState,
        createMockBaseCartesianAxis({ dataKey: 'name', allowDuplicatedCategory: true }),
      );
      expect(result).toEqual({
        rows: [{ id1: 1, id2: 1 }, { id1: 2, id2: 2 }, { id1: 3, id2: 3 }, { id2: 4 }, { id2: 5 }],
        rowIndexes: { id1: [0, 1, 2], id2: [0, 1, 2, 3, 4] },
      });
    });
  });
});
