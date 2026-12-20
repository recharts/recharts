import React, { memo, useState } from 'react';
import { act, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Brush, Line, LineChart, useXAxisIds, useYAxisIds, useYAxisTicks, XAxis, YAxis } from '../../src';
import type { AxisId } from '../../src';

const data = [
  { name: 'A', left: 20, right: 200 },
  { name: 'B', left: 80, right: 800 },
];

const flushReduxUpdates = () => {
  act(() => {
    vi.runOnlyPendingTimers();
  });
};

function AxisIdsSpy({
  spy,
}: {
  spy: (xAxisIds: ReadonlyArray<AxisId> | undefined, yAxisIds: ReadonlyArray<AxisId> | undefined) => void;
}) {
  spy(useXAxisIds(), useYAxisIds());
  return null;
}

describe('axis ID hooks', () => {
  it('returns the default IDs', () => {
    const spy = vi.fn();
    render(
      <LineChart width={400} height={300} data={data}>
        <XAxis />
        <YAxis />
        <AxisIdsSpy spy={spy} />
      </LineChart>,
    );
    flushReduxUpdates();

    expect(spy).toHaveBeenLastCalledWith([0], [0]);
    expect(typeof spy.mock.lastCall?.[0]?.[0]).toBe('number');
    expect(typeof spy.mock.lastCall?.[1]?.[0]).toBe('number');
  });

  it('keeps numeric and string IDs separate for both axis types and includes hidden axes', () => {
    const spy = vi.fn();
    render(
      <LineChart width={400} height={300} data={data}>
        <XAxis xAxisId="bottom" />
        <XAxis xAxisId={2} />
        <XAxis xAxisId={1} hide />
        <XAxis xAxisId="top" />
        <YAxis yAxisId="left" />
        <YAxis yAxisId={2} />
        <YAxis yAxisId={1} hide />
        <YAxis yAxisId="right" />
        <AxisIdsSpy spy={spy} />
      </LineChart>,
    );
    flushReduxUpdates();

    expect(spy).toHaveBeenLastCalledWith([1, 2, 'bottom', 'top'], [1, 2, 'left', 'right']);
  });

  it('updates when axes are added and removed on rerender', () => {
    const spy = vi.fn();
    const { rerender } = render(
      <LineChart width={400} height={300} data={data}>
        <XAxis xAxisId="first-x" />
        <YAxis yAxisId="first-y" />
        <AxisIdsSpy spy={spy} />
      </LineChart>,
    );
    flushReduxUpdates();
    expect(spy).toHaveBeenLastCalledWith(['first-x'], ['first-y']);

    rerender(
      <LineChart width={400} height={300} data={data}>
        <XAxis xAxisId="first-x" />
        <XAxis xAxisId="second-x" />
        <YAxis yAxisId="first-y" />
        <YAxis yAxisId="second-y" />
        <AxisIdsSpy spy={spy} />
      </LineChart>,
    );
    flushReduxUpdates();
    expect(spy).toHaveBeenLastCalledWith(['first-x', 'second-x'], ['first-y', 'second-y']);

    rerender(
      <LineChart width={400} height={300} data={data}>
        <XAxis xAxisId="second-x" />
        <YAxis yAxisId="second-y" />
        <AxisIdsSpy spy={spy} />
      </LineChart>,
    );
    flushReduxUpdates();
    expect(spy).toHaveBeenLastCalledWith(['second-x'], ['second-y']);
  });

  it('updates when axis IDs change', () => {
    const spy = vi.fn();
    const { rerender } = render(
      <LineChart width={400} height={300} data={data}>
        <XAxis xAxisId="old-x" />
        <YAxis yAxisId="old-y" />
        <AxisIdsSpy spy={spy} />
      </LineChart>,
    );
    flushReduxUpdates();

    rerender(
      <LineChart width={400} height={300} data={data}>
        <XAxis xAxisId="new-x" />
        <YAxis yAxisId="new-y" />
        <AxisIdsSpy spy={spy} />
      </LineChart>,
    );
    flushReduxUpdates();

    expect(spy).toHaveBeenLastCalledWith(['new-x'], ['new-y']);
  });

  it('returns empty arrays for a chart with only implicit axes', () => {
    const spy = vi.fn();
    render(
      <LineChart width={400} height={300} data={data}>
        <Line dataKey="left" isAnimationActive={false} />
        <AxisIdsSpy spy={spy} />
      </LineChart>,
    );
    flushReduxUpdates();

    expect(spy).toHaveBeenLastCalledWith([], []);
  });

  it('does not include axes declared inside a Brush panorama', () => {
    const spy = vi.fn();
    render(
      <LineChart width={400} height={300} data={data}>
        <XAxis xAxisId="main-x" />
        <YAxis yAxisId="main-y" />
        <Brush>
          <LineChart>
            <XAxis xAxisId="panorama-x" />
            <YAxis yAxisId="panorama-y" />
          </LineChart>
        </Brush>
        <AxisIdsSpy spy={spy} />
      </LineChart>,
    );
    flushReduxUpdates();

    expect(spy).toHaveBeenLastCalledWith(['main-x'], ['main-y']);
  });

  it('returns undefined outside a chart', () => {
    const spy = vi.fn();
    render(<AxisIdsSpy spy={spy} />);

    expect(spy).toHaveBeenLastCalledWith(undefined, undefined);
  });

  it('keeps the returned array identity and does not rerender consumers when another axis prop changes', () => {
    const xAxisResults: Array<ReadonlyArray<AxisId> | undefined> = [];
    const yAxisResults: Array<ReadonlyArray<AxisId> | undefined> = [];
    const StableReader = memo(() => {
      xAxisResults.push(useXAxisIds());
      yAxisResults.push(useYAxisIds());
      return null;
    });
    const { rerender } = render(
      <LineChart width={400} height={300} data={data}>
        <XAxis xAxisId="x" height={30} />
        <YAxis yAxisId="y" width={40} />
        <StableReader />
      </LineChart>,
    );
    flushReduxUpdates();
    const xAxisIds = xAxisResults.at(-1);
    const yAxisIds = yAxisResults.at(-1);
    const renderCount = xAxisResults.length;

    rerender(
      <LineChart width={400} height={300} data={data}>
        <XAxis xAxisId="x" height={60} />
        <YAxis yAxisId="y" width={80} />
        <StableReader />
      </LineChart>,
    );
    flushReduxUpdates();

    expect(xAxisResults).toHaveLength(renderCount);
    expect(yAxisResults).toHaveLength(renderCount);
    expect(xAxisResults.at(-1)).toBe(xAxisIds);
    expect(yAxisResults.at(-1)).toBe(yAxisIds);
  });

  it('keeps array identity per consumer when another chart renders between updates', () => {
    const chartAResults: Array<ReadonlyArray<AxisId> | undefined> = [];
    const chartBResults: Array<ReadonlyArray<AxisId> | undefined> = [];
    let setChartAAxisWidth: React.Dispatch<React.SetStateAction<number>>;
    const ChartAReader = memo(() => {
      chartAResults.push(useYAxisIds());
      return null;
    });
    const ChartA = () => {
      const [axisWidth, setAxisWidth] = useState(40);
      setChartAAxisWidth = setAxisWidth;
      return (
        <LineChart width={400} height={300} data={data}>
          <YAxis yAxisId="chart-a" width={axisWidth} />
          <ChartAReader />
        </LineChart>
      );
    };
    const ChartBReader = () => {
      chartBResults.push(useYAxisIds());
      return null;
    };
    const ChartB = () => (
      <LineChart width={400} height={300} data={data}>
        <YAxis yAxisId="chart-b" />
        <ChartBReader />
      </LineChart>
    );

    render(
      <>
        <ChartA />
        <ChartB />
      </>,
    );
    flushReduxUpdates();
    expect(chartBResults.at(-1)).toEqual(['chart-b']);
    const chartAAxisIds = chartAResults.at(-1);
    const renderCount = chartAResults.length;

    act(() => {
      setChartAAxisWidth(80);
    });
    flushReduxUpdates();

    expect(chartAResults).toHaveLength(renderCount);
    expect(chartAResults.at(-1)).toBe(chartAAxisIds);
  });

  it('draws the top tick label for every Y axis without knowing the IDs', () => {
    function TopTickLabel({ yAxisId }: { yAxisId: AxisId }) {
      const ticks = useYAxisTicks(yAxisId);
      const topTick = [...(ticks ?? [])].sort((a, b) => a.coordinate - b.coordinate)[0];
      return topTick ? <text data-testid={`top-tick-${yAxisId}`}>{topTick.value}</text> : null;
    }

    function AllYAxisTopTickLabels() {
      const yAxisIds = useYAxisIds();
      return yAxisIds?.map(id => <TopTickLabel key={id} yAxisId={id} />);
    }

    const { getByTestId } = render(
      <LineChart width={400} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis yAxisId="left" dataKey="left" domain={[0, 100]} />
        <YAxis yAxisId="right" dataKey="right" domain={[0, 1000]} orientation="right" />
        <Line yAxisId="left" dataKey="left" isAnimationActive={false} />
        <Line yAxisId="right" dataKey="right" isAnimationActive={false} />
        <AllYAxisTopTickLabels />
      </LineChart>,
    );
    flushReduxUpdates();

    expect(getByTestId('top-tick-left')).toHaveTextContent('100');
    expect(getByTestId('top-tick-right')).toHaveTextContent('1000');
  });
});
