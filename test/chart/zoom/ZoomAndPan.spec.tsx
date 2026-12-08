import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { defaultZoomPointerBindings } from '../../../src/chart/zoom/pointerGesture';
import { defaultZoomKeyboardBindings } from '../../../src/chart/zoom/keyboardGesture';
import { defaultZoomTouchBindings } from '../../../src/chart/zoom/touchGesture';
import { defaultZoomWheelBindings, Line, LineChart, XAxis, YAxis, ZoomAndPan, ZoomAndPanProps } from '../../../src';
import { useAppStateReader } from '../../../src/state/hooks';
import { RechartsRootState } from '../../../src/state/store';
import { selectZoomGestureSettings } from '../../../src/state/selectors/zoomSelectors';
import { assertNotNull } from '../../helper/assertNotNull';
import { splitZoomProps, ZoomChartProps } from '../../helper/splitZoomProps';
import { userEventSetup } from '../../helper/userEventSetup';
import { pointerEvent } from './zoomGestureTestHelpers';

const data = Array.from({ length: 10 }, (_, i) => ({ name: `#${i}`, value: i * 10 }));

function gestureSettings(state: RechartsRootState | undefined) {
  return state == null ? undefined : selectZoomGestureSettings(state);
}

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

  it('selects on a plain drag when configured', () => {
    const { wrapper, state } = renderChart({
      axis: 'x',
      pointer: { ...defaultZoomPointerBindings, pan: [], select: [{ kind: 'drag' }] },
    });
    drag(wrapper, 65, 230);
    release(230);

    expect(state()?.zoom.x).toEqual({ start: 0, end: 0.5 });
  });

  it('reports a pointer selection to onSelect instead of zooming', () => {
    const onSelect = vi.fn();
    const { wrapper, state } = renderChart({
      axis: 'x',
      pointer: { ...defaultZoomPointerBindings, pan: [], select: [{ kind: 'drag' }] },
      onSelect,
    });
    drag(wrapper, 65, 230);
    release(230);

    expect(onSelect).toHaveBeenCalledExactlyOnceWith({ x: { start: 0, end: 0.5 } });
    expect(state()?.zoom.x).toEqual({ start: 0, end: 1 });
  });

  it('keeps Shift selection when only pointer pan is disabled', () => {
    const { wrapper, container, state } = renderChart({
      axis: 'x',
      pointer: { ...defaultZoomPointerBindings, pan: [] },
    });
    drag(wrapper, 65, 230);
    release(230);
    expect(container.querySelector('.recharts-zoom-selection')).toBeNull();
    expect(state()?.zoom.x).toEqual({ start: 0, end: 1 });

    drag(wrapper, 65, 230, { shiftKey: true });
    release(230, { shiftKey: true });
    expect(state()?.zoom.x).toEqual({ start: 0, end: 0.5 });
  });

  it('does not select when selection bindings are empty', () => {
    const { wrapper, container, state } = renderChart({
      axis: 'x',
      pointer: { ...defaultZoomPointerBindings, select: [] },
    });
    drag(wrapper, 65, 230, { shiftKey: true });
    expect(container.querySelector('.recharts-zoom-selection')).toBeNull();
    release(230, { shiftKey: true });

    expect(state()?.zoom.x).toEqual({ start: 0, end: 1 });
  });

  it('does not pan when pointer pan and selection bindings are empty', () => {
    const onZoomViewportChange = vi.fn();
    const { wrapper } = renderChart({
      axis: 'x',
      pointer: { ...defaultZoomPointerBindings, pan: [], select: [] },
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

  it('keeps aria-keyshortcuts while another ZoomAndPan still installs the keyboard gesture', () => {
    const chart = (second: boolean) => (
      <LineChart width={400} height={300} data={data}>
        <Line dataKey="value" isAnimationActive={false} />
        <ZoomAndPan />
        {second && (
          <ZoomAndPan
            keyboard={{ ...defaultZoomKeyboardBindings, zoomIn: [{ key: 'z', modifiers: ['Alt'], ariaKey: 'z' }] }}
          />
        )}
      </LineChart>
    );
    const { container, rerender } = render(chart(true));
    const surface = container.querySelector('svg.recharts-surface');
    assertNotNull(surface);
    expect(surface).toHaveAttribute('aria-keyshortcuts', expect.stringContaining('Alt+z'));

    rerender(chart(false));

    expect(surface).toHaveAttribute('aria-keyshortcuts', expect.stringContaining('Plus'));
    expect(surface.getAttribute('aria-keyshortcuts')).not.toContain('Alt+z');
  });

  describe('<ZoomAndPan /> custom bindings', () => {
    it('uses the wheel bindings passed to the public component', () => {
      const { wrapper, state } = renderChart({
        axis: 'x',
        zoomFactor: 2,
        wheel: { ...defaultZoomWheelBindings, zoom: [{ reverse: true }, ...defaultZoomWheelBindings.zoom] },
      });
      fireEvent.wheel(wrapper, { deltaY: 100, clientX: 230, clientY: 135 });
      expect(state()?.zoom.x).toEqual({ start: 0.25, end: 0.75 });
    });

    it('updates keyboard behavior and aria-keyshortcuts when the bindings change', () => {
      const { container, state, rerender } = renderChart({
        axis: 'x',
        zoomFactor: 2,
        keyboard: { ...defaultZoomKeyboardBindings, zoomIn: [{ key: 'z', modifiers: ['Alt'], ariaKey: 'z' }] },
      });
      const surface = container.querySelector('svg.recharts-surface');
      assertNotNull(surface);
      expect(surface).toHaveAttribute('aria-keyshortcuts', expect.stringContaining('Alt+z'));
      expect(surface.getAttribute('aria-keyshortcuts')).not.toContain('Plus');
      fireEvent.keyDown(surface, { key: 'z', altKey: true });
      expect(state()?.zoom.x).toEqual({ start: 0.25, end: 0.75 });

      rerender({ axis: 'x', zoomFactor: 2, keyboard: { ...defaultZoomKeyboardBindings, zoomIn: [{ key: 'i' }] } });
      expect(surface).toHaveAttribute('aria-keyshortcuts', expect.stringContaining('i'));
      expect(surface.getAttribute('aria-keyshortcuts')).not.toContain('Alt+z');
      fireEvent.keyDown(surface, { key: 'i' });
      expect(state()?.zoom.x).toEqual({ start: 0.375, end: 0.625 });
    });

    it('keeps an unadvertised keyboard binding focusable without an empty aria-keyshortcuts attribute', () => {
      const { container, state } = renderChart(
        {
          axis: 'x',
          zoomFactor: 2,
          keyboard: {
            zoomIn: [{ key: 'z', ariaKey: null }],
            zoomOut: [],
            reset: [],
            panLeft: [],
            panRight: [],
            panUp: [],
            panDown: [],
          },
        },
        { accessibilityLayer: false },
      );
      const surface = container.querySelector('svg.recharts-surface');
      assertNotNull(surface);
      expect(surface).toHaveAttribute('tabindex', '0');
      expect(surface).not.toHaveAttribute('aria-keyshortcuts');
      fireEvent.keyDown(surface, { key: 'z' });
      expect(state()?.zoom.x).toEqual({ start: 0.25, end: 0.75 });
    });

    it('uses a pen-only drag binding and does not pan on mouse input', () => {
      const { wrapper, state } = renderChart({
        axis: 'x',
        defaultZoomViewport: { x: { start: 0.5, end: 1 } },
        pointer: { ...defaultZoomPointerBindings, pan: [{ kind: 'drag', pointerType: 'pen', modifiers: ['Alt'] }] },
      });
      drag(wrapper, 200, 233, { pointerType: 'mouse', altKey: true });
      release(233, { pointerType: 'mouse', altKey: true });
      expect(state()?.zoom.x).toEqual({ start: 0.5, end: 1 });

      drag(wrapper, 200, 233, { pointerType: 'pen', altKey: true });
      release(233, { pointerType: 'pen', altKey: true });
      expect(state()?.zoom.x.start).toBeCloseTo(0.45);
    });

    it('uses a custom click binding without losing double-click reset', () => {
      const { wrapper, state } = renderChart({
        axis: 'x',
        zoomFactor: 2,
        pointer: { ...defaultZoomPointerBindings, zoomIn: [{ kind: 'click', modifiers: ['Alt'] }] },
      });
      fireEvent.click(wrapper, { clientX: 230, clientY: 135, altKey: true });
      expect(state()?.zoom.x).toEqual({ start: 0.25, end: 0.75 });

      fireEvent.doubleClick(wrapper, { clientX: 230, clientY: 135 });
      expect(state()?.zoom.x).toEqual({ start: 0, end: 1 });
    });

    it('uses a custom double-tap action', () => {
      const { wrapper, state } = renderChart({
        axis: 'x',
        zoomFactor: 2,
        touch: { ...defaultZoomTouchBindings, doubleTap: [{ action: 'zoomIn' }] },
      });
      for (let i = 0; i < 2; i++) {
        fireEvent.touchStart(wrapper, { touches: [{ clientX: 230, clientY: 135 }] });
        fireEvent.touchEnd(wrapper, { touches: [] });
      }
      expect(state()?.zoom.x).toEqual({ start: 0.25, end: 0.75 });
    });

    it('can disable pointer reset without disabling touch reset', () => {
      const { wrapper, state } = renderChart({
        axis: 'x',
        pointer: { ...defaultZoomPointerBindings, reset: [] },
        defaultZoomViewport: { x: { start: 0.5, end: 1 } },
      });
      fireEvent.doubleClick(wrapper, { clientX: 230, clientY: 135 });
      expect(state()?.zoom.x).toEqual({ start: 0.5, end: 1 });

      for (let i = 0; i < 2; i++) {
        fireEvent.touchStart(wrapper, { touches: [{ clientX: 230, clientY: 135 }] });
        fireEvent.touchEnd(wrapper, { touches: [] });
      }
      expect(state()?.zoom.x).toEqual({ start: 0, end: 1 });
    });

    it('disables mouse and pen gestures without disabling touch or keyboard', () => {
      const { wrapper, container, state } = renderChart({
        axis: 'x',
        zoomFactor: 2,
        pointer: false,
        defaultZoomViewport: { x: { start: 0.5, end: 1 } },
      });
      drag(wrapper, 200, 233);
      release(233);
      fireEvent.doubleClick(wrapper, { clientX: 230, clientY: 135 });
      expect(state()?.zoom.x).toEqual({ start: 0.5, end: 1 });

      const surface = container.querySelector('svg.recharts-surface');
      assertNotNull(surface);
      fireEvent.keyDown(surface, { key: '+' });
      expect(state()?.zoom.x).toEqual({ start: 0.625, end: 0.875 });
    });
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

  it('registers the settings of each installed gesture, without callbacks', () => {
    const wheel = { ...defaultZoomWheelBindings, zoom: [{ modifiers: ['Alt'] }] } as const;
    const { state } = renderChart({ wheel, zoomFactor: 2, onSelect: () => {} });
    const gestures = gestureSettings(state());

    expect(gestures?.wheel).toEqual({
      axis: 'xy',
      regions: ['plot', 'xAxis', 'yAxis'],
      zoomFactor: 2,
      panStep: 0.0015,
      bindings: wheel,
    });
    expect(gestures?.pointer).toEqual({
      axis: 'xy',
      regions: ['plot', 'xAxis', 'yAxis'],
      zoomFactor: 2,
      bindings: defaultZoomPointerBindings,
    });
    expect(gestures?.touch).not.toHaveProperty('onSelect');
  });

  it('removes the settings of a gesture that is switched off', () => {
    const { state, rerender } = renderChart({});
    expect(gestureSettings(state())?.touch).not.toBeNull();

    rerender({ touch: false });

    expect(gestureSettings(state())?.touch).toBeNull();
    expect(gestureSettings(state())?.wheel).not.toBeNull();
  });

  it('keeps the settings of a gesture that another ZoomAndPan still installs', () => {
    let readState: () => RechartsRootState | undefined = () => undefined;
    const chart = (second: boolean) => (
      <LineChart width={400} height={300} data={data}>
        <Line dataKey="value" isAnimationActive={false} />
        <ZoomAndPan zoomFactor={2} />
        {second && <ZoomAndPan zoomFactor={3} />}
        <StateReader
          onState={read => {
            readState = read;
          }}
        />
      </LineChart>
    );
    const { rerender } = render(chart(true));
    expect(gestureSettings(readState())?.wheel?.zoomFactor).toBe(3);

    rerender(chart(false));

    expect(gestureSettings(readState())?.wheel?.zoomFactor).toBe(2);
  });

  it('takes its limits and axis from the chart, whether or not it is mounted', () => {
    const chart = { zoomAxis: 'x', zoomLimits: { minZoom: 1, maxZoom: 10 } } as const;
    const { state, rerender } = renderChart(chart);
    expect(state()?.zoomSettings).toEqual({
      axis: 'x',
      controlledViewport: null,
      gestures: expect.any(Object),
      limits: { minZoom: 1, maxZoom: 10 },
    });
    expect(gestureSettings(state())).toEqual({
      wheel: expect.objectContaining({ axis: 'x' }),
      pointer: expect.objectContaining({ axis: 'x' }),
      keyboard: expect.objectContaining({ axis: 'x' }),
      touch: expect.objectContaining({ axis: 'x' }),
    });

    // removing the gestures keeps the chart settings
    rerender(null, chart);
    expect(state()?.zoomSettings).toEqual({
      axis: 'x',
      controlledViewport: null,
      gestures: {},
      limits: { minZoom: 1, maxZoom: 10 },
    });
  });
});

describe('<ZoomAndPan /> and the chart zoomAxis', () => {
  it('zooms only the dimensions of both its axis and the chart zoomAxis', () => {
    const { wrapper, container, state } = renderChart({ zoomAxis: 'x', zoomFactor: 2 });
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 230, clientY: 135, ctrlKey: true });

    expect(state()?.zoom.x).not.toEqual({ start: 0, end: 1 });
    expect(state()?.zoom.y).toEqual({ start: 0, end: 1 });
    expect(container.querySelector('svg.recharts-surface')?.getAttribute('aria-keyshortcuts')).not.toContain('ArrowUp');
  });

  it('installs no gesture when its axis and the chart zoomAxis have nothing in common', () => {
    const { wrapper, container, state } = renderChart({ zoomAxis: 'x', axis: 'y' });
    const notPrevented = fireEvent.wheel(wrapper, { deltaY: -100, clientX: 230, clientY: 135, ctrlKey: true });

    expect(notPrevented).toBe(true);
    expect(state()?.zoom.y).toEqual({ start: 0, end: 1 });
    expect(container.querySelector('svg.recharts-surface')).not.toHaveAttribute('aria-keyshortcuts');
  });
});
