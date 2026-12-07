import React from 'react';
import { act, fireEvent, render, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Line, LineChart, XAxis, YAxis, ZoomAndPan, ZoomAndPanProps } from '../../../src';
import { useAppStateReader } from '../../../src/state/hooks';
import { RechartsRootState } from '../../../src/state/store';
import { assertNotNull } from '../../helper/assertNotNull';
import { splitZoomProps, ZoomChartProps } from '../../helper/splitZoomProps';
import { userEventSetup } from '../../helper/userEventSetup';
import { pointerEvent, touchEvent } from './zoomGestureTestHelpers';

const data = Array.from({ length: 10 }, (_, i) => ({ name: `#${i}`, value: i * 10 }));

function StateReader({ onState }: { onState: (read: () => RechartsRootState | undefined) => void }): null {
  onState(useAppStateReader());
  return null;
}

type ZoomProps = ZoomChartProps & ZoomAndPanProps;

type RenderedChart = {
  wrapper: HTMLElement;
  container: HTMLElement;
  state: () => RechartsRootState | undefined;
  rerender: (props: ZoomProps | null, nextChartProps?: ZoomChartProps) => void;
};

/*
 * jsdom lays nothing out, so client coordinates are chart-wrapper pixels. With a 60px YAxis, a 30px
 * XAxis and the default 5px margin, the 400x300 chart has a 330x260 plot area from (65, 5).
 */
function renderChart(
  props: ZoomProps | null,
  chartProps: Pick<React.ComponentProps<typeof LineChart>, 'accessibilityLayer' | 'tabIndex' | 'role'> = {},
): RenderedChart {
  let readState: () => RechartsRootState | undefined = () => undefined;
  const chart = (zoom: ZoomProps | null, nextChartProps?: ZoomChartProps) => {
    const { chartProps: zoomChartProps, gestureProps } = splitZoomProps(zoom ?? {});
    return (
      <LineChart width={400} height={300} data={data} {...chartProps} {...zoomChartProps} {...nextChartProps}>
        <XAxis dataKey="name" />
        <YAxis />
        <Line dataKey="value" isAnimationActive={false} />
        {zoom != null && <ZoomAndPan {...gestureProps} />}
        <StateReader
          onState={read => {
            readState = read;
          }}
        />
      </LineChart>
    );
  };
  const { container, rerender } = render(chart(props));
  const wrapper = container.querySelector<HTMLElement>('.recharts-wrapper');
  assertNotNull(wrapper);
  return {
    wrapper,
    container,
    state: () => readState(),
    rerender: (next, nextChartProps) => rerender(chart(next, nextChartProps)),
  };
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
    const { wrapper, state } = renderChart({ axis: 'x', defaultZoomViewport: { x: { start: 0.5, end: 1 } } });
    // 33px is a tenth of the 330px plot: a tenth of the visible half
    drag(wrapper, 200, 233);
    release(233);

    expect(state()?.zoom.x.start).toBeCloseTo(0.45);
    expect(state()?.zoom.x.end).toBeCloseTo(0.95);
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
    expect(state()?.zoom.x).toEqual({ start: 0, end: 0.5 });
  });

  it('selects on a plain drag when pan is off', () => {
    const { wrapper, state } = renderChart({ axis: 'x', pan: false });
    drag(wrapper, 65, 230);
    release(230);

    expect(state()?.zoom.x).toEqual({ start: 0, end: 0.5 });
  });

  it.each(['mouse', 'pen'] as const)(
    'reports a %s selection instead of zooming when a callback is set',
    pointerType => {
      const onSelect = vi.fn();
      const { wrapper, state } = renderChart({ axis: 'x', pan: false, onSelect });
      drag(wrapper, 65, 230, { pointerType });
      release(230, { pointerType });

      expect(onSelect).toHaveBeenCalledWith(
        { x: { start: 0, end: 0.5 } },
        expect.objectContaining({ xAxes: expect.any(Array), yAxes: expect.any(Array) }),
      );
      expect(state()?.zoom.x).toEqual({ start: 0, end: 1 });
    },
  );

  it('reports details for the changed viewport in the same callback', () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({ axis: 'x', zoomFactor: 2, onZoomViewportChange });
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 230, clientY: 100, ctrlKey: true });

    expect(onZoomViewportChange).toHaveBeenLastCalledWith(
      { x: { start: 0.25, end: 0.75 }, y: { start: 0, end: 1 } },
      expect.objectContaining({
        xAxes: [
          expect.objectContaining({ domain: ['#3', '#4', '#5', '#6'], indexRange: { startIndex: 3, endIndex: 6 } }),
        ],
      }),
    );
  });

  it('reports axis details when applying an initial default viewport', async () => {
    const onZoomViewportChange = vi.fn();
    renderChart({ axis: 'x', defaultZoomViewport: { x: { start: 0.25, end: 0.75 } }, onZoomViewportChange });

    await waitFor(() =>
      expect(onZoomViewportChange).toHaveBeenLastCalledWith(
        { x: { start: 0.25, end: 0.75 }, y: { start: 0, end: 1 } },
        expect.objectContaining({
          xAxes: [
            expect.objectContaining({
              domain: ['#3', '#4', '#5', '#6'],
              indexRange: { startIndex: 3, endIndex: 6 },
            }),
          ],
        }),
      ),
    );
  });

  it('reports touch selections through the unified callback without zooming', () => {
    const onSelect = vi.fn();
    const { wrapper, state } = renderChart({ axis: 'x', touchDoubleTapDrag: 'select', onSelect });
    act(() => {
      wrapper.dispatchEvent(touchEvent('touchstart', [{ clientX: 100, clientY: 100 }]));
      wrapper.dispatchEvent(touchEvent('touchend', []));
      wrapper.dispatchEvent(touchEvent('touchstart', [{ clientX: 100, clientY: 100 }]));
      wrapper.dispatchEvent(touchEvent('touchmove', [{ clientX: 230, clientY: 100 }]));
      wrapper.dispatchEvent(touchEvent('touchend', []));
    });

    expect(onSelect).toHaveBeenCalledWith(
      { x: expect.objectContaining({ start: expect.any(Number), end: expect.any(Number) }) },
      expect.objectContaining({ xAxes: expect.any(Array), yAxes: expect.any(Array) }),
    );
    expect(state()?.zoom.x).toEqual({ start: 0, end: 1 });
  });

  it('does not select when dragToZoom is off', () => {
    const { wrapper, container, state } = renderChart({ axis: 'x', dragToZoom: false });
    drag(wrapper, 65, 230, { shiftKey: true });
    expect(container.querySelector('.recharts-zoom-selection')).toBeNull();
    release(230, { shiftKey: true });

    expect(state()?.zoom.x).toEqual({ start: 0, end: 1 });
  });

  it('does not pan when pan is off and dragToZoom is off', () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      axis: 'x',
      pan: false,
      dragToZoom: false,
      defaultZoomViewport: { x: { start: 0.5, end: 1 } },
      onZoomViewportChange,
    });
    onZoomViewportChange.mockClear();
    drag(wrapper, 200, 233);
    release(233);

    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });
});

describe('<ZoomAndPan /> keyboard focus', () => {
  it('lets a user tab to the chart and zoom with the accessibility layer off', async () => {
    const user = userEventSetup();
    const { container, state, rerender } = renderChart({ axis: 'x', zoomFactor: 2 }, { accessibilityLayer: false });
    const surface = container.querySelector('svg.recharts-surface');
    assertNotNull(surface);

    await user.tab();
    expect(document.activeElement).toBe(surface);
    await user.keyboard('+');
    expect(state()?.zoom.x).toEqual({ start: 0.25, end: 0.75 });
    expect(surface).not.toHaveAttribute('role');
    expect(surface).toHaveAttribute('aria-keyshortcuts', expect.stringContaining('Plus'));

    rerender({ keyboard: false });
    expect(surface).not.toHaveAttribute('tabindex');
    rerender({ keyboard: true });
    expect(surface).toHaveAttribute('tabindex', '0');
    rerender(null);
    expect(surface).not.toHaveAttribute('tabindex');
  });

  it('preserves an explicit tabIndex and role when keyboard zoom is enabled', () => {
    const { container } = renderChart({}, { accessibilityLayer: false, tabIndex: -1, role: 'group' });
    const surface = container.querySelector('svg.recharts-surface');
    expect(surface).toHaveAttribute('tabindex', '-1');
    expect(surface).toHaveAttribute('role', 'group');
  });
});

describe('<ZoomAndPan /> chart-wide settings', () => {
  it('keeps the defaults for props passed as undefined', () => {
    const { wrapper, state } = renderChart({ axis: undefined, defaultZoomViewport: { x: { start: 0.5, end: 1 } } });
    expect(state()?.zoomSettings.axis).toBe('xy');
    drag(wrapper, 200, 233);
    release(233);

    expect(state()?.zoom.x.start).toBeCloseTo(0.45);
  });

  it('pulls an uncontrolled viewport inside new limits', () => {
    const { state, rerender } = renderChart({ axis: 'x', defaultZoomViewport: { x: { start: 0.5, end: 0.54 } } });
    expect(state()?.zoom.x.end).toBeCloseTo(0.54);

    rerender({ axis: 'x', zoomLimits: { maxZoom: 5 }, defaultZoomViewport: { x: { start: 0.5, end: 0.54 } } });
    expect(state()?.zoom.x.start).toBeCloseTo(0.42);
    expect(state()?.zoom.x.end).toBeCloseTo(0.62);
  });

  it('clamps a viewport to limits that changed while it was controlled, once it is uncontrolled', () => {
    const viewport = { x: { start: 0.5, end: 0.54 } };
    const { state, rerender } = renderChart({ axis: 'x', zoomViewport: viewport });
    rerender({ axis: 'x', zoomLimits: { maxZoom: 5 }, zoomViewport: viewport });
    rerender({ axis: 'x', zoomLimits: { maxZoom: 5 } });

    expect(state()?.zoom.x.start).toBeCloseTo(0.42);
    expect(state()?.zoom.x.end).toBeCloseTo(0.62);
  });

  it('clamps a controlled viewport outside the limits once it becomes uncontrolled', () => {
    const viewport = { x: { start: 0.5, end: 0.54 } };
    const { state, rerender } = renderChart({ axis: 'x', zoomLimits: { maxZoom: 5 }, zoomViewport: viewport });
    expect(state()?.zoom.x).toEqual({ start: 0.5, end: 0.54 });

    rerender({ axis: 'x', zoomLimits: { maxZoom: 5 } });
    expect(state()?.zoom.x.start).toBeCloseTo(0.42);
    expect(state()?.zoom.x.end).toBeCloseTo(0.62);
  });

  it('leaves a controlled viewport alone when the limits change', () => {
    const viewport = { x: { start: 0.5, end: 0.54 } };
    const { state, rerender } = renderChart({ axis: 'x', zoomViewport: viewport });
    rerender({ axis: 'x', zoomLimits: { maxZoom: 5 }, zoomViewport: viewport });

    expect(state()?.zoom.x).toEqual({ start: 0.5, end: 0.54 });
  });

  it('takes its limits and axis from the chart, whether or not it is mounted', () => {
    const chart = { zoomAxis: 'x', zoomLimits: { minZoom: 1, maxZoom: 10 } } as const;
    const { state, rerender } = renderChart(chart);
    expect(state()?.zoomSettings).toEqual({
      axis: 'x',
      controlledViewport: null,
      keyboardShortcuts: expect.any(String),
      limits: { minZoom: 1, maxZoom: 10 },
    });

    // removing the gestures keeps the chart settings
    rerender(null, chart);
    expect(state()?.zoomSettings).toEqual({
      axis: 'x',
      controlledViewport: null,
      keyboardShortcuts: null,
      limits: { minZoom: 1, maxZoom: 10 },
    });
  });
});

describe('<ZoomAndPan /> and the chart zoomAxis', () => {
  it('zooms only the dimensions of both its axis and the chart zoomAxis', () => {
    const { wrapper, state } = renderChart({ zoomAxis: 'x', zoomFactor: 2 });
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 230, clientY: 135, ctrlKey: true });

    expect(state()?.zoom.x).not.toEqual({ start: 0, end: 1 });
    expect(state()?.zoom.y).toEqual({ start: 0, end: 1 });
    expect(state()?.zoomSettings.keyboardShortcuts).not.toContain('ArrowUp');
  });

  it('installs no gesture when its axis and the chart zoomAxis have nothing in common', () => {
    const { wrapper, container, state } = renderChart({ zoomAxis: 'x', axis: 'y' });
    const notPrevented = fireEvent.wheel(wrapper, { deltaY: -100, clientX: 230, clientY: 135, ctrlKey: true });

    expect(notPrevented).toBe(true);
    expect(state()?.zoom.y).toEqual({ start: 0, end: 1 });
    expect(container.querySelector('svg.recharts-surface')).not.toHaveAttribute('aria-keyshortcuts');
  });
});
