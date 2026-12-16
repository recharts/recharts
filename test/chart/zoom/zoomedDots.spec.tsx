import * as React from 'react';
import { act, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Area, AreaChart, Line, LineChart, useZoom, XAxis, YAxis, ZoomAndPan } from '../../../src';
import type { UseZoomResult, ZoomViewport } from '../../../src';
import { assertNotNull } from '../../helper/assertNotNull';

const data = Array.from({ length: 11 }, (_, i) => ({ name: `#${i}`, uv: 100 + i * 10 }));

// The default dot has a radius of 3 and a stroke width of 2: 8 px across.
const DOT_SIZE = 8;

let zoomApi: UseZoomResult;

function Probe(): null {
  zoomApi = useZoom();
  return null;
}

function setViewport(viewport: Partial<ZoomViewport>) {
  act(() => {
    zoomApi.setViewport(viewport);
  });
}

type Rect = { x: number; y: number; width: number; height: number };

function clipRect(container: Element, id: string): Rect {
  const rect = container.querySelector(`[id="${id}"] rect`);
  assertNotNull(rect);
  return {
    x: Number(rect.getAttribute('x')),
    y: Number(rect.getAttribute('y')),
    width: Number(rect.getAttribute('width')),
    height: Number(rect.getAttribute('height')),
  };
}

function clipId(element: Element | null): string {
  assertNotNull(element);
  const id = element.getAttribute('clip-path')?.match(/^url\(#(.*)\)$/)?.[1];
  assertNotNull(id);
  return id;
}

function renderLineChart({ allowDataOverflow = false }: { allowDataOverflow?: boolean } = {}) {
  return render(
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="name" allowDataOverflow={allowDataOverflow} />
      <YAxis />
      <Line dataKey="uv" isAnimationActive={false} />
      <ZoomAndPan />
      <Probe />
    </LineChart>,
  );
}

describe('dots in a zoomed chart', () => {
  it('share the clip path of the line while the chart is not zoomed', () => {
    const { container } = renderLineChart({ allowDataOverflow: true });
    expect(clipId(container.querySelector('.recharts-line-dots'))).toBe(
      clipId(container.querySelector('.recharts-line-curve')),
    );
  });

  it('reach half a dot past the plot along the zoomed dimension only', () => {
    const { container } = renderLineChart();
    setViewport({ x: { start: 0.2, end: 0.6 } });

    const lineId = clipId(container.querySelector('.recharts-line-curve'));
    const dotsId = clipId(container.querySelector('.recharts-line-dots'));
    expect(dotsId).not.toBe(lineId);

    const line = clipRect(container, lineId);
    const dots = clipRect(container, dotsId);
    expect(dots.x).toBeCloseTo(line.x - DOT_SIZE / 2);
    expect(dots.width).toBeCloseTo(line.width + DOT_SIZE);
    expect(dots.y).toBe(line.y);
    expect(dots.height).toBe(line.height);
  });

  it('reach half a dot past the plot in both dimensions when both are zoomed', () => {
    const { container } = renderLineChart();
    setViewport({ x: { start: 0.2, end: 0.6 }, y: { start: 0.1, end: 0.5 } });

    const line = clipRect(container, clipId(container.querySelector('.recharts-line-curve')));
    const dots = clipRect(container, clipId(container.querySelector('.recharts-line-dots')));
    expect(dots).toEqual({
      x: line.x - DOT_SIZE / 2,
      y: line.y - DOT_SIZE / 2,
      width: line.width + DOT_SIZE,
      height: line.height + DOT_SIZE,
    });
  });

  it('are clipped exactly where the axis lets data overflow', () => {
    const { container } = renderLineChart({ allowDataOverflow: true });
    setViewport({ x: { start: 0.2, end: 0.6 } });

    expect(clipId(container.querySelector('.recharts-line-dots'))).toBe(
      clipId(container.querySelector('.recharts-line-curve')),
    );
  });

  it('of an Area reach half a dot past the plot along the zoomed dimension', () => {
    const { container } = render(
      <AreaChart width={400} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Area dataKey="uv" dot isAnimationActive={false} />
        <ZoomAndPan />
        <Probe />
      </AreaChart>,
    );
    setViewport({ x: { start: 0.2, end: 0.6 } });

    const area = clipRect(
      container,
      clipId(container.querySelector('.recharts-area-area')?.closest('[clip-path]') ?? null),
    );
    const dots = clipRect(container, clipId(container.querySelector('.recharts-area-dots')));
    expect(dots.x).toBeCloseTo(area.x - DOT_SIZE / 2);
    expect(dots.width).toBeCloseTo(area.width + DOT_SIZE);
  });
});
