import * as React from 'react';
import { act, render, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { defaultZoomTouchBindings } from '../../src/chart/zoom/touchGesture';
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
  const wrapper = utils.container.querySelector('.recharts-wrapper');
  assertNotNull(wrapper);
  return { ...utils, wrapper };
}

function flushRaf(): void {
  act(() => {
    vi.runOnlyPendingTimers();
  });
}

function touchTap(target: Element, clientX: number, clientY: number): void {
  fireEvent.touchStart(target, { touches: [{ clientX, clientY }] });
  fireEvent.touchEnd(target, { touches: [] });
}

describe('touch zoom gestures', () => {
  it('does not render axis touch blockers when touch is disabled', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockReturnValue({
      matches: true,
      media: '(any-pointer: coarse)',
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    });

    try {
      const { container, wrapper } = renderChart({ axis: 'xy', touch: false });
      expect(container.querySelector('[data-recharts-zoom-axis-target]')).toBeNull();
      expect(
        fireEvent.touchStart(wrapper, {
          cancelable: true,
          touches: [{ clientX: 200, clientY: 296 }],
        }),
      ).toBe(true);
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it('leaves touch axis pan and pinch disabled when axisInteractions is false', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      axis: 'xy',
      axisInteractions: false,
      defaultZoomViewport: { x: { start: 0.2, end: 0.6 } },
      onZoomViewportChange,
    });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    onZoomViewportChange.mockClear();
    const xAxis = wrapper.querySelector('.recharts-xAxis');
    if (xAxis == null) {
      throw new Error('Expected an x axis');
    }

    expect(
      fireEvent.touchStart(xAxis, {
        cancelable: true,
        touches: [{ clientX: 180, clientY: 290 }],
      }),
    ).toBe(true);
    fireEvent.touchMove(xAxis, { cancelable: true, touches: [{ clientX: 230, clientY: 290 }] });
    fireEvent.touchEnd(xAxis, { touches: [] });

    expect(
      fireEvent.touchStart(xAxis, {
        cancelable: true,
        touches: [
          { clientX: 150, clientY: 290 },
          { clientX: 250, clientY: 290 },
        ],
      }),
    ).toBe(true);
    fireEvent.touchMove(xAxis, {
      cancelable: true,
      touches: [
        { clientX: 100, clientY: 290 },
        { clientX: 300, clientY: 290 },
      ],
    });
    fireEvent.touchEnd(xAxis, { touches: [] });
    flushRaf();

    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('double-tap then drag up zooms in (Google-Maps gesture)', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ axis: 'xy', onZoomViewportChange });
    // First tap.
    fireEvent.touchStart(wrapper, { touches: [{ clientX: 150, clientY: 150 }] });
    fireEvent.touchEnd(wrapper, { touches: [] });
    // Second tap, held, then dragged up.
    fireEvent.touchStart(wrapper, { touches: [{ clientX: 150, clientY: 150 }] });
    fireEvent.touchMove(wrapper, { touches: [{ clientX: 150, clientY: 100 }] });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const last = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeLessThan(1);
  });

  it('double-tap then drag selects a region and zooms into it', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      axis: 'xy',
      touch: { ...defaultZoomTouchBindings, doubleTapDrag: [{ action: 'select' }] },
      onZoomViewportChange,
    });
    fireEvent.touchStart(wrapper, { touches: [{ clientX: 150, clientY: 150 }] });
    fireEvent.touchEnd(wrapper, { touches: [] });
    fireEvent.touchStart(wrapper, { touches: [{ clientX: 150, clientY: 150 }] });
    fireEvent.touchMove(wrapper, { touches: [{ clientX: 220, clientY: 100 }] });
    fireEvent.touchEnd(wrapper, { touches: [] });

    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const last = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeLessThan(1);
    expect(last.y.end - last.y.start).toBeLessThan(1);
  });

  it('double-tap then drag reports the selected region to onSelect instead of zooming', async () => {
    const onZoomViewportChange = vi.fn();
    const onSelect = vi.fn();
    const { wrapper } = renderChart({
      axis: 'xy',
      touch: { ...defaultZoomTouchBindings, doubleTapDrag: [{ action: 'select' }] },
      onSelect,
      onZoomViewportChange,
    });
    fireEvent.touchStart(wrapper, { touches: [{ clientX: 150, clientY: 150 }] });
    fireEvent.touchEnd(wrapper, { touches: [] });
    fireEvent.touchStart(wrapper, { touches: [{ clientX: 150, clientY: 150 }] });
    fireEvent.touchMove(wrapper, { touches: [{ clientX: 220, clientY: 100 }] });
    fireEvent.touchEnd(wrapper, { touches: [] });

    await waitFor(() => expect(onSelect).toHaveBeenCalled());
    expect(onSelect.mock.lastCall?.[0]).toMatchObject({
      x: expect.objectContaining({ start: expect.any(Number), end: expect.any(Number) }),
      y: expect.objectContaining({ start: expect.any(Number), end: expect.any(Number) }),
    });
    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('double-tap resets', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      axis: 'x',
      defaultZoomViewport: { x: { start: 0.2, end: 0.6 } },
      onZoomViewportChange,
    });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const tap = { touches: [{ clientX: 150, clientY: 150 }] };
    const release = { touches: [] };
    fireEvent.touchStart(wrapper, tap);
    fireEvent.touchEnd(wrapper, release);
    fireEvent.touchStart(wrapper, tap);
    fireEvent.touchEnd(wrapper, release);
    await waitFor(() => {
      const last = onZoomViewportChange.mock.lastCall?.[0];
      assertNotNull(last);
      expect(last.x).toEqual({ start: 0, end: 1 });
    });
  });

  it('does not combine spatially distant taps', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      axis: 'x',
      defaultZoomViewport: { x: { start: 0.2, end: 0.6 } },
      onZoomViewportChange,
    });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    onZoomViewportChange.mockClear();

    touchTap(wrapper, 120, 120);
    touchTap(wrapper, 320, 120);
    flushRaf();

    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('does not register a panning touch as the first tap', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      axis: 'x',
      touch: { ...defaultZoomTouchBindings, oneFingerDrag: [{ action: 'pan' }] },
      defaultZoomViewport: { x: { start: 0.2, end: 0.6 } },
      onZoomViewportChange,
    });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    onZoomViewportChange.mockClear();

    fireEvent.touchStart(wrapper, { touches: [{ clientX: 150, clientY: 150 }] });
    fireEvent.touchMove(wrapper, { cancelable: true, touches: [{ clientX: 210, clientY: 150 }] });
    fireEvent.touchEnd(wrapper, { touches: [] });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    onZoomViewportChange.mockClear();

    touchTap(wrapper, 210, 150);
    flushRaf();

    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('invalidates a tap candidate on axis, pinch, and touchcancel sequences', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      axis: 'x',
      defaultZoomViewport: { x: { start: 0.2, end: 0.6 } },
      onZoomViewportChange,
    });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    onZoomViewportChange.mockClear();
    const xAxis = wrapper.querySelector('.recharts-xAxis');
    if (xAxis == null) {
      throw new Error('Expected an x axis');
    }

    touchTap(wrapper, 150, 150);
    fireEvent.touchStart(xAxis, { cancelable: true, touches: [{ clientX: 150, clientY: 290 }] });
    fireEvent.touchEnd(xAxis, { touches: [] });
    touchTap(wrapper, 150, 150);

    fireEvent.touchStart(wrapper, {
      cancelable: true,
      touches: [
        { clientX: 130, clientY: 150 },
        { clientX: 170, clientY: 150 },
      ],
    });
    fireEvent.touchEnd(wrapper, { touches: [] });
    touchTap(wrapper, 150, 150);

    fireEvent.touchCancel(wrapper, { touches: [] });
    touchTap(wrapper, 150, 150);
    flushRaf();

    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('leaves outside touches to the page and keeps them out of double-tap and pinch state', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      axis: 'x',
      defaultZoomViewport: { x: { start: 0.2, end: 0.6 } },
      onZoomViewportChange,
    });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    onZoomViewportChange.mockClear();

    // 295px to 300px is the margin below the x-axis band, so the page keeps the gesture.
    touchTap(wrapper, 150, 150);
    expect(
      fireEvent.touchStart(wrapper, {
        cancelable: true,
        touches: [
          { clientX: 130, clientY: 299 },
          { clientX: 170, clientY: 299 },
        ],
      }),
    ).toBe(true);
    expect(
      fireEvent.touchMove(wrapper, {
        cancelable: true,
        touches: [
          { clientX: 100, clientY: 299 },
          { clientX: 200, clientY: 299 },
        ],
      }),
    ).toBe(true);
    fireEvent.touchEnd(wrapper, { touches: [] });
    touchTap(wrapper, 150, 150);
    flushRaf();

    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('pinches only x over the x-axis band', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ axis: 'xy', onZoomViewportChange });

    // Two fingers inside the 30px x-axis band, below the plot.
    fireEvent.touchStart(wrapper, {
      cancelable: true,
      touches: [
        { clientX: 150, clientY: 280 },
        { clientX: 250, clientY: 280 },
      ],
    });
    fireEvent.touchMove(wrapper, {
      cancelable: true,
      touches: [
        { clientX: 100, clientY: 280 },
        { clientX: 300, clientY: 280 },
      ],
    });
    fireEvent.touchEnd(wrapper, { touches: [] });

    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const last = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeLessThan(1);
    expect(last.y).toEqual({ start: 0, end: 1 });
  });

  it('does not reset when a pending double-tap is cancelled', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      axis: 'x',
      defaultZoomViewport: { x: { start: 0.2, end: 0.6 } },
      onZoomViewportChange,
    });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    onZoomViewportChange.mockClear();

    const tap = { touches: [{ clientX: 150, clientY: 150 }] };
    fireEvent.touchStart(wrapper, tap);
    fireEvent.touchEnd(wrapper, { touches: [] });
    fireEvent.touchStart(wrapper, tap);
    fireEvent.touchCancel(wrapper, { touches: [] });

    flushRaf();
    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('does not commit a double-tap-drag selection when cancelled', async () => {
    const onZoomViewportChange = vi.fn();
    const onSelect = vi.fn();
    const { wrapper } = renderChart({
      axis: 'xy',
      touch: { ...defaultZoomTouchBindings, doubleTapDrag: [{ action: 'select' }] },
      onSelect,
      onZoomViewportChange,
    });

    fireEvent.touchStart(wrapper, { touches: [{ clientX: 150, clientY: 150 }] });
    fireEvent.touchEnd(wrapper, { touches: [] });
    fireEvent.touchStart(wrapper, { touches: [{ clientX: 150, clientY: 150 }] });
    fireEvent.touchMove(wrapper, { touches: [{ clientX: 220, clientY: 100 }] });
    fireEvent.touchCancel(wrapper, { touches: [] });

    flushRaf();
    expect(onSelect).not.toHaveBeenCalled();
    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('does nothing when touch is disabled', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ axis: 'xy', touch: false, onZoomViewportChange });
    fireEvent.touchStart(wrapper, {
      touches: [
        { clientX: 150, clientY: 150 },
        { clientX: 250, clientY: 150 },
      ],
    });
    fireEvent.touchMove(wrapper, {
      touches: [
        { clientX: 100, clientY: 150 },
        { clientX: 300, clientY: 150 },
      ],
    });
    flushRaf();
    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });
});
