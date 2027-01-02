import * as React from 'react';
import { act, render, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { zoomBindingsX, defaultZoomWheelBindings, Line, LineChart, XAxis, YAxis, ZoomAndPan } from '../../src';
import { defaultZoomTouchBindings } from '../../src/chart/zoom/touchGesture';
import type { ZoomAndPanProps } from '../../src';
import { assertNotNull } from '../helper/assertNotNull';
import { splitZoomProps, ZoomTestProps } from '../helper/splitZoomProps';

const data = Array.from({ length: 20 }, (_, i) => ({ name: `#${i}`, uv: 1000 + i * 50 }));

function flushRaf(): void {
  act(() => {
    vi.runOnlyPendingTimers();
  });
}

function renderChart(zoomProps: ZoomTestProps & ZoomAndPanProps = {}) {
  const { gestureProps, viewportProbe } = splitZoomProps(zoomProps);
  const utils = render(
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line dataKey="uv" isAnimationActive={false} />
      {viewportProbe}
      <ZoomAndPan {...gestureProps} />
    </LineChart>,
  );
  const wrapper = utils.container.querySelector('.recharts-wrapper');
  assertNotNull(wrapper);
  return { ...utils, wrapper };
}

describe('<ZoomAndPan />', () => {
  it('turns on wheel zoom out of the box', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({ onViewportChange });
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 150, ctrlKey: true });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
    const last = onViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeLessThan(1);
  });

  it('honours the axis prop (x only)', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({ ...zoomBindingsX, onViewportChange });
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 150, ctrlKey: true });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
    const last = onViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeLessThan(1);
    expect(last.y).toEqual({ start: 0, end: 1 });
  });

  it('does not zoom on wheel when wheel is disabled', () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({ wheel: false, onViewportChange });
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 150, ctrlKey: true });
    flushRaf();
    expect(onViewportChange).not.toHaveBeenCalled();
  });

  it('leaves a plain wheel to the page by default', () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({ onViewportChange });

    expect(fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 150 })).toBe(true);
    flushRaf();
    expect(onViewportChange).not.toHaveBeenCalled();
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
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({
      wheel: { ...defaultZoomWheelBindings, pan: [...defaultZoomWheelBindings.pan, {}] },
      initialViewport: { x: { start: 0.25, end: 0.75 } },
      onViewportChange,
    });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());

    fireEvent.wheel(wrapper, { deltaX: 100, clientX: 200, clientY: 150 });

    await waitFor(() => expect(onViewportChange.mock.lastCall?.[0].x.start).toBeCloseTo(0.325));
  });

  it('keeps one-finger touch drag for tooltip/cursor by default', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({ initialViewport: { x: { start: 0.25, end: 0.75 } }, onViewportChange });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
    onViewportChange.mockClear();

    fireEvent.touchStart(wrapper, { touches: [{ clientX: 200, clientY: 150 }] });
    fireEvent.touchMove(wrapper, { touches: [{ clientX: 240, clientY: 150 }] });
    fireEvent.touchEnd(wrapper, { touches: [] });
    flushRaf();

    expect(onViewportChange).not.toHaveBeenCalled();
  });

  it('can use one-finger touch drag to pan', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({
      initialViewport: { x: { start: 0.25, end: 0.75 } },
      touch: { ...defaultZoomTouchBindings, pan: [{ kind: 'twoFingers' }, { kind: 'oneFingerDrag' }] },
      onViewportChange,
    });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
    onViewportChange.mockClear();

    fireEvent.touchStart(wrapper, { touches: [{ clientX: 200, clientY: 150 }] });
    fireEvent.touchMove(wrapper, { touches: [{ clientX: 240, clientY: 150 }] });
    fireEvent.touchEnd(wrapper, { touches: [] });

    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
  });
});

describe('zoom limits', () => {
  it('maxZoom limits the wheel, and double-click reset returns to the full view', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({ maxZoom: 2, onViewportChange });

    // One wheel event zooms by at most one notch, so it takes several to reach maxZoom.
    for (let i = 0; i < 20; i++) {
      fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 150, ctrlKey: true });
    }
    await waitFor(() => {
      const zoomed = onViewportChange.mock.lastCall?.[0];
      assertNotNull(zoomed);
      expect(zoomed.x.end - zoomed.x.start).toBeCloseTo(0.5, 5);
    });

    fireEvent.doubleClick(wrapper, { clientX: 200, clientY: 150 });
    await waitFor(() =>
      expect(onViewportChange).toHaveBeenLastCalledWith({ x: { start: 0, end: 1 }, y: { start: 0, end: 1 } }),
    );
  });
});
