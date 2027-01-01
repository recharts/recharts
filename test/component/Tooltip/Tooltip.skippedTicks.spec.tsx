import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import { Bar, BarChart, Line, LineChart, Tooltip, XAxis, YAxis } from '../../../src';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { assertNotNull } from '../../helper/assertNotNull';
import { expectTooltipNotVisible, expectTooltipPayload, showTooltipOnCoordinate } from './tooltipTestHelpers';
import { lineChartMouseHoverTooltipSelector } from './tooltipMouseHoverSelectors';

function getSurface(container: Element): SVGElement {
  const surface = container.querySelector<SVGElement>('.recharts-surface');
  assertNotNull(surface);
  return surface;
}

function focusChart(container: Element) {
  act(() => {
    getSurface(container).focus();
  });
}

function pressKey(container: Element, key: string) {
  fireEvent.keyDown(getSurface(container), { key });
  act(() => {
    vi.runOnlyPendingTimers();
  });
}

describe('Tooltip when a point has no position on the axis', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mockGetBoundingClientRect({ width: 100, height: 100 });
    return () => {
      vi.useRealTimers();
    };
  });

  const margin = { top: 0, right: 0, bottom: 0, left: 0 };

  const missingX = [
    { x: 0, v: 10 },
    { x: 1, v: 20 },
    { x: null, v: 30 },
    { x: 3, v: 40 },
    { x: 4, v: 50 },
  ];

  // the axis is 400 pixels wide and its domain is [0, 4]
  const drawnPoints = [
    { x: 0, v: 10 },
    { x: 1, v: 20 },
    { x: 3, v: 40 },
    { x: 4, v: 50 },
  ];

  it.each(drawnPoints)('should show the hovered point $x on a number axis', ({ x, v }) => {
    const { container } = render(
      <LineChart width={400} height={300} data={missingX} margin={margin}>
        <XAxis dataKey="x" type="number" />
        <Tooltip />
        <Line dataKey="v" isAnimationActive={false} />
      </LineChart>,
    );
    showTooltipOnCoordinate(container, lineChartMouseHoverTooltipSelector, { clientX: x * 100, clientY: 100 });
    expectTooltipPayload(container, String(x), [`v : ${v}`]);
  });

  it.each(drawnPoints)('should show the hovered point $x in a vertical layout', ({ x, v }) => {
    const { container } = render(
      <BarChart width={300} height={400} data={missingX} margin={margin} layout="vertical">
        <XAxis type="number" hide />
        <YAxis dataKey="x" type="number" domain={[0, 4]} />
        <Tooltip />
        <Bar dataKey="v" isAnimationActive={false} />
      </BarChart>,
    );
    showTooltipOnCoordinate(container, '.recharts-wrapper', { clientX: 100, clientY: x * 100 });
    expectTooltipPayload(container, String(x), [`v : ${v}`]);
  });

  describe('on a log axis when the data starts with zero', () => {
    const data = [
      { x: 0, v: 10 },
      { x: 1, v: 20 },
      { x: 10, v: 30 },
      { x: 100, v: 40 },
    ];

    const renderLogChart = () =>
      render(
        <LineChart width={400} height={300} data={data} margin={margin}>
          <XAxis dataKey="x" type="number" scale="log" domain={[1, 100]} allowDataOverflow />
          <Tooltip />
          <Line dataKey="v" isAnimationActive={false} />
        </LineChart>,
      );

    it.each([
      { x: 1, v: 20, clientX: 0 },
      { x: 10, v: 30, clientX: 200 },
      { x: 100, v: 40, clientX: 400 },
    ])('should show the hovered point $x', ({ x, v, clientX }) => {
      const { container } = renderLogChart();
      showTooltipOnCoordinate(container, lineChartMouseHoverTooltipSelector, { clientX, clientY: 100 });
      expectTooltipPayload(container, String(x), [`v : ${v}`]);
    });

    it('should reach the last point with the arrow keys', () => {
      const { container } = renderLogChart();
      focusChart(container);
      expectTooltipPayload(container, '1', ['v : 20']);
      pressKey(container, 'ArrowRight');
      expectTooltipPayload(container, '10', ['v : 30']);
      pressKey(container, 'ArrowRight');
      expectTooltipPayload(container, '100', ['v : 40']);
    });
  });

  it('should show the only point that has a position', () => {
    const data = [
      { x: null, v: 10 },
      { x: 2, v: 20 },
    ];
    const { container } = render(
      <LineChart width={400} height={300} data={data} margin={margin}>
        <XAxis dataKey="x" type="number" domain={[0, 4]} />
        <Tooltip />
        <Line dataKey="v" isAnimationActive={false} />
      </LineChart>,
    );
    showTooltipOnCoordinate(container, lineChartMouseHoverTooltipSelector, { clientX: 200, clientY: 100 });
    expectTooltipPayload(container, '2', ['v : 20']);
  });

  it('should show the point at defaultIndex, at its own coordinate', () => {
    const { container } = render(
      <LineChart width={400} height={300} data={missingX} margin={margin}>
        <XAxis dataKey="x" type="number" />
        <Tooltip defaultIndex={3} isAnimationActive={false} offset={0} />
        <Line dataKey="v" isAnimationActive={false} />
      </LineChart>,
    );
    expectTooltipPayload(container, '3', ['v : 40']);
    expect(container.querySelector('.recharts-tooltip-cursor')).toHaveAttribute('d', 'M300,0L300,270');
  });

  it.each([
    { name: 'null', row: { x: null, v: 30 } },
    { name: 'missing', row: { v: 30 } },
  ])('should not show a tooltip when defaultIndex points at the row where x is $name', ({ row }) => {
    const data = [{ x: 0, v: 10 }, row, { x: 3, v: 40 }];
    const { container } = render(
      <LineChart width={400} height={300} data={data} margin={margin}>
        <XAxis dataKey="x" type="number" />
        <Tooltip defaultIndex={1} />
        <Line dataKey="v" isAnimationActive={false} />
      </LineChart>,
    );
    expectTooltipNotVisible(container);
  });

  it('should not show an empty tooltip for the row without a position when filterNull is false', () => {
    const data = [{ x: 0, v: 10 }, { v: 30 }, { x: 3, v: 40 }];
    const { container } = render(
      <LineChart width={400} height={300} data={data} margin={margin}>
        <XAxis dataKey="x" type="number" />
        <Tooltip defaultIndex={1} filterNull={false} />
        <Line dataKey="v" isAnimationActive={false} />
      </LineChart>,
    );
    expectTooltipNotVisible(container);
  });

  it('should show the row with a missing category on a category axis, because it has a tick', () => {
    // with a repeated category, every row has its own tick
    const data = [{ x: 'a', v: 10 }, { v: 30 }, { x: 'a', v: 40 }];
    const { container } = render(
      <LineChart width={400} height={300} data={data} margin={margin}>
        <XAxis dataKey="x" />
        <Tooltip defaultIndex={1} />
        <Line dataKey="v" isAnimationActive={false} />
      </LineChart>,
    );
    expectTooltipPayload(container, '', ['v : 30']);
  });

  it('should visit every drawn point with the arrow keys, and skip the one without a position', () => {
    const { container } = render(
      <LineChart width={400} height={300} data={missingX} margin={margin}>
        <XAxis dataKey="x" type="number" />
        <Tooltip />
        <Line dataKey="v" isAnimationActive={false} />
      </LineChart>,
    );
    focusChart(container);
    expectTooltipPayload(container, '0', ['v : 10']);
    pressKey(container, 'ArrowRight');
    expectTooltipPayload(container, '1', ['v : 20']);
    pressKey(container, 'ArrowRight');
    expectTooltipPayload(container, '3', ['v : 40']);
    pressKey(container, 'ArrowRight');
    expectTooltipPayload(container, '4', ['v : 50']);
    pressKey(container, 'ArrowRight');
    expectTooltipPayload(container, '4', ['v : 50']);
    pressKey(container, 'ArrowLeft');
    expectTooltipPayload(container, '3', ['v : 40']);
    pressKey(container, 'ArrowLeft');
    expectTooltipPayload(container, '1', ['v : 20']);
  });

  it.each(['index', 'value'] as const)('should show the same point in a chart synchronised by %s', syncMethod => {
    const chart = (className: string) => (
      <LineChart
        className={className}
        width={400}
        height={300}
        data={missingX}
        margin={margin}
        syncId="skipped-ticks"
        syncMethod={syncMethod}
      >
        <XAxis dataKey="x" type="number" />
        <Tooltip />
        <Line dataKey="v" isAnimationActive={false} />
      </LineChart>
    );
    const { container } = render(
      <>
        <div id="source">{chart('source')}</div>
        <div id="target">{chart('target')}</div>
      </>,
    );
    showTooltipOnCoordinate(container, '#source .recharts-wrapper', { clientX: 300, clientY: 100 });
    const target = container.querySelector('#target');
    assertNotNull(target);
    expectTooltipPayload(target, '3', ['v : 40']);
  });

  it('should reach the last bar with the arrow keys when the tooltip is not shared', () => {
    const { container } = render(
      <BarChart width={400} height={300} data={missingX} margin={margin}>
        <XAxis dataKey="x" type="number" domain={[0, 4]} />
        <Tooltip shared={false} />
        <Bar dataKey="v" isAnimationActive={false} />
      </BarChart>,
    );
    focusChart(container);
    for (let i = 0; i < missingX.length; i++) {
      pressKey(container, 'ArrowRight');
    }
    const items = Array.from(container.querySelectorAll('.recharts-tooltip-item'), item => item.textContent);
    expect(items).toEqual(['v : 50']);
  });
});
