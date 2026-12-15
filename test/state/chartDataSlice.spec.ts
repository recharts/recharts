import { describe, it, expect } from 'vitest';

import { chartDataReducer, setChartData } from '../../src/state/chartDataSlice';
import { setDataStartEndIndexes } from '../../src/state/zoomSlice';
import { createRechartsStore } from '../../src/state/store';
import { selectSlicedDataIndexes } from '../../src/state/selectors/dataSelectors';
import { BrushStartEndIndex } from '../../src/context/brushUpdateContext';

function storeWithData(data: ReadonlyArray<unknown> | undefined) {
  const store = createRechartsStore();
  store.dispatch(setChartData(data));
  return store;
}

function sliceIndexes(store: ReturnType<typeof createRechartsStore>): BrushStartEndIndex {
  return selectSlicedDataIndexes(store.getState());
}

describe('chartDataSlice', () => {
  it('should start with undefined chartData', () => {
    const state = chartDataReducer(undefined, { type: 'unknown' });
    expect(state.chartData).toBeUndefined();
    expect(sliceIndexes(createRechartsStore())).toEqual({ startIndex: 0, endIndex: 0 });
  });

  it('should set chartData array with start and end index', () => {
    const chartData = [{ value: 1 }, { value: 2 }, { value: 3 }];
    const store = storeWithData(chartData);
    expect(store.getState().chartData.chartData).toBe(chartData);
    expect(sliceIndexes(store)).toEqual({ startIndex: 0, endIndex: 2 });
  });

  it('should set empty array with start and end index', () => {
    const chartData: never[] = [];
    const store = storeWithData(chartData);
    expect(store.getState().chartData.chartData).toBe(chartData);
    expect(sliceIndexes(store)).toEqual({ startIndex: 0, endIndex: 0 });
  });

  it('should clear the state when set undefined', () => {
    const store = storeWithData([{ value: 1 }, { value: 2 }, { value: 3 }]);
    store.dispatch(setDataStartEndIndexes({ startIndex: 1, dimension: 'x' }));
    store.dispatch(setChartData(undefined));
    expect(store.getState().chartData.chartData).toBeUndefined();
    expect(sliceIndexes(store)).toEqual({ startIndex: 0, endIndex: 0 });
  });

  it('should move the start index inside shorter data', () => {
    const store = storeWithData([{ v: 1 }, { v: 2 }, { v: 3 }, { v: 4 }]);
    store.dispatch(setDataStartEndIndexes({ startIndex: 3, dimension: 'x' }));
    expect(sliceIndexes(store).startIndex).toBe(3);
    store.dispatch(setChartData([{ v: 1 }, { v: 2 }]));
    expect(sliceIndexes(store)).toEqual({ startIndex: 1, endIndex: 1 });
  });

  it('should keep the start index and extend to the last data point when the data changes', () => {
    const store = storeWithData([{ v: 1 }, { v: 2 }, { v: 3 }, { v: 4 }]);
    store.dispatch(setDataStartEndIndexes({ startIndex: 1, endIndex: 2, dimension: 'x' }));
    store.dispatch(setChartData([{ v: 1 }, { v: 2 }, { v: 3 }, { v: 4 }, { v: 5 }, { v: 6 }]));
    expect(sliceIndexes(store)).toEqual({ startIndex: 1, endIndex: 5 });
  });

  it('should clamp a start index stored while the data was empty', () => {
    const store = storeWithData([]);
    store.dispatch(setDataStartEndIndexes({ startIndex: -3, dimension: 'x' }));
    store.dispatch(setChartData([{ v: 1 }, { v: 2 }, { v: 3 }]));
    expect(sliceIndexes(store).startIndex).toBe(0);
  });

  it('should keep brush indexes inside the data', () => {
    const store = storeWithData([{ v: 1 }, { v: 2 }, { v: 3 }]);
    store.dispatch(setDataStartEndIndexes({ startIndex: 10, endIndex: 20, dimension: 'x' }));
    expect(sliceIndexes(store)).toEqual({ startIndex: 2, endIndex: 2 });
    store.dispatch(setDataStartEndIndexes({ startIndex: -4, dimension: 'x' }));
    expect(sliceIndexes(store).startIndex).toBe(0);
  });

  it('should store the selection as the viewport of the sliced dimension', () => {
    const store = storeWithData([{ v: 1 }, { v: 2 }, { v: 3 }, { v: 4 }]);
    store.dispatch(setDataStartEndIndexes({ startIndex: 1, endIndex: 2, dimension: 'x' }));
    expect(store.getState().zoom.slicedDimension).toBe('x');
    expect(store.getState().zoom.viewport.x).toEqual({ start: 0.25, end: 0.75 });
  });
});
