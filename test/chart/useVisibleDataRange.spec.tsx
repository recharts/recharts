import React, { ReactElement } from 'react';
import { act, render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  Bar,
  BarChart,
  Brush,
  Line,
  LineChart,
  Pie,
  PieChart,
  RadarChart,
  Scatter,
  ScatterChart,
  useVisibleDataRange,
  useZoom,
  XAxis,
  YAxis,
} from '../../src';
import type { UseZoomResult } from '../../src';

// `x` is unevenly spaced: 0, 1, 4, 9, ... 100
const data = Array.from({ length: 11 }, (_, index) => ({ x: index * index, y: index }));
const size = { width: 500, height: 300 };
const quarter = { start: 0.25, end: 0.5 };

let zoomApi: UseZoomResult;
const rangeSpy = vi.fn();

function ZoomControl() {
  zoomApi = useZoom();
  return null;
}

// Separate from ZoomControl, because useZoom renders with every change of the viewport.
function RangeReader() {
  rangeSpy(useVisibleDataRange());
  return null;
}

const probes = (
  <>
    <ZoomControl />
    <RangeReader />
  </>
);

describe('useVisibleDataRange', () => {
  beforeEach(() => {
    rangeSpy.mockClear();
  });

  it('returns undefined outside of a chart', () => {
    render(<RangeReader />);
    expect(rangeSpy).toHaveBeenLastCalledWith(undefined);
  });

  it('returns all rows when the chart is not zoomed, and again after a reset', () => {
    render(
      <LineChart {...size} data={data}>
        <Line dataKey="y" />
        {probes}
      </LineChart>,
    );
    expect(rangeSpy).toHaveBeenLastCalledWith({ startIndex: 0, endIndex: 10 });
    act(() => zoomApi.setViewport({ x: quarter }));
    expect(rangeSpy).toHaveBeenLastCalledWith({ startIndex: 3, endIndex: 5 });
    act(() => zoomApi.reset());
    expect(rangeSpy).toHaveBeenLastCalledWith({ startIndex: 0, endIndex: 10 });
  });

  it('counts partly visible bands', () => {
    render(
      <BarChart {...size} data={data}>
        <XAxis dataKey="x" />
        <Bar dataKey="y" />
        {probes}
      </BarChart>,
    );
    act(() => zoomApi.setViewport({ x: quarter }));
    expect(rangeSpy).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 5 });
  });

  it('follows the y axis, and not the x axis, in a vertical chart', () => {
    render(
      <BarChart {...size} layout="vertical" data={data}>
        <XAxis type="number" />
        <YAxis type="category" dataKey="x" />
        <Bar dataKey="y" />
        {probes}
      </BarChart>,
    );
    act(() => zoomApi.setViewport({ x: quarter }));
    expect(rangeSpy).toHaveBeenLastCalledWith({ startIndex: 0, endIndex: 10 });
    act(() => zoomApi.setViewport({ y: quarter }));
    expect(rangeSpy).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 5 });
  });

  it('finds rows by their value on a number axis', () => {
    render(
      <LineChart {...size} data={data}>
        <XAxis type="number" dataKey="x" />
        <Line dataKey="y" />
        {probes}
      </LineChart>,
    );
    act(() => zoomApi.setViewport({ x: quarter }));
    expect(rangeSpy).toHaveBeenLastCalledWith({ startIndex: 5, endIndex: 7 });
  });

  it.each([
    { xs: [0, 1, 100], expected: { startIndex: 0, endIndex: 1 } },
    { xs: [100, 0, 1], expected: { startIndex: 1, endIndex: 2 } },
  ])('finds rows by their value on a category axis with a linear scale: $xs', ({ xs, expected }) => {
    render(
      <LineChart {...size} data={xs.map(x => ({ x, y: x }))}>
        <XAxis type="category" scale="linear" dataKey="x" />
        <Line dataKey="y" />
        {probes}
      </LineChart>,
    );
    act(() => zoomApi.setViewport({ x: { start: 0, end: 0.05 } }));
    expect(rangeSpy).toHaveBeenLastCalledWith(expected);
  });

  it('returns the nearest row when the viewport is between two points', () => {
    render(
      <LineChart {...size} data={data}>
        <Line dataKey="y" />
        {probes}
      </LineChart>,
    );
    act(() => zoomApi.setViewport({ x: { start: 0.41, end: 0.47 } }));
    expect(rangeSpy).toHaveBeenLastCalledWith({ startIndex: 4, endIndex: 4 });
  });

  describe('when some rows have no category', () => {
    const viewport = { x: { start: 0.3, end: 0.6 } };
    const toRows = (names: ReadonlyArray<string | null>) => names.map((name, index) => ({ name, y: index }));
    const missing = toRows(['A', null, 'B', 'C']);
    const missingAndDuplicated = toRows(['A', null, 'B', 'B', 'C']);

    it.each([
      // The axis has the places A, B, C, and the viewport shows B.
      { name: 'missing', data: missing, allowDuplicatedCategory: true, expected: [2, 2] },
      { name: 'missing', data: missing, allowDuplicatedCategory: false, expected: [2, 2] },
      // Duplicates that do not share a place give each row its own, also the one without a category.
      { name: 'missing and duplicated', data: missingAndDuplicated, allowDuplicatedCategory: true, expected: [2, 2] },
      { name: 'missing and duplicated', data: missingAndDuplicated, allowDuplicatedCategory: false, expected: [2, 3] },
    ])(
      'returns the rows of the visible points: $name, allowDuplicatedCategory=$allowDuplicatedCategory',
      ({ data: rows, allowDuplicatedCategory, expected: [startIndex, endIndex] }) => {
        render(
          <LineChart {...size} data={rows}>
            <XAxis dataKey="name" allowDuplicatedCategory={allowDuplicatedCategory} />
            <Line dataKey="y" />
            {probes}
          </LineChart>,
        );
        act(() => zoomApi.setViewport(viewport));
        expect(rangeSpy).toHaveBeenLastCalledWith({ startIndex, endIndex });
      },
    );

    it('returns the rows of the visible bands', () => {
      render(
        <BarChart {...size} data={missing}>
          <XAxis dataKey="name" />
          <Bar dataKey="y" />
          {probes}
        </BarChart>,
      );
      // The second of three bands.
      act(() => zoomApi.setViewport({ x: { start: 0.35, end: 0.65 } }));
      expect(rangeSpy).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 2 });
    });

    it('returns the rows that a Brush selects', () => {
      render(
        <LineChart {...size} data={missing}>
          <XAxis dataKey="name" />
          <Line dataKey="y" />
          <Brush startIndex={2} endIndex={3} />
          {probes}
        </LineChart>,
      );
      expect(zoomApi.viewport.x).toEqual({ start: 0.5, end: 1 });
      expect(rangeSpy).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 3 });
    });
  });

  it('returns the rows that a Brush selects', () => {
    render(
      <LineChart {...size} data={data}>
        <Line dataKey="y" />
        <Brush startIndex={2} endIndex={6} />
        {probes}
      </LineChart>,
    );
    expect(rangeSpy).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 6 });
  });

  it('renders again only when the indexes change', () => {
    render(
      <BarChart {...size} data={data}>
        <Bar dataKey="y" />
        {probes}
      </BarChart>,
    );
    rangeSpy.mockClear();
    // Zoomed in, but a part of every band is still visible.
    act(() => zoomApi.setViewport({ x: { start: 0.01, end: 0.99 } }));
    expect(zoomApi.isZoomed).toBe(true);
    expect(rangeSpy).not.toHaveBeenCalled();

    act(() => zoomApi.setViewport({ x: quarter }));
    expect(rangeSpy).toHaveBeenCalledTimes(1);
    act(() => zoomApi.setViewport({ x: { start: 0.26, end: 0.51 } }));
    expect(rangeSpy).toHaveBeenCalledTimes(1);
  });

  describe('when no row has a place on the axis', () => {
    const unplaced = [
      { name: null, y: 1 },
      { name: null, y: 2 },
    ];
    const cases: ReadonlyArray<[string, ReactElement]> = [
      [
        'a category axis with points',
        <LineChart key="points" {...size} data={unplaced}>
          <XAxis dataKey="name" />
          <Line dataKey="y" />
          {probes}
        </LineChart>,
      ],
      [
        'a category axis with bands',
        <BarChart key="bands" {...size} data={unplaced}>
          <XAxis dataKey="name" />
          <Bar dataKey="y" />
          {probes}
        </BarChart>,
      ],
      [
        'a number axis',
        <LineChart key="number" {...size} data={unplaced}>
          <XAxis type="number" dataKey="name" domain={[0, 10]} />
          <Line dataKey="y" />
          {probes}
        </LineChart>,
      ],
      [
        'a number axis without a dataKey',
        <LineChart key="number-no-key" {...size} data={data}>
          <XAxis type="number" />
          <Line dataKey="y" />
          {probes}
        </LineChart>,
      ],
    ];

    it.each(cases)('returns undefined on %s, zoomed or not', (_name, chart) => {
      render(chart);
      expect(rangeSpy).toHaveBeenLastCalledWith(undefined);
      act(() => zoomApi.setViewport({ x: quarter }));
      expect(rangeSpy).toHaveBeenLastCalledWith(undefined);
    });
  });

  const chartsWithoutRange: ReadonlyArray<[string, ReactElement]> = [
    [
      'a LineChart with data on the Line',
      <LineChart key="line" {...size}>
        <XAxis type="number" dataKey="x" />
        <Line data={data} dataKey="y" />
        {probes}
      </LineChart>,
    ],
    [
      'a ScatterChart with data on the Scatter',
      <ScatterChart key="scatter" {...size}>
        <XAxis type="number" dataKey="x" />
        <YAxis dataKey="y" />
        <Scatter data={data} />
        {probes}
      </ScatterChart>,
    ],
    [
      'a chart with empty data',
      <LineChart key="empty" {...size} data={[]}>
        <Line dataKey="y" />
        {probes}
      </LineChart>,
    ],
    [
      'a PieChart',
      <PieChart key="pie" {...size}>
        <Pie data={data} dataKey="y" />
        {probes}
      </PieChart>,
    ],
    [
      'a RadarChart with chart data',
      <RadarChart key="radar" {...size} data={data}>
        {probes}
      </RadarChart>,
    ],
  ];

  it.each(chartsWithoutRange)('returns undefined in %s', (_name, chart) => {
    render(chart);
    act(() => zoomApi.setViewport({ x: quarter }));
    expect(rangeSpy).toHaveBeenLastCalledWith(undefined);
  });
});
