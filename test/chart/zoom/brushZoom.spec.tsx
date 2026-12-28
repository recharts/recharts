import * as React from 'react';
import { ReactNode, useState } from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { scaleBand, scaleLinear, scalePoint } from 'victory-vendor/d3-scale';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Brush,
  Line,
  LineChart,
  useZoom,
  XAxis,
  YAxis,
  ZoomAndPan,
} from '../../../src';
import type { CustomScaleDefinition, UseZoomResult } from '../../../src';
import type { BrushStartEndIndex } from '../../../src/context/brushUpdateContext';
import { useAppStateReader } from '../../../src/state/hooks';
import type { RechartsRootState } from '../../../src/state/store';
import { assertNotNull } from '../../helper/assertNotNull';
import { mockChartScale } from '../../helper/mockChartScale';
import { selectAxisDomain } from '../../../src/state/selectors/axisSelectors';
import { selectVisibleDataIndexes } from '../../../src/state/selectors/visibleDataSelectors';

const data = Array.from({ length: 11 }, (_, i) => ({ name: `#${i}`, uv: 100 + i * 10 }));

/*
 * The chart is 400 px wide with the default margin of 5 px and no y axis, so the Brush starts at x = 5
 * and is 390 px wide. Its travellers are 10 px wide, so they move along a 380 px rail from x = 5.
 */
const RAIL_START = 5;
const RAIL_LENGTH = 380;
const TRAVELLER_WIDTH = 10;

let zoomApi: UseZoomResult, readState: () => RechartsRootState | undefined;

function Probe(): null {
  zoomApi = useZoom();
  readState = useAppStateReader();
  return null;
}

function ZoomedChart({
  children,
  zoom = <ZoomAndPan />,
  brush = <Brush dataKey="name" travellerWidth={TRAVELLER_WIDTH} />,
  reversed,
  syncId,
  width = 400,
}: {
  children?: ReactNode;
  zoom?: ReactNode;
  brush?: ReactNode;
  reversed?: boolean;
  syncId?: string;
  width?: number;
}) {
  return (
    <LineChart width={width} height={300} data={data} syncId={syncId}>
      <XAxis dataKey="name" reversed={reversed} />
      <YAxis hide />
      <Line dataKey="uv" isAnimationActive={false} />
      {zoom}
      {brush}
      <Probe />
      {children}
    </LineChart>
  );
}

function travellers(container: Element): [Element, Element] {
  const [start, end] = Array.from(container.querySelectorAll('.recharts-brush-traveller'));
  assertNotNull(start);
  assertNotNull(end);
  return [start, end];
}

/** The left edge of each traveller, from the rectangle the default traveller draws. */
function travellerXs(container: Element): [number, number] {
  const [start, end] = travellers(container);
  return [Number(start.querySelector('rect')?.getAttribute('x')), Number(end.querySelector('rect')?.getAttribute('x'))];
}

function slide(container: Element): Element {
  const element = container.querySelector('.recharts-brush-slide');
  assertNotNull(element);
  return element;
}

function drag(element: Element, fromX: number, toX: number) {
  fireEvent.mouseDown(element, { clientX: fromX });
  fireEvent.mouseMove(window, { clientX: toX });
  fireEvent.mouseUp(window, { clientX: toX });
}

function visibleDataIndexes() {
  const state = readState();
  return state == null ? undefined : selectVisibleDataIndexes(state);
}

function yAxisDomain() {
  const state = readState();
  return state == null ? undefined : selectAxisDomain(state, 'yAxis', 0, false);
}

function setViewport(x: { start: number; end: number }) {
  act(() => {
    zoomApi.setViewport({ x });
  });
}

describe('Brush in a chart with ZoomAndPan', () => {
  it('starts with the travellers at both ends of the Brush', () => {
    const { container } = render(<ZoomedChart />);

    expect(travellerXs(container)).toEqual([RAIL_START, RAIL_START + RAIL_LENGTH]);
  });

  it('follows the viewport, moving smoothly between data points', () => {
    const { container } = render(<ZoomedChart />);

    setViewport({ start: 0.25, end: 0.625 });

    const [startX, endX] = travellerXs(container);
    expect(startX).toBeCloseTo(RAIL_START + 0.25 * RAIL_LENGTH);
    expect(endX).toBeCloseTo(RAIL_START + 0.625 * RAIL_LENGTH);
  });

  it('keeps the value axis at the domain of all the data', () => {
    render(<ZoomedChart brush={<Brush startIndex={2} endIndex={5} />} />);

    setViewport({ start: 0.2, end: 0.5 });

    expect(yAxisDomain()).toEqual([0, 200]);
  });

  it('shows all the data in the panorama however far the chart is zoomed', () => {
    const { container } = render(
      <ZoomedChart
        brush={
          <Brush travellerWidth={TRAVELLER_WIDTH}>
            <LineChart>
              <Line dataKey="uv" isAnimationActive={false} dot />
            </LineChart>
          </Brush>
        }
      />,
    );
    const panoramaDots = () =>
      Array.from(container.querySelectorAll('.recharts-brush .recharts-line-dot')).map(dot =>
        Number(dot.getAttribute('cx')),
      );
    const before = panoramaDots();
    expect(before).toHaveLength(data.length);

    setViewport({ start: 0.3, end: 0.4 });

    expect(panoramaDots()).toEqual(before);
  });

  it('pans the viewport when the slide is dragged, keeping its width', () => {
    const { container } = render(<ZoomedChart />);
    setViewport({ start: 0.2, end: 0.4 });

    drag(slide(container), 150, 150 + 0.1 * RAIL_LENGTH);

    expect(zoomApi.viewport.x.start).toBeCloseTo(0.3);
    expect(zoomApi.viewport.x.end).toBeCloseTo(0.5);
  });

  it('stops panning at the end of the axis', () => {
    const { container } = render(<ZoomedChart />);
    setViewport({ start: 0.6, end: 0.8 });

    drag(slide(container), 300, 600);

    expect(zoomApi.viewport.x.start).toBeCloseTo(0.8);
    expect(zoomApi.viewport.x.end).toBeCloseTo(1);
  });

  it('zooms by dragging a traveller, and leaves the other edge where it is', () => {
    const { container } = render(<ZoomedChart />);

    drag(travellers(container)[0], RAIL_START, RAIL_START + 0.25 * RAIL_LENGTH);

    expect(zoomApi.viewport.x.start).toBeCloseTo(0.25);
    expect(zoomApi.viewport.x.end).toBeCloseTo(1);

    drag(travellers(container)[1], 0, -0.25 * RAIL_LENGTH);

    expect(zoomApi.viewport.x.start).toBeCloseTo(0.25);
    expect(zoomApi.viewport.x.end).toBeCloseTo(0.75);
  });

  it('measures a drag from where it started, so moving back and forth does not drift', () => {
    const { container } = render(<ZoomedChart />);
    const [startTraveller] = travellers(container);

    fireEvent.mouseDown(startTraveller, { clientX: 10 });
    fireEvent.mouseMove(window, { clientX: 200 });
    fireEvent.mouseMove(window, { clientX: 57 });
    fireEvent.mouseMove(window, { clientX: 10 + 0.1 * RAIL_LENGTH });
    fireEvent.mouseUp(window);

    expect(zoomApi.viewport.x.start).toBeCloseTo(0.1);
    expect(zoomApi.viewport.x.end).toBeCloseTo(1);
  });

  it('stops a traveller at maxZoom of ZoomAndPan while the other one stays', () => {
    const { container } = render(<ZoomedChart zoom={<ZoomAndPan maxZoom={4} />} />);

    drag(travellers(container)[1], 0, -RAIL_LENGTH);

    expect(zoomApi.viewport.x.start).toBeCloseTo(0);
    expect(zoomApi.viewport.x.end).toBeCloseTo(0.25);
  });

  it('keeps following the zoom control that mounted last when the settings of another one change', () => {
    const chart = (firstMaxZoom: number) => (
      <ZoomedChart
        zoom={
          <>
            <ZoomAndPan maxZoom={firstMaxZoom} />
            <ZoomAndPan maxZoom={2} />
          </>
        }
      />
    );
    const { container, rerender } = render(chart(4));

    rerender(chart(5));
    drag(travellers(container)[1], 385, 5);

    expect(zoomApi.viewport.x).toEqual({ start: 0, end: 0.5 });
  });

  it('follows the remaining zoom control when the one that mounted last unmounts', () => {
    const chart = (showLast: boolean) => (
      <ZoomedChart
        zoom={
          <>
            <ZoomAndPan maxZoom={4} />
            {showLast && <ZoomAndPan maxZoom={2} />}
          </>
        }
      />
    );
    const { container, rerender } = render(chart(true));

    rerender(chart(false));
    drag(travellers(container)[1], 385, 5);

    expect(zoomApi.viewport.x).toEqual({ start: 0, end: 0.25 });
  });

  it('keeps a viewport that is already zoomed in deeper than maxZoom', () => {
    let deepZoomApi: UseZoomResult | undefined;
    function DeepProbe(): null {
      deepZoomApi = useZoom({ maxZoom: 100 });
      return null;
    }
    const { container } = render(
      <ZoomedChart zoom={<ZoomAndPan maxZoom={25} />}>
        <DeepProbe />
      </ZoomedChart>,
    );
    act(() => {
      deepZoomApi?.setViewport({ x: { start: 0.4, end: 0.41 } });
    });
    const [start] = travellers(container);

    fireEvent.mouseDown(start, { clientX: 100 });
    fireEvent.mouseMove(window, { clientX: 100 });
    expect(zoomApi.viewport.x.start).toBeCloseTo(0.4);
    expect(zoomApi.viewport.x.end).toBeCloseTo(0.41);

    fireEvent.mouseMove(window, { clientX: 100 + 0.1 * RAIL_LENGTH });
    expect(zoomApi.viewport.x.start).toBeCloseTo(0.4);
    expect(zoomApi.viewport.x.end).toBeCloseTo(0.41);

    fireEvent.mouseMove(window, { clientX: 100 - 0.1 * RAIL_LENGTH });
    fireEvent.mouseUp(window);
    expect(zoomApi.viewport.x.start).toBeCloseTo(0.3);
    expect(zoomApi.viewport.x.end).toBeCloseTo(0.41);
  });

  it('does not let the travellers pass each other', () => {
    const { container } = render(<ZoomedChart zoom={<ZoomAndPan maxZoom={1000} />} />);
    setViewport({ start: 0.4, end: 0.6 });

    drag(travellers(container)[0], 0, RAIL_LENGTH);

    expect(zoomApi.viewport.x.start).toBeCloseTo(0.6, 2);
    expect(zoomApi.viewport.x.end).toBeCloseTo(0.6);
    const [startX, endX] = travellerXs(container);
    expect(startX).toBeLessThanOrEqual(endX);
  });

  it('pans with a touch drag of the slide', () => {
    const { container } = render(<ZoomedChart />);
    setViewport({ start: 0.2, end: 0.4 });

    fireEvent.touchStart(slide(container), { changedTouches: [{ pageX: 100 }] });
    fireEvent.touchMove(window, { changedTouches: [{ pageX: 100 + 0.1 * RAIL_LENGTH }] });
    fireEvent.touchEnd(window, { changedTouches: [{ pageX: 100 + 0.1 * RAIL_LENGTH }] });

    expect(zoomApi.viewport.x.start).toBeCloseTo(0.3);
    expect(zoomApi.viewport.x.end).toBeCloseTo(0.5);
  });

  it('ends a touch drag when the touch is cancelled', () => {
    const { container } = render(<ZoomedChart />);
    setViewport({ start: 0.2, end: 0.4 });

    fireEvent.touchStart(slide(container), { changedTouches: [{ pageX: 100 }] });
    fireEvent.touchCancel(window, { changedTouches: [{ pageX: 100 }] });
    fireEvent.touchMove(window, { changedTouches: [{ pageX: 100 + 0.1 * RAIL_LENGTH }] });

    expect(zoomApi.viewport.x).toEqual({ start: 0.2, end: 0.4 });
    expect(container.querySelectorAll('.recharts-brush-texts')).toHaveLength(0);
  });

  it('leaves the other edge exactly where it is when a traveller is dragged onto it', () => {
    const { container } = render(<ZoomedChart zoom={<ZoomAndPan maxZoom={4} />} />);
    setViewport({ start: 0.3, end: 0.6 });

    drag(travellers(container)[0], 0, RAIL_LENGTH);
    expect(zoomApi.viewport.x.end).toBe(0.6);
    expect(zoomApi.viewport.x.start).toBeCloseTo(0.35);

    drag(travellers(container)[0], 0, -0.05 * RAIL_LENGTH);
    expect(zoomApi.viewport.x.end).toBe(0.6);
  });

  it('shows the edge labels while the pointer is over the slide', () => {
    const { container } = render(<ZoomedChart />);

    fireEvent.mouseEnter(slide(container));
    expect(container.querySelectorAll('.recharts-brush-texts')).toHaveLength(1);

    fireEvent.mouseLeave(slide(container));
    expect(container.querySelectorAll('.recharts-brush-texts')).toHaveLength(0);
  });

  it('renders nothing when the chart has no data', () => {
    const { container } = render(
      <LineChart width={400} height={300} data={[]}>
        <XAxis dataKey="name" />
        <ZoomAndPan />
        <Brush dataKey="name" />
      </LineChart>,
    );

    expect(container.querySelectorAll('.recharts-brush')).toHaveLength(0);
  });

  it('shows the edge labels while dragging', () => {
    const { container } = render(<ZoomedChart />);
    setViewport({ start: 0.2, end: 0.5 });

    fireEvent.mouseDown(slide(container), { clientX: 100 });

    const texts = Array.from(container.querySelectorAll('.recharts-brush-texts text')).map(text => text.textContent);
    expect(texts).toEqual(['#2', '#5']);

    fireEvent.mouseUp(window);
    expect(container.querySelectorAll('.recharts-brush-texts')).toHaveLength(0);
  });

  describe('keyboard and ARIA', () => {
    it('reports the first and the last visible data index as the slider values', () => {
      const { container } = render(<ZoomedChart />);
      setViewport({ start: 0.3, end: 0.72 });

      const [start, end] = travellers(container);
      expect(start.getAttribute('role')).toBe('slider');
      expect(start.getAttribute('aria-valuemin')).toBe('0');
      expect(start.getAttribute('aria-valuemax')).toBe(String(data.length - 1));
      expect(start.getAttribute('aria-valuenow')).toBe('3');
      expect(start.getAttribute('aria-valuetext')).toBe('#3');
      expect(end.getAttribute('aria-valuenow')).toBe('7');
      expect(end.getAttribute('aria-valuetext')).toBe('#7');
    });

    it('moves a traveller by one data point per arrow key', () => {
      const { container } = render(<ZoomedChart />);
      const [start, end] = travellers(container);

      fireEvent.keyDown(start, { key: 'ArrowRight' });
      fireEvent.keyDown(start, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.2);
      expect(start.getAttribute('aria-valuenow')).toBe('2');

      fireEvent.keyDown(start, { key: 'ArrowLeft' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.1);

      fireEvent.keyDown(end, { key: 'ArrowLeft' });
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.9);
      expect(end.getAttribute('aria-valuenow')).toBe('9');
    });

    it('does not move past the ends of the axis', () => {
      const { container } = render(<ZoomedChart />);
      const [start, end] = travellers(container);

      fireEvent.keyDown(start, { key: 'ArrowLeft' });
      fireEvent.keyDown(end, { key: 'ArrowRight' });

      expect(zoomApi.viewport.x).toEqual({ start: 0, end: 1 });
    });
  });

  describe('data on the graphical items', () => {
    const seriesA = [1, 3, 8].map(x => ({ x, y: x * 2 }));
    const seriesB = [2, 3, 10].map(x => ({ x, y: x + 1 }));

    function dotXs(container: Element): number[] {
      return Array.from(container.querySelectorAll('.recharts-line-dot'), dot => Number(dot.getAttribute('cx')));
    }

    const categories = ['A', 'B', 'C', 'D'].map((x, i) => ({ x, y: i + 1 }));

    function scaledChart(scale: CustomScaleDefinition<string>, reversed: boolean, brush: ReactNode) {
      return (
        <LineChart width={400} height={300}>
          <XAxis dataKey="x" scale={scale} reversed={reversed} allowDuplicatedCategory={false} />
          <Line data={categories} dataKey="y" isAnimationActive={false} />
          <ZoomAndPan />
          {brush}
          <Probe />
        </LineChart>
      );
    }

    it.each([false, true])('uses the plotted positions of a padded point scale, reversed=%s', reversed => {
      const onChange = vi.fn();
      const scale = scalePoint<string>().padding(0.5);
      const { container } = render(
        scaledChart(scale, reversed, <Brush onChange={onChange} alwaysShowText travellerWidth={TRAVELLER_WIDTH} />),
      );

      const handle = reversed ? 1 : 0;
      const start = travellers(container)[handle];
      expect(dotXs(container)[1]).toBeCloseTo(reversed ? 248.75 : 151.25);
      setViewport({ start: 0.35, end: 1 });
      expect(dotXs(container)).toContainEqual(expect.closeTo(reversed ? 380 : 20));
      expect(start).toHaveAttribute('aria-valuenow', '1');
      expect(start).toHaveAttribute('aria-valuetext', 'B');
      expect(container.querySelectorAll('.recharts-brush-texts text')[handle]).toHaveTextContent('B');
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 1, endIndex: 3 });
      fireEvent.keyDown(start, { key: reversed ? 'ArrowLeft' : 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.375);
      expect(travellerXs(container)[handle]).toBeCloseTo(RAIL_START + (reversed ? 0.625 : 0.375) * RAIL_LENGTH);
      fireEvent.keyDown(start, { key: reversed ? 'ArrowLeft' : 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.625);
      expect(start).toHaveAttribute('aria-valuetext', 'C');
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 3 });
    });

    it.each([false, true])(
      'keeps all padded points selected when both handles move inside the margins, reversed=%s',
      reversed => {
        const onChange = vi.fn();
        const onDragEnd = vi.fn();
        const scale = scalePoint<string>().padding(0.5);
        const { container } = render(
          scaledChart(
            scale,
            reversed,
            <Brush travellerWidth={TRAVELLER_WIDTH} onChange={onChange} onDragEnd={onDragEnd} />,
          ),
        );
        const [left, right] = travellers(container);
        drag(left, 5, 43);
        drag(right, 385, 347);
        expect(zoomApi.viewport.x).toEqual({ start: 0.1, end: 0.9 });
        expect(dotXs(container).filter(x => x >= 5 && x <= 395)).toHaveLength(4);
        expect(onChange).not.toHaveBeenCalled();
        expect(onDragEnd).toHaveBeenCalledTimes(2);
        expect(onDragEnd).toHaveBeenLastCalledWith({ startIndex: 0, endIndex: 3 });
      },
    );

    it.each([false, true])('places controlled endpoints on an asymmetric padded point scale, reversed=%s', reversed => {
      const aligned = scalePoint<string>().padding(0.5).align(0);
      const padded = scalePoint<string>().padding(1);
      const { container, rerender } = render(scaledChart(aligned, reversed, <Brush startIndex={1} endIndex={2} />));
      expect(zoomApi.viewport.x).toEqual(reversed ? { start: 0.5, end: 0.75 } : { start: 0.25, end: 0.5 });
      expect(dotXs(container)).toContainEqual(expect.closeTo(5));
      expect(dotXs(container)).toContainEqual(expect.closeTo(395));
      for (const index of [0, 3]) {
        rerender(scaledChart(padded, reversed, <Brush startIndex={index} endIndex={index} />));
        expect(dotXs(container).filter(x => x >= 5 && x <= 395)).toHaveLength(1);
        expect(travellers(container)[0]).toHaveAttribute('aria-valuetext', categories[index].x);
      }
    });

    it.each([false, true])('uses both edges of padded bands, reversed=%s', reversed => {
      const onChange = vi.fn();
      const scale = scaleBand<string>().paddingInner(0.2).paddingOuter(0.5);
      const { container } = render(scaledChart(scale, reversed, <Brush onChange={onChange} />));

      const start = travellers(container)[reversed ? 1 : 0];
      expect(dotXs(container)[1]).toBeCloseTo(reversed ? 240.625 : 159.375);
      // B ends at 2.3/4.8, before the gap, and C starts at 2.5/4.8.
      setViewport({ start: 0.47, end: 1 });
      expect(start).toHaveAttribute('aria-valuetext', 'B');
      setViewport({ start: 0.49, end: 1 });
      expect(start).toHaveAttribute('aria-valuetext', 'C');
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 3 });
      fireEvent.keyDown(start, { key: reversed ? 'ArrowLeft' : 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(2.5 / 4.8);
    });

    it('places a category on a linear scale at the plotted value, including after zooming', () => {
      const { container } = render(
        <LineChart width={400} height={300}>
          <XAxis type="category" dataKey="x" scale="linear" allowDuplicatedCategory={false} />
          <Line data={seriesA} dataKey="y" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush startIndex={1} endIndex={2} travellerWidth={TRAVELLER_WIDTH} />
          <Probe />
        </LineChart>,
      );

      expect(zoomApi.viewport.x.start).toBeCloseTo(2 / 7);
      expect(travellerXs(container)[0]).toBeCloseTo(RAIL_START + (2 / 7) * RAIL_LENGTH);
      expect(travellers(container)[0]).toHaveAttribute('aria-valuetext', '3');
      expect(dotXs(container)).toContainEqual(expect.closeTo(5));
      expect(dotXs(container)).toContainEqual(expect.closeTo(395));
      fireEvent.keyDown(travellers(container)[0], { key: 'ArrowLeft' });
      expect(dotXs(container)).toEqual([5, expect.closeTo(5 + (2 / 7) * 390), 395]);
    });

    it.each([false, true])('orders steps from both series along a linear category scale, reversed=%s', reversed => {
      const onChange = vi.fn();
      const chart = (startIndex?: number, scale: 'auto' | 'linear' = 'linear') => (
        <LineChart width={400} height={300}>
          <XAxis dataKey="x" type="category" scale={scale} allowDuplicatedCategory={false} reversed={reversed} />
          <Line data={seriesA} dataKey="y" isAnimationActive={false} />
          <Line data={seriesB} dataKey="y" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush startIndex={startIndex} endIndex={4} onChange={onChange} />
          <Probe />
        </LineChart>
      );
      const { container, rerender } = render(chart());
      const start = travellers(container)[reversed ? 1 : 0];
      const key = reversed ? 'ArrowLeft' : 'ArrowRight';
      fireEvent.keyDown(start, { key });
      expect(zoomApi.viewport.x.start).toBeCloseTo(1 / 9);
      expect(dotXs(container)).toContainEqual(expect.closeTo(reversed ? 395 : 5));
      expect(dotXs(container)).toContainEqual(expect.closeTo(reversed ? 346.25 : 53.75));
      expect(start).toHaveAttribute('aria-valuetext', '2');
      expect(start).toHaveAttribute('aria-valuenow', '1');
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 1, endIndex: 4 });
      fireEvent.keyDown(start, { key });
      expect(zoomApi.viewport.x.start).toBeCloseTo(2 / 9);
      expect(start).toHaveAttribute('aria-valuetext', '3');
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 4 });

      // Controlled indexes use the same order, even though 2 comes after 8 in the input.
      for (const [index, value] of [
        [3, 8],
        [1, 2],
        [2, 3],
      ] as const) {
        rerender(chart(index));
        expect(zoomApi.viewport.x.start).toBeCloseTo((value - 1) / 9);
        expect(start).toHaveAttribute('aria-valuetext', String(value));
        expect(visibleDataIndexes()).toEqual({ startIndex: index, endIndex: 4 });
      }
      rerender(chart(2, 'auto'));
      expect(start).toHaveAttribute('aria-valuetext', '8');
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.5);
      rerender(chart(2));
      expect(start).toHaveAttribute('aria-valuetext', '3');
      expect(zoomApi.viewport.x.start).toBeCloseTo(2 / 9);
      expect(onChange).toHaveBeenCalledTimes(2);
    });

    it('uses the same continuous positions for an Area on a reversed named axis', () => {
      const { container } = render(
        <AreaChart width={400} height={300}>
          <XAxis xAxisId="days" dataKey="x" scale="linear" allowDuplicatedCategory={false} reversed />
          <Area xAxisId="days" data={seriesA} dataKey="y" isAnimationActive={false} dot />
          <ZoomAndPan xAxisId="days" />
          <Brush />
          <Probe />
        </AreaChart>,
      );
      fireEvent.keyDown(travellers(container)[1], { key: 'ArrowLeft' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(2 / 7);
      expect(travellers(container)[1]).toHaveAttribute('aria-valuetext', '3');
      const xs = Array.from(container.querySelectorAll('.recharts-area-dot'), dot => Number(dot.getAttribute('cx')));
      expect(xs).toContainEqual(expect.closeTo(395));
      expect(xs).toContainEqual(expect.closeTo(5));
    });

    it.each([
      ['point', 1 / 2],
      ['band', 1 / 3],
    ] as const)('keeps ordinal steps on a %s scale', (scale, fraction) => {
      const { container } = render(
        <LineChart width={400} height={300}>
          <XAxis dataKey="x" scale={scale} />
          <Line data={seriesA} dataKey="y" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush />
          <Probe />
        </LineChart>,
      );
      expect(dotXs(container)[1]).toBeCloseTo(200);
      fireEvent.keyDown(travellers(container)[0], { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(fraction);
      expect(travellers(container)[0]).toHaveAttribute('aria-valuetext', '3');
    });

    it('steps through distinct values in numeric order, at their positions on the axis', () => {
      const onChange = vi.fn();
      const onDragEnd = vi.fn();
      const { container } = render(
        <LineChart width={400} height={300}>
          <XAxis dataKey="x" type="number" domain={['dataMin', 'dataMax']} />
          <Line data={seriesA} dataKey="y" isAnimationActive={false} />
          <Line data={seriesB} dataKey="y" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush travellerWidth={TRAVELLER_WIDTH} onChange={onChange} onDragEnd={onDragEnd} />
          <Probe />
        </LineChart>,
      );

      const [start, end] = travellers(container);
      expect(start).toHaveAttribute('aria-valuemax', '4');
      expect(start).toHaveAttribute('aria-valuetext', '1');
      expect(end).toHaveAttribute('aria-valuenow', '4');
      expect(end).toHaveAttribute('aria-valuetext', '10');
      expect(onChange).not.toHaveBeenCalled();

      fireEvent.keyDown(start, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(1 / 9);
      expect(start).toHaveAttribute('aria-valuenow', '1');
      expect(start).toHaveAttribute('aria-valuetext', '2');
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 1, endIndex: 4 });

      drag(end, RAIL_LENGTH, RAIL_LENGTH / 2);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.5);
      expect(end).toHaveAttribute('aria-valuenow', '2');
      expect(end).toHaveAttribute('aria-valuetext', '3');
      expect(onDragEnd).toHaveBeenCalledWith({ startIndex: 1, endIndex: 2 });
    });

    it('uses the categories of the axis for the indexes, labels and keyboard', () => {
      const { container } = render(
        <LineChart width={400} height={300}>
          <XAxis dataKey="x" allowDuplicatedCategory={false} />
          <Line data={seriesA} dataKey="y" isAnimationActive={false} />
          <Line data={seriesB} dataKey="y" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush startIndex={1} endIndex={3} alwaysShowText tickFormatter={value => `x=${value}`} />
          <Probe />
        </LineChart>,
      );

      // The categories are 1, 3, 8, 2, 10 in the order they first appear.
      const [start, end] = travellers(container);
      expect(zoomApi.viewport.x).toEqual({ start: 0.25, end: 0.75 });
      expect(start).toHaveAttribute('aria-valuemax', '4');
      expect(start).toHaveAttribute('aria-valuetext', '3');
      expect(end).toHaveAttribute('aria-valuetext', '2');
      expect(Array.from(container.querySelectorAll('.recharts-brush-texts text'), text => text.textContent)).toEqual([
        'x=3',
        'x=2',
      ]);

      fireEvent.keyDown(start, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.5);
      expect(start).toHaveAttribute('aria-valuenow', '2');
      expect(start).toHaveAttribute('aria-valuetext', '8');
    });

    it('counts equal dates from different series as one category and keeps the first Date for formatting', () => {
      const day = (n: number) => new Date(Date.UTC(2026, 0, n));
      const a = [1, 2, 3].map(n => ({ date: day(n), y: n }));
      const b = [2, 4].map(n => ({ date: day(n), y: n + 2 }));
      const onDragEnd = vi.fn();
      const formatDay = vi.fn((date: Date) => date.getUTCDate());
      const { container } = render(
        <LineChart width={400} height={300}>
          <XAxis dataKey="date" allowDuplicatedCategory={false} />
          <Line data={a} dataKey="y" isAnimationActive={false} />
          <Line data={b} dataKey="y" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush travellerWidth={TRAVELLER_WIDTH} alwaysShowText tickFormatter={formatDay} onDragEnd={onDragEnd} />
          <Probe />
        </LineChart>,
      );

      const [start] = travellers(container);
      expect(start).toHaveAttribute('aria-valuemax', '3');
      fireEvent.keyDown(start, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(1 / 3);
      expect(formatDay.mock.calls.some(([date]) => date === a[1].date)).toBe(true);

      drag(start, 0, (0.6 - 1 / 3) * RAIL_LENGTH);
      expect(onDragEnd).toHaveBeenCalledWith({ startIndex: 2, endIndex: 3 });
      expect(Array.from(container.querySelectorAll('.recharts-brush-texts text'), text => text.textContent)).toEqual([
        '3',
        '4',
      ]);
    });

    it('skips an unused duplicate tick when both lines plot the same category at the same place', () => {
      const onChange = vi.fn();
      const { container } = render(
        <LineChart width={400} height={300}>
          <XAxis dataKey="x" />
          <Line data={seriesA} dataKey="y" isAnimationActive={false} />
          <Line data={seriesB} dataKey="y" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush travellerWidth={TRAVELLER_WIDTH} onChange={onChange} />
          <Probe />
        </LineChart>,
      );

      // The two 3s use the tick at 83. No point uses the second tick labelled 3 at 317.
      expect(dotXs(container)).toEqual([5, 83, 161, 239, 83, 395]);
      const [start, end] = travellers(container);
      expect(start).toHaveAttribute('aria-valuemax', '4');
      fireEvent.keyDown(end, { key: 'ArrowLeft' });
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.6);
      expect(end).toHaveAttribute('aria-valuetext', '2');
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 0, endIndex: 3 });
      expect(dotXs(container)).toContainEqual(expect.closeTo(395));
    });

    it('keeps the original band widths when a repeated value shares a band on an explicit scale', () => {
      const a = [0, 1, 2].map(x => ({ x, y: x + 1 }));
      const b = [1, 3].map(x => ({ x, y: x + 2 }));
      const { container } = render(
        <LineChart width={400} height={300}>
          <XAxis dataKey="x" scale="band" />
          <Line data={a} dataKey="y" isAnimationActive={false} />
          <Line data={b} dataKey="y" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush />
          <Probe />
        </LineChart>,
      );
      expect(dotXs(container)).toEqual([44, 122, 200, 122, 278]);
      const [start] = travellers(container);
      expect(start).toHaveAttribute('aria-valuemax', '3');
      fireEvent.keyDown(start, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(1 / 5);
      expect(start).toHaveAttribute('aria-valuetext', '1');
    });

    it('round trips the last occupied index without selecting an empty duplicate tick', () => {
      const { container } = render(
        <LineChart width={400} height={300}>
          <XAxis dataKey="x" />
          <Line data={seriesA} dataKey="y" isAnimationActive={false} />
          <Line data={seriesB} dataKey="y" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush startIndex={4} endIndex={4} />
          <Probe />
        </LineChart>,
      );

      expect(visibleDataIndexes()).toEqual({ startIndex: 4, endIndex: 4 });
      expect(travellers(container)[0]).toHaveAttribute('aria-valuetext', '10');
      expect(dotXs(container)).toContainEqual(expect.closeTo(395));
    });

    it('keeps separate steps for repetitions plotted at different ticks in one series', () => {
      const repeated = [1, 3, 8, 2, 3, 10].map(x => ({ x, y: x }));
      const { container } = render(
        <LineChart width={400} height={300} data={[]}>
          <XAxis dataKey="x" />
          <Line data={repeated} dataKey="y" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush startIndex={1} endIndex={4} />
          <Probe />
        </LineChart>,
      );

      const [start, end] = travellers(container);
      expect(zoomApi.viewport.x).toEqual({ start: 0.2, end: 0.8 });
      expect(start).toHaveAttribute('aria-valuemax', '5');
      expect(start).toHaveAttribute('aria-valuetext', '3');
      expect(end).toHaveAttribute('aria-valuetext', '3');
      expect(dotXs(container)).toContainEqual(expect.closeTo(5));
      expect(dotXs(container)).toContainEqual(expect.closeTo(395));
    });

    it('cancels a drag when ZoomAndPan withdraws the steps and can start a fresh drag afterwards', () => {
      const onDragEnd = vi.fn();
      const onChange = vi.fn();
      const chart = (zoom: boolean) => (
        <LineChart width={400} height={300}>
          <XAxis dataKey="x" />
          <Line data={seriesA} dataKey="y" isAnimationActive={false} />
          {zoom && <ZoomAndPan />}
          <Brush startIndex={1} endIndex={2} onDragEnd={onDragEnd} onChange={onChange} />
          <Probe />
        </LineChart>
      );
      const { container, rerender } = render(chart(true));
      const initial = zoomApi.viewport.x;
      expect(initial).toEqual({ start: 0.5, end: 1 });
      fireEvent.mouseEnter(slide(container));
      fireEvent.mouseDown(slide(container), { clientX: 250 });
      rerender(chart(false));
      expect(container.querySelector('.recharts-brush')).toBeNull();
      fireEvent.mouseMove(window, { clientX: 177 });
      fireEvent.mouseUp(window);
      expect(zoomApi.viewport.x).toEqual(initial);
      expect(onDragEnd).not.toHaveBeenCalled();
      expect(onChange).not.toHaveBeenCalled();
      rerender(chart(true));
      expect(container.querySelector('.recharts-brush-texts')).toBeNull();
      drag(slide(container), 250, 177);
      expect(zoomApi.viewport.x.start).toBeLessThan(initial.start);
      expect(onDragEnd).toHaveBeenCalledTimes(1);
    });

    it.each(['steps', 'width'])('does not resume a touch drag after losing and regaining its %s', hidden => {
      const onDragEnd = vi.fn();
      const chart = (shown: boolean) => (
        <LineChart width={400} height={300}>
          <XAxis dataKey="x" />
          <Line data={seriesA} dataKey="y" isAnimationActive={false} />
          {(shown || hidden === 'width') && <ZoomAndPan />}
          <Brush width={shown || hidden === 'steps' ? undefined : 0} onDragEnd={onDragEnd} />
          <Probe />
        </LineChart>
      );
      const { container, rerender } = render(chart(true));
      fireEvent.touchStart(travellers(container)[0], { changedTouches: [{ pageX: 5 }] });
      rerender(chart(false));
      expect(container.querySelector('.recharts-brush')).toBeNull();
      rerender(chart(true));
      expect(travellers(container)).toHaveLength(2);
      fireEvent.touchMove(window, { changedTouches: [{ pageX: 160 }] });
      fireEvent.touchEnd(window, { changedTouches: [{ pageX: 160 }] });
      expect(zoomApi.viewport.x).toEqual({ start: 0, end: 1 });
      expect(onDragEnd).not.toHaveBeenCalled();
    });

    it('keeps an active drag when chart rows still supply the steps', () => {
      const onDragEnd = vi.fn();
      const brush = <Brush onDragEnd={onDragEnd} travellerWidth={TRAVELLER_WIDTH} />;
      const { container, rerender } = render(<ZoomedChart brush={brush} />);
      fireEvent.mouseDown(travellers(container)[0], { clientX: RAIL_START });
      rerender(<ZoomedChart brush={brush} zoom={null} />);
      fireEvent.mouseMove(window, { clientX: RAIL_START + RAIL_LENGTH / 2 });
      fireEvent.mouseUp(window);
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.5);
      expect(onDragEnd).toHaveBeenCalledWith({ startIndex: 5, endIndex: 10 });
    });

    it('uses only the chosen axis, ignoring missing values and data in the panorama', () => {
      const { container } = render(
        <LineChart width={400} height={300}>
          <XAxis dataKey="x" type="number" />
          <XAxis dataKey="x" type="number" xAxisId="second" reversed />
          <Line data={seriesA} dataKey="y" isAnimationActive={false} />
          <Line xAxisId="second" data={[...seriesB, { y: 5 }]} dataKey="y" isAnimationActive={false} />
          <ZoomAndPan xAxisId="second" />
          <Probe />
          <Brush>
            <Line xAxisId="second" data={seriesA} dataKey="y" isAnimationActive={false} />
          </Brush>
        </LineChart>,
      );

      const [start, end] = travellers(container);
      expect(start).toHaveAttribute('aria-valuemax', '2');
      expect(start).toHaveAttribute('aria-valuetext', '10');
      expect(end).toHaveAttribute('aria-valuetext', '2');
      fireEvent.keyDown(start, { key: 'ArrowRight' });
      // The scale extends to 12. The first step lands on 10, the next on 3.
      expect(zoomApi.viewport.x.end).toBeCloseTo(10 / 12);
      expect(start).toHaveAttribute('aria-valuetext', '10');
      fireEvent.keyDown(start, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.end).toBeCloseTo(3 / 12);
      expect(start).toHaveAttribute('aria-valuetext', '3');
    });

    it('keeps chart row indexes and the Brush dataKey when the chart also has data', () => {
      const { container } = render(
        <LineChart width={400} height={300} data={seriesA}>
          <XAxis dataKey="x" type="number" />
          <Line dataKey="y" isAnimationActive={false} />
          <Line data={seriesB} dataKey="y" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush dataKey="y" />
        </LineChart>,
      );

      const [start, end] = travellers(container);
      expect(start).toHaveAttribute('aria-valuemax', '2');
      expect(start).toHaveAttribute('aria-valuetext', '2');
      expect(end).toHaveAttribute('aria-valuetext', '16');
    });
  });

  describe('number axis with unevenly spaced data', () => {
    const unevenData = [0, 1, 2, 3, 100].map(x => ({ x, uv: 100 + x }));

    function UnevenChart({ reversed, xAxisId }: { reversed?: boolean; xAxisId?: string }) {
      return (
        <LineChart width={400} height={300} data={unevenData}>
          <XAxis dataKey="x" type="number" domain={[0, 100]} reversed={reversed} xAxisId={xAxisId} />
          <YAxis hide />
          <Line dataKey="uv" isAnimationActive={false} xAxisId={xAxisId} />
          <ZoomAndPan maxZoom={1000} xAxisId={xAxisId} />
          <Brush dataKey="x" travellerWidth={TRAVELLER_WIDTH} />
          <Probe />
        </LineChart>
      );
    }

    it('reports the first and the last data point that are visible on the axis', () => {
      const { container } = render(<UnevenChart />);
      setViewport({ start: 0.015, end: 0.6 });

      const [start, end] = travellers(container);
      expect(start.getAttribute('aria-valuenow')).toBe('2');
      expect(end.getAttribute('aria-valuenow')).toBe('3');
      expect(end.getAttribute('aria-valuetext')).toBe('3');
    });

    it('reports the data point nearest to the middle when none is visible', () => {
      const { container } = render(<UnevenChart />);
      setViewport({ start: 0.5, end: 0.9 });

      expect(travellers(container).map(traveller => traveller.getAttribute('aria-valuenow'))).toEqual(['4', '4']);
    });

    it('moves a traveller to the next data point on the axis per arrow key', () => {
      const { container } = render(<UnevenChart />);
      const [start, end] = travellers(container);

      fireEvent.keyDown(start, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.01);
      fireEvent.keyDown(start, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.02);

      fireEvent.keyDown(end, { key: 'ArrowLeft' });
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.03);

      fireEvent.keyDown(end, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.end).toBeCloseTo(1);
    });
    it('skips a row without an x value', () => {
      const { container } = render(
        <LineChart width={400} height={300} data={[{ x: 0 }, { uv: 1 }, { x: 1 }, { x: 100 }]}>
          <XAxis dataKey="x" type="number" domain={[0, 100]} />
          <ZoomAndPan maxZoom={1000} />
          <Brush dataKey="x" travellerWidth={TRAVELLER_WIDTH} />
          <Probe />
        </LineChart>,
      );
      const [start] = travellers(container);

      fireEvent.keyDown(start, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.01);
      expect(start.getAttribute('aria-valuenow')).toBe('2');

      setViewport({ start: 0.6, end: 1 });
      expect(start.getAttribute('aria-valuenow')).toBe('3');
    });

    it('skips a row without an x value even when a custom scale places missing values', () => {
      const { container } = render(
        <LineChart width={400} height={300} data={[{ x: 0 }, { uv: 1 }, { x: 50 }, { x: 100 }]}>
          <XAxis dataKey="x" type="number" domain={[0, 100]} scale={scaleLinear().unknown(100)} />
          <ZoomAndPan maxZoom={1000} />
          <Brush dataKey="x" travellerWidth={TRAVELLER_WIDTH} />
          <Probe />
        </LineChart>,
      );
      const [start] = travellers(container);

      fireEvent.keyDown(start, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.5);
      expect(start.getAttribute('aria-valuenow')).toBe('2');
    });

    it('skips a hole in sparse data', () => {
      const sparseData: Array<{ x?: number }> = [];
      sparseData[0] = { x: 0 };
      sparseData[2] = { x: 50 };
      sparseData[3] = { x: 100 };
      const { container } = render(
        <LineChart width={400} height={300} data={sparseData}>
          <XAxis dataKey="x" type="number" domain={[0, 100]} />
          <ZoomAndPan maxZoom={1000} />
          <Brush dataKey="x" travellerWidth={TRAVELLER_WIDTH} />
          <Probe />
        </LineChart>,
      );
      const [start] = travellers(container);

      fireEvent.keyDown(start, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.5);
      expect(start.getAttribute('aria-valuenow')).toBe('2');
    });

    it('uses the x axis of the chart, not the axis of the Tooltip', () => {
      const { container } = render(<UnevenChart xAxisId="value" />);
      const [start] = travellers(container);

      fireEvent.keyDown(start, { key: 'ArrowRight' });

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.01);
      expect(start.getAttribute('aria-valuenow')).toBe('1');
    });

    it('counts the data the way a reversed axis shows it', () => {
      const { container } = render(<UnevenChart reversed />);
      const [start, end] = travellers(container);
      expect(start.getAttribute('aria-valuenow')).toBe('4');
      expect(end.getAttribute('aria-valuenow')).toBe('0');

      fireEvent.keyDown(start, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.03);
      expect(start.getAttribute('aria-valuenow')).toBe('3');

      fireEvent.keyDown(end, { key: 'ArrowLeft' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.01);
      expect(end.getAttribute('aria-valuenow')).toBe('1');
    });
  });

  describe('bar chart, where each data point is a band', () => {
    const last = data.length - 1;

    function ZoomedBarChart({ reversed }: { reversed?: boolean }) {
      return (
        <BarChart width={400} height={300} data={data}>
          <XAxis dataKey="name" reversed={reversed} />
          <YAxis hide />
          <Bar dataKey="uv" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush dataKey="name" travellerWidth={TRAVELLER_WIDTH} />
          <Probe />
        </BarChart>
      );
    }

    /** The viewport that shows the bars from `first` to `last`, both whole, and no others. */
    const showBars = (firstBar: number, lastBar: number) =>
      setViewport({ start: firstBar / data.length, end: (lastBar + 1) / data.length });

    const sliderValues = (container: Element) =>
      travellers(container).map(traveller => Number(traveller.getAttribute('aria-valuenow')));

    it('reports the first and the last visible bar, for every range of whole bars', () => {
      const { container } = render(<ZoomedBarChart />);
      const expected: number[][] = [];
      const actual: number[][] = [];

      data.forEach((_, firstBar) => {
        for (let lastBar = firstBar; lastBar <= last; lastBar++) {
          showBars(firstBar, lastBar);
          expected.push([firstBar, lastBar]);
          actual.push(sliderValues(container));
        }
      });

      expect(actual).toEqual(expected);
    });

    it('names the visible bars in the ARIA and edge labels', () => {
      const { container } = render(<ZoomedBarChart />);
      showBars(0, 0);

      const [start, end] = travellers(container);
      expect(start.getAttribute('aria-valuetext')).toBe('#0');
      expect(end.getAttribute('aria-valuetext')).toBe('#0');
      expect(start.getAttribute('aria-label')).toBe('Min value: #0, Max value: #0');

      fireEvent.focus(start);
      const labels = Array.from(container.querySelectorAll('.recharts-brush-texts text'));
      expect(labels.map(label => label.textContent)).toEqual(['#0', '#0']);
    });

    it('reports the bar under each traveller when a bar is only partly visible', () => {
      const { container } = render(<ZoomedBarChart />);

      setViewport({ start: 2.9 / data.length, end: 7.1 / data.length });
      expect(sliderValues(container)).toEqual([2, 7]);

      // Both travellers are over the same bar.
      setViewport({ start: 4.6 / data.length, end: 4.9 / data.length });
      expect(sliderValues(container)).toEqual([4, 4]);
    });

    it('moves a traveller by one whole bar per arrow key', () => {
      const { container } = render(<ZoomedBarChart />);
      const [start, end] = travellers(container);

      for (let bar = 1; bar <= 6; bar++) {
        fireEvent.keyDown(start, { key: 'ArrowRight' });
        expect(zoomApi.viewport.x.start).toBeCloseTo(bar / data.length);
        expect(sliderValues(container)).toEqual([bar, last]);
      }

      fireEvent.keyDown(end, { key: 'ArrowLeft' });
      expect(zoomApi.viewport.x.end).toBeCloseTo(last / data.length);
      expect(sliderValues(container)).toEqual([6, last - 1]);
    });

    describe('when there are fewer bars than rows', () => {
      const renderBars = (names: ReadonlyArray<string | null>, reversed = false) =>
        render(
          <BarChart width={400} height={300} data={names.map((name, index) => ({ name, uv: index + 1 }))}>
            <XAxis dataKey="name" allowDuplicatedCategory={false} reversed={reversed} />
            <YAxis hide />
            <Bar dataKey="uv" isAnimationActive={false} />
            <ZoomAndPan />
            <Brush dataKey="name" travellerWidth={TRAVELLER_WIDTH} />
            <Probe />
          </BarChart>,
        );

      it('moves by one bar per arrow key when rows share a bar', () => {
        const { container } = renderBars(['A', 'A', 'B', 'C', 'C']);
        const [start, end] = travellers(container);
        expect(sliderValues(container)).toEqual([0, 4]);

        fireEvent.keyDown(start, { key: 'ArrowRight' });
        expect(zoomApi.viewport.x.start).toBeCloseTo(1 / 3);
        expect(sliderValues(container)).toEqual([2, 4]);

        fireEvent.keyDown(end, { key: 'ArrowLeft' });
        expect(zoomApi.viewport.x.end).toBeCloseTo(2 / 3);
        expect(sliderValues(container)).toEqual([2, 2]);
        expect(start.getAttribute('aria-label')).toBe('Min value: B, Max value: B');
      });

      it('counts the shared bars the way a reversed axis shows them', () => {
        const { container } = renderBars(['A', 'A', 'B', 'C', 'C'], true);
        expect(sliderValues(container)).toEqual([4, 0]);

        fireEvent.keyDown(travellers(container)[0], { key: 'ArrowRight' });
        expect(zoomApi.viewport.x.end).toBeCloseTo(2 / 3);
        expect(sliderValues(container)).toEqual([2, 0]);
      });

      it('skips a row without a name, because it has no bar', () => {
        const { container } = renderBars(['A', null, 'B']);

        fireEvent.keyDown(travellers(container)[0], { key: 'ArrowRight' });
        expect(zoomApi.viewport.x.start).toBeCloseTo(1 / 2);
        expect(sliderValues(container)).toEqual([2, 2]);
      });
    });

    it('counts the bars the way a reversed axis shows them', () => {
      const { container } = render(<ZoomedBarChart reversed />);
      expect(sliderValues(container)).toEqual([last, 0]);

      showBars(3, 7);
      expect(sliderValues(container)).toEqual([7, 3]);

      // The left traveller is over the end of the viewport.
      fireEvent.keyDown(travellers(container)[0], { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.end).toBeCloseTo(7 / data.length);
      expect(sliderValues(container)).toEqual([6, 3]);
    });
  });

  describe('reversed axis', () => {
    it('draws the window where the reversed axis shows the viewport', () => {
      const { container } = render(<ZoomedChart reversed />);

      setViewport({ start: 0, end: 0.32 });

      const [startX, endX] = travellerXs(container);
      expect(startX).toBeCloseTo(RAIL_START + 0.68 * RAIL_LENGTH);
      expect(endX).toBeCloseTo(RAIL_START + RAIL_LENGTH);
      const [start, end] = travellers(container);
      expect(start.getAttribute('aria-valuenow')).toBe('3');
      expect(end.getAttribute('aria-valuenow')).toBe('0');
    });

    it('moves the end of the viewport with the left traveller', () => {
      const { container } = render(<ZoomedChart reversed />);

      drag(travellers(container)[0], 0, 0.25 * RAIL_LENGTH);

      expect(zoomApi.viewport.x.start).toBeCloseTo(0);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.75);
    });

    it('pans towards the start of the axis when the slide is dragged right', () => {
      const { container } = render(<ZoomedChart reversed />);
      setViewport({ start: 0.4, end: 0.6 });

      drag(slide(container), 100, 100 + 0.1 * RAIL_LENGTH);

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.3);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.5);
    });
  });

  it.each([
    ['with ZoomAndPan', <ZoomAndPan key="zoom" yAxisId="names" />],
    ['without ZoomAndPan', null],
  ])('edits the y viewport of a vertical chart, where y is the category axis, %s', (_name, zoom) => {
    const { container } = render(
      <LineChart width={400} height={300} data={data} layout="vertical">
        <XAxis type="number" />
        <YAxis yAxisId="names" dataKey="name" type="category" hide />
        <Line yAxisId="names" dataKey="uv" isAnimationActive={false} />
        {zoom}
        <Brush travellerWidth={TRAVELLER_WIDTH} />
        <Probe />
      </LineChart>,
    );
    // The left end of the Brush is the start of the axis, which is at the top.
    drag(travellers(container)[1], 0, -0.5 * RAIL_LENGTH);

    expect(zoomApi.viewport.y.start).toBe(0);
    expect(zoomApi.viewport.y.end).toBeCloseTo(0.5);
    expect(zoomApi.viewport.x).toEqual({ start: 0, end: 1 });
    expect(travellers(container).map(traveller => traveller.getAttribute('aria-valuenow'))).toEqual(['0', '5']);
  });

  it('follows the axis that ZoomAndPan names when the chart has more', () => {
    render(
      <LineChart width={400} height={300} data={[0, 1, 2, 3, 100].map(x => ({ x, uv: x }))}>
        <XAxis dataKey="uv" />
        <XAxis xAxisId="value" dataKey="x" type="number" domain={[0, 100]} />
        <Line dataKey="uv" isAnimationActive={false} />
        <Line xAxisId="value" dataKey="uv" isAnimationActive={false} />
        <ZoomAndPan xAxisId="value" />
        <Brush startIndex={3} />
        <Probe />
      </LineChart>,
    );

    expect(zoomApi.viewport.x.start).toBeCloseTo(0.03);
  });

  it('keeps the window over the same part of the axis when the chart resizes', () => {
    const { container, rerender } = render(<ZoomedChart />);
    setViewport({ start: 0.25, end: 0.5 });

    rerender(<ZoomedChart width={600} />);

    const railLength = 600 - 10 - TRAVELLER_WIDTH;
    const [startX, endX] = travellerXs(container);
    expect(startX).toBeCloseTo(RAIL_START + 0.25 * railLength);
    expect(endX).toBeCloseTo(RAIL_START + 0.5 * railLength);
  });

  it('moves the viewport of charts that share its syncId', () => {
    let otherZoomApi: UseZoomResult | undefined;
    function OtherProbe(): null {
      otherZoomApi = useZoom();
      return null;
    }
    const { container } = render(
      <>
        <ZoomedChart syncId="brush-zoom" />
        <LineChart width={400} height={300} data={data} syncId="brush-zoom">
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <OtherProbe />
        </LineChart>
      </>,
    );

    drag(travellers(container)[0], 0, 0.5 * RAIL_LENGTH);

    expect(zoomApi.viewport.x.start).toBeCloseTo(0.5);
    expect(otherZoomApi?.viewport.x.start).toBeCloseTo(0.5);
  });

  it('follows the viewport when a Brush without ZoomAndPan in a chart with the same syncId moves', () => {
    const { container } = render(
      <>
        <ZoomedChart syncId="brush-zoom-slicing" />
        <LineChart width={400} height={300} data={data} syncId="brush-zoom-slicing">
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <Brush className="slicing-brush" startIndex={2} endIndex={5} />
        </LineChart>
      </>,
    );
    const slicingTraveller = container.querySelector('.slicing-brush .recharts-brush-traveller');
    assertNotNull(slicingTraveller);

    fireEvent.keyDown(slicingTraveller, { key: 'ArrowRight' });

    expect(zoomApi.viewport.x.start).toBeCloseTo(0.3);
    expect(zoomApi.viewport.x.end).toBeCloseTo(0.5);
    expect(yAxisDomain()).toEqual([0, 200]);
  });

  it('follows a viewport that a synchronised chart changes', () => {
    let otherZoomApi: UseZoomResult | undefined;
    function OtherProbe(): null {
      otherZoomApi = useZoom();
      return null;
    }
    const { container } = render(
      <>
        <ZoomedChart syncId="brush-zoom-follow" />
        <LineChart width={400} height={300} data={data} syncId="brush-zoom-follow">
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <OtherProbe />
        </LineChart>
      </>,
    );

    act(() => {
      otherZoomApi?.setViewport({ x: { start: 0.5, end: 1 } });
    });

    expect(travellerXs(container)[0]).toBeCloseTo(RAIL_START + 0.5 * RAIL_LENGTH);
  });
});

describe('Brush panorama', () => {
  function clipPaths(container: Element, selector: string): (string | null)[] {
    return Array.from(container.querySelectorAll(selector), curve => curve.getAttribute('clip-path'));
  }

  it.each([
    ['without ZoomAndPan', null],
    ['with ZoomAndPan', <ZoomAndPan key="zoom" />],
  ])('does not clip the series of the panorama while the chart is zoomed, %s', (_name, zoom) => {
    const { container } = render(
      <ZoomedChart
        zoom={zoom}
        brush={
          <Brush startIndex={2} endIndex={5}>
            <LineChart>
              <Line dataKey="uv" isAnimationActive={false} />
            </LineChart>
          </Brush>
        }
      />,
    );
    setViewport({ start: 0.2, end: 0.6 });

    const [chartCurve] = Array.from(container.querySelectorAll('.recharts-line-curve')).filter(
      curve => curve.closest('.recharts-brush') == null,
    );
    assertNotNull(chartCurve);
    expect(chartCurve.getAttribute('clip-path')).toMatch(/^url\(#clipPath-/);
    expect(clipPaths(container, '.recharts-brush .recharts-line-curve')).toEqual([null]);
  });
});

describe('Brush props in a chart with ZoomAndPan', () => {
  describe('startIndex and endIndex', () => {
    it('start the viewport at the data indexes', () => {
      const { container } = render(
        <ZoomedChart brush={<Brush dataKey="name" travellerWidth={TRAVELLER_WIDTH} startIndex={2} endIndex={5} />} />,
      );

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.2);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.5);
      const [start, end] = travellers(container);
      expect(start.getAttribute('aria-valuenow')).toBe('2');
      expect(end.getAttribute('aria-valuenow')).toBe('5');
    });

    it.each(['before', 'after'])('move the y viewport of a vertical chart, with ZoomAndPan %s the Brush', order => {
      render(
        <LineChart width={400} height={300} data={data} layout="vertical">
          <XAxis type="number" dataKey="uv" domain={[100, 200]} />
          <YAxis dataKey="name" type="category" hide />
          <Line dataKey="uv" isAnimationActive={false} />
          {order === 'before' && <ZoomAndPan />}
          <Brush startIndex={2} endIndex={5} />
          {order === 'after' && <ZoomAndPan />}
          <Probe />
        </LineChart>,
      );

      expect(zoomApi.viewport.x).toEqual({ start: 0, end: 1 });
      expect(zoomApi.viewport.y.start).toBeCloseTo(0.2);
      expect(zoomApi.viewport.y.end).toBeCloseTo(0.5);
    });

    it('end the viewport at the last data point when only startIndex is set', () => {
      render(<ZoomedChart brush={<Brush startIndex={4} />} />);

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.4);
      expect(zoomApi.viewport.x.end).toBeCloseTo(1);
    });

    it('leave the viewport alone when neither is set', () => {
      function ZoomOnMount(): null {
        const { setViewport: set } = useZoom();
        React.useLayoutEffect(() => set({ x: { start: 0.3, end: 0.6 } }), [set]);
        return null;
      }
      render(
        <ZoomedChart>
          <ZoomOnMount />
        </ZoomedChart>,
      );

      expect(zoomApi.viewport.x).toEqual({ start: 0.3, end: 0.6 });
    });

    it('move the viewport when they change', () => {
      const { rerender } = render(<ZoomedChart brush={<Brush startIndex={2} endIndex={5} />} />);

      rerender(<ZoomedChart brush={<Brush startIndex={6} endIndex={9} />} />);

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.6);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.9);
    });

    it('cover the same data on a reversed axis', () => {
      const { container } = render(
        <ZoomedChart reversed brush={<Brush travellerWidth={TRAVELLER_WIDTH} startIndex={2} endIndex={5} />} />,
      );

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.2);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.5);
      const [start, end] = travellers(container);
      expect(start.getAttribute('aria-valuenow')).toBe('5');
      expect(end.getAttribute('aria-valuenow')).toBe('2');
    });

    it('use where the data points are on a number axis', () => {
      const unevenData = [0, 1, 2, 3, 100].map(value => ({ x: value, uv: 100 + value }));
      render(
        <LineChart width={400} height={300} data={unevenData}>
          <XAxis dataKey="x" type="number" domain={[0, 100]} />
          <Line dataKey="uv" isAnimationActive={false} />
          <ZoomAndPan maxZoom={1000} />
          <Brush dataKey="x" startIndex={1} endIndex={3} />
          <Probe />
        </LineChart>,
      );

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.01);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.03);
    });

    it('keep a controlled range on its data points when data is appended, without reporting the moved indexes', () => {
      const onChange = vi.fn();
      function Controlled({ length }: { length: number }) {
        const [range, setRange] = useState<BrushStartEndIndex>({ startIndex: 2, endIndex: 5 });
        const longerData = Array.from({ length }, (_, i) => ({ name: `#${i}`, uv: 100 + i }));
        return (
          <LineChart width={400} height={300} data={longerData}>
            <XAxis dataKey="name" />
            <Line dataKey="uv" isAnimationActive={false} />
            <ZoomAndPan />
            <Brush
              startIndex={range.startIndex}
              endIndex={range.endIndex}
              onChange={next => {
                onChange(next);
                setRange(next);
              }}
            />
            <Probe />
          </LineChart>
        );
      }
      const { rerender } = render(<Controlled length={11} />);
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.2);

      rerender(<Controlled length={21} />);

      expect(onChange).not.toHaveBeenCalled();
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.1);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.25);
    });

    it('apply to the new data when the data and the indexes change together', () => {
      function NumberChart({
        values,
        startIndex,
        endIndex,
      }: {
        values: number[];
        startIndex: number;
        endIndex: number;
      }) {
        return (
          <LineChart width={400} height={300} data={values.map(value => ({ x: value, uv: 100 + value }))}>
            <XAxis dataKey="x" type="number" domain={[0, 100]} />
            <Line dataKey="uv" isAnimationActive={false} />
            <ZoomAndPan maxZoom={1000} />
            <Brush dataKey="x" startIndex={startIndex} endIndex={endIndex} />
            <Probe />
          </LineChart>
        );
      }
      const { rerender } = render(<NumberChart values={[0, 1, 2, 3, 100]} startIndex={0} endIndex={4} />);

      rerender(<NumberChart values={[0, 10, 20, 30, 100]} startIndex={1} endIndex={3} />);

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.1);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.3);
    });

    it.each([false, true])('use where the data points are when the data descends, reversed: %s', reversed => {
      const { container } = render(
        <LineChart width={400} height={300} data={[100, 30, 20, 10, 0].map(value => ({ x: value, uv: value }))}>
          <XAxis dataKey="x" type="number" domain={[0, 100]} reversed={reversed} />
          <Line dataKey="uv" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush dataKey="x" startIndex={1} endIndex={3} />
          <Probe />
        </LineChart>,
      );

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.1);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.3);
      expect(travellers(container).map(traveller => traveller.getAttribute('aria-valuetext'))).toEqual(
        reversed ? ['30', '10'] : ['10', '30'],
      );
    });

    it('reach the end of the axis from the first data point when the data descends', () => {
      const onChange = vi.fn();
      render(
        <LineChart width={400} height={300} data={[100, 30, 20, 10, 0].map(value => ({ x: value, uv: value }))}>
          <XAxis dataKey="x" type="number" domain={[0, 100]} />
          <Line dataKey="uv" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush dataKey="x" startIndex={0} endIndex={2} onChange={onChange} />
          <Probe />
        </LineChart>,
      );

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.2);
      expect(zoomApi.viewport.x.end).toBeCloseTo(1);
      expect(onChange).not.toHaveBeenCalled();
    });

    it('show a single data point half way to its neighbours', () => {
      render(<ZoomedChart brush={<Brush startIndex={3} endIndex={3} />} />);

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.25);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.35);
    });

    it('keep the first index and follow the last point when data is appended and neither is set', () => {
      const onChange = vi.fn();
      const chart = (length: number) => (
        <LineChart width={400} height={300} data={Array.from({ length }, (_, i) => ({ name: `#${i}`, uv: i }))}>
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush onChange={onChange} />
          <Probe />
        </LineChart>
      );
      const { rerender } = render(chart(11));
      setViewport({ start: 0.2, end: 1 });
      onChange.mockClear();

      rerender(chart(21));

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.1);
      expect(zoomApi.viewport.x.end).toBe(1);
      expect(onChange.mock.calls).toEqual([[{ startIndex: 2, endIndex: 20 }]]);
    });

    it('keep an end before the last point when data is appended and neither is set', () => {
      const onChange = vi.fn();
      const chart = (length: number) => (
        <LineChart width={400} height={300} data={Array.from({ length }, (_, i) => ({ name: `#${i}`, uv: i }))}>
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush onChange={onChange} />
          <Probe />
        </LineChart>
      );
      const { rerender } = render(chart(11));
      setViewport({ start: 0.2, end: 0.5 });
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 5 });
      onChange.mockClear();

      rerender(chart(21));

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.1);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.25);
      expect(onChange).not.toHaveBeenCalled();
    });

    it.each([
      ['neither is set', <Brush key="brush" />],
      ['both are set', <Brush key="brush" startIndex={2} endIndex={5} />],
    ])('keep a zoom when the chart renders again with a new array of the same data and %s', (_name, brush) => {
      const chart = () => (
        <LineChart width={400} height={300} data={data.map(entry => ({ ...entry }))}>
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <ZoomAndPan />
          {brush}
          <Probe />
        </LineChart>
      );
      const { rerender } = render(chart());
      setViewport({ start: 0.33, end: 0.77 });

      rerender(chart());

      expect(zoomApi.viewport.x).toEqual({ start: 0.33, end: 0.77 });
    });

    it('stay where a wheel zoom moved them while the data stays the same', () => {
      const onChange = vi.fn();
      const { rerender } = render(<ZoomedChart brush={<Brush startIndex={2} endIndex={5} onChange={onChange} />} />);

      setViewport({ start: 0.31, end: 0.7 });
      rerender(<ZoomedChart brush={<Brush startIndex={2} endIndex={5} onChange={onChange} />} />);

      expect(zoomApi.viewport.x).toEqual({ start: 0.31, end: 0.7 });
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 4, endIndex: 7 });
    });

    it('widen a range narrower than maxZoom allows, and report the indexes it shows', () => {
      const onChange = vi.fn();
      render(
        <ZoomedChart
          zoom={<ZoomAndPan maxZoom={4} />}
          brush={<Brush startIndex={3} endIndex={3} onChange={onChange} />}
        />,
      );

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.175);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.425);
      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 2, endIndex: 4 });
    });

    it('report the indexes maxZoom widens a range to, also when the viewport stays where it is', () => {
      const onChange = vi.fn();
      const { rerender } = render(
        <ZoomedChart
          zoom={<ZoomAndPan maxZoom={2} />}
          brush={<Brush startIndex={2} endIndex={7} onChange={onChange} />}
        />,
      );
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.2);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.7);

      rerender(
        <ZoomedChart
          zoom={<ZoomAndPan maxZoom={2} />}
          brush={<Brush startIndex={4} endIndex={5} onChange={onChange} />}
        />,
      );

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.2);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.7);
      expect(onChange.mock.calls).toEqual([[{ startIndex: 2, endIndex: 7 }]]);
    });

    it('leave a zoom from outside alone on a number axis while they stay the same', () => {
      const values = [0, 1, 2, 3, 100, 7.3, 13.1, 0.7, 41.9, 66.6];
      render(
        <LineChart width={433} height={300} data={values.map(value => ({ x: value, uv: value }))}>
          <XAxis dataKey="x" type="number" domain={[0, 100]} />
          <Line dataKey="uv" isAnimationActive={false} />
          <ZoomAndPan maxZoom={1000} />
          <Brush dataKey="x" startIndex={1} endIndex={3} />
          <Probe />
        </LineChart>,
      );

      for (let step = 0; step < 50; step++) {
        const start = 0.013 + step * 0.0137;
        setViewport({ start, end: start + 0.137 + (step % 7) * 0.011 });
        expect(zoomApi.viewport.x.start).toBeCloseTo(start, 9);
      }
    });

    it('do not report the old indexes when an earlier child moves the viewport to the new ones first', () => {
      const onChange = vi.fn();
      function MoveViewport({ to }: { to: { start: number; end: number } }): null {
        const { setViewport: set } = useZoom();
        React.useLayoutEffect(() => set({ x: to }), [set, to]);
        return null;
      }
      function Chart({
        to,
        startIndex,
        endIndex,
      }: {
        to: { start: number; end: number };
        startIndex: number;
        endIndex: number;
      }) {
        return (
          <LineChart width={400} height={300} data={data}>
            <XAxis dataKey="name" />
            <Line dataKey="uv" isAnimationActive={false} />
            <ZoomAndPan maxZoom={10} />
            <MoveViewport to={to} />
            <Brush startIndex={startIndex} endIndex={endIndex} onChange={onChange} />
            <Probe />
          </LineChart>
        );
      }
      const { rerender } = render(<Chart to={{ start: 0.2, end: 0.5 }} startIndex={2} endIndex={5} />);
      onChange.mockClear();

      rerender(<Chart to={{ start: 0.6, end: 0.9 }} startIndex={6} endIndex={9} />);

      expect(onChange).not.toHaveBeenCalled();
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.6);
    });
  });

  describe('onChange', () => {
    it('is not called on mount, also when startIndex and endIndex move the viewport', () => {
      const onChange = vi.fn();
      render(<ZoomedChart brush={<Brush startIndex={2} endIndex={5} onChange={onChange} />} />);

      expect(onChange).not.toHaveBeenCalled();
    });

    it('reports the first and the last visible data index when a drag changes them', () => {
      const onChange = vi.fn();
      const { container } = render(
        <ZoomedChart brush={<Brush travellerWidth={TRAVELLER_WIDTH} onChange={onChange} />} />,
      );

      fireEvent.mouseDown(travellers(container)[0], { clientX: 0 });
      fireEvent.mouseMove(window, { clientX: 0.22 * RAIL_LENGTH });
      fireEvent.mouseMove(window, { clientX: 0.28 * RAIL_LENGTH });
      fireEvent.mouseUp(window);

      expect(onChange.mock.calls).toEqual([[{ startIndex: 3, endIndex: 10 }]]);
    });

    it('reports changes that come from outside of the Brush', () => {
      const onChange = vi.fn();
      render(<ZoomedChart brush={<Brush onChange={onChange} />} />);

      setViewport({ start: 0.3, end: 0.72 });

      expect(onChange).toHaveBeenLastCalledWith({ startIndex: 3, endIndex: 7 });
    });

    it('reports the lower index first on a reversed axis', () => {
      const onChange = vi.fn();
      render(<ZoomedChart reversed brush={<Brush onChange={onChange} />} />);

      setViewport({ start: 0.3, end: 0.72 });

      expect(onChange.mock.calls).toEqual([[{ startIndex: 3, endIndex: 7 }]]);
    });

    it('does not snap the viewport to data points when the app passes the indexes back', () => {
      function Controlled() {
        const [range, setRange] = useState<BrushStartEndIndex>({ startIndex: 1, endIndex: 9 });
        return (
          <ZoomedChart
            brush={
              <Brush
                travellerWidth={TRAVELLER_WIDTH}
                startIndex={range.startIndex}
                endIndex={range.endIndex}
                onChange={setRange}
              />
            }
          />
        );
      }
      const { container } = render(<Controlled />);
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.1);

      setViewport({ start: 0.16, end: 0.84 });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.16);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.84);

      fireEvent.mouseDown(slide(container), { clientX: 0 });
      fireEvent.mouseMove(window, { clientX: 0.13 * RAIL_LENGTH });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.29);
      fireEvent.mouseUp(window);
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.29);
    });
  });

  describe('onDragEnd', () => {
    it('reports the first and the last visible data index once, when a drag ends', () => {
      const onDragEnd = vi.fn();
      const { container } = render(
        <ZoomedChart brush={<Brush travellerWidth={TRAVELLER_WIDTH} onDragEnd={onDragEnd} />} />,
      );

      fireEvent.mouseDown(travellers(container)[1], { clientX: 0 });
      fireEvent.mouseMove(window, { clientX: -0.3 * RAIL_LENGTH });
      fireEvent.mouseMove(window, { clientX: -0.42 * RAIL_LENGTH });
      expect(onDragEnd).not.toHaveBeenCalled();
      fireEvent.mouseUp(window);

      expect(onDragEnd.mock.calls).toEqual([[{ startIndex: 0, endIndex: 5 }]]);
    });

    it('is called when a slide drag ends', () => {
      const onDragEnd = vi.fn();
      const { container } = render(
        <ZoomedChart
          brush={<Brush travellerWidth={TRAVELLER_WIDTH} startIndex={2} endIndex={4} onDragEnd={onDragEnd} />}
        />,
      );

      drag(slide(container), 0, 0.3 * RAIL_LENGTH);

      expect(onDragEnd.mock.calls).toEqual([[{ startIndex: 5, endIndex: 7 }]]);
    });

    it('is not called for the keyboard, nor when the Brush unmounts during a drag', () => {
      const onDragEnd = vi.fn();
      const { container, rerender } = render(
        <ZoomedChart brush={<Brush travellerWidth={TRAVELLER_WIDTH} onDragEnd={onDragEnd} />} />,
      );

      fireEvent.keyDown(travellers(container)[0], { key: 'ArrowRight' });
      fireEvent.mouseDown(slide(container), { clientX: 0 });
      rerender(<ZoomedChart brush={null} />);

      expect(onDragEnd).not.toHaveBeenCalled();
    });
  });

  describe('on a bar chart, where each data point is a band', () => {
    function BarChartWithBrush({ brush, reversed }: { brush: ReactNode; reversed?: boolean }) {
      return (
        <BarChart width={400} height={300} data={data}>
          <XAxis dataKey="name" reversed={reversed} />
          <Bar dataKey="uv" isAnimationActive={false} />
          <ZoomAndPan />
          {brush}
          <Probe />
        </BarChart>
      );
    }

    it.each([false, true])('startIndex and endIndex show those bars whole and no others, reversed: %s', reversed => {
      const { container } = render(
        <BarChartWithBrush
          reversed={reversed}
          brush={<Brush travellerWidth={TRAVELLER_WIDTH} startIndex={2} endIndex={5} />}
        />,
      );

      expect(zoomApi.viewport.x.start).toBeCloseTo(2 / data.length);
      expect(zoomApi.viewport.x.end).toBeCloseTo(6 / data.length);
      const values = travellers(container).map(traveller => Number(traveller.getAttribute('aria-valuenow')));
      expect([...values].sort((a, b) => a - b)).toEqual([2, 5]);
    });

    it('onChange reports the first and the last visible bar', () => {
      const onChange = vi.fn();
      render(<BarChartWithBrush brush={<Brush onChange={onChange} />} />);

      setViewport({ start: 3 / data.length, end: 8 / data.length });

      expect(onChange.mock.calls).toEqual([[{ startIndex: 3, endIndex: 7 }]]);
    });

    it('shows whole bars that data points share, also when those points are not next to each other', () => {
      const { container } = render(
        <BarChart width={400} height={300} data={['a', 'b', 'b', 'c', 'a'].map(name => ({ name, uv: 1 }))}>
          <XAxis dataKey="name" allowDuplicatedCategory={false} />
          <Bar dataKey="uv" isAnimationActive={false} />
          <ZoomAndPan />
          <Brush travellerWidth={TRAVELLER_WIDTH} startIndex={1} endIndex={2} />
          <Probe />
        </BarChart>,
      );
      const values = () => travellers(container).map(traveller => traveller.getAttribute('aria-valuenow'));
      // Only `b`: the data points of `a` are around it, but not in it.
      expect(zoomApi.viewport.x.start).toBeCloseTo(1 / 3);
      expect(zoomApi.viewport.x.end).toBeCloseTo(2 / 3);
      expect(values()).toEqual(['1', '2']);
      setViewport({ start: 0, end: 1 });
      expect(values()).toEqual(['0', '4']);
    });

    it('gap moves a traveller to the next bar that is a multiple of gap', () => {
      const { container } = render(<BarChartWithBrush brush={<Brush travellerWidth={TRAVELLER_WIDTH} gap={3} />} />);
      const [start, end] = travellers(container);

      fireEvent.keyDown(start, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(3 / data.length);
      expect(start.getAttribute('aria-valuenow')).toBe('3');

      fireEvent.keyDown(end, { key: 'ArrowLeft' });
      expect(zoomApi.viewport.x.end).toBeCloseTo(10 / data.length);
      expect(end.getAttribute('aria-valuenow')).toBe('9');
    });
  });

  describe('in a chart scaled with CSS', () => {
    it('moves the slide by the distance the pointer moved on the chart', () => {
      const { container } = render(<ZoomedChart />);
      mockChartScale(container, 2);
      setViewport({ start: 0.25, end: 0.5 });

      // 76px on screen is 38px of the 380px rail
      drag(slide(container), 100, 176);

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.35);
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.6);
    });

    it('moves a traveller by the distance the pointer moved on the chart', () => {
      const { container } = render(<ZoomedChart />);
      mockChartScale(container, 0.5);

      // 19px on screen is 38px of the 380px rail
      drag(travellers(container)[0], 100, 119);

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.1);
      expect(zoomApi.viewport.x.end).toBe(1);
    });

    it('ignores a scale of zero', () => {
      const { container } = render(<ZoomedChart />);
      mockChartScale(container, 0);

      drag(travellers(container)[0], 100, 138);

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.1);
    });
  });

  describe('gap', () => {
    it('moves a traveller to the next data index that is a multiple of gap per arrow key', () => {
      const { container } = render(<ZoomedChart brush={<Brush travellerWidth={TRAVELLER_WIDTH} gap={3} />} />);
      const [start, end] = travellers(container);

      fireEvent.keyDown(start, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.3);
      fireEvent.keyDown(start, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.6);
      fireEvent.keyDown(start, { key: 'ArrowLeft' });
      expect(zoomApi.viewport.x.start).toBeCloseTo(0.3);

      fireEvent.keyDown(end, { key: 'ArrowLeft' });
      expect(zoomApi.viewport.x.end).toBeCloseTo(0.9);
      fireEvent.keyDown(end, { key: 'ArrowRight' });
      expect(zoomApi.viewport.x.end).toBeCloseTo(1);
    });

    it('leaves dragging smooth', () => {
      const { container } = render(<ZoomedChart brush={<Brush travellerWidth={TRAVELLER_WIDTH} gap={3} />} />);

      drag(travellers(container)[0], 0, 0.25 * RAIL_LENGTH);

      expect(zoomApi.viewport.x.start).toBeCloseTo(0.25);
    });
  });
});

describe('Brush without ZoomAndPan', () => {
  it('still requires chart data when a series has its own data', () => {
    const { container } = render(
      <LineChart width={400} height={300}>
        <XAxis dataKey="name" />
        <Line data={data} dataKey="uv" isAnimationActive={false} />
        <Brush />
      </LineChart>,
    );

    expect(container.querySelector('.recharts-brush')).toBeNull();
  });

  it('renders nothing outside of a chart', () => {
    const { container } = render(
      <svg>
        <Brush />
      </svg>,
    );

    expect(container.querySelectorAll('.recharts-brush')).toHaveLength(0);
  });

  it('shows the data from startIndex to endIndex by zooming, and fits the value axis to it', () => {
    const { container } = render(<ZoomedChart zoom={null} brush={<Brush startIndex={2} endIndex={5} />} />);

    expect(zoomApi.viewport.x.start).toBeCloseTo(0.2);
    expect(zoomApi.viewport.x.end).toBeCloseTo(0.5);
    expect(readState()?.chartData.chartData).toBe(data);
    expect(yAxisDomain()).toEqual([0, 150]);
    const [start, end] = travellers(container);
    expect(start.getAttribute('aria-valuenow')).toBe('2');
    expect(end.getAttribute('aria-valuenow')).toBe('5');
  });

  it('follows the zoom viewport however it changes', () => {
    const { container } = render(<ZoomedChart zoom={null} brush={<Brush startIndex={2} endIndex={5} />} />);

    setViewport({ start: 0.5, end: 1 });

    expect(visibleDataIndexes()).toEqual({ startIndex: 5, endIndex: 10 });
    const [start, end] = travellers(container);
    expect(start.getAttribute('aria-valuenow')).toBe('5');
    expect(end.getAttribute('aria-valuenow')).toBe('10');
    expect(yAxisDomain()).toEqual([0, 200]);
  });

  it('keeps the viewport, and selects the data in it, once ZoomAndPan unmounts', () => {
    const { container, rerender } = render(<ZoomedChart />);
    setViewport({ start: 0.2, end: 0.6 });
    expect(travellers(container)[0].getAttribute('aria-valuenow')).toBe('2');

    rerender(<ZoomedChart zoom={null} />);

    expect(travellers(container)[0].getAttribute('aria-valuenow')).toBe('2');
    expect(travellers(container)[1].getAttribute('aria-valuenow')).toBe('6');
    expect(yAxisDomain()).toEqual([0, 160]);
  });

  it('keeps fitting the value axis when a ZoomAndPan is only inside its panorama', () => {
    render(
      <ZoomedChart
        zoom={null}
        brush={
          <Brush startIndex={1} endIndex={3}>
            <LineChart>
              <Line dataKey="uv" isAnimationActive={false} />
              <ZoomAndPan />
            </LineChart>
          </Brush>
        }
      />,
    );

    expect(visibleDataIndexes()).toEqual({ startIndex: 1, endIndex: 3 });
    expect(yAxisDomain()).toEqual([0, 130]);
  });
});
