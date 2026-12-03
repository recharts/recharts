import React from 'react';
import { act, render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { Line, LineChart, Margin, Tooltip, TooltipProps, XAxis, YAxis } from '../../../src';
import { useAppDispatch } from '../../../src/state/hooks';
import { setAxisViewport } from '../../../src/state/zoomSlice';
import { ViewportRatios } from '../../../src/util/zoom/viewport';
import { assertNotNull } from '../../helper/assertNotNull';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { expectTooltipPayload, showTooltipOnCoordinate } from '../../component/Tooltip/tooltipTestHelpers';

const data = [
  { name: 'A', value: 10 },
  { name: 'B', value: 20 },
  { name: 'C', value: 30 },
  { name: 'D', value: 40 },
];

type Zoom = (viewport: ViewportRatios) => void;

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
    return { container, zoom: (viewport: ViewportRatios) => zoom(viewport) };
  }

  it('follows its point while the point is in view', () => {
    const { container, zoom } = renderChart();
    expectTooltipPayload(container, 'B', ['value : 20']);
    const before = cursorPath(container);

    zoom({ startRatio: 0, endRatio: 0.5 });
    expectTooltipPayload(container, 'B', ['value : 20']);
    expect(cursorPath(container)).not.toEqual(before);
  });

  it('hides while its point is out of view, and shows again when it is back', () => {
    const { container, zoom } = renderChart();

    zoom({ startRatio: 0.5, endRatio: 1 });
    expect(cursorPath(container)).toBeUndefined();
    const wrapper = container.querySelector<HTMLElement>('.recharts-tooltip-wrapper');
    assertNotNull(wrapper);
    expect(wrapper.style.visibility).toBe('hidden');

    zoom({ startRatio: 0, endRatio: 1 });
    expectTooltipPayload(container, 'B', ['value : 20']);
  });
});

describe('synced tooltip while the receiving chart is zoomed', () => {
  beforeEach(() => {
    // the pointer coordinates below are relative to a chart at the top left of the page
    mockGetBoundingClientRect({ x: 0, y: 0, width: 320, height: 240 });
  });

  function renderCharts(content?: TooltipProps['content'], receiverMargin?: Margin) {
    let zoom: Zoom = () => {};
    const { container } = render(
      <>
        <div id="source">
          <LineChart width={320} height={240} data={data} syncId="zoomed">
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip content={content} />
            <Line dataKey="value" isAnimationActive={false} />
          </LineChart>
        </div>
        <div id="receiver">
          <LineChart width={320} height={240} data={data} syncId="zoomed" margin={receiverMargin}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip content={content} />
            <Line dataKey="value" isAnimationActive={false} />
            <ZoomControl
              onZoom={z => {
                zoom = z;
              }}
            />
          </LineChart>
        </div>
      </>,
    );
    const source = container.querySelector('#source');
    const receiver = container.querySelector('#receiver');
    assertNotNull(source);
    assertNotNull(receiver);
    // the receiver shows B to D, from 1/3 to 1 of its x axis
    zoom({ startRatio: 1 / 3, endRatio: 1 });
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
