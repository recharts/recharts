import React from 'react';
import { act, render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { Bar, Brush, ComposedChart, Line, LineChart, Margin, Tooltip, TooltipProps, XAxis, YAxis } from '../../../src';
import { useAppDispatch } from '../../../src/state/hooks';
import { setAxisViewport } from '../../../src/state/zoomSlice';
import { AxisViewport } from '../../../src/util/zoom/viewport';
import { assertNotNull } from '../../helper/assertNotNull';
import { ZoomViewportProbe } from '../../helper/splitZoomProps';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { expectTooltipPayload, showTooltipOnCoordinate } from '../../component/Tooltip/tooltipTestHelpers';

const data = [
  { name: 'A', value: 10 },
  { name: 'B', value: 20 },
  { name: 'C', value: 30 },
  { name: 'D', value: 40 },
];

type Zoom = (viewport: AxisViewport) => void;

function ZoomControl({ onZoom }: { onZoom: (zoom: Zoom) => void }): null {
  const dispatch = useAppDispatch();
  onZoom(viewport => act(() => dispatch(setAxisViewport({ dimension: 'x', viewport }))));
  return null;
}

function cursorPath(container: Element): string | null | undefined {
  return container.querySelector('.recharts-tooltip-cursor')?.getAttribute('d');
}

describe('defaultIndex tooltip while zoomed', () => {
  function renderChart() {
    let zoom: Zoom = () => {};
    const { container } = render(
      <LineChart width={320} height={240} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip defaultIndex={1} />
        <Line dataKey="value" isAnimationActive={false} />
        <ZoomControl
          onZoom={z => {
            zoom = z;
          }}
        />
      </LineChart>,
    );
    return { container, zoom: (viewport: AxisViewport) => zoom(viewport) };
  }

  it('follows its point while the point is in view', () => {
    const { container, zoom } = renderChart();
    expectTooltipPayload(container, 'B', ['value : 20']);
    const before = cursorPath(container);

    zoom({ start: 0, end: 0.5 });
    expectTooltipPayload(container, 'B', ['value : 20']);
    expect(cursorPath(container)).not.toEqual(before);
  });

  it('hides while its point is out of view, and shows again when it is back', () => {
    const { container, zoom } = renderChart();

    zoom({ start: 0.5, end: 1 });
    expect(cursorPath(container)).toBeUndefined();
    const wrapper = container.querySelector<HTMLElement>('.recharts-tooltip-wrapper');
    assertNotNull(wrapper);
    expect(wrapper.style.visibility).toBe('hidden');

    zoom({ start: 0, end: 1 });
    expectTooltipPayload(container, 'B', ['value : 20']);
  });
});

describe('synced tooltip while the receiving chart is zoomed', () => {
  beforeEach(() => {
    // the pointer coordinates below are relative to a chart at the top left of the page
    mockGetBoundingClientRect({ x: 0, y: 0, width: 320, height: 240 });
  });

  function renderCharts(content?: TooltipProps['content'], receiverMargin?: Margin) {
    const charts = (withSource: boolean) => (
      <>
        {withSource && (
          <div id="source">
            <LineChart width={320} height={240} data={data} syncId="zoomed">
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip content={content} />
              <Line dataKey="value" isAnimationActive={false} />
            </LineChart>
          </div>
        )}
        <div id="receiver">
          <LineChart width={320} height={240} data={data} syncId="zoomed" margin={receiverMargin}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip content={content} />
            <Line dataKey="value" isAnimationActive={false} />
            <ZoomViewportProbe initialViewport={{ x: { start: 1 / 3, end: 1 } }} />
          </LineChart>
        </div>
      </>
    );
    // The source mounts after the receiver zoomed in, so it keeps its full view until the next zoom change.
    const { container, rerender } = render(charts(false));
    rerender(charts(true));
    const source = container.querySelector('#source');
    const receiver = container.querySelector('#receiver');
    assertNotNull(source);
    assertNotNull(receiver);
    return { source, receiver };
  }

  it('hides while the synced point is out of its view', () => {
    const { source, receiver } = renderCharts();
    // A, at the left edge of the source plot
    showTooltipOnCoordinate(source, '.recharts-wrapper', { clientX: 66, clientY: 100 });

    expectTooltipPayload(source, 'A', ['value : 10']);
    expect(cursorPath(receiver)).toBeUndefined();
  });

  it('places the synced point on its own zoomed axis', () => {
    const { source, receiver } = renderCharts();
    // C, two thirds across the source plot, is half way across the zoomed receiver
    showTooltipOnCoordinate(source, '.recharts-wrapper', { clientX: 232, clientY: 100 });

    expectTooltipPayload(source, 'C', ['value : 30']);
    expectTooltipPayload(receiver, 'C', ['value : 30']);
    expect(cursorPath(source)).toBe('M231.667,5L231.667,205');
    expect(cursorPath(receiver)).toBe('M190,5L190,205');
  });

  it("keeps the source pointer's vertical position", () => {
    const { source, receiver } = renderCharts(({ coordinate }) => (
      <span className="coordinate-y">{coordinate?.y}</span>
    ));
    showTooltipOnCoordinate(source, '.recharts-wrapper', { clientX: 232, clientY: 30 });

    const sourceY = source.querySelector('.coordinate-y')?.textContent;
    expect(sourceY).toBe('30');
    expect(receiver.querySelector('.coordinate-y')?.textContent).toBe(sourceY);
  });

  it('shows a point in view when the receiver plot does not reach the middle of the chart', () => {
    const { source, receiver } = renderCharts(undefined, { top: 5, right: 5, bottom: 150, left: 5 });
    showTooltipOnCoordinate(source, '.recharts-wrapper', { clientX: 232, clientY: 30 });

    expectTooltipPayload(receiver, 'C', ['value : 30']);
  });
});

describe('tooltip over the axis padding while zoomed', () => {
  // The plot area is 300px in both dimensions, from 0 to 300. The padding leaves 50 to 250 for the data.
  const size = { width: 300, height: 300, margin: { top: 0, right: 0, bottom: 0, left: 0 } };
  const viewport = { start: 0.25, end: 0.75 };
  const eightRows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((name, index) => ({ name, value: index + 1 }));

  beforeEach(() => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 300, height: 300 });
  });

  const items = [
    { item: 'Bar', element: <Bar dataKey="value" isAnimationActive={false} />, first: 'C', last: 'F' },
    { item: 'Line', element: <Line dataKey="value" isAnimationActive={false} />, first: 'C', last: 'F' },
  ];

  function hoverLabel(container: HTMLElement, layout: 'horizontal' | 'vertical', position: number) {
    showTooltipOnCoordinate(
      container,
      '.recharts-wrapper',
      layout === 'horizontal' ? { clientX: position, clientY: 150 } : { clientX: 150, clientY: position },
    );
    return container.querySelector('.recharts-tooltip-label')?.textContent;
  }

  describe.each(items)('with $item', ({ element, first, last }) => {
    it.each([false, true])('shows the nearest visible point in a horizontal chart, reversed=%s', reversed => {
      const { container } = render(
        <ComposedChart {...size} data={eightRows}>
          <XAxis dataKey="name" hide padding={{ left: 50, right: 50 }} reversed={reversed} />
          <Tooltip />
          {element}
          <ZoomViewportProbe initialViewport={{ x: viewport }} />
        </ComposedChart>,
      );
      expect(hoverLabel(container, 'horizontal', 5)).toBe(reversed ? last : first);
      expect(hoverLabel(container, 'horizontal', 45)).toBe(reversed ? last : first);
      expect(hoverLabel(container, 'horizontal', 255)).toBe(reversed ? first : last);
      expect(hoverLabel(container, 'horizontal', 295)).toBe(reversed ? first : last);
    });

    it('shows the nearest visible point in a vertical chart', () => {
      const { container } = render(
        <ComposedChart {...size} data={eightRows} layout="vertical">
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="name" hide padding={{ top: 50, bottom: 50 }} />
          <Tooltip />
          {element}
          <ZoomViewportProbe initialViewport={{ y: viewport }} />
        </ComposedChart>,
      );
      expect(hoverLabel(container, 'vertical', 5)).toBe(first);
      expect(hoverLabel(container, 'vertical', 295)).toBe(last);
    });
  });

  it('shows the first and the last point that a Brush selects', () => {
    const { container } = render(
      <ComposedChart {...size} data={eightRows}>
        <XAxis dataKey="name" hide padding={{ left: 50, right: 50 }} />
        <Tooltip />
        <Bar dataKey="value" isAnimationActive={false} />
        <Brush startIndex={2} endIndex={5} />
      </ComposedChart>,
    );
    expect(hoverLabel(container, 'horizontal', 5)).toBe('C');
    expect(hoverLabel(container, 'horizontal', 295)).toBe('F');
  });

  it('still shows a bar whose middle is outside of the view', () => {
    const { container } = render(
      <ComposedChart {...size} data={eightRows}>
        <XAxis dataKey="name" hide padding={{ left: 50, right: 50 }} />
        <Tooltip />
        <Bar dataKey="value" isAnimationActive={false} />
        <ZoomViewportProbe initialViewport={{ x: { start: 0.2, end: 0.7 } }} />
      </ComposedChart>,
    );
    // B takes the fractions 0.125 to 0.25, so only its last part is visible, from 50 to 70.
    expect(hoverLabel(container, 'horizontal', 60)).toBe('B');
    expect(hoverLabel(container, 'horizontal', 5)).toBe('B');
  });
});
