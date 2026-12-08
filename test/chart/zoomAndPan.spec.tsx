import * as React from 'react';
import { act, render, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { defaultZoomTouchBindings } from '../../src/chart/zoom/touchGesture';
import { defaultZoomWheelBindings, Line, LineChart, XAxis, YAxis, ZoomAndPan } from '../../src';
import type { ZoomAndPanProps } from '../../src';
import { assertNotNull } from '../helper/assertNotNull';
import { splitZoomProps, ZoomChartProps } from '../helper/splitZoomProps';

const data = Array.from({ length: 20 }, (_, i) => ({ name: `#${i}`, uv: 1000 + i * 50 }));

function flushRaf(): void {
  act(() => {
    vi.runOnlyPendingTimers();
  });
}

function renderChart(zoomProps: ZoomChartProps & ZoomAndPanProps = {}) {
  const { chartProps, gestureProps } = splitZoomProps(zoomProps);
  const utils = render(
    <LineChart width={400} height={300} data={data} {...chartProps}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line dataKey="uv" isAnimationActive={false} />
      <ZoomAndPan {...gestureProps} />
    </LineChart>,
  );
  const wrapper = utils.container.querySelector('.recharts-wrapper');
  assertNotNull(wrapper);
  return { ...utils, wrapper };
}

describe('<ZoomAndPan />', () => {
  it('turns on wheel zoom out of the box', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ onZoomViewportChange });
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 150, ctrlKey: true });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const last = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeLessThan(1);
  });

  it('honours the axis prop (x only)', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ axis: 'x', onZoomViewportChange });
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 150, ctrlKey: true });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const last = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeLessThan(1);
    expect(last.y).toEqual({ start: 0, end: 1 });
  });

  it('does not zoom on wheel when wheel is disabled', () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ wheel: false, onZoomViewportChange });
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 150, ctrlKey: true });
    flushRaf();
    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('leaves a plain wheel to the page by default', () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ onZoomViewportChange });

    expect(fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 150 })).toBe(true);
    flushRaf();
    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('can zoom with a plain wheel', () => {
    const { wrapper } = renderChart({
      wheel: { ...defaultZoomWheelBindings, zoom: [...defaultZoomWheelBindings.zoom, {}] },
    });

    // false means the event was cancelled, i.e. the chart took it
    expect(fireEvent.wheel(wrapper, { deltaY: 100, clientX: 200, clientY: 150 })).toBe(true);
    expect(fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 150 })).toBe(false);
  });

  it('can pan with a plain wheel', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      wheel: { ...defaultZoomWheelBindings, pan: [...defaultZoomWheelBindings.pan, {}] },
      defaultZoomViewport: { x: { start: 0.25, end: 0.75 } },
      onZoomViewportChange,
    });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());

    fireEvent.wheel(wrapper, { deltaX: 100, clientX: 200, clientY: 150 });

    await waitFor(() => expect(onZoomViewportChange.mock.lastCall?.[0].x.start).toBeCloseTo(0.325));
  });

  it('keeps one-finger touch drag for tooltip/cursor by default', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ defaultZoomViewport: { x: { start: 0.25, end: 0.75 } }, onZoomViewportChange });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    onZoomViewportChange.mockClear();

    fireEvent.touchStart(wrapper, { touches: [{ clientX: 200, clientY: 150 }] });
    fireEvent.touchMove(wrapper, { touches: [{ clientX: 240, clientY: 150 }] });
    fireEvent.touchEnd(wrapper, { touches: [] });
    flushRaf();

    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('can use one-finger touch drag to pan', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      defaultZoomViewport: { x: { start: 0.25, end: 0.75 } },
      touch: { ...defaultZoomTouchBindings, oneFingerDrag: [{ action: 'pan' }] },
      onZoomViewportChange,
    });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    onZoomViewportChange.mockClear();

    fireEvent.touchStart(wrapper, { touches: [{ clientX: 200, clientY: 150 }] });
    fireEvent.touchMove(wrapper, { touches: [{ clientX: 240, clientY: 150 }] });
    fireEvent.touchEnd(wrapper, { touches: [] });

    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
  });
});

describe('zoom limits', () => {
  it('minZoom > 1 applies on mount: the chart starts at the most zoomed-out allowed view', async () => {
    const onZoomViewportChange = vi.fn();
    renderChart({ zoomLimits: { minZoom: 2 }, onZoomViewportChange });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const last = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeCloseTo(0.5, 5);
    expect(last.y.end - last.y.start).toBeCloseTo(0.5, 5);
  });

  it('minZoom > 1 clamps defaultZoomViewport and keeps double-click reset at the allowed floor', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      zoomLimits: { minZoom: 2 },
      // Wider than 1/minZoom: must be clamped on mount.
      defaultZoomViewport: { x: { start: 0.1, end: 0.9 } },
      onZoomViewportChange,
    });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const mounted = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(mounted);
    expect(mounted.x.end - mounted.x.start).toBeCloseTo(0.5, 5);

    // Zoom further in, then reset: it must land back on the floor (width 1/minZoom), not full view.
    fireEvent.wheel(wrapper, { deltaY: -240, clientX: 200, clientY: 150, ctrlKey: true });
    await waitFor(() => {
      const zoomed = onZoomViewportChange.mock.lastCall?.[0];
      assertNotNull(zoomed);
      expect(zoomed.x.end - zoomed.x.start).toBeLessThan(0.5);
    });
    onZoomViewportChange.mockClear();
    fireEvent.doubleClick(wrapper, { clientX: 200, clientY: 150 });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const reset = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(reset);
    expect(reset.x.end - reset.x.start).toBeCloseTo(0.5, 5);
  });
});
