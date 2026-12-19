import * as React from 'react';
import { ReactNode } from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  BarShapeProps,
  Brush,
  Line,
  LineChart,
  Scatter,
  ScatterChart,
  useZoom,
  XAxis,
  YAxis,
  ZoomAndPan,
} from '../../../src';
import type { UseZoomResult, ZoomViewport } from '../../../src';
import { assertNotNull } from '../../helper/assertNotNull';

const COUNT = 100;
const data = Array.from({ length: COUNT }, (_, i) => ({ name: `#${i}`, x: i, y: i, uv: 10 + (i % 7) }));

// The charts are 410 px wide without a y axis, so the plot goes from x = 5 to 405, 400 px.
const PLOT_START = 5;
const PLOT_END = 405;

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

const size = { width: 410, height: 410 };

function renderBars(bar: ReactNode, children?: ReactNode) {
  return render(
    <BarChart {...size} data={data}>
      <XAxis dataKey="name" hide />
      {bar}
      <ZoomAndPan />
      <Probe />
      {children}
    </BarChart>,
  );
}

/** A custom shape that shows which data entries were drawn, and where. */
function makeShapeSpy() {
  let drawn = new Map<number, BarShapeProps>();
  return {
    shape: (props: BarShapeProps) => {
      drawn.set(props.index, props);
      return <g className="custom" />;
    },
    reset: () => {
      drawn = new Map();
    },
    indexes: () => Array.from(drawn.keys()),
  };
}

const count = (container: Element, selector: string) => container.querySelectorAll(selector).length;

describe('elements outside of the zoomed plot area', () => {
  describe('Bar', () => {
    it('are not rendered, and every visible bar is', () => {
      const { container } = renderBars(<Bar dataKey="uv" isAnimationActive={false} />);
      expect(count(container, '.recharts-bar-rectangle')).toBe(COUNT);

      setViewport({ x: { start: 0.5, end: 0.6 } });

      const xs = Array.from(container.querySelectorAll('.recharts-bar-rectangle path')).map(path =>
        Number(path.getAttribute('x')),
      );
      // 10 bars are visible, 40 px apart. The margin of 50 px keeps two more on each side.
      expect(xs.filter(x => x >= PLOT_START && x < PLOT_END)).toHaveLength(10);
      expect(xs).toHaveLength(14);
    });

    it('come back when the chart zooms out or pans to them', () => {
      const { container } = renderBars(<Bar dataKey="uv" isAnimationActive={false} />);
      setViewport({ x: { start: 0, end: 0.1 } });
      expect(count(container, '.recharts-bar-rectangle')).toBe(12);
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-bar-rectangle')).toBe(14);
      setViewport({ x: { start: 0, end: 1 } });
      expect(count(container, '.recharts-bar-rectangle')).toBe(COUNT);
    });

    it('do not shift the data index of the visible bars', () => {
      const onClick = vi.fn();
      const { container } = renderBars(<Bar dataKey="uv" isAnimationActive={false} onClick={onClick} />);
      setViewport({ x: { start: 0.5, end: 0.6 } });

      const firstVisible = Array.from(container.querySelectorAll('.recharts-bar-rectangle')).find(
        bar => Number(bar.querySelector('path')?.getAttribute('x')) >= PLOT_START,
      );
      assertNotNull(firstVisible);
      fireEvent.click(firstVisible);

      expect(onClick).toHaveBeenCalledTimes(1);
      expect(onClick.mock.calls[0]?.[0].payload).toBe(data[50]);
      expect(onClick.mock.calls[0]?.[1]).toBe(50);
    });

    it('have no background either', () => {
      const { container } = renderBars(<Bar dataKey="uv" background isAnimationActive={false} />);
      expect(count(container, '.recharts-bar-background-rectangle')).toBe(COUNT);
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-bar-background-rectangle')).toBe(14);
    });

    it('keep the labels of the visible bars', () => {
      const { container } = renderBars(<Bar dataKey="uv" label={{ dataKey: 'name' }} isAnimationActive={false} />);
      setViewport({ x: { start: 0.5, end: 0.6 } });
      const labels = Array.from(container.querySelectorAll('.recharts-label')).map(label => label.textContent);
      expect(labels).toEqual(Array.from({ length: 10 }, (_, i) => `#${50 + i}`));
    });

    it('are skipped along the category axis of a vertical chart', () => {
      const { container } = render(
        <BarChart {...size} data={data} layout="vertical">
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="name" hide />
          <Bar dataKey="uv" isAnimationActive={false} />
          <ZoomAndPan />
          <Probe />
        </BarChart>,
      );
      setViewport({ y: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-bar-rectangle')).toBe(14);
    });

    it('are all rendered when only the value axis is zoomed', () => {
      const { container } = renderBars(<Bar dataKey="uv" isAnimationActive={false} />);
      setViewport({ y: { start: 0.9, end: 1 } });
      expect(count(container, '.recharts-bar-rectangle')).toBe(COUNT);
    });

    it('are kept one more view away with a custom shape, which can draw outside of its bar', () => {
      const spy = makeShapeSpy();
      renderBars(<Bar dataKey="uv" shape={spy.shape} isAnimationActive={false} />);
      expect(spy.indexes()).toHaveLength(COUNT);
      spy.reset();

      setViewport({ x: { start: 0.5, end: 0.6 } });

      // 10 visible bars, from 50 to 59, and 10 more on each side
      const indexes = spy.indexes();
      expect(Math.min(...indexes)).toBe(40);
      expect(Math.max(...indexes)).toBe(69);
    });

    it('are skipped with the settings of a shape object, which is not a custom shape', () => {
      const { container } = renderBars(<Bar dataKey="uv" shape={{ radius: 4 }} isAnimationActive={false} />);
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-bar-rectangle')).toBe(14);
    });

    it('are all rendered in the panorama of a Brush', () => {
      const { container } = renderBars(
        <Bar dataKey="uv" isAnimationActive={false} />,
        <Brush>
          <Bar dataKey="uv" isAnimationActive={false} />
        </Brush>,
      );
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-brush .recharts-bar-rectangle')).toBe(COUNT);
      expect(count(container, '.recharts-bar-rectangle')).toBe(COUNT + 14);
    });
  });

  describe('Scatter', () => {
    it('are skipped along both axes', () => {
      const { container } = render(
        <ScatterChart {...size} data={data}>
          <XAxis type="number" dataKey="x" domain={[0, 100]} hide />
          <YAxis type="number" dataKey="y" domain={[0, 100]} hide />
          <Scatter isAnimationActive={false} />
          <ZoomAndPan />
          <Probe />
        </ScatterChart>,
      );
      expect(count(container, '.recharts-scatter-symbol')).toBe(COUNT);

      setViewport({ x: { start: 0.5, end: 0.6 } });
      const alongX = count(container, '.recharts-scatter-symbol');
      // 11 points from 50 to 60, and one 40 px away on each side
      expect(alongX).toBe(13);

      // y grows with x, so the points in the visible part of x are far outside of this part of y
      setViewport({ y: { start: 0.1, end: 0.2 } });
      expect(count(container, '.recharts-scatter-symbol')).toBe(0);
    });

    it('still make the line that joins all the points', () => {
      const { container } = render(
        <ScatterChart {...size} data={data}>
          <XAxis type="number" dataKey="x" hide />
          <YAxis type="number" dataKey="y" hide />
          <Scatter line isAnimationActive={false} />
          <ZoomAndPan />
          <Probe />
        </ScatterChart>,
      );
      setViewport({ x: { start: 0.5, end: 0.6 } });
      const path = container.querySelector('.recharts-scatter-line path')?.getAttribute('d');
      expect(path?.split('L')).toHaveLength(COUNT);
    });
  });

  describe('dots', () => {
    it('are not rendered on a Line, whose path stays whole', () => {
      const { container } = render(
        <LineChart {...size} data={data}>
          <XAxis type="number" dataKey="x" domain={[0, 100]} hide />
          <Line dataKey="uv" type="linear" isAnimationActive={false} />
          <ZoomAndPan />
          <Probe />
        </LineChart>,
      );
      expect(count(container, '.recharts-line-dot')).toBe(COUNT);
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-line-dot')).toBe(13);
      const path = container.querySelector('.recharts-line-curve')?.getAttribute('d');
      expect(path?.split('L')).toHaveLength(COUNT);
    });

    it('are not rendered on an Area', () => {
      const { container } = render(
        <AreaChart {...size} data={data}>
          <XAxis type="number" dataKey="x" domain={[0, 100]} hide />
          <Area dataKey="uv" dot isAnimationActive={false} />
          <ZoomAndPan />
          <Probe />
        </AreaChart>,
      );
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-area-dot')).toBe(13);
    });

    it.each([
      { name: 'the dot option', r: 100, entryR: undefined },
      { name: 'the data entry', r: undefined, entryR: 100 },
    ])('are kept when they are large enough to reach the plot, with the radius from $name', ({ r, entryR }) => {
      const { container } = render(
        <LineChart {...size} data={entryR == null ? data : data.map(entry => ({ ...entry, r: entryR }))}>
          <XAxis type="number" dataKey="x" domain={[0, 100]} hide />
          <Line dataKey="uv" dot={r == null ? true : { r }} isAnimationActive={false} />
          <ZoomAndPan />
          <Probe />
        </LineChart>,
      );
      setViewport({ x: { start: 0.5, end: 0.6 } });
      // up to 150 px away: 3 on each side
      expect(count(container, '.recharts-line-dot')).toBe(17);
    });
  });
});
