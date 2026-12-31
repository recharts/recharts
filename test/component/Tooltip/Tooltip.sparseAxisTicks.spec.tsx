import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import { Line, LineChart, Tooltip, XAxis } from '../../../src';
import { selectActiveCoordinate } from '../../../src/state/selectors/selectors';
import { selectTooltipAxisTicks } from '../../../src/state/selectors/tooltipSelectors';
import { assertNotNull } from '../../helper/assertNotNull';
import { createSelectorTestCase } from '../../helper/createSelectorTestCase';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { expectTooltipPayload, showTooltipOnCoordinate } from './tooltipTestHelpers';
import { lineChartMouseHoverTooltipSelector } from './tooltipMouseHoverSelectors';

function getSurface(container: HTMLElement): SVGElement {
  const svg = container.querySelector('svg.recharts-surface');
  assertNotNull(svg);
  if (!(svg instanceof SVGElement)) {
    throw new Error('Expected svg.recharts-surface to be an SVGElement');
  }
  return svg;
}

describe('Tooltip when a row has no position on the axis', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mockGetBoundingClientRect({ width: 400, height: 300 });
    return () => {
      vi.useRealTimers();
    };
  });

  const dataWithNull = [
    { x: 0, v: 10 },
    { x: 1, v: 20 },
    { x: null, v: 30 },
    { x: 3, v: 40 },
    { x: 4, v: 50 },
  ];

  describe('hover interaction on a number axis with a null row', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart width={400} height={300} data={dataWithNull}>
        <XAxis dataKey="x" type="number" />
        <Tooltip />
        <Line dataKey="v" isAnimationActive={false} />
        {children}
      </LineChart>
    ));

    it('shows the matching point when hovering points after the missing row', () => {
      const { container, spy } = renderTestCase(selectTooltipAxisTicks);
      const ticks = spy.mock.lastCall?.[0];
      assertNotNull(ticks);

      const tick3 = ticks.find(tick => tick.value === 3);
      const tick4 = ticks.find(tick => tick.value === 4);
      assertNotNull(tick3);
      assertNotNull(tick4);

      showTooltipOnCoordinate(container, lineChartMouseHoverTooltipSelector, {
        clientX: tick3.coordinate,
        clientY: 150,
      });
      expectTooltipPayload(container, '3', ['v : 40']);

      showTooltipOnCoordinate(container, lineChartMouseHoverTooltipSelector, {
        clientX: tick4.coordinate,
        clientY: 150,
      });
      expectTooltipPayload(container, '4', ['v : 50']);
    });
  });

  describe('hover interaction when only one row has a position on the axis', () => {
    const singlePositionedData = [
      { x: null, v: 10 },
      { x: 5, v: 20 },
    ];

    it('selects the positioned row instead of index 0', () => {
      const { container } = render(
        <LineChart width={400} height={300} data={singlePositionedData}>
          <XAxis dataKey="x" type="number" />
          <Tooltip />
          <Line dataKey="v" isAnimationActive={false} />
        </LineChart>,
      );

      showTooltipOnCoordinate(container, lineChartMouseHoverTooltipSelector, {
        clientX: 200,
        clientY: 150,
      });
      expectTooltipPayload(container, '5', ['v : 20']);
    });
  });

  describe('defaultIndex with a null row', () => {
    it.each([
      { defaultIndex: 0, label: '0', value: 10 },
      { defaultIndex: 1, label: '1', value: 20 },
      { defaultIndex: 3, label: '3', value: 40 },
      { defaultIndex: 4, label: '4', value: 50 },
    ])('resolves label, payload, and coordinate for defaultIndex=$defaultIndex', ({ defaultIndex, label, value }) => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <LineChart width={400} height={300} data={dataWithNull}>
          <XAxis dataKey="x" type="number" />
          <Tooltip defaultIndex={defaultIndex} />
          <Line dataKey="v" isAnimationActive={false} />
          {children}
        </LineChart>
      ));

      const { container, spy } = renderTestCase(state =>
        selectActiveCoordinate(state, 'axis', 'hover', String(defaultIndex)),
      );
      expectTooltipPayload(container, label, [`v : ${value}`]);
      const activeCoordinate = spy.mock.lastCall?.[0];

      const { spy: ticksSpy } = renderTestCase(selectTooltipAxisTicks);
      const expectedTick = ticksSpy.mock.lastCall?.[0]?.find(tick => tick.index === defaultIndex);
      assertNotNull(expectedTick);

      expect(activeCoordinate?.x).toBeCloseTo(expectedTick.coordinate, 5);
    });
  });

  describe('time axis with a null row', () => {
    const t0 = new Date(Date.UTC(2026, 0, 1)).getTime();
    const t1 = new Date(Date.UTC(2026, 0, 2)).getTime();
    const t3 = new Date(Date.UTC(2026, 0, 4)).getTime();
    const t4 = new Date(Date.UTC(2026, 0, 5)).getTime();
    const timeData = [
      { x: t0, v: 10 },
      { x: t1, v: 20 },
      { x: null, v: 30 },
      { x: t3, v: 40 },
      { x: t4, v: 50 },
    ];

    it('shows the matching point on hover after the missing row', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <LineChart width={400} height={300} data={timeData}>
          <XAxis dataKey="x" type="number" scale="time" domain={['dataMin', 'dataMax']} />
          <Tooltip />
          <Line dataKey="v" isAnimationActive={false} />
          {children}
        </LineChart>
      ));

      const { container, spy } = renderTestCase(selectTooltipAxisTicks);
      const ticks = spy.mock.lastCall?.[0];
      assertNotNull(ticks);

      const tick3 = ticks.find(tick => tick.value === t3);
      const tick4 = ticks.find(tick => tick.value === t4);
      assertNotNull(tick3);
      assertNotNull(tick4);

      showTooltipOnCoordinate(container, lineChartMouseHoverTooltipSelector, {
        clientX: tick3.coordinate,
        clientY: 150,
      });
      expectTooltipPayload(container, String(t3), ['v : 40']);

      showTooltipOnCoordinate(container, lineChartMouseHoverTooltipSelector, {
        clientX: tick4.coordinate,
        clientY: 150,
      });
      expectTooltipPayload(container, String(t4), ['v : 50']);
    });
  });

  describe('log axis with zero in the first row', () => {
    const logData = [
      { x: 0, v: 10 },
      { x: 1, v: 20 },
      { x: 10, v: 30 },
      { x: 100, v: 40 },
    ];

    it('shows the matching point for defaultIndex after the zero row', () => {
      const { container } = render(
        <LineChart width={400} height={300} data={logData}>
          <XAxis dataKey="x" type="number" scale="log" domain={[1, 100]} allowDataOverflow />
          <Tooltip defaultIndex={3} />
          <Line dataKey="v" isAnimationActive={false} />
        </LineChart>,
      );

      expectTooltipPayload(container, '100', ['v : 40']);
    });

    it('reaches the last point using arrow keys', () => {
      const { container } = render(
        <LineChart width={400} height={300} data={logData} accessibilityLayer>
          <XAxis dataKey="x" type="number" scale="log" domain={[1, 100]} allowDataOverflow />
          <Tooltip />
          <Line dataKey="v" isAnimationActive={false} />
        </LineChart>,
      );

      const svg = getSurface(container);
      act(() => {
        svg.focus();
      });

      expectTooltipPayload(container, '1', ['v : 20']);

      fireEvent.keyDown(svg, { key: 'ArrowRight' });
      expectTooltipPayload(container, '10', ['v : 30']);

      fireEvent.keyDown(svg, { key: 'ArrowRight' });
      expectTooltipPayload(container, '100', ['v : 40']);

      fireEvent.keyDown(svg, { key: 'ArrowLeft' });
      expectTooltipPayload(container, '10', ['v : 30']);

      fireEvent.keyDown(svg, { key: 'ArrowLeft' });
      expectTooltipPayload(container, '1', ['v : 20']);
    });
  });

  describe('keyboard navigation across a null row', () => {
    it('skips the unpositioned row and reaches the last point', () => {
      const { container } = render(
        <LineChart width={400} height={300} data={dataWithNull} accessibilityLayer>
          <XAxis dataKey="x" type="number" />
          <Tooltip />
          <Line dataKey="v" isAnimationActive={false} />
        </LineChart>,
      );

      const svg = getSurface(container);
      act(() => {
        svg.focus();
      });

      expectTooltipPayload(container, '0', ['v : 10']);

      fireEvent.keyDown(svg, { key: 'ArrowRight' });
      expectTooltipPayload(container, '1', ['v : 20']);

      fireEvent.keyDown(svg, { key: 'ArrowRight' });
      expectTooltipPayload(container, '3', ['v : 40']);

      fireEvent.keyDown(svg, { key: 'ArrowRight' });
      expectTooltipPayload(container, '4', ['v : 50']);

      fireEvent.keyDown(svg, { key: 'ArrowLeft' });
      expectTooltipPayload(container, '3', ['v : 40']);

      fireEvent.keyDown(svg, { key: 'ArrowLeft' });
      expectTooltipPayload(container, '1', ['v : 20']);
    });
  });
});
