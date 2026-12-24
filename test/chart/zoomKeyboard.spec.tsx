import * as React from 'react';
import { act, render, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { zoomBindingsX, Line, LineChart, XAxis, YAxis, ZoomAndPan } from '../../src';
import type { ZoomAndPanProps } from '../../src';
import { assertNotNull } from '../helper/assertNotNull';
import { splitZoomProps, ZoomTestProps, ZoomViewportProbe } from '../helper/splitZoomProps';

const data = Array.from({ length: 20 }, (_, i) => ({ name: `#${i}`, uv: 1000 + i * 50 }));

function renderChart(zoom: ZoomTestProps & ZoomAndPanProps) {
  const { gestureProps, viewportProbe } = splitZoomProps(zoom);
  const utils = render(
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line type="monotone" dataKey="uv" isAnimationActive={false} />
      {viewportProbe}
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

describe('keyboard zoom gestures', () => {
  it('zooms in on "+"', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({ ...zoomBindingsX, onViewportChange });
    fireEvent.keyDown(wrapper, { key: '+' });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
    const last = onViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeLessThan(1);
  });

  it('resets on "0"', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({
      ...zoomBindingsX,
      initialViewport: { x: { start: 0.2, end: 0.6 } },
      onViewportChange,
    });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
    fireEvent.keyDown(wrapper, { key: '0' });
    await waitFor(() => {
      const last = onViewportChange.mock.lastCall?.[0];
      assertNotNull(last);
      expect(last.x).toEqual({ start: 0, end: 1 });
    });
  });

  it('leaves unmodified arrow keys to accessibility navigation', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({
      ...zoomBindingsX,
      initialViewport: { x: { start: 0.3, end: 0.6 } },
      onViewportChange,
    });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
    onViewportChange.mockClear();
    const bubblesPastChart = vi.fn();
    wrapper.parentElement?.addEventListener('keydown', bubblesPastChart);

    expect(fireEvent.keyDown(wrapper, { key: 'ArrowRight' })).toBe(true);
    flushRaf();

    expect(onViewportChange).not.toHaveBeenCalled();
    expect(bubblesPastChart).toHaveBeenCalledOnce();
  });

  it('pans by keyboardPanStep of the visible window with Shift+arrow', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({
      ...zoomBindingsX,
      initialViewport: { x: { start: 0.3, end: 0.6 } },
      keyboardPanStep: 0.2,
      onViewportChange,
    });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
    onViewportChange.mockClear();
    fireEvent.keyDown(wrapper, { key: 'ArrowRight', shiftKey: true });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
    const last = onViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeCloseTo(0.3, 5);
    expect(last.x.start).toBeCloseTo(0.36, 5);
  });

  it('does nothing when keyboard is disabled', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({ ...zoomBindingsX, keyboard: false, onViewportChange });
    fireEvent.keyDown(wrapper, { key: '+' });
    flushRaf();
    expect(onViewportChange).not.toHaveBeenCalled();
  });

  it('preserves browser zoom shortcuts', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({ ...zoomBindingsX, onViewportChange });
    fireEvent.keyDown(wrapper, { key: '+', ctrlKey: true });
    fireEvent.keyDown(wrapper, { key: '-', metaKey: true });
    fireEvent.keyDown(wrapper, { key: '0', ctrlKey: true });
    flushRaf();
    expect(onViewportChange).not.toHaveBeenCalled();
  });

  it('ignores keyboard events from embedded controls', async () => {
    const onViewportChange = vi.fn();
    const utils = render(
      <LineChart width={400} height={300} data={data}>
        <ZoomViewportProbe onViewportChange={onViewportChange} />
        <XAxis dataKey="name" />
        <YAxis />
        <Line type="monotone" dataKey="uv" isAnimationActive={false} />
        <foreignObject>
          <input aria-label="zoom test input" />
        </foreignObject>
        <ZoomAndPan {...zoomBindingsX} />
      </LineChart>,
    );
    const input = utils.getByLabelText('zoom test input');
    fireEvent.keyDown(input, { key: '+' });
    fireEvent.keyDown(input, { key: 'ArrowRight', shiftKey: true });
    fireEvent.keyDown(input, { key: 'Escape' });
    flushRaf();
    expect(onViewportChange).not.toHaveBeenCalled();
  });
});
