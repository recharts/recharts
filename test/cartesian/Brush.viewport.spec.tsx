import React, { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { act, render } from '@testing-library/react';
import { Bar, BarChart, Brush, Line, LineChart, useYAxisDomain, useZoom, XAxis, YAxis } from '../../src';
import type { UseZoomResult } from '../../src';
import { assertNotNull } from '../helper/assertNotNull';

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
