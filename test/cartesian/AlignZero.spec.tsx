import React, { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import {
  AlignZero,
  Bar,
  BarChart,
  Brush,
  CartesianGrid,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  YAxisProps,
} from '../../src';
import { useAppSelector } from '../../src/state/hooks';
import { selectNiceTicks } from '../../src/state/selectors/axisSelectors';
import { rechartsTestRender } from '../helper/createSelectorTestCase';

const data = [
  { name: 'Q1', profit: -20, share: 4 },
  { name: 'Q2', profit: 35, share: 7 },
  { name: 'Q3', profit: 90, share: 9 },
];

/** The labels of each axis and where they are, from the first axis to the last. */
function getTicks(container: Element, axisType: 'xAxis' | 'yAxis' = 'yAxis') {
  return Array.from(container.querySelectorAll(`.recharts-${axisType}-tick-labels`)).map(axis =>
    Object.fromEntries(
      Array.from(axis.querySelectorAll('.recharts-cartesian-axis-tick-value')).map(tick => [
        tick.textContent,
        Math.round(Number(tick.getAttribute(axisType === 'yAxis' ? 'y' : 'x'))),
      ]),
    ),
  );
}

function renderChart(children: ReactNode, right: Partial<YAxisProps> = {}, chartData: unknown[] = data) {
  const chart = (alignment: ReactNode) => (
    <ComposedChart width={600} height={410} margin={{ top: 5, bottom: 5, left: 0, right: 0 }} data={chartData}>
      <YAxis yAxisId="left" />
      <YAxis yAxisId="right" orientation="right" {...right} />
      <Bar yAxisId="left" dataKey="profit" isAnimationActive={false} />
      <Line yAxisId="right" dataKey="share" isAnimationActive={false} />
      {alignment}
    </ComposedChart>
  );
  const { container, rerender } = rechartsTestRender(chart(children));
  return { container, setAlignment: (alignment: ReactNode) => rerender(chart(alignment)) };
}

describe('<AlignZero />', () => {
  it('puts zero and all other ticks of both axes at the same positions', () => {
    const { container } = renderChart(<AlignZero />);
    expect(getTicks(container)).toEqual([
      { '-30': 405, '0': 305, '30': 205, '60': 105, '90': 5 },
      { '-3': 405, '0': 305, '3': 205, '6': 105, '9': 5 },
    ]);
  });

  it('aligns axes that have a number as ID, or no ID', () => {
    const { container } = rechartsTestRender(
      <ComposedChart width={600} height={410} data={data}>
        <YAxis />
        <YAxis yAxisId={1} orientation="right" />
        <Bar dataKey="profit" />
        <Line yAxisId={1} dataKey="share" />
        <AlignZero />
      </ComposedChart>,
    );
    expect(getTicks(container)).toEqual([
      { '-30': 405, '0': 305, '30': 205, '60': 105, '90': 5 },
      { '-3': 405, '0': 305, '3': 205, '6': 105, '9': 5 },
    ]);
  });

  it('aligns an axis that has no YAxis element', () => {
    const { container } = rechartsTestRender(
      <ComposedChart width={600} height={410} data={data}>
        <YAxis yAxisId="right" orientation="right" />
        <Bar dataKey="profit" />
        <Line yAxisId="right" dataKey="share" />
        <AlignZero />
      </ComposedChart>,
    );
    expect(getTicks(container)).toEqual([{ '-3': 405, '0': 305, '3': 205, '6': 105, '9': 5 }]);
  });

  it('puts zero in the middle when one axis is negative and the other one is positive', () => {
    const { container } = renderChart(<AlignZero />, {}, [{ profit: -100, share: 100 }]);
    const ticks = { '-100': 405, '-50': 305, '0': 205, '50': 105, '100': 5 };
    expect(getTicks(container)).toEqual([ticks, ticks]);
  });

  it('starts and ends with the component', () => {
    const { container, setAlignment } = renderChart(null);
    const before = getTicks(container);
    expect(before[0]?.['0']).not.toBe(before[1]?.['0']);

    setAlignment(<AlignZero />);
    const [left, right] = getTicks(container);
    expect(left?.['0']).toBe(right?.['0']);

    setAlignment(null);
    expect(getTicks(container)).toEqual(before);
  });

  it('moves the bars, and draws the grid lines through the ticks of both axes', () => {
    const { container } = renderChart(
      <>
        <AlignZero />
        <CartesianGrid yAxisId="right" />
      </>,
    );
    const bars = Array.from(container.querySelectorAll('.recharts-bar-rectangle path'));
    expect(bars.map(bar => Math.round(Number(bar.getAttribute('y'))))).toEqual([372, 188, 5]);
    const lines = Array.from(container.querySelectorAll('.recharts-cartesian-grid-horizontal line'));
    expect(lines.map(line => Number(line.getAttribute('y1')))).toEqual([405, 305, 205, 105, 5]);
  });

  it('aligns an axis with only positive values and one with only negative values', () => {
    const { container } = renderChart(<AlignZero />, {}, [
      { profit: -80, share: 3 },
      { profit: -10, share: 8 },
    ]);
    expect(getTicks(container)).toEqual([
      { '-80': 405, '-40': 305, '0': 205, '40': 105, '80': 5 },
      { '-8': 405, '-4': 305, '0': 205, '4': 105, '8': 5 },
    ]);
  });

  it('aligns zero when one of the axes is reversed', () => {
    const { container } = renderChart(<AlignZero />, { reversed: true });
    const [left, right] = getTicks(container);
    expect(left?.['0']).toBe(right?.['0']);
    expect(Object.values(left ?? {}).sort()).toEqual(Object.values(right ?? {}).sort());
    expect(right?.['5']).toBeGreaterThan(right?.['0'] ?? NaN);
  });

  it('keeps the domain that the user set inside the new one', () => {
    const { container } = renderChart(<AlignZero />, { domain: [0, 100] });
    expect(getTicks(container)[1]).toEqual({ '-35': 405, '0': 305, '35': 205, '70': 105, '105': 5 });
  });

  it('gives all axes the highest tickCount, and lets each one use its own steps', () => {
    const { container } = renderChart(<AlignZero />, { tickCount: 7, niceTicks: 'snap125' });
    expect(getTicks(container)).toEqual([
      {
        '-20': 405,
        '0': 338,
        '20': 272,
        '40': 205,
        '60': 138,
        '80': 72,
        '100': 5,
      },
      {
        '-2': 405,
        '0': 338,
        '2': 272,
        '4': 205,
        '6': 138,
        '8': 72,
        '10': 5,
      },
    ]);
  });

  it.each<[string, Partial<YAxisProps>, unknown[]]>([
    ['zero is already at the bottom of all axes', { tickCount: 3 }, data.slice(1)],
    ['the user cuts off the data', { domain: [2, 6], allowDataOverflow: true }, data],
    ['the scale is not linear', { scale: 'sqrt' }, data],
    ['the axis has no nice ticks', { niceTicks: 'none' }, data],
    ['the axis is categorical', { type: 'category' }, data],
    ['there are no data', {}, []],
  ])('changes nothing when %s', (_, right, chartData) => {
    const { container, setAlignment } = renderChart(null, right, chartData);
    const before = getTicks(container);
    setAlignment(<AlignZero />);
    expect(getTicks(container)).toEqual(before);
  });

  it('adds zero to an axis that does not have it, also when all values are positive', () => {
    const { container } = renderChart(<AlignZero />, { domain: ['auto', 'auto'] }, data.slice(1));
    expect(getTicks(container)).toEqual([
      { '0': 405, '25': 305, '50': 205, '75': 105, '100': 5 },
      { '0': 405, '3': 305, '6': 205, '9': 105, '12': 5 },
    ]);
  });

  it.each([
    [
      'all values are negative',
      [
        { profit: -5.1, share: -5.5 },
        { profit: -1, share: -2 },
      ],
      [
        { '-8': 405, '-6': 305, '-4': 205, '-2': 105, '0': 5 },
        { '-8': 405, '-6': 305, '-4': 205, '-2': 105, '0': 5 },
      ],
    ],
    [
      'the values of one axis are negative and all others are zero',
      [
        { profit: -100, share: 0 },
        { profit: 0, share: 0 },
      ],
      [
        { '-100': 405, '-75': 305, '-50': 205, '-25': 105, '0': 5 },
        { '-4': 405, '-3': 305, '-2': 205, '-1': 105, '0': 5 },
      ],
    ],
  ])('puts zero at the top when %s', (_, chartData, expected) => {
    const { container } = renderChart(<AlignZero />, {}, chartData);
    expect(getTicks(container)).toEqual(expected);
  });

  it('does not squeeze one axis to keep the others large', () => {
    const { container } = rechartsTestRender(
      <ComposedChart width={600} height={410} data={[{ a: 75, b: 75, c: -75 }]}>
        <YAxis yAxisId="a" niceTicks="snap125" />
        <YAxis yAxisId="b" niceTicks="snap125" />
        <YAxis yAxisId="c" niceTicks="snap125" />
        <Bar yAxisId="a" dataKey="a" />
        <Bar yAxisId="b" dataKey="b" />
        <Bar yAxisId="c" dataKey="c" />
        <AlignZero />
      </ComposedChart>,
    );
    const ticks = { '-100': 405, '-50': 305, '0': 205, '50': 105, '100': 5 };
    expect(getTicks(container)).toEqual([ticks, ticks, ticks]);
  });

  it('aligns an axis where all values are zero', () => {
    const { container } = renderChart(<AlignZero />, {}, [
      { profit: -10, share: 0 },
      { profit: 10, share: 0 },
    ]);
    const [left, right] = getTicks(container);
    expect(left).toEqual({ '-10': 405, '-5': 305, '0': 205, '5': 105, '10': 5 });
    expect(right).toEqual({ '-2': 405, '-1': 305, '0': 205, '1': 105, '2': 5 });
  });

  it.each([false, true])(
    'changes nothing when one axis is zero and the other one starts at zero, reversed: %s',
    reversed => {
      const chart = (alignment: ReactNode) => (
        <BarChart width={600} height={410} data={[{ profit: 90, share: 0 }]}>
          <YAxis yAxisId="left" tickCount={3} reversed={reversed} />
          <YAxis yAxisId="right" orientation="right" reversed={reversed} />
          <Bar yAxisId="left" dataKey="profit" />
          <Bar yAxisId="right" dataKey="share" />
          {alignment}
        </BarChart>
      );
      const { container, rerender } = rechartsTestRender(chart(null));
      const ticks = getTicks(container);
      expect(ticks[0]).toHaveProperty('45');
      rerender(chart(<AlignZero />));
      expect(getTicks(container)).toEqual(ticks);
    },
  );

  it('aligns zero when tickCount is not an integer', () => {
    const { container } = renderChart(<AlignZero />, { tickCount: 5.5, reversed: true });
    const [left, right] = getTicks(container);
    expect(right).toHaveProperty('0', left?.['0']);
  });

  it('aligns zero when the values are too small for the steps', () => {
    const tiny = [
      { profit: -9, share: -1e-160 },
      { profit: 1, share: 1e-160 },
    ];
    const { container } = renderChart(<AlignZero />, { allowDecimals: false }, tiny);
    const [left, right] = getTicks(container);
    expect(left).toHaveProperty('0');
    expect(right).toHaveProperty('0', left?.['0']);
  });

  it('aligns only the axes in axisIds', () => {
    const { container } = rechartsTestRender(
      <ComposedChart width={600} height={410} data={data.map(entry => ({ ...entry, temperature: 21 }))}>
        <YAxis yAxisId={0} />
        <YAxis yAxisId={1} />
        <YAxis yAxisId={2} />
        <Bar yAxisId={0} dataKey="profit" />
        <Line yAxisId={1} dataKey="temperature" />
        <Line yAxisId={2} dataKey="share" />
        <AlignZero axisIds={[0, 2]} />
      </ComposedChart>,
    );
    const [profit, temperature, share] = getTicks(container);
    expect(share?.['0']).toBe(profit?.['0']);
    expect(temperature?.['0']).toBe(405);
  });

  it('aligns the XAxis in a chart with the vertical layout', () => {
    const { container } = rechartsTestRender(
      <BarChart layout="vertical" width={410} height={300} data={data}>
        <XAxis type="number" xAxisId="bottom" />
        <XAxis type="number" xAxisId="top" orientation="top" />
        <YAxis type="category" dataKey="name" hide />
        <Bar xAxisId="bottom" dataKey="profit" />
        <Bar xAxisId="top" dataKey="share" />
        <AlignZero />
      </BarChart>,
    );
    expect(getTicks(container, 'xAxis')).toEqual([
      { '-30': 5, '0': 105, '30': 205, '60': 305, '90': 405 },
      { '-3': 5, '0': 105, '3': 205, '6': 305, '9': 405 },
    ]);
  });

  it('follows the data that a Brush selects', () => {
    const { container, setAlignment } = renderChart(null);
    const getLowestTick = (startIndex: number) => {
      setAlignment(
        <>
          <AlignZero />
          <Brush startIndex={startIndex} endIndex={2} height={40} />
        </>,
      );
      return Object.keys(getTicks(container)[1] ?? {}).sort((a, b) => Number(a) - Number(b))[0];
    };
    expect(getLowestTick(0)).toBe('-3');
    expect(getLowestTick(1)).toBe('0');
  });

  it('does not change the main chart from the panorama of a Brush', () => {
    const getChart = (alignment: ReactNode) => (
      <Brush height={40}>
        <ComposedChart>
          <Bar yAxisId="left" dataKey="profit" />
          <Line yAxisId="right" dataKey="share" />
          {alignment}
        </ComposedChart>
      </Brush>
    );
    const { container, setAlignment } = renderChart(getChart(null));
    const before = getTicks(container);
    setAlignment(getChart(<AlignZero />));
    expect(getTicks(container)).toEqual(before);
  });

  it('keeps the ticks of the other axes when the width of one axis changes', () => {
    const spy = vi.fn();
    const Spy = () => {
      spy(useAppSelector(state => selectNiceTicks(state, 'yAxis', 'right', false)));
      return null;
    };
    const getChart = (width: number) => (
      <ComposedChart width={600} height={410} data={data}>
        <YAxis yAxisId="left" width={width} />
        <YAxis yAxisId="right" />
        <Bar yAxisId="left" dataKey="profit" />
        <Line yAxisId="right" dataKey="share" />
        <AlignZero />
        <Spy />
      </ComposedChart>
    );
    const { rerender } = rechartsTestRender(getChart(60));
    const [ticks] = spy.mock.lastCall ?? [];
    expect(ticks).toEqual([-3, 0, 3, 6, 9]);
    rerender(getChart(90));
    expect(spy.mock.lastCall?.[0]).toBe(ticks);
  });

  it('keeps the ticks of the panorama when a Brush selects other data', () => {
    const spy = vi.fn();
    const Spy = () => {
      spy(
        useAppSelector(state => selectNiceTicks(state, 'yAxis', 'right', false)),
        useAppSelector(state => selectNiceTicks(state, 'yAxis', 'right', true)),
      );
      return null;
    };
    const getChildren = (startIndex: number) => (
      <>
        <AlignZero />
        <Brush startIndex={startIndex} endIndex={2} height={40}>
          <ComposedChart>
            <Bar yAxisId="left" dataKey="profit" />
            <Line yAxisId="right" dataKey="share" />
          </ComposedChart>
        </Brush>
        <Spy />
      </>
    );
    const { setAlignment } = renderChart(getChildren(0));
    const panoramaTicks = spy.mock.lastCall?.[1];
    expect(panoramaTicks).toEqual([-3, 0, 3, 6, 9]);
    setAlignment(getChildren(1));
    expect(spy.mock.lastCall?.[0]).toEqual([0, 3, 6, 9, 12]);
    expect(spy.mock.lastCall?.[1]).toBe(panoramaTicks);
  });
});
