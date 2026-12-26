import * as React from 'react';
import { ReactNode } from 'react';
import { act, render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { Brush, CartesianGrid, Line, LineChart, useZoom, XAxis, YAxis, ZoomAndPan } from '../../../src';
import type { CartesianGridProps, UseZoomResult, XAxisProps, YAxisProps, ZoomViewport } from '../../../src';
import { assertNotNull } from '../../helper/assertNotNull';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';

let zoomApi: UseZoomResult;

function Probe(): null {
  zoomApi = useZoom({ maxZoom: 10000 });
  return null;
}

type ChartOptions = {
  xAxis?: XAxisProps;
  yAxis?: YAxisProps;
  grid?: CartesianGridProps;
  syncId?: string;
  className?: string;
  children?: ReactNode;
};

const data = Array.from({ length: 101 }, (_, i) => ({ name: `#${i}`, uv: i }));

// The plot area is 400 pixels wide, and starts at 50, 50.
function Chart({ xAxis, yAxis, grid, syncId, className, children }: ChartOptions) {
  return (
    <LineChart
      width={500}
      height={300}
      data={data}
      margin={{ top: 50, right: 50, bottom: 20, left: 0 }}
      {...{ syncId, className }}
    >
      <CartesianGrid {...grid} />
      <XAxis type="number" dataKey="uv" {...xAxis} />
      <YAxis width={50} {...yAxis} />
      <Line dataKey="uv" dot={false} isAnimationActive={false} />
      {children}
    </LineChart>
  );
}

const zoomControls = (
  <>
    <ZoomAndPan />
    <Probe />
  </>
);

function setViewport(viewport: ZoomViewport) {
  act(() => {
    zoomApi.setViewport(viewport);
  });
}

function getPositions(container: Element, selector: string, attribute: 'x1' | 'y1'): number[] {
  return Array.from(container.querySelectorAll(selector), line => Number(line.getAttribute(attribute))).sort(
    (a, b) => a - b,
  );
}

const getXTicks = (container: Element) => getPositions(container, '.recharts-xAxis-tick-lines line', 'x1');
const getYTicks = (container: Element) => getPositions(container, '.recharts-yAxis-tick-lines line', 'y1');
const getVerticalLines = (container: Element) =>
  getPositions(container, '.recharts-cartesian-grid-vertical line', 'x1');
const getHorizontalLines = (container: Element) =>
  getPositions(container, '.recharts-cartesian-grid-horizontal line', 'y1');

/** The grid draws a line at every tick, and one more at each edge of the plot area that has no tick. */
function expectLinesAtTicks(lines: ReadonlyArray<number>, ticks: ReadonlyArray<number>, edges: [number, number]) {
  expect(ticks.length).toBeGreaterThan(1);
  // A tick can miss the edge by a rounding error. Two lines on top of each other would look darker than the others.
  const missingEdges = edges.filter(edge => !ticks.some(tick => Math.abs(tick - edge) < 1e-6));
  const expected = [...ticks, ...missingEdges].sort((a, b) => a - b);
  expect(lines).toEqual(expected);
}

function expectGridAtTicks(container: Element) {
  expectLinesAtTicks(getVerticalLines(container), getXTicks(container), [50, 450]);
  const bottom = Number(container.querySelector('.recharts-cartesian-grid-vertical line')?.getAttribute('y2'));
  expectLinesAtTicks(getHorizontalLines(container), getYTicks(container), [50, bottom]);
}

describe('CartesianGrid of a zoomed chart', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 30, height: 10 });
  });

  it('draws the lines at the ticks of a number axis', () => {
    const { container } = render(<Chart>{zoomControls}</Chart>);
    setViewport({ x: { start: 0.3, end: 0.61 } });
    const lines = getVerticalLines(container);
    [50, 75.8, 179, 282.3, 385.5, 450].forEach((x, i) => {
      expect(lines[i]).toBeCloseTo(x, 0);
    });
    expect(lines).toHaveLength(6);
    expectGridAtTicks(container);
  });

  const axes: ReadonlyArray<[string, XAxisProps & YAxisProps]> = [
    ['the default ticks', {}],
    ['a high tickCount', { tickCount: 60 }],
    ['interval=preserveStart', { tickCount: 60, interval: 'preserveStart' }],
    ['interval=equidistantPreserveStart', { tickCount: 60, interval: 'equidistantPreserveStart' }],
    ['a number interval', { tickCount: 60, interval: 3 }],
    ['a reversed axis', { reversed: true }],
    ['ticks from props', { ticks: [0, 10, 35, 40, 41, 42, 50, 55, 90] }],
  ];

  it.each(axes)('keeps the lines at the ticks while panning, with %s', (_name, axis) => {
    const { container } = render(
      <Chart xAxis={axis} yAxis={axis}>
        {zoomControls}
      </Chart>,
    );
    for (let step = 0; step < 40; step++) {
      const start = 0.3 + step * 0.0031;
      setViewport({ x: { start, end: start + 0.31 }, y: { start, end: start + 0.31 } });
      expectGridAtTicks(container);
    }
  });

  it.each(axes)('draws the lines at the ticks in a chart zoomed only by a Brush, with %s', (_name, axis) => {
    const { container } = render(
      <Chart xAxis={axis}>
        <Brush startIndex={30} endIndex={61} />
      </Chart>,
    );
    expectGridAtTicks(container);
  });

  // The Brush zooms to whole data points, so there are ticks at the very edges of the plot area.
  it.each([
    [10, 30],
    [30, 61],
    [7, 52],
    [41, 48],
  ])('draws the lines at the ticks of a category axis in a chart zoomed only by a Brush to %i-%i', (start, end) => {
    const { container } = render(
      <Chart xAxis={{ type: 'category', dataKey: 'name' }}>
        <Brush startIndex={start} endIndex={end} />
      </Chart>,
    );
    expectGridAtTicks(container);
  });

  it.each(axes)('draws the lines at the ticks in a chart zoomed only through syncId, with %s', (_name, axis) => {
    const { container } = render(
      <>
        <Chart syncId="zoomed-grid">{zoomControls}</Chart>
        <Chart syncId="zoomed-grid" className="follower" xAxis={axis} />
      </>,
    );
    const follower = container.querySelector('.follower');
    assertNotNull(follower);
    const before = getXTicks(follower);
    setViewport({ x: { start: 0.3, end: 0.61 } });
    expect(getXTicks(follower)).not.toEqual(before);
    expectGridAtTicks(follower);
  });

  it('draws the lines at `verticalValues` and `horizontalValues`, and not at the ticks', () => {
    const { container } = render(
      <Chart grid={{ verticalValues: [35, 45], horizontalValues: [40, 50] }}>{zoomControls}</Chart>,
    );
    setViewport({ x: { start: 0.3, end: 0.5 }, y: { start: 0.3, end: 0.6 } });
    const lines = getVerticalLines(container);
    expect(lines).toHaveLength(2);
    expect(lines[0]).toBeCloseTo(150, 5);
    expect(lines[1]).toBeCloseTo(350, 5);
    expect(getHorizontalLines(container)).toHaveLength(2);
  });

  it('draws the same lines as before zooming after a reset', () => {
    const { container } = render(<Chart>{zoomControls}</Chart>);
    const before = getVerticalLines(container);
    setViewport({ x: { start: 0.3, end: 0.61 } });
    expect(getVerticalLines(container)).not.toEqual(before);
    act(() => {
      zoomApi.reset();
    });
    expect(getVerticalLines(container)).toEqual(before);
  });
});
