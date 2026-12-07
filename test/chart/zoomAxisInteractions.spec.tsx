import * as React from 'react';
import { act, render, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Line, LineChart, XAxis, YAxis, ZoomAndPan } from '../../src';
import type { ZoomAndPanProps } from '../../src';
import { assertNotNull } from '../helper/assertNotNull';
import { splitZoomProps, ZoomChartProps } from '../helper/splitZoomProps';

const data = Array.from({ length: 20 }, (_, i) => ({ name: `#${i}`, uv: 1000 + i * 50 }));

function renderChart(zoom: ZoomChartProps & ZoomAndPanProps) {
  const { chartProps, gestureProps } = splitZoomProps(zoom);
  const utils = render(
    <LineChart width={400} height={300} data={data} {...chartProps}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line type="monotone" dataKey="uv" isAnimationActive={false} />
      <ZoomAndPan {...gestureProps} />
    </LineChart>,
  );
  const wrapper = utils.container.querySelector<HTMLElement>('.recharts-wrapper');
  assertNotNull(wrapper);
  return { ...utils, wrapper };
}

function flushRaf(): void {
  act(() => {
    vi.runOnlyPendingTimers();
  });
}

describe('axis interactions', () => {
  it('wheel over the x-axis band (below the plot) zooms only x', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ axis: 'xy', onZoomViewportChange });
    const xAxis = wrapper.querySelector('.recharts-xAxis');
    if (xAxis == null) {
      throw new Error('Expected an x axis');
    }
    fireEvent.wheel(xAxis, { deltaY: -100, clientX: 200, clientY: 296, ctrlKey: true });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const last = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeLessThan(1);
    expect(last.y).toEqual({ start: 0, end: 1 });
  });

  it('Shift + wheel over the plot pans instead of zooming', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      axis: 'x',
      defaultZoomViewport: { x: { start: 0.3, end: 0.6 } },
      onZoomViewportChange,
    });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    onZoomViewportChange.mockClear();
    // Plot centre, with Shift held: pans x rather than zooming.
    fireEvent.wheel(wrapper, { deltaY: 100, clientX: 200, clientY: 150, shiftKey: true });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const last = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeCloseTo(0.3, 5);
    expect(last.x.start).not.toBeCloseTo(0.3, 3);
  });

  it('does nothing over an axis when axisInteractions is off', () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ axis: 'xy', axisInteractions: false, onZoomViewportChange });
    const xAxis = wrapper.querySelector('.recharts-xAxis');
    if (xAxis == null) {
      throw new Error('Expected an x axis');
    }
    fireEvent.wheel(xAxis, { deltaY: -100, clientX: 200, clientY: 296, ctrlKey: true });
    flushRaf();
    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  /*
   * The tick labels are rendered in their own z-index layer, outside the axis group, and the rest of
   * the band is empty SVG, so the event target alone cannot identify the band. The region has to be
   * measured from the pointer position.
   */
  it('wheel over the x-axis band zooms only x when the target is the chart surface', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ axis: 'xy', onZoomViewportChange });
    // The 30px x-axis band sits 265px to 295px below the top of the 300px chart.
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 280, ctrlKey: true });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const last = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeLessThan(1);
    expect(last.y).toEqual({ start: 0, end: 1 });
  });

  it('wheel over the tick labels zooms only x', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ axis: 'xy', onZoomViewportChange });
    const tickLabels = wrapper.querySelector('.recharts-xAxis-tick-labels');
    if (tickLabels == null) {
      throw new Error('Expected x axis tick labels');
    }
    fireEvent.wheel(tickLabels, { deltaY: -100, clientX: 200, clientY: 280, ctrlKey: true });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const last = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeLessThan(1);
    expect(last.y).toEqual({ start: 0, end: 1 });
  });

  it('wheel over the y-axis band zooms only y', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ axis: 'xy', onZoomViewportChange });
    // The 60px y-axis band sits left of the plot, which starts 65px from the left edge.
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 30, clientY: 150, ctrlKey: true });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const last = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.y.end - last.y.start).toBeLessThan(1);
    expect(last.x).toEqual({ start: 0, end: 1 });
  });

  it('does not treat an unrelated chart margin as an axis', () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ axis: 'xy', onZoomViewportChange });

    // The x-axis band ends at 295px; 295px to 300px is the default margin.
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 299, ctrlKey: true });
    flushRaf();

    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });
});
