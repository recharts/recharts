import React, { ReactNode, StrictMode, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import {
  Bar,
  BarChart,
  Brush,
  ComposedChart,
  ErrorBar,
  Line,
  LineChart,
  RadialBar,
  RadialBarChart,
  Scatter,
  usePlotArea,
  useYAxisDomain,
  useZoom,
  XAxis,
  YAxis,
  ZoomAndPan,
  zoomBindingsX,
  zoomBindingsY,
  ZoomKeyboard,
  ZoomWheel,
} from '../../src';
import type { UseZoomResult } from '../../src';
import { assertNotNull } from '../helper/assertNotNull';
import { createRechartsStore } from '../../src/state/store';
import { setAxisViewport } from '../../src/state/zoomSlice';
import { valueAxisFit } from '../../src/state/selectors/visibleDataSelectors';

type Point = { x: number; uv: number };

const zoomApis: Record<string, UseZoomResult> = {};
const yDomains: Record<string, unknown> = {};

function Probe({ name = 'main' }: { name?: string }): null {
  zoomApis[name] = useZoom();
  yDomains[name] = useYAxisDomain();
  return null;
}

function getApi(name = 'main'): UseZoomResult {
  const api = zoomApis[name];
  assertNotNull(api);
  return api;
}

function zoomX(start: number, end: number, name = 'main') {
  act(() => getApi(name).setViewport({ x: { start, end } }));
}

const evenData = (length: number): ReadonlyArray<Point> => Array.from({ length }, (_, i) => ({ x: i, uv: i }));

describe('Brush without ZoomAndPan', () => {
  describe('when the only categorical axis has an id other than the default', () => {
    const data: ReadonlyArray<Point> = [0, 10, 20, 30, 100].map(x => ({ x, uv: x }));

    it('selects data along the x axis', () => {
      render(
        <LineChart width={400} height={300} data={data}>
          <XAxis xAxisId="value" type="number" dataKey="x" />
          <Line xAxisId="value" dataKey="uv" isAnimationActive={false} />
          <Brush startIndex={1} endIndex={3} />
          <Probe />
        </LineChart>,
      );
      expect(getApi().viewport.x.start).toBeCloseTo(0.1);
      expect(getApi().viewport.x.end).toBeCloseTo(0.3);
    });

    it('selects data along the y axis in the vertical layout', () => {
      render(
        <BarChart layout="vertical" width={400} height={300} data={data}>
          <XAxis type="number" />
          <YAxis yAxisId="value" type="number" dataKey="x" domain={[0, 100]} />
          <Bar yAxisId="value" dataKey="uv" isAnimationActive={false} />
          <Brush startIndex={1} endIndex={3} />
          <Probe />
        </BarChart>,
      );
      expect(getApi().viewport.y.start).toBeCloseTo(0.1);
      expect(getApi().viewport.y.end).toBeCloseTo(0.3);
    });
  });

  describe('when the data is not sorted along a number axis', () => {
    const renderUnsorted = (data: ReadonlyArray<Point>, brush: ReactNode) =>
      render(
        <LineChart width={400} height={300} data={data}>
          <XAxis type="number" dataKey="x" domain={[0, 100]} />
          <YAxis />
          <Line dataKey="uv" isAnimationActive={false} />
          {brush}
          <Probe />
        </LineChart>,
      );

    it('does not call onChange on mount for the points between the requested ones', () => {
      const onChange = vi.fn();
      renderUnsorted(
        [0, 80, 20, 100].map(x => ({ x, uv: x })),
        <Brush startIndex={0} endIndex={1} onChange={onChange} />,
      );
      expect(getApi().viewport.x).toEqual({ start: 0, end: 0.8 });
      expect(onChange).not.toHaveBeenCalled();
    });

    it('fits the value axis only to the visible points', () => {
      renderUnsorted(
        [
          { x: 0, uv: 1 },
          { x: 100, uv: 1000 },
          { x: 20, uv: 3 },
          { x: 30, uv: 4 },
        ],
        <Brush />,
      );
      zoomX(0, 0.35);
      expect(yDomains.main).toEqual([0, 4]);
    });
  });

  it('fits the value axis of stacked bars and their error bars only to the visible points of unsorted data', () => {
    const data = [
      { x: 0, uv: 1, error: 1 },
      { x: 100, uv: 1000, error: 500 },
      { x: 20, uv: 3, error: 1 },
      { x: 30, uv: 4, error: 2 },
    ];
    render(
      <BarChart width={400} height={300} data={data}>
        <XAxis type="number" dataKey="x" domain={[0, 100]} />
        <YAxis />
        <Bar dataKey="uv" stackId="a" isAnimationActive={false} />
        <Bar dataKey="uv" stackId="a" isAnimationActive={false}>
          <ErrorBar dataKey="error" isAnimationActive={false} />
        </Bar>
        <Brush />
        <Probe />
      </BarChart>,
    );
    zoomX(0, 0.35);
    // two bars of 4 on top of each other, and an error of 2
    expect(yDomains.main).toEqual([0, 10]);
  });

  it('does not limit stacked items with data of their own to the visible indexes of the chart data', () => {
    const toData = (values: ReadonlyArray<[x: number, uv: number]>) => values.map(([x, uv]) => ({ x, uv }));
    const chartData = toData([
      [0, 1],
      [100, 1],
      [20, 1],
      [30, 1],
    ]);
    const ownData = toData([
      [0, 1],
      [10, 1000],
      [20, 2],
      [30, 3],
    ]);
    render(
      <BarChart width={400} height={300} data={chartData}>
        <XAxis type="number" dataKey="x" domain={[0, 100]} />
        <YAxis />
        <Bar dataKey="uv" stackId="own" data={ownData} isAnimationActive={false} />
        <Brush />
        <Probe />
      </BarChart>,
    );
    zoomX(0, 0.35);
    expect(yDomains.main).toEqual([0, 1000]);
  });

  it.each([
    { name: 'bands', Chart: BarChart, series: <Bar dataKey="uv" isAnimationActive={false} />, start: 1 / 3 },
    { name: 'points', Chart: LineChart, series: <Line dataKey="uv" isAnimationActive={false} />, start: 1 / 2 },
  ])('skips a row without a category when moving the traveller on an axis with $name', ({ Chart, series, start }) => {
    const data = [{ name: 'A', uv: 100 }, { uv: 1000 }, { name: 'B', uv: 3 }, { name: 'C', uv: 4 }];
    const onChange = vi.fn();
    const { container } = render(
      <Chart width={400} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        {series}
        <Brush dataKey="name" onChange={onChange} />
        <Probe />
      </Chart>,
    );
    const traveller = container.querySelector('.recharts-brush-traveller');
    assertNotNull(traveller);
    fireEvent.keyDown(traveller, { key: 'ArrowRight' });

    expect(onChange).toHaveBeenCalledExactlyOnceWith({ startIndex: 2, endIndex: 3 });
    expect(traveller).toHaveAttribute('aria-valuetext', 'B');
    expect(getApi().viewport.x.start).toBeCloseTo(start);
    expect(yDomains.main).toEqual([0, 4]);
  });

  it.each([
    { names: ['A', undefined, 'B', 'C'], series: undefined, next: 'B', start: 1 / 3 },
    { names: [0, null, 1, 2], series: [0, 1, 2], next: '1', start: 1 / 3 },
    { names: ['A', NaN, 'B', 'C'], series: ['A', 'B', 'C', 'D'], next: 'B', start: 1 / 4 },
    { names: ['A', undefined, 'B', 'C', 'D'], series: ['A', 'B', 'C'], next: 'B', start: 1 / 4 },
    { names: [0, NaN, 1, 2, 3], series: [0, 2, 3], next: '1', start: 1 / 4 },
  ])('skips the missing category in $names with Bar data', ({ names, series, next, start }) => {
    const data = names.map(name => ({ name, uv: 1 }));
    const onChange = vi.fn();
    const { container } = render(
      <BarChart width={400} height={300} data={data}>
        <XAxis dataKey="name" />
        <Bar dataKey="uv" data={series?.map(name => ({ name, uv: 1 })) ?? data} isAnimationActive={false} />
        <Brush dataKey="name" onChange={onChange} />
        <Probe />
      </BarChart>,
    );
    const traveller = container.querySelector('.recharts-brush-traveller');
    assertNotNull(traveller);
    fireEvent.keyDown(traveller, { key: 'ArrowRight' });

    expect(onChange).toHaveBeenCalledExactlyOnceWith({ startIndex: 2, endIndex: names.length - 1 });
    expect(traveller).toHaveAttribute('aria-valuetext', next);
    expect(getApi().viewport.x.start).toBeCloseTo(start);
  });

  it.each([
    { names: ['A', 'B', 'B', 'C'], description: 'repeated categories' },
    { names: [0, 1, 1, 2], description: 'repeated numeric categories' },
    { names: ['A', 'B', 'C', 'D'], description: 'only some chart categories' },
    { names: ['A', 'B', 'C', 'D'], description: 'a series-only category key', key: 'category' },
  ])('keeps chart indexes for a shorter Bar with $description', ({ names, key = 'name' }) => {
    const data = names.map(name => ({ name, uv: 1 }));
    const series = names.slice(0, 3).map(name => ({ [key]: name, uv: 1 }));
    const onChange = vi.fn();
    const { container } = render(
      <BarChart width={400} height={300} data={data}>
        <XAxis dataKey={key} />
        <Bar dataKey="uv" data={series} isAnimationActive={false} />
        <Brush dataKey="name" onChange={onChange} />
        <Probe />
      </BarChart>,
    );
    const traveller = container.querySelector('.recharts-brush-traveller');
    assertNotNull(traveller);
    fireEvent.keyDown(traveller, { key: 'ArrowRight' });

    expect(onChange).toHaveBeenCalledExactlyOnceWith({ startIndex: 1, endIndex: 3 });
    expect(getApi().viewport.x.start).toBeCloseTo(1 / 4);
  });

  describe('when data points share a category', () => {
    const data = ['A', 'A', 'B', 'C', 'C'].map((name, i) => ({ name, uv: name === 'B' ? 5 : 100 + i }));

    it.each([
      {
        name: 'bands',
        Chart: BarChart,
        series: <Bar dataKey="uv" isAnimationActive={false} />,
        start: 1 / 3,
        end: 2 / 3,
      },
      {
        name: 'points',
        Chart: LineChart,
        series: <Line dataKey="uv" isAnimationActive={false} />,
        start: 0.4,
        end: 0.6,
      },
    ])('selects and fits only the visible categories on an axis with $name', ({ Chart, series, start, end }) => {
      const onChange = vi.fn();
      render(
        <Chart width={400} height={300} data={data}>
          <XAxis dataKey="name" allowDuplicatedCategory={false} />
          <YAxis />
          {series}
          <Brush onChange={onChange} />
          <Probe />
        </Chart>,
      );
      zoomX(start, end);
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 2 });
      expect(yDomains.main).toEqual([0, 5]);
    });

    it('shows whole categories for the requested indexes', () => {
      render(
        <BarChart width={400} height={300} data={data}>
          <XAxis dataKey="name" allowDuplicatedCategory={false} />
          <Bar dataKey="uv" isAnimationActive={false} />
          <Brush startIndex={2} endIndex={3} />
          <Probe />
        </BarChart>,
      );
      expect(getApi().viewport.x.start).toBeCloseTo(1 / 3);
      expect(getApi().viewport.x.end).toBe(1);
    });
  });

  it('follows a viewport that changes from outside during a drag', () => {
    const onDragEnd = vi.fn();
    const chart = (
      <LineChart width={400} height={300} data={evenData(11)}>
        <Line dataKey="uv" isAnimationActive={false} />
        <Brush startIndex={2} endIndex={6} onDragEnd={onDragEnd} />
        <Probe />
      </LineChart>
    );
    const positions = (container: Element) =>
      Array.from(container.querySelectorAll('.recharts-brush-traveller rect:first-child')).map(rect =>
        Number(rect.getAttribute('x')),
      );
    const { container } = render(chart);
    const slide = container.querySelector('.recharts-brush-slide');
    assertNotNull(slide);
    const before = positions(container);
    expect(before).toHaveLength(2);

    fireEvent.mouseDown(slide, { clientX: 200 });
    zoomX(0.4, 0.8);
    const after = positions(container);
    fireEvent.mouseUp(window);

    expect(onDragEnd).toHaveBeenCalledExactlyOnceWith({ startIndex: 4, endIndex: 8 });
    const [startBefore = NaN, endBefore = NaN] = before;
    const [start = NaN, end = NaN] = after;
    expect(positions(container)).toEqual(after);
    const twoIndexes = (endBefore - startBefore) / 2;
    expect(start - startBefore).toBeCloseTo(twoIndexes, 0);
    expect(end - endBefore).toBeCloseTo(twoIndexes, 0);
  });

  describe('dragging', () => {
    const renderBars = (props: { reversed?: boolean; zoom?: ReactNode } = {}) =>
      render(
        <BarChart width={400} height={300} data={evenData(10)}>
          <XAxis dataKey="x" reversed={props.reversed} />
          <Bar dataKey="uv" isAnimationActive={false} />
          {/* 380px between the ends of the Brush */}
          <Brush travellerWidth={10} />
          {props.zoom}
          <Probe />
        </BarChart>,
      );
    const dragTraveller = (container: Element, index: 0 | 1, distance: number) => {
      const traveller = container.querySelectorAll('.recharts-brush-traveller')[index];
      assertNotNull(traveller);
      fireEvent.mouseDown(traveller, { clientX: 200 });
      fireEvent.mouseMove(window, { clientX: 200 + distance });
      fireEvent.mouseUp(window);
    };

    it('moves smoothly between data points', () => {
      const { container } = renderBars();
      dragTraveller(container, 0, 95);
      expect(getApi().viewport.x.start).toBeCloseTo(0.25);
    });

    it('does not zoom in further than one data point', () => {
      const { container } = renderBars();
      dragTraveller(container, 0, 1000);
      expect(getApi().viewport.x.start).toBeCloseTo(0.9);
      expect(getApi().viewport.x.end).toBe(1);
    });

    it('moves the end of the viewport with the left traveller on a reversed axis', () => {
      const { container } = renderBars({ reversed: true });
      dragTraveller(container, 0, 95);
      expect(getApi().viewport.x.start).toBe(0);
      expect(getApi().viewport.x.end).toBeCloseTo(0.75);
    });

    it('works the same next to a single zoom gesture', () => {
      const { container } = renderBars({ zoom: <ZoomWheel /> });
      dragTraveller(container, 1, -95);
      expect(getApi().viewport.x.end).toBeCloseTo(0.75);
    });

    it('keeps the other edge where new props moved it during the drag', () => {
      const chart = (endIndex: number) => (
        <BarChart width={400} height={300} data={evenData(10)}>
          <Bar dataKey="uv" isAnimationActive={false} />
          <Brush travellerWidth={10} startIndex={2} endIndex={endIndex} />
          <Probe />
        </BarChart>
      );
      const { container, rerender } = render(chart(5));
      const traveller = container.querySelector('.recharts-brush-traveller');
      assertNotNull(traveller);
      fireEvent.mouseDown(traveller, { clientX: 100 });
      rerender(chart(7));
      fireEvent.mouseMove(window, { clientX: 100 - 38 });
      expect(getApi().viewport.x.start).toBeCloseTo(0.1);
      expect(getApi().viewport.x.end).toBeCloseTo(0.8);
    });
  });

  it('keeps both ends on the axis when something else zooms in deep during a drag', () => {
    const { container } = render(
      <BarChart width={400} height={300} data={evenData(10)}>
        <Bar dataKey="uv" isAnimationActive={false} />
        <Brush travellerWidth={10} />
        <Probe />
      </BarChart>,
    );
    const traveller = container.querySelector('.recharts-brush-traveller');
    assertNotNull(traveller);
    fireEvent.mouseDown(traveller, { clientX: 100 });
    zoomX(0, 0.05);
    fireEvent.mouseMove(window, { clientX: 200 });
    expect(getApi().viewport.x.start).toBeCloseTo(0);
    expect(getApi().viewport.x.end).toBeCloseTo(0.05);
  });

  it('does not snap a controlled Brush to the data points when the data is not sorted along the axis', () => {
    const unsorted = [0, 80, 20, 70, 100].map(x => ({ x, uv: 1 }));
    const onChange = vi.fn();
    const Controlled = () => {
      const [range, setRange] = useState<{ startIndex?: number; endIndex?: number }>({});
      return (
        <LineChart width={400} height={300} data={unsorted}>
          <XAxis dataKey="x" type="number" domain={[0, 100]} />
          <Line dataKey="uv" isAnimationActive={false} />
          <Brush
            {...range}
            onChange={next => {
              onChange(next);
              setRange(next);
            }}
          />
          <Probe />
        </LineChart>
      );
    };
    render(<Controlled />);
    zoomX(0, 0.3);
    expect(getApi().viewport.x).toEqual({ start: 0, end: 0.3 });
    expect(onChange).toHaveBeenCalledExactlyOnceWith({ startIndex: 0, endIndex: 2 });
  });

  it('applies the indexes again when a missing data entry gets a place on the axis', () => {
    const chart = (third: { name: string; uv: number } | undefined) => {
      const names: Array<{ name: string; uv: number } | undefined> = [
        { name: 'A', uv: 1 },
        { name: 'B', uv: 1 },
        third,
      ];
      return (
        <BarChart width={400} height={300} data={names}>
          <XAxis dataKey="name" allowDuplicatedCategory={false} />
          <Bar dataKey="uv" isAnimationActive={false} />
          <Brush startIndex={2} endIndex={2} />
          <Probe />
        </BarChart>
      );
    };
    const { rerender } = render(chart(undefined));
    rerender(chart({ name: 'B', uv: 1 }));
    expect(getApi().viewport.x).toEqual({ start: 0.5, end: 1 });
  });

  it('keeps the zoom when the chart renders again with an equal array of data that shares categories', () => {
    const chart = () => (
      <BarChart width={400} height={300} data={['A', 'A', 'B', 'C', 'C'].map(name => ({ name, uv: 1 }))}>
        <XAxis dataKey="name" allowDuplicatedCategory={false} />
        <Bar dataKey="uv" isAnimationActive={false} />
        <Brush />
        <Probe />
      </BarChart>
    );
    const { rerender } = render(chart());
    zoomX(0.1, 0.5);
    rerender(chart());
    expect(getApi().viewport.x).toEqual({ start: 0.1, end: 0.5 });
  });

  it('renders only the elements in and near the selection', () => {
    const { container, rerender } = render(<div />);
    const chart = (brush: ReactNode) => (
      <ComposedChart width={400} height={300} data={evenData(1000)}>
        <XAxis dataKey="x" />
        <Bar dataKey="uv" isAnimationActive={false} />
        <Line dataKey="uv" isAnimationActive={false} dot />
        <Scatter dataKey="uv" isAnimationActive={false} />
        {brush}
      </ComposedChart>
    );
    rerender(chart(<Brush startIndex={500} endIndex={519} />));
    ['.recharts-bar-rectangle', '.recharts-line-dot', '.recharts-scatter-symbol'].forEach(selector => {
      const { length } = container.querySelectorAll(selector);
      expect(length).toBeGreaterThanOrEqual(20);
      expect(length).toBeLessThan(40);
    });
  });

  it('has no visible indexes when the data is empty but the chart is zoomed', () => {
    const store = createRechartsStore();
    store.dispatch(setAxisViewport({ dimension: 'x', viewport: { start: 0.2, end: 0.6 } }));
    expect(valueAxisFit.selectVisibleIndexes(store.getState())).toEqual([]);
  });

  it('continues from its last selection when the data was empty in between', () => {
    const onChange = vi.fn();
    const chart = (length: number) => (
      <LineChart width={400} height={300} data={evenData(length)}>
        <Line dataKey="uv" isAnimationActive={false} />
        <Brush onChange={onChange} />
        <Probe />
      </LineChart>
    );
    const { rerender } = render(chart(11));
    zoomX(0.2, 1);
    expect(onChange).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 10 });

    rerender(chart(0));
    expect(onChange).toHaveBeenCalledTimes(1);

    rerender(chart(21));
    expect(onChange).toHaveBeenCalledTimes(2);
    expect(onChange).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 20 });
    expect(getApi().viewport.x).toEqual({ start: 0.1, end: 1 });
  });

  it('makes synchronised charts fit their value axis when it mounts after they were zoomed', () => {
    const charts = (brush: ReactNode) => (
      <>
        {['source', 'target'].map(name => (
          <LineChart key={name} width={400} height={300} data={evenData(11)} syncId="late-brush">
            <YAxis />
            <Line dataKey="uv" isAnimationActive={false} />
            {name === 'source' && brush}
            <Probe name={name} />
          </LineChart>
        ))}
      </>
    );
    const { rerender } = render(charts(null));
    zoomX(0, 0.4, 'source');
    expect(getApi('target').viewport.x).toEqual({ start: 0, end: 0.4 });
    expect(yDomains.target).toEqual([0, 10]);

    rerender(charts(<Brush />));
    expect(yDomains.source).toEqual([0, 4]);
    expect(yDomains.target).toEqual([0, 4]);
    expect(getApi('target').viewport.x).toEqual({ start: 0, end: 0.4 });
  });

  it('does not reset the zoom of synchronised charts when its own chart is not zoomed', () => {
    const chart = (name: string, brush?: ReactNode) => (
      <LineChart key={name} width={400} height={300} data={evenData(11)} syncId="joining-brush">
        <Line dataKey="uv" isAnimationActive={false} />
        {brush}
        <Probe name={name} />
      </LineChart>
    );
    const { rerender } = render(<>{[chart('zoomed')]}</>);
    zoomX(0.2, 0.4, 'zoomed');
    rerender(<>{[chart('zoomed'), chart('joining', <Brush />)]}</>);
    expect(getApi('zoomed').viewport.x).toEqual({ start: 0.2, end: 0.4 });
  });
});

describe('when a Brush unmounts', () => {
  type ChartOptions = { length?: number; name?: string; syncId?: string };
  const full = { start: 0, end: 1 };
  const chart = (children: ReactNode, { length = 10, name = 'main', syncId }: ChartOptions = {}) => (
    <BarChart key={name} width={400} height={300} data={evenData(length)} syncId={syncId}>
      <XAxis dataKey="x" />
      <Bar dataKey={({ uv }: Point) => uv + 1} isAnimationActive={false} />
      {children}
      <Probe name={name} />
    </BarChart>
  );
  /** The selection is released after all effects of the update, so the tests have to wait for it. */
  const settle = (update: () => void) =>
    act(async () => {
      update();
    });
  const countBars = (container: Element) => container.querySelectorAll('.recharts-bar-rectangle').length;

  it('shows all the data again after its index props zoomed the chart', async () => {
    const { container, rerender } = render(chart(<Brush endIndex={3} />));
    expect(getApi().viewport.x).toEqual({ start: 0, end: 0.4 });

    // the reproduction of https://github.com/recharts/recharts/issues/6258 filters the data and hides the Brush at once
    await settle(() => rerender(chart(null, { length: 5 })));
    expect(getApi().viewport.x).toEqual(full);
    expect(countBars(container)).toBe(5);

    await settle(() => rerender(chart(<Brush endIndex={3} />)));
    expect(getApi().viewport.x).toEqual({ start: 0, end: 0.4 });
  });

  it('shows all the data again after the user moved it', async () => {
    const { container, rerender } = render(chart(<Brush />));
    const traveller = container.querySelector('.recharts-brush-traveller');
    assertNotNull(traveller);
    fireEvent.keyDown(traveller, { key: 'ArrowRight' });
    expect(getApi().viewport.x).toEqual({ start: 0.1, end: 1 });

    await settle(() => rerender(chart(null)));
    expect(getApi().viewport.x).toEqual(full);
    expect(countBars(container)).toBe(10);
  });

  it('resets the y axis in the vertical layout', async () => {
    const vertical = (brush: ReactNode) => (
      <BarChart layout="vertical" width={400} height={300} data={evenData(10)}>
        <XAxis type="number" />
        <YAxis type="category" dataKey="x" />
        <Bar dataKey="uv" isAnimationActive={false} />
        {brush}
        <Probe />
      </BarChart>
    );
    const { rerender } = render(vertical(<Brush endIndex={3} />));
    expect(getApi().viewport.y).toEqual({ start: 0, end: 0.4 });
    await settle(() => rerender(vertical(null)));
    expect(getApi().viewport.y).toEqual(full);
  });

  it('resets the axis that it selected along when the layout changes in the same update', async () => {
    const withLayout = (layout: 'horizontal' | 'vertical', brush: ReactNode) => (
      <BarChart layout={layout} width={400} height={300} data={evenData(10)}>
        <Bar dataKey="uv" isAnimationActive={false} />
        {brush}
        <Probe />
      </BarChart>
    );
    const { rerender } = render(withLayout('horizontal', <Brush endIndex={3} />));
    expect(getApi().viewport).toEqual({ x: { start: 0, end: 0.4 }, y: full });
    await settle(() => rerender(withLayout('vertical', null)));
    expect(getApi().viewport).toEqual({ x: full, y: full });
  });

  it('does not call onChange', async () => {
    const onChange = vi.fn();
    const { rerender } = render(chart(<Brush endIndex={3} onChange={onChange} />));
    await settle(() => rerender(chart(null)));
    expect(getApi().viewport.x).toEqual(full);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('keeps the selection, and does not report it, when StrictMode runs the effects twice', async () => {
    const onChange = vi.fn();
    const { rerender } = render(<StrictMode>{chart(<Brush endIndex={3} onChange={onChange} />)}</StrictMode>);
    expect(getApi().viewport.x).toEqual({ start: 0, end: 0.4 });
    expect(onChange).not.toHaveBeenCalled();
    await settle(() => rerender(<StrictMode>{chart(null)}</StrictMode>));
    expect(getApi().viewport.x).toEqual(full);
  });

  it('does not report anything when StrictMode runs the effects of two Brushes twice', async () => {
    const onChange = vi.fn();
    await settle(() => {
      render(
        <StrictMode>
          {chart([<Brush key="first" endIndex={3} onChange={onChange} />, <Brush key="second" y={200} />])}
        </StrictMode>,
      );
    });
    expect(getApi().viewport.x).toEqual({ start: 0, end: 0.4 });
    expect(onChange).not.toHaveBeenCalled();
  });

  it.each([
    ['another Brush', <Brush key="replacement" />],
    ['ZoomAndPan', <ZoomAndPan key="replacement" />],
    ['a single zoom gesture', <ZoomWheel key="replacement" />],
  ])('keeps the zoom when %s replaces it', async (_name, replacement) => {
    const { rerender } = render(chart(<Brush key="brush" endIndex={3} />));
    await settle(() => rerender(chart(replacement)));
    expect(getApi().viewport.x).toEqual({ start: 0, end: 0.4 });
  });

  it.each([
    ['ZoomAndPan', <ZoomAndPan key="zoom" />],
    ['a single zoom gesture', <ZoomWheel key="zoom" />],
  ])('shows all the data again when %s unmounts together with it', async (_name, zoom) => {
    const { rerender } = render(chart([<Brush key="brush" endIndex={3} />, zoom]));
    expect(getApi().viewport.x).not.toEqual(full);
    await settle(() => rerender(chart(null)));
    expect(getApi().viewport.x).toEqual(full);
  });

  it('keeps the zoom that useZoom set', async () => {
    const { rerender } = render(chart(<Brush endIndex={3} />));
    zoomX(0.2, 0.6);
    await settle(() => rerender(chart(null)));
    expect(getApi().viewport.x).toEqual({ start: 0.2, end: 0.6 });
  });

  it.each([
    ['ZoomAndPan', <ZoomAndPan key="zoom" />],
    ['a single zoom gesture', <ZoomWheel key="zoom" />],
  ])('keeps the zoom while the chart has %s', async (_name, zoom) => {
    const { rerender } = render(chart([<Brush key="brush" endIndex={3} />, zoom]));
    const zoomed = getApi().viewport.x;
    expect(zoomed).not.toEqual(full);
    await settle(() => rerender(chart([null, zoom])));
    expect(getApi().viewport.x).toEqual(zoomed);
  });

  const noKeys = { zoomIn: [], zoomOut: [], reset: [], panLeft: [], panRight: [], panUp: [], panDown: [] };

  it.each([
    ['ZoomAndPan with bindings for y', <ZoomAndPan key="zoom" {...zoomBindingsY} />],
    [
      'ZoomAndPan without gestures',
      <ZoomAndPan key="zoom" wheel={false} pointer={false} keyboard={false} touch={false} />,
    ],
    ['a gesture without bindings', <ZoomWheel key="zoom" bindings={{ zoom: [], pan: [] }} />],
    ['a gesture only on the y axis', <ZoomWheel key="zoom" regions={['yAxis']} />],
    ['keys that pan y', <ZoomKeyboard key="zoom" bindings={{ ...noKeys, panUp: [{ key: 'ArrowUp' }] }} />],
  ])('shows all the data again along x next to %s', async (_name, zoom) => {
    const { rerender } = render(chart([<Brush key="brush" endIndex={3} />, zoom]));
    expect(getApi().viewport.x).not.toEqual(full);
    await settle(() => rerender(chart([null, zoom])));
    expect(getApi().viewport.x).toEqual(full);
  });

  it.each([
    ['ZoomAndPan with bindings for x', <ZoomAndPan key="zoom" {...zoomBindingsX} />],
    ['a gesture only on the x axis', <ZoomWheel key="zoom" regions={['xAxis']} />],
    ['keys that pan x', <ZoomKeyboard key="zoom" bindings={{ ...noKeys, panLeft: [{ key: 'ArrowLeft' }] }} />],
  ])('keeps the zoom along x next to %s', async (_name, zoom) => {
    const { rerender } = render(chart([<Brush key="brush" endIndex={3} />, zoom]));
    const zoomed = getApi().viewport.x;
    expect(zoomed).not.toEqual(full);
    await settle(() => rerender(chart([null, zoom])));
    expect(getApi().viewport.x).toEqual(zoomed);
  });

  it('keeps the zoom until the last Brush of the chart unmounts', async () => {
    const first = <Brush key="first" endIndex={3} />;
    const second = <Brush key="second" y={200} />;
    const { rerender } = render(chart([first, second]));
    await settle(() => rerender(chart([second])));
    expect(getApi().viewport.x).toEqual({ start: 0, end: 0.4 });
    await settle(() => rerender(chart([])));
    expect(getApi().viewport.x).toEqual(full);

    await settle(() => rerender(chart([first, second])));
    expect(getApi().viewport.x).toEqual({ start: 0, end: 0.4 });
    await settle(() => rerender(chart([])));
    expect(getApi().viewport.x).toEqual(full);
  });

  describe('in charts with the same syncId', () => {
    const charts = (sourceBrush: ReactNode, targetBrush: ReactNode) => (
      <>
        {[
          chart(sourceBrush, { name: 'source', syncId: 'brush-unmount' }),
          chart(targetBrush, { name: 'target', syncId: 'brush-unmount' }),
        ]}
      </>
    );
    const expectViewports = (viewport: { start: number; end: number }) => {
      expect(getApi('source').viewport.x).toEqual(viewport);
      expect(getApi('target').viewport.x).toEqual(viewport);
    };

    it('resets the charts without a Brush too', async () => {
      const { rerender } = render(charts(<Brush endIndex={3} />, null));
      expectViewports({ start: 0, end: 0.4 });
      await settle(() => rerender(charts(null, null)));
      expectViewports(full);
    });

    it('resets the other charts when the whole chart with the Brush unmounts', async () => {
      const { rerender } = render(charts(<Brush endIndex={3} />, null));
      expectViewports({ start: 0, end: 0.4 });
      await settle(() => rerender(<>{[chart(null, { name: 'target', syncId: 'brush-unmount' })]}</>));
      expect(getApi('target').viewport.x).toEqual(full);
    });

    it('keeps the zoom while another chart has a Brush', async () => {
      const { rerender } = render(charts(<Brush endIndex={3} />, <Brush />));
      expectViewports({ start: 0, end: 0.4 });
      await settle(() => rerender(charts(null, <Brush />)));
      expectViewports({ start: 0, end: 0.4 });
      await settle(() => rerender(charts(null, null)));
      expectViewports(full);
    });

    const verticalChart = (brush: ReactNode, name: string) => (
      <BarChart key={name} layout="vertical" width={400} height={300} data={evenData(10)} syncId="brush-unmount">
        <XAxis type="number" />
        <YAxis type="category" dataKey="x" />
        <Bar dataKey="uv" isAnimationActive={false} />
        {brush}
        <Probe name={name} />
      </BarChart>
    );

    it('resets both axes of a third chart when charts with both layouts unmount together', async () => {
      const third = chart(null, { name: 'third', syncId: 'brush-unmount' });
      const { container, rerender } = render(
        <>
          {[
            chart(<Brush endIndex={3} />, { name: 'source', syncId: 'brush-unmount' }),
            verticalChart(<Brush className="vertical" />, 'target'),
            third,
          ]}
        </>,
      );
      const traveller = container.querySelector('.vertical .recharts-brush-traveller');
      assertNotNull(traveller);
      fireEvent.keyDown(traveller, { key: 'ArrowRight' });
      expect(getApi('third').viewport).toEqual({ x: { start: 0, end: 0.4 }, y: { start: 0.1, end: 1 } });

      await settle(() => rerender(<>{[third]}</>));
      expect(getApi('third').viewport).toEqual({ x: full, y: full });
    });

    it('resets its own axis while a Brush in a chart with the other layout selects along the other axis', async () => {
      const mixedCharts = (horizontalBrush: ReactNode, brush: ReactNode) => (
        <>
          {chart(horizontalBrush, { name: 'source', syncId: 'brush-unmount' })}
          {verticalChart(brush, 'target')}
        </>
      );
      const verticalBrush = <Brush className="vertical" />;
      const { container, rerender } = render(mixedCharts(<Brush endIndex={3} />, verticalBrush));
      const traveller = container.querySelector('.vertical .recharts-brush-traveller');
      assertNotNull(traveller);
      fireEvent.keyDown(traveller, { key: 'ArrowRight' });
      expect(getApi('source').viewport).toEqual({ x: { start: 0, end: 0.4 }, y: { start: 0.1, end: 1 } });
      expect(getApi('target').viewport).toEqual({ x: { start: 0, end: 0.4 }, y: { start: 0.1, end: 1 } });

      await settle(() => rerender(mixedCharts(null, verticalBrush)));
      expect(getApi('source').viewport).toEqual({ x: full, y: { start: 0.1, end: 1 } });
      expect(getApi('target').viewport).toEqual({ x: full, y: { start: 0.1, end: 1 } });

      await settle(() => rerender(mixedCharts(null, null)));
      expect(getApi('source').viewport).toEqual({ x: full, y: full });
      expect(getApi('target').viewport).toEqual({ x: full, y: full });
    });

    it('resets all charts when their Brushes unmount together', async () => {
      const { rerender } = render(charts(<Brush endIndex={3} />, <Brush />));
      expectViewports({ start: 0, end: 0.4 });
      await settle(() => rerender(charts(null, null)));
      expectViewports(full);
    });
  });
});

describe('Brush in a chart that cannot zoom', () => {
  it('renders nothing, takes no space and keeps all the data', () => {
    const onChange = vi.fn();
    const plotAreas: Array<ReturnType<typeof usePlotArea>> = [];
    function PlotAreaProbe(): null {
      plotAreas.push(usePlotArea());
      return null;
    }
    const chart = (brush: ReactNode) => (
      <RadialBarChart width={400} height={400} data={evenData(4)}>
        <RadialBar dataKey="uv" isAnimationActive={false} />
        {brush}
        <PlotAreaProbe />
      </RadialBarChart>
    );
    const { container, rerender } = render(chart(null));
    const plotAreaWithoutBrush = plotAreas[plotAreas.length - 1];
    assertNotNull(plotAreaWithoutBrush);
    const countSectors = () => container.querySelectorAll('.recharts-radial-bar-sector').length;
    const sectorsWithoutBrush = countSectors();
    expect(sectorsWithoutBrush).toBeGreaterThan(2);

    rerender(chart(<Brush startIndex={1} endIndex={2} onChange={onChange} />));
    expect(container.querySelector('.recharts-brush')).toBeNull();
    expect(plotAreas[plotAreas.length - 1]).toEqual(plotAreaWithoutBrush);
    expect(countSectors()).toBe(sectorsWithoutBrush);
    expect(onChange).not.toHaveBeenCalled();
  });
});
