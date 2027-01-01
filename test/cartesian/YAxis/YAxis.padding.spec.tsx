import React from 'react';
import { describe, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { useAppSelector } from '../../../src/state/hooks';
import { selectAxisRangeWithReverse } from '../../../src/state/selectors/axisSelectors';
import { Line, LineChart, XAxis, YAxis } from '../../../src';
import { expectYAxisTicks } from '../../helper/expectAxisTicks';
import { expectLastCalledWith } from '../../helper/expectLastCalledWith';

describe('YAxis padding', () => {
  const renderAndGetRange = (
    chartData: ReadonlyArray<{ x: number; y: number }>,
    padding: 'gap' | 'no-gap',
    ticks: ReadonlyArray<number>,
  ) => {
    const rangeSpy = vi.fn();
    const Comp = (): null => {
      rangeSpy(useAppSelector(state => selectAxisRangeWithReverse(state, 'yAxis', 0, false)));
      return null;
    };
    const { container } = render(
      <LineChart
        width={400}
        height={100}
        data={chartData}
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        barCategoryGap="0%"
      >
        <Line dataKey="y" isAnimationActive={false} />
        <XAxis dataKey="x" hide />
        <YAxis dataKey="y" type="number" domain={['dataMin', 'dataMax']} ticks={ticks} interval={0} padding={padding} />
        <Comp />
      </LineChart>,
    );
    return { container, rangeSpy };
  };

  it.each(['gap', 'no-gap'] as const)(
    'should keep two distinct values apart in a wide horizontal chart when padding=%s',
    padding => {
      const { container, rangeSpy } = renderAndGetRange(
        [
          { x: 1, y: 10 },
          { x: 2, y: 10 },
          { x: 3, y: 20 },
        ],
        padding,
        [10, 20],
      );

      expectLastCalledWith(rangeSpy, [75, 25]);
      expectYAxisTicks(container, [
        { textContent: '10', x: '52', y: '75' },
        { textContent: '20', x: '52', y: '25' },
      ]);
    },
  );

  it('should keep three distinct values in order when the plot is much wider than it is tall', () => {
    const { container, rangeSpy } = renderAndGetRange(
      [
        { x: 1, y: 0 },
        { x: 2, y: 20 },
        { x: 3, y: 50 },
      ],
      'gap',
      [0, 20, 50],
    );

    expectLastCalledWith(rangeSpy, [75, 25]);
    expectYAxisTicks(container, [
      { textContent: '0', x: '52', y: '75' },
      { textContent: '20', x: '52', y: '55' },
      { textContent: '50', x: '52', y: '25' },
    ]);
  });
});
