import React from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  selectChartDataArray,
  selectChartDataInFullRange,
  selectChartDataState,
} from '../../../src/state/selectors/dataSelectors';
import { Area, BarChart, Brush, ComposedChart, Line, Scatter } from '../../../src';
import { PageData } from '../../_data';
import { ChartDataState, setChartData, setComputedData } from '../../../src/state/chartDataSlice';
import { createRechartsStore } from '../../../src/state/store';
import {
  shouldReturnFromInitialState,
  shouldReturnUndefinedOutOfContext,
  useAppSelectorWithStableTest,
} from '../../helper/selectorTestHelpers';
import { expectLastCalledWith } from '../../helper/expectLastCalledWith';
import { setAxisViewport } from '../../../src/state/zoomSlice';

describe('selectChartDataArray', () => {
  it('returns all the data, and keeps its reference while the zoom viewport changes', () => {
    const store = createRechartsStore();
    const data = Array.from({ length: 30 }, (_, value) => ({ value }));
    store.dispatch(setChartData(data));
    const initial = selectChartDataArray(store.getState());
    expect(initial).toBe(data);

    store.dispatch(setAxisViewport({ dimension: 'x', viewport: { start: 0.25, end: 0.5 } }));
    expect(selectChartDataArray(store.getState())).toBe(initial);
  });

  it('returns the same empty array when the chart has no data', () => {
    const store = createRechartsStore();
    const empty = selectChartDataArray(store.getState());
    expect(empty).toEqual([]);
    store.dispatch(setComputedData({ nodes: [] }));
    expect(selectChartDataArray(store.getState())).toBe(empty);
  });
});

describe('selectChartDataInFullRange', () => {
  it('covers all the data', () => {
    const store = createRechartsStore();
    store.dispatch(setChartData([{ value: 1 }, { value: 2 }]));
    expect(selectChartDataInFullRange(store.getState())).toEqual({
      chartData: [{ value: 1 }, { value: 2 }],
      dataStartIndex: 0,
      dataEndIndex: Infinity,
    });
  });
});

describe('selectChartDataState', () => {
  shouldReturnUndefinedOutOfContext(selectChartDataState);
  shouldReturnFromInitialState(selectChartDataState, {
    chartData: undefined,
    computedData: undefined,
  });

  it('should return undefined in an empty chart', () => {
    const spy = vi.fn();
    const Comp = (): null => {
      spy(useAppSelectorWithStableTest(selectChartDataState));
      return null;
    };
    render(
      <BarChart width={100} height={100}>
        <Comp />
      </BarChart>,
    );
    expect(spy).toHaveBeenCalledTimes(1);
    const expected: ChartDataState = { chartData: undefined, computedData: undefined };
    expectLastCalledWith(spy, expected);
  });

  it('should return none of the data defined on graphical items', () => {
    const spy = vi.fn();
    const Comp = (): null => {
      spy(useAppSelectorWithStableTest(selectChartDataState));
      return null;
    };
    render(
      <ComposedChart data={PageData} width={100} height={100}>
        <Area dataKey="x" data={[{ x: 1 }, { x: 2 }, { x: 3 }]} />
        <Line data={[4, 5, 6]} />
        <Scatter data={[7, 8, 9]} />
        <Comp />
      </ComposedChart>,
    );
    const expected: ChartDataState = { chartData: PageData, computedData: undefined };
    expect(spy).toHaveBeenCalledWith(expected);
  });

  it('should return all data, also when a Brush selects only some of it', () => {
    const spy = vi.fn();
    const Comp = (): null => {
      spy(useAppSelectorWithStableTest(selectChartDataState));
      return null;
    };
    render(
      <BarChart data={PageData} width={100} height={100}>
        <Brush startIndex={3} endIndex={4} />
        <Comp />
      </BarChart>,
    );
    const expected: ChartDataState = { chartData: PageData, computedData: undefined };
    expectLastCalledWith(spy, expected);
  });
});
