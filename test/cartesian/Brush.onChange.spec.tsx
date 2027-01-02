import React, { ReactNode, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import { Bar, BarChart, Brush, Line, LineChart, useZoom, XAxis, YAxis } from '../../src';
import type { UseZoomResult } from '../../src';
import { assertNotNull } from '../helper/assertNotNull';

type Point = { x: number; uv: number };
type Indexes = { startIndex?: number; endIndex?: number };

const evenData: ReadonlyArray<Point> = Array.from({ length: 11 }, (_, i) => ({ x: i, uv: 100 + i }));
const unevenData: ReadonlyArray<Point> = [0, 10, 20, 30, 100].map(x => ({ x, uv: x }));

const zoomApis: Record<string, UseZoomResult> = {};

function Probe({ name = 'main' }: { name?: string }): null {
  zoomApis[name] = useZoom();
  return null;
}

function viewport(name = 'main') {
  const api = zoomApis[name];
  assertNotNull(api);
  return api.viewport;
}

function zoomX(start: number, end: number, name = 'main') {
  act(() => zoomApis[name]?.setViewport({ x: { start, end } }));
}

function Chart({
  children,
  data = evenData,
  name,
  syncId,
}: {
  children?: ReactNode;
  data?: ReadonlyArray<Point>;
  name?: string;
  syncId?: string;
}) {
  return (
    <LineChart width={400} height={300} data={data} syncId={syncId}>
      <XAxis dataKey="x" />
      <Line dataKey="uv" isAnimationActive={false} />
      <Probe name={name} />
      {children}
    </LineChart>
  );
}

function startTraveller(container: Element): Element {
  const traveller = container.querySelector('.recharts-brush-traveller');
  assertNotNull(traveller);
  return traveller;
}

describe('onChange of a Brush without ZoomAndPan', () => {
  it('is not called on mount', () => {
    const onChange = vi.fn();
    render(
      <Chart>
        <Brush onChange={onChange} />
      </Chart>,
    );
    expect(onChange).not.toHaveBeenCalled();
  });

  it('is not called for indexes that the props ask for', () => {
    const onChange = vi.fn();
    const chart = (indexes: Indexes) => (
      <Chart>
        <Brush onChange={onChange} {...indexes} />
      </Chart>
    );
    const { rerender } = render(chart({ startIndex: 2, endIndex: 6 }));
    expect(viewport().x.start).toBeCloseTo(0.2);
    rerender(chart({ startIndex: 3, endIndex: 8 }));
    expect(viewport().x.start).toBeCloseTo(0.3);
    expect(viewport().x.end).toBeCloseTo(0.8);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('reports a viewport that useZoom changes, once, and only when the indexes change', () => {
    const onChange = vi.fn();
    render(
      <Chart>
        <Brush onChange={onChange} />
      </Chart>,
    );
    zoomX(0.18, 0.62);
    expect(onChange).toHaveBeenCalledExactlyOnceWith({ startIndex: 2, endIndex: 6 });
    zoomX(0.17, 0.63);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('reports a drag once per change of the indexes', () => {
    const onChange = vi.fn();
    const { container } = render(
      <Chart>
        <Brush onChange={onChange} />
      </Chart>,
    );
    fireEvent.mouseDown(startTraveller(container), { clientX: 0 });
    fireEvent.mouseMove(window, { clientX: 76 });
    expect(onChange).toHaveBeenCalledTimes(1);
    fireEvent.mouseMove(window, { clientX: 77 });
    expect(onChange).toHaveBeenCalledTimes(1);
    fireEvent.mouseMove(window, { clientX: 150 });
    fireEvent.mouseUp(window);
    expect(onChange.mock.calls).toEqual([[{ startIndex: 2, endIndex: 10 }], [{ startIndex: 4, endIndex: 10 }]]);
  });

  it('reports changes in a chart with the same syncId, once in each chart', () => {
    const onChange = vi.fn();
    const onOtherChange = vi.fn();
    const { container } = render(
      <>
        <Chart syncId="brush-on-change" name="first">
          <Brush onChange={onChange} />
        </Chart>
        <Chart syncId="brush-on-change" name="second">
          <Brush onChange={onOtherChange} />
        </Chart>
      </>,
    );
    fireEvent.mouseDown(startTraveller(container), { clientX: 0 });
    fireEvent.mouseMove(window, { clientX: 76 });
    fireEvent.mouseUp(window);
    expect(onChange).toHaveBeenCalledExactlyOnceWith({ startIndex: 2, endIndex: 10 });
    expect(onOtherChange).toHaveBeenCalledExactlyOnceWith({ startIndex: 2, endIndex: 10 });

    zoomX(0.3, 0.7, 'second');
    expect(onChange).toHaveBeenCalledTimes(2);
    expect(onChange).toHaveBeenLastCalledWith({ startIndex: 3, endIndex: 7 });
    expect(onOtherChange).toHaveBeenCalledTimes(2);
  });

  it('does not move the viewport when the app passes the reported indexes back', () => {
    const onChange = vi.fn();
    function Controlled() {
      const [indexes, setIndexes] = useState<Indexes>({ startIndex: 0, endIndex: 10 });
      return (
        // the data is a new array in every render, like data written inline
        <Chart data={evenData.map(point => ({ ...point }))}>
          <Brush
            {...indexes}
            onChange={next => {
              onChange(next);
              setIndexes(next);
            }}
          />
        </Chart>
      );
    }
    render(<Controlled />);
    zoomX(0.18, 0.62);
    expect(onChange).toHaveBeenCalledExactlyOnceWith({ startIndex: 2, endIndex: 6 });
    expect(viewport().x).toEqual({ start: 0.18, end: 0.62 });
  });

  it('keeps the selected end when the app passes back only the start index', () => {
    const onChange = vi.fn();
    function ControlledStart() {
      const [start, setStart] = useState(0);
      return (
        <Chart>
          <Brush
            startIndex={start}
            gap={2}
            onChange={next => {
              onChange(next);
              setStart(next.startIndex);
            }}
          />
        </Chart>
      );
    }
    const { getAllByRole } = render(<ControlledStart />);
    const [left, right] = getAllByRole('slider');
    assertNotNull(left);
    assertNotNull(right);
    fireEvent.keyDown(right, { key: 'ArrowLeft' });
    fireEvent.keyDown(left, { key: 'ArrowRight' });
    expect(onChange).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 8 });
    expect(right).toHaveAttribute('aria-valuenow', '8');
    expect(viewport().x).toEqual({ start: 0.2, end: 0.8 });
  });

  it('moves an end on the last data point to the new last one when data is added', () => {
    const onChange = vi.fn();
    const chart = (data: ReadonlyArray<Point>) => (
      <Chart data={data}>
        <Brush onChange={onChange} />
      </Chart>
    );
    const { rerender } = render(chart(evenData.slice(0, 6)));
    zoomX(0.4, 1);
    expect(onChange).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 5 });
    onChange.mockClear();
    rerender(chart(evenData));
    expect(onChange).toHaveBeenCalledExactlyOnceWith({ startIndex: 2, endIndex: 10 });
  });

  it('keeps an end before the last data point when data is added', () => {
    const onChange = vi.fn();
    const chart = (data: ReadonlyArray<Point>) => (
      <Chart data={data}>
        <Brush onChange={onChange} />
      </Chart>
    );
    const { rerender } = render(chart(evenData.slice(0, 6)));
    zoomX(0.4, 0.8);
    expect(onChange).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 4 });
    onChange.mockClear();
    rerender(chart(evenData));
    // Points 2 to 4 of 11
    expect(viewport().x.start).toBeCloseTo(0.2);
    expect(viewport().x.end).toBeCloseTo(0.4);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('shows the data up to the last point when startIndex moves past the kept end', () => {
    const chart = (data: ReadonlyArray<Point>, startIndex: number) => (
      <Chart data={data}>
        <Brush startIndex={startIndex} />
      </Chart>
    );
    const { rerender } = render(chart(evenData.slice(0, 6), 1));
    zoomX(0.2, 0.6);
    rerender(chart(evenData, 6));
    expect(viewport().x.start).toBeCloseTo(0.6);
    expect(viewport().x.end).toBe(1);
  });

  it('is not called when data is added and the props ask for the same indexes', () => {
    const onChange = vi.fn();
    const chart = (data: ReadonlyArray<Point>) => (
      <Chart data={data}>
        <Brush startIndex={1} endIndex={3} onChange={onChange} />
      </Chart>
    );
    const { rerender } = render(chart(evenData.slice(0, 6)));
    rerender(chart(evenData));
    expect(viewport().x.start).toBeCloseTo(0.1);
    expect(viewport().x.end).toBeCloseTo(0.3);
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('startIndex and endIndex on a number axis', () => {
  describe.each([false, true])('when reversed is %s', reversed => {
    it('show the data points along x, and keep reporting them while zooming', () => {
      const onChange = vi.fn();
      render(
        <LineChart width={400} height={300} data={unevenData}>
          <XAxis type="number" dataKey="x" domain={[0, 100]} reversed={reversed} />
          <Line dataKey="uv" isAnimationActive={false} />
          <Brush startIndex={1} endIndex={3} onChange={onChange} />
          <Probe />
        </LineChart>,
      );
      expect(viewport().x.start).toBeCloseTo(0.1);
      expect(viewport().x.end).toBeCloseTo(0.3);
      expect(onChange).not.toHaveBeenCalled();

      zoomX(0.15, 0.35);
      expect(viewport().x).toEqual({ start: 0.15, end: 0.35 });
      expect(onChange).toHaveBeenCalledExactlyOnceWith({ startIndex: 2, endIndex: 3 });
    });

    it('show the data points along y in the vertical layout', () => {
      render(
        <BarChart layout="vertical" width={400} height={300} data={unevenData}>
          <XAxis type="number" />
          <YAxis type="number" dataKey="x" domain={[0, 100]} reversed={reversed} />
          <Bar dataKey="uv" isAnimationActive={false} />
          <Brush startIndex={1} endIndex={3} />
          <Probe />
        </BarChart>,
      );
      expect(viewport().y.start).toBeCloseTo(0.1);
      expect(viewport().y.end).toBeCloseTo(0.3);
      expect(viewport().x).toEqual({ start: 0, end: 1 });
    });
  });

  it('show the right end of the axis when the data descends', () => {
    render(
      <LineChart width={400} height={300} data={[...unevenData].reverse()}>
        <XAxis type="number" dataKey="x" domain={[0, 100]} />
        <Line dataKey="uv" isAnimationActive={false} />
        <Brush startIndex={0} endIndex={2} />
        <Probe />
      </LineChart>,
    );
    expect(viewport().x.start).toBeCloseTo(0.2);
    expect(viewport().x.end).toBe(1);
  });
});

// https://github.com/recharts/recharts/issues/4635
describe('number of selected data points when the whole Brush window is dragged', () => {
  const months: ReadonlyArray<{ name: string; uv: number }> = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ].map((name, index) => ({ name, uv: index + 1 }));
  const chartWidth = 610;

  function drag(element: Element | null | undefined, distance: number, steps: number) {
    assertNotNull(element);
    fireEvent.mouseDown(element, { clientX: 0 });
    for (let step = 1; step <= steps; step++) {
      fireEvent.mouseMove(window, { clientX: (distance * step) / steps });
    }
    fireEvent.mouseUp(window);
  }

  // The right traveller is released between two data points, not exactly on one
  it.each([
    { travellerDistance: -45, selected: ['Jan', 'Nov'], selectedAtTheEnd: ['Feb', 'Dec'], count: 11 },
    { travellerDistance: -426, selected: ['Jan', 'Apr'], selectedAtTheEnd: ['Sep', 'Dec'], count: 4 },
  ])(
    'selects $count points at the end of the chart, and the original ones after dragging back',
    ({ travellerDistance, selected, selectedAtTheEnd, count }) => {
      const onChange = vi.fn();
      const { container } = render(
        <LineChart width={chartWidth} height={300} data={months} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <Brush onChange={onChange} />
          <Probe />
        </LineChart>,
      );
      const selections = () =>
        onChange.mock.calls.map(([{ startIndex, endIndex }]) => ({
          names: [months[startIndex]?.name, months[endIndex]?.name],
          count: endIndex - startIndex + 1,
        }));

      drag(container.querySelectorAll('.recharts-brush-traveller')[1], travellerDistance, 1);
      expect(selections()).toEqual([{ names: selected, count }]);
      const widthBefore = viewport().x.end - viewport().x.start;

      onChange.mockClear();
      drag(container.querySelector('.recharts-brush-slide'), chartWidth, 61);

      expect(selections().at(-1)).toEqual({ names: selectedAtTheEnd, count });
      expect(viewport().x.end - viewport().x.start).toBeCloseTo(widthBefore);
      // While the window moves smoothly between data points it can have one point less inside, but never more.
      const counts = selections().map(selection => selection.count);
      expect(Math.max(...counts)).toBe(count);
      expect(Math.min(...counts)).toBeGreaterThanOrEqual(count - 1);

      drag(container.querySelector('.recharts-brush-slide'), -chartWidth, 61);
      expect(selections().at(-1)).toEqual({ names: selected, count });
    },
  );
});
