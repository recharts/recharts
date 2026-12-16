import * as React from 'react';
import { act, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CartesianGrid, Line, LineChart, useZoom, XAxis, YAxis, ZoomAndPan } from '../../../src';
import type { UseZoomResult, ZoomViewport } from '../../../src';
import { assertNotNull } from '../../helper/assertNotNull';

const data = Array.from({ length: 11 }, (_, i) => ({ name: `#${i}`, uv: 100 + i * 10 }));

let zoomApi: UseZoomResult;

function Probe(): null {
  zoomApi = useZoom();
  return null;
}

function renderZoomableChart() {
  return render(
    <LineChart width={400} height={300} data={data} margin={{ top: 10, right: 20, bottom: 30, left: 40 }}>
      <CartesianGrid />
      <XAxis dataKey="name" hide />
      <YAxis hide />
      <Line dataKey="uv" isAnimationActive={false} />
      <ZoomAndPan />
      <Probe />
    </LineChart>,
  );
}

function setViewport(viewport: Partial<ZoomViewport>) {
  act(() => {
    zoomApi.setViewport(viewport);
  });
}

function gridClipRect(container: Element): Record<'x' | 'y' | 'width' | 'height', number> | null {
  const grid = container.querySelector('.recharts-cartesian-grid');
  assertNotNull(grid);
  const clipPath = grid.getAttribute('clip-path');
  if (clipPath == null) {
    return null;
  }
  const id = /^url\(#(.+)\)$/.exec(clipPath)?.[1];
  assertNotNull(id);
  const rect = container.querySelector(`clipPath[id="${id}"] rect`);
  assertNotNull(rect);
  return {
    x: Number(rect.getAttribute('x')),
    y: Number(rect.getAttribute('y')),
    width: Number(rect.getAttribute('width')),
    height: Number(rect.getAttribute('height')),
  };
}

// The plot area: 400x300 minus the margins.
const plot = { x: 40, y: 10, width: 340, height: 260 };

describe('CartesianGrid in a zoomed chart', () => {
  it('is not clipped while the chart is not zoomed', () => {
    const { container } = renderZoomableChart();
    expect(gridClipRect(container)).toBeNull();
  });

  it('clips only the horizontal dimension when only x is zoomed', () => {
    const { container } = renderZoomableChart();
    setViewport({ x: { start: 0.2, end: 0.6 } });
    // The lines along the top and bottom edges keep their whole stroke.
    expect(gridClipRect(container)).toEqual({
      x: plot.x,
      y: plot.y - plot.height / 2,
      width: plot.width,
      height: plot.height * 2,
    });
  });

  it('clips only the vertical dimension when only y is zoomed', () => {
    const { container } = renderZoomableChart();
    setViewport({ y: { start: 0.2, end: 0.6 } });
    expect(gridClipRect(container)).toEqual({
      x: plot.x - plot.width / 2,
      y: plot.y,
      width: plot.width * 2,
      height: plot.height,
    });
  });

  it('clips to the plot area when both dimensions are zoomed', () => {
    const { container } = renderZoomableChart();
    setViewport({ x: { start: 0.2, end: 0.6 }, y: { start: 0.1, end: 0.5 } });
    expect(gridClipRect(container)).toEqual(plot);
  });
});
