import React, { ReactNode } from 'react';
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

  it('moves the travellers to a selection that changed during a drag when the drag ends', () => {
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
    expect(positions(container)).toEqual(before);
    fireEvent.mouseUp(window);

    expect(onDragEnd).toHaveBeenCalledExactlyOnceWith({ startIndex: 4, endIndex: 8 });
    const [startBefore = NaN, endBefore = NaN] = before;
    const [start = NaN, end = NaN] = positions(container);
    const twoIndexes = (endBefore - startBefore) / 2;
    expect(start - startBefore).toBeCloseTo(twoIndexes, 0);
    expect(end - endBefore).toBeCloseTo(twoIndexes, 0);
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
    zoomX(0.2, 0.6);
    expect(onChange).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 6 });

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
