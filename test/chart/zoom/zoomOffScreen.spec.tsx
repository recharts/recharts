import * as React from 'react';
import { ReactNode, useState } from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  BarShapeProps,
  Cell,
  Brush,
  Dot,
  ErrorBar,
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
import { createSelectorTestCase } from '../../helper/createSelectorTestCase';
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

function renderScatter(scatter: ReactNode) {
  return render(
    <ScatterChart {...size} data={data}>
      <XAxis type="number" dataKey="x" domain={[0, 100]} hide />
      <YAxis type="number" dataKey="y" domain={[0, 100]} hide />
      {scatter}
      <ZoomAndPan />
      <Probe />
    </ScatterChart>,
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

    it.each([
      { name: 'shape', bar: <Bar dataKey="uv" shape={{ width: 4000 }} isAnimationActive={false} /> },
      { name: 'activeBar', bar: <Bar dataKey="uv" activeBar={{ width: 4000 }} isAnimationActive={false} /> },
    ])('are all rendered when $name changes where a bar is drawn', ({ bar }) => {
      const { container } = renderBars(bar);
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-bar-rectangle')).toBe(COUNT);
    });

    it.each([
      {
        name: 'the transform of the series',
        bar: <Bar dataKey="uv" transform="translate(9 0)" isAnimationActive={false} />,
      },
      {
        name: 'the style of the series',
        bar: <Bar dataKey="uv" style={{ transform: 'translateX(9px)' }} isAnimationActive={false} />,
      },
      {
        name: 'the style of the shape option',
        bar: <Bar dataKey="uv" shape={{ style: { translate: '9px' } }} isAnimationActive={false} />,
      },
      {
        name: 'the style of the activeBar option',
        bar: <Bar dataKey="uv" activeBar={{ style: { scale: 9 } }} isAnimationActive={false} />,
      },
    ])('are all rendered when $name can move them', ({ bar }) => {
      const { container } = renderBars(bar);
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-bar-rectangle')).toBe(COUNT);
    });

    it('are still skipped when the styles only change their colors', () => {
      const { container } = renderBars(
        <Bar dataKey="uv" style={{ fill: 'red' }} shape={{ style: { opacity: 0.5 } }} isAnimationActive={false} />,
      );
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-bar-rectangle')).toBe(14);
    });

    it('are kept when their own Cell has a transform', () => {
      const { container } = renderBars(
        <Bar dataKey="uv" isAnimationActive={false}>
          {data.map(entry => (
            <Cell key={entry.name} transform={entry.x === 0 ? 'translate(2000 0)' : undefined} />
          ))}
        </Bar>,
      );
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-bar-rectangle')).toBe(15);
    });

    it('have all their backgrounds when the style of the background moves them', () => {
      const { container } = renderBars(
        <Bar dataKey="uv" background={{ style: { transform: 'translateX(9px)' } }} isAnimationActive={false} />,
      );
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-bar-background-rectangle')).toBe(COUNT);
    });

    it('have all their backgrounds when the background option changes where they are drawn', () => {
      const { container } = renderBars(<Bar dataKey="uv" background={{ width: 4000 }} isAnimationActive={false} />);
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-bar-background-rectangle')).toBe(COUNT);
      expect(count(container, '.recharts-bar-rectangle')).toBe(14);
    });

    it('are kept one more view away with a custom active bar', () => {
      const { container } = renderBars(
        <Bar dataKey="uv" activeBar={() => <g className="custom" />} isAnimationActive={false} />,
      );
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-bar-rectangle')).toBe(30);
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

    it.each([
      { name: 'shape', scatter: <Scatter shape={{ size: 40000 }} isAnimationActive={false} /> },
      { name: 'activeShape', scatter: <Scatter activeShape={{ size: 40000 }} isAnimationActive={false} /> },
    ])('are all rendered when $name changes the size of the symbols', ({ scatter }) => {
      const { container } = renderScatter(scatter);
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-scatter-symbol')).toBe(COUNT);
    });

    it('are kept when a Cell makes the symbol large enough to reach the plot', () => {
      const { container } = renderScatter(
        <Scatter isAnimationActive={false}>
          {data.map(entry => (
            // the point at 45 is 200 px outside
            <Cell key={entry.name} {...{ size: entry.x === 45 ? 40000 : 64 }} />
          ))}
        </Scatter>,
      );
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-scatter-symbol')).toBe(14);
    });

    it.each([
      { name: 'the series', scatter: <Scatter strokeWidth={400} isAnimationActive={false} /> },
      {
        name: 'the style of the shape option',
        scatter: <Scatter shape={{ style: { strokeWidth: '400px' } }} isAnimationActive={false} />,
      },
    ])('are kept when the stroke of $name is wide enough to reach the plot', ({ scatter }) => {
      const { container } = renderScatter(scatter);
      setViewport({ x: { start: 0.5, end: 0.6 } });
      // half of the stroke is 200 px, which is 5 points on each side
      expect(count(container, '.recharts-scatter-symbol')).toBeGreaterThanOrEqual(21);
      expect(count(container, '.recharts-scatter-symbol')).toBeLessThan(COUNT);
    });

    it.each(['100%', '40em', 'var(--stroke)'])('are all rendered when the stroke width is %s', strokeWidth => {
      const { container } = renderScatter(<Scatter strokeWidth={strokeWidth} isAnimationActive={false} />);
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-scatter-symbol')).toBe(COUNT);
    });

    // a negative diameter draws the same symbol as a positive one
    it.each([400, -400])('are kept when their size is a diameter of %s that reaches the plot', diameter => {
      const { container } = renderScatter(
        <Scatter isAnimationActive={false}>
          {data.map(entry => (
            // the point at 47 is 120 px outside, with a radius of 200 px
            <Cell
              key={entry.name}
              {...(entry.x === 47 || entry.x === 55 ? { size: diameter, sizeType: 'diameter' } : {})}
            />
          ))}
        </Scatter>,
      );
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-scatter-symbol')).toBe(14);
    });

    describe('while animating', () => {
      const Chart = ({ children }: { children: ReactNode }) => {
        const [x, setX] = useState(55);
        return (
          <>
            <button type="button" onClick={() => setX(90)}>
              Move
            </button>
            <ScatterChart {...size} data={[{ x, y: 50 }]}>
              <XAxis type="number" dataKey="x" domain={[0, 100]} hide />
              <YAxis type="number" dataKey="y" domain={[0, 100]} hide />
              <Scatter isAnimationActive animationEasing="linear" />
              <ZoomAndPan />
              <Probe />
              {children}
            </ScatterChart>
          </>
        );
      };
      const renderTestCase = createSelectorTestCase(Chart);

      it('are kept until the symbol itself has left the plot', async () => {
        const { container, animationManager } = renderTestCase();
        await animationManager.completeAnimation();
        setViewport({ x: { start: 0.5, end: 0.6 } });
        expect(count(container, '.recharts-scatter-symbol')).toBe(1);

        const button = container.querySelector('button');
        assertNotNull(button);
        act(() => button.click());
        await animationManager.setAnimationProgress(0.1);
        // at 58.5 on its way from 55 to 90, with 50 to 60 visible
        expect(count(container, '.recharts-scatter-symbol')).toBe(1);

        await animationManager.completeAnimation();
        expect(count(container, '.recharts-scatter-symbol')).toBe(0);
      });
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

    function renderLine(line: ReactNode, lineData: ReadonlyArray<object> = data) {
      return render(
        <LineChart {...size} data={lineData}>
          <XAxis type="number" dataKey="x" domain={[0, 100]} hide />
          {line}
          <ZoomAndPan />
          <Probe />
        </LineChart>,
      );
    }

    /** How many dots are kept on each side of the 11 visible ones. The points are 40 px apart. */
    function dotsKeptPerSide(container: Element, selector = '.recharts-line-dot'): number {
      setViewport({ x: { start: 0.5, end: 0.6 } });
      return (count(container, selector) - 11) / 2;
    }

    it.each([
      { name: 'the dot option', line: <Line dataKey="uv" dot={{ r: 100 }} isAnimationActive={false} />, entry: {} },
      { name: 'the series', line: <Line dataKey="uv" r={100} isAnimationActive={false} />, entry: {} },
      { name: 'the data entry', line: <Line dataKey="uv" isAnimationActive={false} />, entry: { r: 100 } },
    ])('are kept when they are large enough to reach the plot, with the radius from $name', ({ line, entry }) => {
      const { container } = renderLine(
        line,
        data.map(point => ({ ...point, ...entry })),
      );
      // a dot of 100 px reaches the plot from 100 px away, and from 200 px when the clip path is wider too
      expect(dotsKeptPerSide(container)).toBeGreaterThanOrEqual(5);
      expect(dotsKeptPerSide(container)).toBeLessThanOrEqual(7);
    });

    it('are kept when they reach the wider clip path of clipDot={false}', () => {
      const { container } = renderLine(
        <Line dataKey="uv" dot={{ r: 100, clipDot: false }} isAnimationActive={false} />,
      );
      expect(dotsKeptPerSide(container)).toBeGreaterThanOrEqual(5);
    });

    it('are kept when the dot is an element with a large radius', () => {
      const { container } = renderLine(
        <Line dataKey="uv" dot={<Dot r={600} className="big" />} isAnimationActive={false} />,
      );
      // 600 px is 15 points
      expect(dotsKeptPerSide(container, '.big')).toBeGreaterThanOrEqual(15);
    });

    it('are kept when their data entry has a transform', () => {
      const { container } = renderLine(
        <Line dataKey="uv" isAnimationActive={false} />,
        data.map(point => (point.x === 0 ? { ...point, transform: 'translate(2000 0)' } : point)),
      );
      setViewport({ x: { start: 0.5, end: 0.6 } });
      const first = container.querySelector('.recharts-line-dot');
      assertNotNull(first);
      expect(first.getAttribute('transform')).toBe('translate(2000 0)');
      expect(count(container, '.recharts-line-dot')).toBeLessThan(20);
    });

    it('ignore a radius in the data that is not a number', () => {
      const { container } = renderLine(
        <Line dataKey="uv" dot={() => <g className="custom" />} isAnimationActive={false} />,
        data.map(point => ({ ...point, r: Symbol('r') })),
      );
      // a custom dot is kept up to one view of 400 px away
      expect(dotsKeptPerSide(container, '.custom')).toBe(10);
    });
  });

  describe('ErrorBar', () => {
    const errorBar = <ErrorBar dataKey={() => 2} isAnimationActive={false} />;

    it('are not rendered on a Line, and come back when the chart zooms out', () => {
      const { container } = render(
        <LineChart {...size} data={data}>
          <XAxis type="number" dataKey="x" domain={[0, 100]} hide />
          <Line dataKey="uv" isAnimationActive={false}>
            {errorBar}
          </Line>
          <ZoomAndPan />
          <Probe />
        </LineChart>,
      );
      expect(count(container, '.recharts-errorBar')).toBe(COUNT);
      setViewport({ x: { start: 0.5, end: 0.6 } });
      // 11 points from 50 to 60, and one 40 px away on each side
      expect(count(container, '.recharts-errorBar')).toBe(13);
      setViewport({ x: { start: 0, end: 1 } });
      expect(count(container, '.recharts-errorBar')).toBe(COUNT);
    });

    it('are not rendered on a Bar', () => {
      const { container } = renderBars(
        <Bar dataKey="uv" isAnimationActive={false}>
          {errorBar}
        </Bar>,
      );
      setViewport({ x: { start: 0.5, end: 0.6 } });
      const xs = Array.from(container.querySelectorAll('.recharts-errorBar line:nth-child(2)')).map(line =>
        Number(line.getAttribute('x1')),
      );
      // 10 bars are visible, 40 px apart, with the error bar in the middle of each. One more is near on each side.
      expect(xs.filter(x => x >= PLOT_START && x < PLOT_END)).toHaveLength(10);
      expect(xs).toHaveLength(12);
    });

    it('are not rendered on a Bar of a vertical chart', () => {
      const { container } = render(
        <BarChart {...size} data={data} layout="vertical">
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="name" hide />
          <Bar dataKey="uv" isAnimationActive={false}>
            {errorBar}
          </Bar>
          <ZoomAndPan />
          <Probe />
        </BarChart>,
      );
      setViewport({ y: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-errorBar')).toBe(12);
    });

    it.each([
      // each error bar goes from its point to the next one, so on the left side one more reaches near the plot
      { direction: 'x', expected: 14 },
      { direction: 'y', expected: 13 },
    ] as const)('are skipped along both axes on a Scatter with direction $direction', ({ direction, expected }) => {
      const { container } = renderScatter(
        <Scatter isAnimationActive={false}>
          <ErrorBar dataKey={() => [0, 1]} direction={direction} isAnimationActive={false} />
        </Scatter>,
      );
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-errorBar')).toBe(expected);

      // y grows with x, so the points in the visible part of x are far outside of this part of y
      setViewport({ y: { start: 0.1, end: 0.2 } });
      expect(count(container, '.recharts-errorBar')).toBe(0);
    });

    it.each([
      { direction: 'x', viewport: { x: { start: 0.5, end: 0.6 } } },
      { direction: 'y', viewport: { y: { start: 0.5, end: 0.6 } } },
    ] as const)('are kept when they reach the plot from a point outside, with direction $direction', testCase => {
      const { container } = renderScatter(
        <Scatter
          // only the point at 10 has an error large enough to reach the visible part, from 50 to 60
          data={data.map(entry => ({ ...entry, error: entry.x === 10 ? [0, 45] : [0, 1] }))}
          isAnimationActive={false}
        >
          <ErrorBar dataKey="error" direction={testCase.direction} isAnimationActive={false} />
        </Scatter>,
      );
      setViewport(testCase.viewport);
      // the 14 in and near the plot, and the one that reaches in
      expect(count(container, '.recharts-errorBar')).toBe(15);
    });

    it.each([
      { name: 'ends', props: { width: 200 } },
      { name: 'thick lines', props: { strokeWidth: 200 } },
    ])('are kept when their $name reach the plot', ({ props }) => {
      const { container } = renderScatter(
        <Scatter isAnimationActive={false}>
          <ErrorBar dataKey={() => 2} direction="y" isAnimationActive={false} {...props} />
        </Scatter>,
      );
      setViewport({ x: { start: 0.5, end: 0.6 } });
      // 200 px is 5 points on each side
      expect(count(container, '.recharts-errorBar')).toBeGreaterThanOrEqual(21);
      expect(count(container, '.recharts-errorBar')).toBeLessThan(COUNT);
    });

    it('are all rendered when a transform can move them', () => {
      const { container } = renderScatter(
        <Scatter isAnimationActive={false}>
          <ErrorBar dataKey={() => 2} direction="y" transform="translate(9 0)" isAnimationActive={false} />
        </Scatter>,
      );
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-errorBar')).toBe(COUNT);
    });

    it('are all rendered in the panorama of a Brush', () => {
      const bar = (
        <Bar dataKey="uv" isAnimationActive={false}>
          {errorBar}
        </Bar>
      );
      const { container } = renderBars(bar, <Brush>{bar}</Brush>);
      setViewport({ x: { start: 0.5, end: 0.6 } });
      expect(count(container, '.recharts-brush .recharts-errorBar')).toBe(COUNT);
      expect(count(container, '.recharts-errorBar')).toBe(COUNT + 12);
    });
  });
});
