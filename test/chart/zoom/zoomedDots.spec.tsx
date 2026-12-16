import * as React from 'react';
import { act, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Area, AreaChart, Line, LineChart, useZoom, XAxis, YAxis, ZoomAndPan } from '../../../src';
import type { UseZoomResult, ZoomViewport } from '../../../src';
import { assertNotNull } from '../../helper/assertNotNull';

const data = Array.from({ length: 11 }, (_, i) => ({ name: `#${i}`, uv: 100 + i * 10 }));

// The dots and the active dot share a clip path, sized by the largest of them: the default active dot
// has a radius of 4 and a stroke width of 2, so it is 10 px across.
const DOT_SIZE = 10;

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

function renderLineChart({
  allowDataOverflow = false,
  clipDot = false,
}: { allowDataOverflow?: boolean; clipDot?: boolean } = {}) {
  return render(
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="name" allowDataOverflow={allowDataOverflow} />
      <YAxis />
      <Line dataKey="uv" dot={{ clipDot }} isAnimationActive={false} />
      <ZoomAndPan />
      <Probe />
    </LineChart>,
  );
}

describe('dots in a zoomed chart', () => {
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

  it('are padded the same way when the axis also lets data overflow', () => {
    const { container } = renderLineChart({ allowDataOverflow: true });
    setViewport({ x: { start: 0.2, end: 0.6 } });

    const line = clipRect(container, clipId(container.querySelector('.recharts-line-curve')));
    const dots = clipRect(container, clipId(container.querySelector('.recharts-line-dots')));
    expect(dots.x).toBeCloseTo(line.x - DOT_SIZE / 2);
    expect(dots.width).toBeCloseTo(line.width + DOT_SIZE);
  });

  it('share the clip path of the line by default', () => {
    const { container } = render(
      <LineChart width={400} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Line dataKey="uv" isAnimationActive={false} />
        <ZoomAndPan />
        <Probe />
      </LineChart>,
    );
    setViewport({ x: { start: 0.2, end: 0.6 } });

    expect(clipId(container.querySelector('.recharts-line-dots'))).toBe(
      clipId(container.querySelector('.recharts-line-curve')),
    );
  });

  it('of an Area reach past the plot, while the area itself stays clipped to the plot', () => {
    const { container } = render(
      <AreaChart width={400} height={300} data={data} margin={{ top: 10, right: 20, bottom: 30, left: 40 }}>
        <XAxis dataKey="name" hide />
        <YAxis hide />
        <Area dataKey="uv" dot={{ clipDot: false }} isAnimationActive={false} />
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
    // The plot area: 400x300 minus the margins. y is not zoomed, so it is not clipped.
    expect(area.x).toBe(40);
    expect(area.width).toBe(340);
    expect(dots.x).toBe(40 - DOT_SIZE / 2);
    expect(dots.width).toBe(340 + DOT_SIZE);
  });
});
