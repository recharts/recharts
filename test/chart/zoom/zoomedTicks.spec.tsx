import * as React from 'react';
import { act, render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CartesianGrid, Line, LineChart, useZoom, XAxis, YAxis, ZoomAndPan } from '../../../src';
import type { CartesianLayout, UseZoomResult, XAxisProps, ZoomViewport } from '../../../src';
import { assertNotNull } from '../../helper/assertNotNull';
import { getMockDomRect, mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';

const LABEL_WIDTH = 30;

let zoomApi: UseZoomResult;

function Probe(): null {
  zoomApi = useZoom({ maxZoom: 10000 });
  return null;
}

// The plot area is 400 pixels wide, with 50 pixels of space on both sides.
function renderChart(count: number, xAxisProps: XAxisProps = {}, margin = 50) {
  const data = Array.from({ length: count }, (_, i) => ({ name: `#${i}`, uv: i }));
  return render(
    <LineChart
      width={400 + 2 * margin}
      height={300}
      data={data}
      margin={{ top: 20, right: margin, bottom: 20, left: margin }}
    >
      <CartesianGrid />
      <XAxis dataKey="name" {...xAxisProps} />
      <YAxis hide />
      <Line dataKey="uv" dot={false} isAnimationActive={false} />
      <ZoomAndPan />
      <Probe />
    </LineChart>,
  );
}

function setViewport(viewport: ZoomViewport) {
  act(() => {
    zoomApi.setViewport(viewport);
  });
}

/** The position of each label. */
function getLabels(container: Element): Map<string, number> {
  return new Map(
    Array.from(container.querySelectorAll('.recharts-xAxis-tick-labels text')).map(text => {
      assertNotNull(text.textContent);
      return [text.textContent, Number(text.getAttribute('x'))];
    }),
  );
}

function getXs(container: Element, selector: string): number[] {
  return Array.from(container.querySelectorAll(selector), line => Number(line.getAttribute('x1')));
}

/** Pans by one pixel at a time, and returns the labels after each step. */
function panByPixels(container: Element, start: number, width: number, steps: number): Map<string, number>[] {
  return Array.from({ length: steps }, (_, i) => {
    const from = start + (i * width) / 400;
    setViewport({ x: { start: from, end: from + width } });
    return getLabels(container);
  });
}

/** Expects that the labels which stay visible move with the data, and that others change only at the edges. */
function expectLabelsToFollowPan(frames: ReadonlyArray<Map<string, number>>, edge: number) {
  frames.slice(1).forEach((frame, i) => {
    const previous = frames[i];
    assertNotNull(previous);
    expect(frame.size).toBeGreaterThan(0);
    previous.forEach((x, label) => {
      const nextX = frame.get(label);
      if (nextX == null) {
        expect(x, `${label} disappeared`).toBeLessThan(50 + edge);
      } else {
        expect(nextX).toBeCloseTo(x - 1, 3);
      }
    });
    frame.forEach((x, label) => {
      if (!previous.has(label)) {
        expect(x, `${label} appeared`).toBeGreaterThan(450 - edge);
      }
    });
  });
}

describe('ticks of a zoomed axis', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: LABEL_WIDTH, height: 10 });
  });

  const intervals: ReadonlyArray<XAxisProps['interval']> = [
    'preserveEnd',
    'preserveStart',
    'preserveStartEnd',
    'equidistantPreserveStart',
    'equidistantPreserveEnd',
    3,
  ];
  it.each(intervals)('moves the labels with the data when panning, with interval=%s', interval => {
    const { container } = renderChart(100, { interval });
    expectLabelsToFollowPan(panByPixels(container, 0.3, 0.3, 60), 2);
  });

  // The ticks are closer together than the labels are wide, so the axis has to leave some out.
  it.each(intervals)('moves the labels of a number axis with many ticks, with interval=%s', interval => {
    const { container } = renderChart(101, { type: 'number', dataKey: 'uv', tickCount: 30, interval });
    expectLabelsToFollowPan(panByPixels(container, 0.3, 0.317, 60), 2);
  });

  // The X axis of a horizontal chart usually has categories and the Y axis numbers. Here it is the other way around.
  it.each<[string, CartesianLayout, 'xAxis' | 'yAxis']>([
    ['X axis with numbers', 'vertical', 'xAxis'],
    ['Y axis with numbers', 'horizontal', 'yAxis'],
    ['X axis with categories', 'horizontal', 'xAxis'],
    ['Y axis with categories', 'vertical', 'yAxis'],
  ])('moves the labels of the %s with the data', (_name, layout, axisType) => {
    const data = Array.from({ length: 100 }, (_, i) => ({ name: `#${i}`, uv: i }));
    const categories = { dataKey: 'name', type: 'category' } as const;
    const numbers = { type: 'number' } as const;
    const { container } = render(
      <LineChart
        width={500}
        height={500}
        layout={layout}
        data={data}
        margin={{ top: 50, right: 50, bottom: 20, left: 20 }}
      >
        <XAxis height={30} {...(layout === 'horizontal' ? categories : numbers)} />
        <YAxis width={30} {...(layout === 'horizontal' ? numbers : categories)} />
        <Line dataKey="uv" isAnimationActive={false} />
        <ZoomAndPan />
        <Probe />
      </LineChart>,
    );
    const dimension = axisType === 'xAxis' ? 'x' : 'y';
    const frames = Array.from({ length: 60 }, (_, i) => {
      const start = 0.3 + (i * 0.317) / 400;
      setViewport({ [dimension]: { start, end: start + 0.317 } });
      return new Map(
        Array.from(container.querySelectorAll(`.recharts-${axisType}-tick-labels text`), text => [
          text.textContent,
          Number(text.getAttribute(dimension)),
        ]),
      );
    });
    frames.slice(1).forEach((frame, i) => {
      const previous = frames[i];
      assertNotNull(previous);
      expect(frame.size).toBeGreaterThan(1);
      const shifts = [...frame].flatMap(([label, position]) => {
        const before = previous.get(label);
        return before == null ? [] : [Math.abs(position - before)];
      });
      // At most one label appears at one edge, and one disappears at the other.
      expect(shifts.length).toBeGreaterThanOrEqual(previous.size - 1);
      shifts.forEach(shift => expect(shift).toBeCloseTo(1, 3));
    });
  });

  it('moves the labels of a reversed axis', () => {
    const { container } = renderChart(100, { reversed: true });
    const before = getLabels(container);
    setViewport({ x: { start: 0.3, end: 0.6 } });
    const first = getLabels(container);
    setViewport({ x: { start: 0.3 + 0.3 / 400, end: 0.6 + 0.3 / 400 } });
    const second = getLabels(container);
    expect(before.size).toBeGreaterThan(0);
    const kept = [...first.keys()].filter(label => second.has(label));
    expect(kept.length).toBeGreaterThan(first.size - 2);
    const shifts = new Set(kept.map(label => Math.round(Number(second.get(label)) - Number(first.get(label)))));
    expect(shifts.size).toBe(1);
    expect([...shifts][0]).toBe(1);
  });

  it('keeps the labels moving on an axis that shows only a few of its many ticks', () => {
    const { container } = renderChart(2000);
    expectLabelsToFollowPan(panByPixels(container, 0.65, 0.07, 30), 2);
  });

  // The end of the window moves over the tick at index 5040, where a new block of ticks starts.
  it('keeps the labels moving on a very deeply zoomed axis with a lot of data', () => {
    // This many ticks are slow to render, so there are only as many as it takes to start the second block, and only
    // a few steps around its start. Repeating the texts, which are still unique in the window, saves measuring them.
    const lastIndex = 5099;
    const { container } = renderChart(lastIndex + 1, { tickFormatter: (name: string) => name.slice(-2) });
    expectLabelsToFollowPan(panByPixels(container, 4979.5 / lastIndex, 60 / lastIndex, 8), 2);
  });

  it('draws the grid lines at the ticks', () => {
    const { container } = renderChart(100);
    panByPixels(container, 0.3, 0.3, 10);
    const tickLines = getXs(container, '.recharts-xAxis-tick-lines line');
    expect(tickLines.length).toBeGreaterThan(3);
    expect(getXs(container, '.recharts-cartesian-grid-vertical line')).toEqual(expect.arrayContaining(tickLines));
    // And one more line at each edge of the plot area
    expect(getXs(container, '.recharts-cartesian-grid-vertical line')).toHaveLength(tickLines.length + 2);
  });

  it('does not show labels that the edge of the chart would cut off', () => {
    const { container } = renderChart(100, {}, 5);
    panByPixels(container, 0.3, 0.3, 40).forEach(labels => {
      labels.forEach(x => {
        expect(x).toBeGreaterThanOrEqual(LABEL_WIDTH / 2 - 0.5);
        expect(x).toBeLessThanOrEqual(410 - LABEL_WIDTH / 2 + 0.5);
      });
    });
  });

  it('shows the first and the last label when panned to the ends', () => {
    const { container } = renderChart(100, { interval: 'preserveStartEnd' }, 5);
    setViewport({ x: { start: 0, end: 0.2 } });
    expect(getLabels(container).get('#0')).toBeCloseTo(LABEL_WIDTH / 2, 3);
    setViewport({ x: { start: 0.8, end: 1 } });
    expect(getLabels(container).get('#99')).toBeCloseTo(410 - LABEL_WIDTH / 2, 3);
  });

  it('shows the last label when panned to the end of a domain that is smaller than the data', () => {
    const { container } = renderChart(
      101,
      { type: 'number', dataKey: 'uv', scale: 'time', domain: [0, 50], allowDataOverflow: true },
      5,
    );
    setViewport({ x: { start: 0.8, end: 1 } });
    expect(getLabels(container).get('50')).toBeCloseTo(410 - LABEL_WIDTH / 2, 3);
  });

  it('never leaves the axis without labels when a number interval is larger than the visible window', () => {
    const { container } = renderChart(101, { interval: 49 });
    panByPixels(container, 0.1, 0.1, 80).forEach(labels => {
      expect(labels.size).toBeGreaterThan(0);
    });
  });

  it('shows a visible tick that a number interval would skip, when the ticks are not evenly spaced', () => {
    const { container } = renderChart(101, {
      type: 'number',
      dataKey: 'uv',
      domain: [0, 1000],
      ticks: [...Array.from({ length: 100 }, (_, i) => i), 1000],
      interval: 2,
    });
    setViewport({ x: { start: 0.9, end: 1 } });
    expect([...getLabels(container).keys()]).toEqual(['1000']);
    expect(getXs(container, '.recharts-cartesian-grid-vertical line')).toContain(450);
  });

  it('measures the text that it shows at the edge, when tickFormatter depends on the index', () => {
    // Only the first label that the axis shows is long. It would not fit at the left edge of the chart.
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function measure(this: Element) {
      return getMockDomRect({ width: this.textContent?.startsWith('long') ? 100 : LABEL_WIDTH, height: 10 });
    });
    const { container } = renderChart(
      100,
      { tickFormatter: (value, index) => (index === 0 ? `long ${value}` : String(value)) },
      5,
    );
    panByPixels(container, 0.3, 0.3, 40).forEach(labels => {
      expect(labels.size).toBeGreaterThan(1);
      labels.forEach((x, text) => {
        const width = text.startsWith('long') ? 100 : LABEL_WIDTH;
        expect(x, text).toBeGreaterThanOrEqual(width / 2 - 0.5);
      });
    });
  });

  it('chooses the same ticks as before zooming after a reset', () => {
    const { container } = renderChart(100);
    const before = getLabels(container);
    setViewport({ x: { start: 0.3, end: 0.6 } });
    expect(getLabels(container)).not.toEqual(before);
    act(() => {
      zoomApi.reset();
    });
    expect(getLabels(container)).toEqual(before);
  });
});
