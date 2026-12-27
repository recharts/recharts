/**
 * @fileOverview https://github.com/recharts/recharts/issues/6235
 * An axis whose domain is given in numbers does not need any data to draw its ticks.
 */
import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  XAxis,
  YAxis,
} from '../../../src';
import { selectAxisDomain } from '../../../src/state/selectors/axisSelectors';
import { RechartsRootState } from '../../../src/state/store';
import { createSelectorTestCase } from '../../helper/createSelectorTestCase';
import { expectXAxisTicks, expectYAxisTicks } from '../../helper/expectAxisTicks';
import { expectLastCalledWith } from '../../helper/expectLastCalledWith';
import { expectLines } from '../../helper/expectLine';

const allNullData = [
  { name: 'Page A', energy: null, cost: 3 },
  { name: 'Page B', energy: null, cost: 7 },
];

const selectYAxisDomain = (state: RechartsRootState) => selectAxisDomain(state, 'yAxis', 0, false);

const ticksFrom0To2 = [
  { textContent: '0', x: '57', y: '295' },
  { textContent: '1', x: '57', y: '150' },
  { textContent: '2', x: '57', y: '5' },
];

describe('axis with a numeric domain and no data', () => {
  describe.each([
    { name: 'all-null data', data: allNullData },
    { name: 'empty data', data: [] },
    { name: 'undefined data', data: undefined },
  ])('$name', ({ data }) => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart width={500} height={300} data={data}>
        <CartesianGrid vertical={false} />
        <YAxis domain={[0, 2]} tickCount={3} />
        <Line dataKey="energy" isAnimationActive={false} />
        {children}
      </LineChart>
    ));

    it('should use the domain from props', () => {
      const { spy } = renderTestCase(selectYAxisDomain);
      expectLastCalledWith(spy, [0, 2]);
    });

    it('should render the ticks and the grid lines', () => {
      const { container } = renderTestCase();
      expectYAxisTicks(container, ticksFrom0To2);
      expect(container.querySelectorAll('.recharts-cartesian-grid-horizontal line')).toHaveLength(3);
    });
  });

  it('should render the ticks from props when there is no domain prop', () => {
    const { container } = render(
      <LineChart width={500} height={300} data={allNullData}>
        <YAxis ticks={[0, 1, 2]} />
        <Line dataKey="energy" isAnimationActive={false} />
      </LineChart>,
    );
    expectYAxisTicks(container, ticksFrom0To2);
  });

  it('should render the ticks of both YAxes when only one of them has data', () => {
    const { container } = render(
      <LineChart width={500} height={300} data={allNullData}>
        <YAxis yAxisId="energy" domain={[0, 2]} tickCount={3} />
        <YAxis yAxisId="cost" orientation="right" tickCount={3} />
        <Line yAxisId="energy" dataKey="energy" isAnimationActive={false} />
        <Line yAxisId="cost" dataKey="cost" isAnimationActive={false} />
      </LineChart>,
    );
    expectYAxisTicks(container, [
      ...ticksFrom0To2,
      { textContent: '0', x: '443', y: '295' },
      { textContent: '4', x: '443', y: '150' },
      { textContent: '8', x: '443', y: '5' },
    ]);
  });

  it('should render the ticks when all graphical items are hidden', () => {
    const { container } = render(
      <LineChart width={500} height={300} data={allNullData}>
        <YAxis domain={[0, 2]} tickCount={3} />
        <Line dataKey="cost" hide isAnimationActive={false} />
      </LineChart>,
    );
    expectYAxisTicks(container, ticksFrom0To2);
  });

  it('should render XAxis ticks in a vertical BarChart', () => {
    const { container } = render(
      <BarChart width={500} height={300} data={allNullData} layout="vertical">
        <XAxis type="number" domain={[0, 2]} tickCount={3} />
        <YAxis type="category" dataKey="name" />
        <Bar dataKey="energy" isAnimationActive={false} />
      </BarChart>,
    );
    expectXAxisTicks(container, [
      { textContent: '0', x: '65', y: '273' },
      { textContent: '1', x: '280', y: '273' },
      { textContent: '2', x: '495', y: '273' },
    ]);
  });

  it('should render PolarRadiusAxis ticks', () => {
    const { container } = render(
      <RadarChart width={500} height={300} data={allNullData}>
        <PolarAngleAxis dataKey="name" />
        <PolarRadiusAxis domain={[0, 2]} tickCount={3} />
        <Radar dataKey="energy" isAnimationActive={false} />
      </RadarChart>,
    );
    const ticks = Array.from(container.querySelectorAll('.recharts-polar-radius-axis-tick-value'));
    expect(ticks.map(tick => tick.textContent)).toEqual(['0', '1', '2']);
  });

  it('should extend the domain once there are data outside of it, and go back when they are gone', () => {
    const chartWithData = (data: ReadonlyArray<{ name: string; energy: number | null }>) => (
      <LineChart width={500} height={300} data={data}>
        <YAxis domain={[0, 2]} tickCount={3} />
        <Line dataKey="energy" isAnimationActive={false} />
      </LineChart>
    );
    const { container, rerender } = render(chartWithData([]));
    const chart = container.querySelector('.recharts-wrapper');
    expectYAxisTicks(container, ticksFrom0To2);

    rerender(
      chartWithData([
        { name: 'Page A', energy: 1 },
        { name: 'Page B', energy: 4 },
      ]),
    );
    expectYAxisTicks(container, [
      { textContent: '0', x: '57', y: '295' },
      { textContent: '2', x: '57', y: '150' },
      { textContent: '4', x: '57', y: '5' },
    ]);
    expectLines(container, [{ d: 'M65,222.5L495,5' }]);

    rerender(chartWithData(allNullData));
    expectYAxisTicks(container, ticksFrom0To2);
    expect(container.querySelector('.recharts-wrapper')).toBe(chart);
  });

  it.each([
    { domain: undefined },
    { domain: [0, 'auto'] as const },
    { domain: ['dataMin', 'dataMax'] as const },
    { domain: [0, 'dataMax + 10'] as const },
  ])('should not render any ticks when domain=$domain because it depends on the data', ({ domain }) => {
    const { container } = render(
      <LineChart width={500} height={300} data={allNullData}>
        <YAxis domain={domain} />
        <Line dataKey="energy" isAnimationActive={false} />
      </LineChart>,
    );
    expectYAxisTicks(container, []);
  });

  it('should not call the domain function without data', () => {
    const domain = vi.fn((): readonly [number, number] => [0, 2]);
    const { container } = render(
      <LineChart width={500} height={300} data={allNullData}>
        <YAxis domain={domain} />
        <Line dataKey="energy" isAnimationActive={false} />
      </LineChart>,
    );
    expect(domain).not.toHaveBeenCalled();
    expectYAxisTicks(container, []);
  });
});
