import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Coordinate,
  Line,
  LineChart,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from '../../../src';
import { PageData } from '../../_data';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { assertNotNull } from '../../helper/assertNotNull';
import { expectTooltipNotVisible, expectTooltipPayload, getTooltip } from './tooltipTestHelpers';

const seriesA = [
  { x: 10, y: 10 },
  { x: 20, y: 30 },
  { x: 30, y: 20 },
];
const seriesB = [
  { x: 12, y: 12 },
  { x: 25, y: 15 },
];

function getWrapper(container: Element): Element {
  const wrapper = container.querySelector('.recharts-wrapper');
  assertNotNull(wrapper);
  return wrapper;
}

function runPendingTimers() {
  act(() => {
    vi.runOnlyPendingTimers();
  });
}

function movePointer(container: Element, { x, y }: Coordinate) {
  fireEvent.mouseMove(getWrapper(container), { clientX: x, clientY: y });
  runPendingTimers();
}

function getScatterSymbolCenters(container: Element, scatterIndex: number): ReadonlyArray<Coordinate> {
  const scatter = container.querySelectorAll('.recharts-scatter')[scatterIndex];
  assertNotNull(scatter);
  return Array.from(scatter.querySelectorAll('.recharts-symbols')).map(symbol => {
    const match = /translate\(([\d.]+), ([\d.]+)\)/.exec(symbol.getAttribute('transform') ?? '');
    assertNotNull(match);
    return { x: Number(match[1]), y: Number(match[2]) };
  });
}

function getDotCenters(container: Element, selector: string): ReadonlyArray<Coordinate> {
  return Array.from(container.querySelectorAll(selector)).map(dot => ({
    x: Number(dot.getAttribute('cx')),
    y: Number(dot.getAttribute('cy')),
  }));
}

function getActiveDotCenters(container: Element): ReadonlyArray<Coordinate> {
  return getDotCenters(container, '.recharts-active-dot .recharts-dot');
}

describe('Tooltip eventType="closest"', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 100, height: 100 });
  });

  describe('in ScatterChart', () => {
    function renderScatterChart(tooltip: React.ReactElement) {
      return render(
        <ScatterChart width={400} height={400}>
          <XAxis dataKey="x" type="number" domain={[0, 40]} />
          <YAxis dataKey="y" type="number" domain={[0, 40]} />
          <Scatter name="A" data={seriesA} isAnimationActive={false} activeShape={{ fill: 'red' }} />
          <Scatter name="B" data={seriesB} isAnimationActive={false} activeShape={{ fill: 'red' }} />
          {tooltip}
        </ScatterChart>,
      );
    }

    it('activates the point the pointer is near, without the pointer being on it', () => {
      const { container } = renderScatterChart(<Tooltip eventType="closest" />);
      const point = getScatterSymbolCenters(container, 0)[1];
      assertNotNull(point);

      movePointer(container, { x: point.x + 10, y: point.y });

      expectTooltipPayload(container, '', ['x : 20', 'y : 30']);
    });

    it('does not activate a point near the pointer with the default item event type', () => {
      const { container } = renderScatterChart(<Tooltip />);
      const point = getScatterSymbolCenters(container, 0)[1];
      assertNotNull(point);

      movePointer(container, { x: point.x + 10, y: point.y });

      expectTooltipNotVisible(container);
    });

    it('does not activate points further than activationRadius', () => {
      const { container, rerender } = renderScatterChart(<Tooltip eventType="closest" />);
      const point = getScatterSymbolCenters(container, 0)[1];
      assertNotNull(point);

      movePointer(container, { x: point.x + 30, y: point.y });
      expectTooltipNotVisible(container);

      rerender(
        <ScatterChart width={400} height={400}>
          <XAxis dataKey="x" type="number" domain={[0, 40]} />
          <YAxis dataKey="y" type="number" domain={[0, 40]} />
          <Scatter name="A" data={seriesA} isAnimationActive={false} activeShape={{ fill: 'red' }} />
          <Scatter name="B" data={seriesB} isAnimationActive={false} activeShape={{ fill: 'red' }} />
          <Tooltip eventType="closest" activationRadius={40} />
        </ScatterChart>,
      );
      movePointer(container, { x: point.x + 30, y: point.y });
      expectTooltipPayload(container, '', ['x : 20', 'y : 30']);
    });

    it('hides the tooltip when the pointer moves away from every point', () => {
      const { container } = renderScatterChart(<Tooltip eventType="closest" />);
      const point = getScatterSymbolCenters(container, 0)[1];
      assertNotNull(point);

      movePointer(container, { x: point.x + 5, y: point.y });
      expectTooltipPayload(container, '', ['x : 20', 'y : 30']);

      movePointer(container, { x: point.x + 100, y: point.y });
      expectTooltipNotVisible(container);
    });

    it('activates the closest point across all series and highlights only that point', () => {
      const { container } = renderScatterChart(<Tooltip eventType="closest" />);
      const pointA = getScatterSymbolCenters(container, 0)[0];
      const pointB = getScatterSymbolCenters(container, 1)[0];
      assertNotNull(pointA);
      assertNotNull(pointB);

      // closer to B[0] than to A[0]
      movePointer(container, { x: pointB.x + 2, y: pointB.y });

      expectTooltipPayload(container, '', ['x : 12', 'y : 12']);
      const activeSymbols = container.querySelectorAll('.recharts-symbols[fill="red"]');
      expect(activeSymbols).toHaveLength(1);
      expect(activeSymbols[0]?.getAttribute('transform')).toBe(`translate(${pointB.x}, ${pointB.y})`);
    });

    it('keeps the tooltip on the point while the pointer moves around it', () => {
      const { container } = renderScatterChart(<Tooltip eventType="closest" />);
      const point = getScatterSymbolCenters(container, 0)[2];
      assertNotNull(point);

      movePointer(container, { x: point.x + 8, y: point.y - 3 });
      const firstPosition = getTooltip(container).style.transform;
      movePointer(container, { x: point.x - 6, y: point.y + 5 });

      expect(getTooltip(container).style.transform).toBe(firstPosition);
    });

    it('activates the closest point on touch', () => {
      const { container } = renderScatterChart(<Tooltip eventType="closest" />);
      const point = getScatterSymbolCenters(container, 0)[1];
      assertNotNull(point);

      fireEvent.touchMove(getWrapper(container), { touches: [{ clientX: point.x + 10, clientY: point.y }] });
      runPendingTimers();

      expectTooltipPayload(container, '', ['x : 20', 'y : 30']);
    });

    it('activates the closest point on click with trigger="click"', () => {
      const { container } = renderScatterChart(<Tooltip eventType="closest" trigger="click" />);
      const point = getScatterSymbolCenters(container, 0)[1];
      assertNotNull(point);

      fireEvent.click(getWrapper(container), { clientX: point.x + 10, clientY: point.y });
      runPendingTimers();

      expectTooltipPayload(container, '', ['x : 20', 'y : 30']);
    });

    it('does not let a symbol the pointer passes over take over the tooltip, and still calls its handlers', () => {
      const onMouseEnter = vi.fn();
      const onMouseLeave = vi.fn();
      const { container } = render(
        <ScatterChart width={400} height={400}>
          <XAxis dataKey="x" type="number" domain={[0, 40]} />
          <YAxis dataKey="y" type="number" domain={[0, 40]} />
          <Scatter
            name="A"
            data={seriesA}
            isAnimationActive={false}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
          />
          <Tooltip eventType="closest" />
        </ScatterChart>,
      );
      const point = getScatterSymbolCenters(container, 0)[1];
      assertNotNull(point);
      movePointer(container, { x: point.x + 5, y: point.y });

      // the pointer moves onto another symbol and off it again, without leaving the chart
      const surface = container.querySelector('.recharts-surface');
      const otherSymbol = container.querySelectorAll('.recharts-scatter-symbol')[2];
      assertNotNull(surface);
      assertNotNull(otherSymbol);
      fireEvent.mouseOut(surface, { relatedTarget: otherSymbol });
      fireEvent.mouseOut(otherSymbol, { relatedTarget: surface });
      runPendingTimers();

      expect(onMouseEnter).toHaveBeenCalledTimes(1);
      expect(onMouseLeave).toHaveBeenCalledTimes(1);
      expectTooltipPayload(container, '', ['x : 20', 'y : 30']);
    });
  });

  describe('in LineChart', () => {
    function renderLineChart(tooltip: React.ReactElement) {
      return render(
        <LineChart width={400} height={400} data={PageData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Line dataKey="uv" isAnimationActive={false} />
          <Line dataKey="pv" isAnimationActive={false} />
          {tooltip}
        </LineChart>,
      );
    }

    function getLineDotCenters(container: Element, lineIndex: number): ReadonlyArray<Coordinate> {
      const dots = container.querySelectorAll('.recharts-line-dots')[lineIndex];
      assertNotNull(dots);
      return getDotCenters(dots, '.recharts-line-dot');
    }

    it('shows only the line closest to the pointer, with one active dot on it', () => {
      const { container } = renderLineChart(<Tooltip eventType="closest" />);
      const point = getLineDotCenters(container, 1)[2];
      assertNotNull(point);

      movePointer(container, { x: point.x + 3, y: point.y + 3 });

      expectTooltipPayload(container, '', ['pv : 1398']);
      expect(getActiveDotCenters(container)).toEqual([point]);
    });

    it('still shows every line at the axis position by default', () => {
      const { container } = renderLineChart(<Tooltip />);
      const point = getLineDotCenters(container, 1)[2];
      assertNotNull(point);

      movePointer(container, { x: point.x + 3, y: point.y + 3 });

      expectTooltipPayload(container, 'Page C', ['pv : 1398', 'uv : 300']);
      expect(getActiveDotCenters(container)).toHaveLength(2);
    });
  });

  it('shows only the closest area in AreaChart', () => {
    const { container } = render(
      <AreaChart width={400} height={400} data={PageData}>
        <XAxis dataKey="name" />
        <YAxis />
        <Area dataKey="uv" isAnimationActive={false} dot />
        <Area dataKey="pv" isAnimationActive={false} dot />
        <Tooltip eventType="closest" />
      </AreaChart>,
    );
    const uvDots = container.querySelectorAll('.recharts-area-dots')[0];
    assertNotNull(uvDots);
    const point = getDotCenters(uvDots, '.recharts-area-dot')[0];
    assertNotNull(point);

    movePointer(container, { x: point.x + 5, y: point.y - 5 });

    expectTooltipPayload(container, '', ['uv : 400']);
    expect(getActiveDotCenters(container)).toEqual([point]);
  });

  it('falls back to the default event type in a chart that does not support it', () => {
    const { container } = render(
      <BarChart width={400} height={400} data={PageData}>
        <Bar dataKey="uv" isAnimationActive={false} />
        <Tooltip eventType="closest" />
      </BarChart>,
    );

    movePointer(container, { x: 200, y: 200 });

    // the axis tooltip shows the bar at the pointer's x position, wherever the pointer is vertically
    expectTooltipPayload(container, '2', ['uv : 300']);
  });
});

describe('Active points with a tooltip that shows one item', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 100, height: 100 });
  });

  it('does not highlight the point with the same index in another Scatter', () => {
    const { container } = render(
      <ScatterChart width={400} height={400}>
        <XAxis dataKey="x" type="number" />
        <YAxis dataKey="y" type="number" />
        <Scatter data={seriesA} isAnimationActive={false} activeShape={{ fill: 'red' }} />
        <Scatter data={seriesB} isAnimationActive={false} activeShape={{ fill: 'red' }} />
        <Tooltip />
      </ScatterChart>,
    );
    const symbol = container.querySelectorAll('.recharts-scatter-symbol')[0];
    assertNotNull(symbol);

    fireEvent.mouseEnter(symbol);
    runPendingTimers();

    expect(container.querySelectorAll('.recharts-symbols[fill="red"]')).toHaveLength(1);
  });

  it('does not show the active dot of a Line while a Bar is hovered', () => {
    const { container } = render(
      <BarChart width={400} height={400} data={PageData}>
        <Bar dataKey="uv" isAnimationActive={false} />
        <Line dataKey="pv" isAnimationActive={false} />
        <Tooltip shared={false} />
      </BarChart>,
    );
    const bar = container.querySelectorAll('.recharts-bar-rectangle')[1];
    assertNotNull(bar);

    fireEvent.mouseEnter(bar);
    runPendingTimers();

    expectTooltipPayload(container, '', ['uv : 300']);
    expect(getActiveDotCenters(container)).toHaveLength(0);
  });
});
