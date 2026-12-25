import { describe, it, expect } from 'vitest';

import { chartDataReducer, setChartData, setComputedData } from '../../src/state/chartDataSlice';

describe('chartDataSlice', () => {
  it('should start with undefined chartData', () => {
    const state = chartDataReducer(undefined, { type: 'unknown' });
    expect(state).toEqual({ chartData: undefined, computedData: undefined });
  });

  it('should set chartData', () => {
    const chartData = [{ value: 1 }, { value: 2 }, { value: 3 }];
    const state = chartDataReducer(undefined, setChartData(chartData));
    expect(state.chartData).toBe(chartData);
  });

  it('should clear the data when set undefined', () => {
    const state1 = chartDataReducer(undefined, setChartData([{ value: 1 }]));
    const state2 = chartDataReducer(state1, setChartData(undefined));
    expect(state2.chartData).toBeUndefined();
  });

  it('should set computed data', () => {
    const computedData = { nodes: [] };
    const state = chartDataReducer(undefined, setComputedData(computedData));
    expect(state.computedData).toBe(computedData);
  });
});
