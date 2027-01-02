import * as React from 'react';
import { ReactNode, useEffect } from 'react';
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

function renderZoomableChart(grid: ReactNode = <CartesianGrid />) {
  return render(
    <LineChart width={400} height={300} data={data} margin={{ top: 10, right: 20, bottom: 30, left: 40 }}>
      {grid}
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

type Rect = Record<'x' | 'y' | 'width' | 'height', number>;

/** The rectangle of the clip path that applies to the element: its own, or one of its ancestors'. */
function clipRectOf(container: Element, selector: string): Rect | null {
  const element = container.querySelector(selector);
  assertNotNull(element);
  const clipped = element.closest('[clip-path]');
  if (clipped == null) {
    return null;
  }
  const id = /^url\(#(.+)\)$/.exec(clipped.getAttribute('clip-path') ?? '')?.[1];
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

function linesClipRect(container: Element): Rect | null {
  return clipRectOf(container, '.recharts-cartesian-grid-horizontal');
}

// The plot area: 400x300 minus the margins.
const plot = { x: 40, y: 10, width: 340, height: 260 };

describe('CartesianGrid in a zoomed chart', () => {
  it('is not clipped while the chart is not zoomed', () => {
    const { container } = renderZoomableChart(<CartesianGrid fill="red" />);
    expect(linesClipRect(container)).toBeNull();
    expect(clipRectOf(container, '.recharts-cartesian-grid-bg')).toBeNull();
  });

  it('clips the lines only along the horizontal dimension when only x is zoomed', () => {
    const { container } = renderZoomableChart();
    setViewport({ x: { start: 0.2, end: 0.6 } });
    // The lines along the top and bottom edges keep their whole stroke.
    expect(linesClipRect(container)).toEqual({
      x: plot.x,
      y: plot.y - plot.height / 2,
      width: plot.width,
      height: plot.height * 2,
    });
  });

  it('clips the lines only along the vertical dimension when only y is zoomed', () => {
    const { container } = renderZoomableChart();
    setViewport({ y: { start: 0.2, end: 0.6 } });
    expect(linesClipRect(container)).toEqual({
      x: plot.x - plot.width / 2,
      y: plot.y,
      width: plot.width * 2,
      height: plot.height,
    });
  });

  it('clips the lines to the plot area when both dimensions are zoomed', () => {
    const { container } = renderZoomableChart();
    setViewport({ x: { start: 0.2, end: 0.6 }, y: { start: 0.1, end: 0.5 } });
    expect(linesClipRect(container)).toEqual(plot);
  });

  it('clips the lines to the plot area along the zoomed dimension, whatever the geometry of the grid', () => {
    const { container } = renderZoomableChart(<CartesianGrid x={0} y={0} width={400} height={300} />);
    setViewport({ x: { start: 0.2, end: 0.6 } });
    expect(linesClipRect(container)).toEqual({ x: plot.x, y: -150, width: plot.width, height: 600 });
  });

  it('clips the background to the plot area, whatever the geometry of the grid', () => {
    const { container } = renderZoomableChart(<CartesianGrid x={0} y={0} width={400} height={300} fill="red" />);
    setViewport({ x: { start: 0.2, end: 0.6 }, y: { start: 0.1, end: 0.5 } });
    expect(clipRectOf(container, '.recharts-cartesian-grid-bg')).toEqual(plot);
  });

  it('clips the stripes to the plot area along the dimension that is not zoomed', () => {
    const { container } = renderZoomableChart(
      <CartesianGrid horizontalFill={['red', 'blue']} verticalFill={['red', 'blue']} />,
    );
    setViewport({ x: { start: 0.2, end: 0.6 } });
    expect(clipRectOf(container, '.recharts-cartesian-gridstripes-horizontal')).toEqual(plot);
    expect(clipRectOf(container, '.recharts-cartesian-gridstripes-vertical')).toEqual(plot);
  });

  it('keeps custom grid lines mounted when the zoom starts and ends', () => {
    let mounts = 0;
    function CountingLine(props: React.SVGProps<SVGLineElement>) {
      useEffect(() => {
        mounts++;
      }, []);
      return <line x1={props.x1} y1={props.y1} x2={props.x2} y2={props.y2} />;
    }
    renderZoomableChart(<CartesianGrid horizontal={<CountingLine />} horizontalPoints={[100]} vertical={false} />);
    expect(mounts).toBe(1);

    setViewport({ x: { start: 0.2, end: 0.6 } });
    expect(mounts).toBe(1);

    act(() => {
      zoomApi.reset();
    });
    expect(mounts).toBe(1);
  });
});
