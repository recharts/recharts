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
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ axis: 'x', onZoomViewportChange });
    fireEvent.keyDown(wrapper, { key: '+' });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const last = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeLessThan(1);
  });

  it('resets on "0"', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      axis: 'x',
      defaultZoomViewport: { x: { start: 0.2, end: 0.6 } },
      onZoomViewportChange,
    });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    fireEvent.keyDown(wrapper, { key: '0' });
    await waitFor(() => {
      const last = onZoomViewportChange.mock.lastCall?.[0];
      assertNotNull(last);
      expect(last.x).toEqual({ start: 0, end: 1 });
    });
  });

  it('leaves unmodified arrow keys to accessibility navigation', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      axis: 'x',
      defaultZoomViewport: { x: { start: 0.3, end: 0.6 } },
      onZoomViewportChange,
    });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    onZoomViewportChange.mockClear();
    const bubblesPastChart = vi.fn();
    wrapper.parentElement?.addEventListener('keydown', bubblesPastChart);

    expect(fireEvent.keyDown(wrapper, { key: 'ArrowRight' })).toBe(true);
    flushRaf();

    expect(onZoomViewportChange).not.toHaveBeenCalled();
    expect(bubblesPastChart).toHaveBeenCalledOnce();
  });

  it('pans by keyboardPanStep of the visible window with Shift+arrow', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      axis: 'x',
      defaultZoomViewport: { x: { start: 0.3, end: 0.6 } },
      keyboardPanStep: 0.2,
      onZoomViewportChange,
    });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    onZoomViewportChange.mockClear();
    fireEvent.keyDown(wrapper, { key: 'ArrowRight', shiftKey: true });
    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const last = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeCloseTo(0.3, 5);
    expect(last.x.start).toBeCloseTo(0.36, 5);
  });

  it('does nothing when keyboard is disabled', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ axis: 'x', keyboard: false, onZoomViewportChange });
    fireEvent.keyDown(wrapper, { key: '+' });
    flushRaf();
    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('preserves browser zoom shortcuts', async () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ axis: 'x', onZoomViewportChange });
    fireEvent.keyDown(wrapper, { key: '+', ctrlKey: true });
    fireEvent.keyDown(wrapper, { key: '-', metaKey: true });
    fireEvent.keyDown(wrapper, { key: '0', ctrlKey: true });
    flushRaf();
    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('ignores keyboard events from embedded controls', async () => {
    const onZoomViewportChange = vi.fn();
    const utils = render(
      <LineChart width={400} height={300} data={data} onZoomViewportChange={onZoomViewportChange}>
        <XAxis dataKey="name" />
        <YAxis />
        <Line type="monotone" dataKey="uv" isAnimationActive={false} />
        <foreignObject>
          <input aria-label="zoom test input" />
        </foreignObject>
        <ZoomAndPan axis="x" />
      </LineChart>,
    );
    const input = utils.getByLabelText('zoom test input');
    fireEvent.keyDown(input, { key: '+' });
    fireEvent.keyDown(input, { key: 'ArrowRight', shiftKey: true });
    fireEvent.keyDown(input, { key: 'Escape' });
    flushRaf();
    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });
});
