import React from 'react';
import { act, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Line, LineChart, XAxis, YAxis, ZoomAndPan, ZoomAndPanProps } from '../../../src';
import { useAppStateReader } from '../../../src/state/hooks';
import { RechartsRootState } from '../../../src/state/store';
import { assertNotNull } from '../../helper/assertNotNull';
import { pointerEvent } from './zoomGestureTestHelpers';

const data = Array.from({ length: 10 }, (_, i) => ({ name: `#${i}`, value: i * 10 }));

function StateReader({ onState }: { onState: (read: () => RechartsRootState | undefined) => void }): null {
  onState(useAppStateReader());
  return null;
}

type RenderedChart = {
  wrapper: HTMLElement;
  container: HTMLElement;
  state: () => RechartsRootState | undefined;
  rerender: (props: ZoomAndPanProps | null) => void;
};

/*
 * jsdom lays nothing out, so client coordinates are chart-wrapper pixels. With a 60px YAxis, a 30px
 * XAxis and the default 5px margin, the 400x300 chart has a 330x260 plot area from (65, 5).
 */
function renderChart(props: ZoomAndPanProps | null): RenderedChart {
  let readState: () => RechartsRootState | undefined = () => undefined;
  const chart = (zoomProps: ZoomAndPanProps | null) => (
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line dataKey="value" isAnimationActive={false} />
      {zoomProps != null && <ZoomAndPan {...zoomProps} />}
      <StateReader
        onState={read => {
          readState = read;
        }}
      />
    </LineChart>
  );
  const { container, rerender } = render(chart(props));
  const wrapper = container.querySelector<HTMLElement>('.recharts-wrapper');
  assertNotNull(wrapper);
  return { wrapper, container, state: () => readState(), rerender: next => rerender(chart(next)) };
}

function drag(wrapper: HTMLElement, from: number, to: number, init: PointerEventInit = {}): void {
  act(() => {
    wrapper.dispatchEvent(pointerEvent('pointerdown', { clientX: from, clientY: 100, ...init }));
    window.dispatchEvent(pointerEvent('pointermove', { clientX: to, clientY: 100, ...init }));
  });
}

function release(to: number, init: PointerEventInit = {}): void {
  act(() => {
    window.dispatchEvent(pointerEvent('pointerup', { clientX: to, clientY: 100, ...init }));
  });
}

describe('<ZoomAndPan /> drag gestures', () => {
  it('pans on a plain drag', () => {
    const { wrapper, state } = renderChart({ axis: 'x', initialZoom: { x: { start: 0.5, end: 1 } } });
    // 33px is a tenth of the 330px plot: a tenth of the visible half
    drag(wrapper, 200, 233);
    release(233);

    expect(state()?.zoom.x.startRatio).toBeCloseTo(0.45);
    expect(state()?.zoom.x.endRatio).toBeCloseTo(0.95);
  });

  it('draws a selection on Shift + drag, with the selection class, and zooms into it on release', () => {
    const { wrapper, container, state } = renderChart({ axis: 'x', selectionClassName: 'my-selection' });
    drag(wrapper, 65, 230, { shiftKey: true });

    const selection = container.querySelector('.recharts-zoom-selection');
    assertNotNull(selection);
    expect(selection).toHaveClass('my-selection');
    expect(selection.getAttribute('x')).toBe('65');
    expect(selection.getAttribute('width')).toBe('165');

    release(230, { shiftKey: true });
    expect(container.querySelector('.recharts-zoom-selection')).toBeNull();
    expect(state()?.zoom.x).toEqual({ startRatio: 0, endRatio: 0.5 });
  });

  it('selects on a plain drag when pan is off', () => {
    const { wrapper, state } = renderChart({ axis: 'x', pan: false });
    drag(wrapper, 65, 230);
    release(230);

    expect(state()?.zoom.x).toEqual({ startRatio: 0, endRatio: 0.5 });
  });

  it('does not select when dragToZoom is off', () => {
    const { wrapper, container, state } = renderChart({ axis: 'x', dragToZoom: false });
    drag(wrapper, 65, 230, { shiftKey: true });
    expect(container.querySelector('.recharts-zoom-selection')).toBeNull();
    release(230, { shiftKey: true });

    expect(state()?.zoom.x).toEqual({ startRatio: 0, endRatio: 1 });
  });

  it('does not pan when pan is off and dragToZoom is off', () => {
    const onZoomChange = vi.fn();
    const { wrapper } = renderChart({
      axis: 'x',
      pan: false,
      dragToZoom: false,
      initialZoom: { x: { start: 0.5, end: 1 } },
      onZoomChange,
    });
    onZoomChange.mockClear();
    drag(wrapper, 200, 233);
    release(233);

    expect(onZoomChange).not.toHaveBeenCalled();
  });
});

describe('<ZoomAndPan /> chart-wide settings', () => {
  it('keeps the defaults for props passed as undefined', () => {
    const { wrapper, state } = renderChart({ axis: undefined, initialZoom: { x: { start: 0.5, end: 1 } } });
    expect(state()?.zoomSettings.axis).toBe('xy');
    drag(wrapper, 200, 233);
    release(233);

    expect(state()?.zoom.x.startRatio).toBeCloseTo(0.45);
  });

  it('pulls an uncontrolled viewport inside new limits', () => {
    const { state, rerender } = renderChart({ axis: 'x', initialZoom: { x: { start: 0.5, end: 0.54 } } });
    expect(state()?.zoom.x.endRatio).toBeCloseTo(0.54);

    rerender({ axis: 'x', maxZoom: 5, initialZoom: { x: { start: 0.5, end: 0.54 } } });
    expect(state()?.zoom.x.startRatio).toBeCloseTo(0.42);
    expect(state()?.zoom.x.endRatio).toBeCloseTo(0.62);
  });

  it('clamps a viewport to limits that changed while it was controlled, once it is uncontrolled', () => {
    const viewport = { x: { start: 0.5, end: 0.54 } };
    const { state, rerender } = renderChart({ axis: 'x', viewport });
    rerender({ axis: 'x', maxZoom: 5, viewport });
    rerender({ axis: 'x', maxZoom: 5 });

    expect(state()?.zoom.x.startRatio).toBeCloseTo(0.42);
    expect(state()?.zoom.x.endRatio).toBeCloseTo(0.62);
  });

  it('clamps a controlled viewport outside the limits once it becomes uncontrolled', () => {
    const viewport = { x: { start: 0.5, end: 0.54 } };
    const { state, rerender } = renderChart({ axis: 'x', maxZoom: 5, viewport });
    expect(state()?.zoom.x).toEqual({ startRatio: 0.5, endRatio: 0.54 });

    rerender({ axis: 'x', maxZoom: 5 });
    expect(state()?.zoom.x.startRatio).toBeCloseTo(0.42);
    expect(state()?.zoom.x.endRatio).toBeCloseTo(0.62);
  });

  it('leaves a controlled viewport alone when the limits change', () => {
    const viewport = { x: { start: 0.5, end: 0.54 } };
    const { state, rerender } = renderChart({ axis: 'x', viewport });
    rerender({ axis: 'x', maxZoom: 5, viewport });

    expect(state()?.zoom.x).toEqual({ startRatio: 0.5, endRatio: 0.54 });
  });

  it('registers its axis and limits while mounted, and clears them on unmount', () => {
    const { state, rerender } = renderChart({ axis: 'x', minZoom: 1, maxZoom: 10 });
    expect(state()?.zoomSettings).toEqual({
      axis: 'x',
      limits: { minZoom: 1, maxZoom: 10 },
      keyboardShortcuts: null,
    });

    rerender(null);
    expect(state()?.zoomSettings).toEqual({ axis: null, limits: null, keyboardShortcuts: null });
  });
});
