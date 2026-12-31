import React from 'react';
import { describe, expect, it, Mock, vi } from 'vitest';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from '../../../src';
import type { XAxisProps } from '../../../src';
import type { VerticalCoordinatesGenerator } from '../../../src/cartesian/CartesianGrid';
import { selectTicksOfAxis } from '../../../src/state/selectors/axisSelectors';
import { createSelectorTestCase, rechartsTestRender } from '../../helper/createSelectorTestCase';
import { expectXAxisTicks, expectYAxisTicks } from '../../helper/expectAxisTicks';
import { expectLastCalledWith } from '../../helper/expectLastCalledWith';

const data = [
  { time: 50, value: 1 },
  { time: 100, value: 2 },
  { time: 150, value: 3 },
  { time: 200, value: 4 },
  { time: 250, value: 5 },
];

function getGridLines(container: Element, direction: 'horizontal' | 'vertical'): ReadonlyArray<string | null> {
  const attribute = direction === 'vertical' ? 'x1' : 'y1';
  return Array.from(container.querySelectorAll(`.recharts-cartesian-grid-${direction} line`), line =>
    line.getAttribute(attribute),
  );
}

/**
 * A number axis without nice ticks makes a tick from every data value.
 * https://github.com/recharts/recharts/issues/3847
 */
describe('ticks of a number axis with allowDataOverflow, and a domain smaller than its data', () => {
  describe.each<{ name: string; props: XAxisProps }>([
    { name: 'scale=time', props: { scale: 'time' } },
    { name: 'scale=utc', props: { scale: 'utc' } },
    { name: 'niceTicks=none', props: { niceTicks: 'none' } },
  ])('with $name', ({ props }) => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart width={500} height={300} data={data}>
        <CartesianGrid />
        <XAxis dataKey="time" type="number" domain={[100, 200]} allowDataOverflow {...props} />
        <Line dataKey="value" isAnimationActive={false} />
        {children}
      </LineChart>
    ));

    it('should select ticks only for the data inside of the domain, and keep their index', () => {
      const { spy } = renderTestCase(state => selectTicksOfAxis(state, 'xAxis', 0, false));
      expectLastCalledWith(spy, [
        { coordinate: 5, index: 1, offset: 0, value: 100 },
        { coordinate: 250, index: 2, offset: 0, value: 150 },
        { coordinate: 495, index: 3, offset: 0, value: 200 },
      ]);
    });

    it('should render ticks only for the data inside of the domain', () => {
      const { container } = renderTestCase();
      expectXAxisTicks(container, [
        { textContent: '100', x: '5', y: '273' },
        { textContent: '150', x: '250', y: '273' },
        { textContent: '200', x: '495', y: '273' },
      ]);
    });

    it('should render grid lines only for the data inside of the domain', () => {
      const { container } = renderTestCase();
      expect(getGridLines(container, 'vertical')).toEqual(['5', '250', '495']);
    });
  });

  it('should render ticks and grid lines only for the data inside of the domain of a reversed axis', () => {
    const { container } = rechartsTestRender(
      <LineChart width={500} height={300} data={data}>
        <CartesianGrid />
        <XAxis dataKey="time" type="number" scale="time" domain={[100, 200]} allowDataOverflow reversed />
        <Line dataKey="value" isAnimationActive={false} />
      </LineChart>,
    );
    expectXAxisTicks(container, [
      { textContent: '100', x: '495', y: '273' },
      { textContent: '150', x: '250', y: '273' },
      { textContent: '200', x: '5', y: '273' },
    ]);
    expect(getGridLines(container, 'vertical')).toEqual(['495', '250', '5']);
  });

  it('should render ticks and grid lines only for the data inside of the domain of YAxis in a vertical chart', () => {
    const { container } = rechartsTestRender(
      <LineChart width={500} height={300} data={data} layout="vertical">
        <CartesianGrid />
        <XAxis type="number" />
        <YAxis dataKey="time" type="number" scale="time" domain={[100, 200]} allowDataOverflow />
        <Line dataKey="value" isAnimationActive={false} />
      </LineChart>,
    );
    expectYAxisTicks(container, [
      { textContent: '100', x: '57', y: '5' },
      { textContent: '150', x: '57', y: '135' },
      { textContent: '200', x: '57', y: '265' },
    ]);
    expect(getGridLines(container, 'horizontal')).toEqual(['5', '135', '265']);
  });

  it('should not render ticks and grid lines for data that is only slightly outside of the domain', () => {
    const { container } = rechartsTestRender(
      <LineChart
        width={500}
        height={300}
        data={[{ time: -1 }, { time: 0 }, { time: 500 }, { time: 1000 }, { time: 1001 }]}
      >
        <CartesianGrid />
        <XAxis dataKey="time" type="number" scale="time" domain={[0, 1000]} allowDataOverflow />
      </LineChart>,
    );
    expectXAxisTicks(container, [
      { textContent: '0', x: '5', y: '273' },
      { textContent: '500', x: '250', y: '273' },
      { textContent: '1000', x: '495', y: '273' },
    ]);
    expect(getGridLines(container, 'vertical')).toEqual(['5', '250', '495']);
  });

  it('should keep the ticks and grid lines of duplicated categories, whose domain is made of indexes', () => {
    const { container } = rechartsTestRender(
      <LineChart width={500} height={300} data={[{ x: 100 }, { x: 100 }]}>
        <CartesianGrid />
        <XAxis dataKey="x" type="category" scale="identity" interval={1} allowDataOverflow />
      </LineChart>,
    );
    expectXAxisTicks(container, [{ textContent: '100', x: '100', y: '273' }]);
    expect(getGridLines(container, 'vertical')).toContain('100');
  });

  // Only the first axis makes its grid lines from the data. The other two must not lose any of it.
  it.each<{ axis: string; props: XAxisProps; expected: ReadonlyArray<number> }>([
    { axis: 'without nice ticks', props: { scale: 'time' }, expected: [100, 150, 200] },
    { axis: 'with nice ticks', props: {}, expected: [50, 100, 150, 200, 250] },
    { axis: 'with the ticks prop', props: { scale: 'time', ticks: [100, 200] }, expected: [50, 100, 150, 200, 250] },
  ])('should pass $expected to a custom grid line generator of an axis $axis', ({ props, expected }) => {
    const verticalCoordinatesGenerator: Mock<VerticalCoordinatesGenerator> = vi.fn(() => []);
    rechartsTestRender(
      <LineChart width={500} height={300} data={data}>
        <CartesianGrid verticalCoordinatesGenerator={verticalCoordinatesGenerator} />
        <XAxis dataKey="time" type="number" domain={[100, 200]} allowDataOverflow {...props} />
      </LineChart>,
    );
    expect(verticalCoordinatesGenerator.mock.lastCall?.[0].xAxis?.categoricalDomain).toEqual(expected);
  });
});
