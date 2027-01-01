import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, MockInstance, vi } from 'vitest';
import {
  defaultZoomWheelBindings,
  Line,
  LineChart,
  XAxis,
  YAxis,
  ZoomAndPan,
  ZoomAndPanProps,
  ZoomViewport,
} from '../../../src';
import { useAppStateReader } from '../../../src/state/hooks';
import { RechartsRootState } from '../../../src/state/store';
import { assertNotNull } from '../../helper/assertNotNull';
import { ZoomViewportProbe } from '../../helper/splitZoomProps';
import { pointerEvent, touchEvent } from './zoomGestureTestHelpers';

const data = Array.from({ length: 10 }, (_, i) => ({ name: `#${i}`, value: i * 10 }));

type RenderedChart = {
  wrapper: HTMLElement;
  container: HTMLElement;
  viewport: () => RechartsRootState['zoom']['viewport'] | undefined;
  rerender: (gestures: ReadonlyArray<ZoomAndPanProps | null>) => void;
};

/*
 * jsdom lays nothing out, so client coordinates are chart-wrapper pixels. With a 60px YAxis, a 30px
 * XAxis and the default 5px margin, the 400x300 chart has a 330x260 plot area from (65, 5).
 */
function renderChart(
  gestures: ReadonlyArray<ZoomAndPanProps | null>,
  { initialViewport, strict = false }: { initialViewport?: ZoomViewport; strict?: boolean } = {},
): RenderedChart {
  let readState: () => RechartsRootState | undefined = () => undefined;
  function StateReader(): null {
    readState = useAppStateReader();
    return null;
  }
  const chart = (current: ReadonlyArray<ZoomAndPanProps | null>) => (
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line dataKey="value" isAnimationActive={false} />
      <ZoomViewportProbe initialViewport={initialViewport} />
      {current.map((props, index) => (props == null ? null : <ZoomAndPan key={index} {...props} />))}
      <StateReader />
    </LineChart>
  );
  const { container, rerender } = render(chart(gestures), { reactStrictMode: strict });
  const wrapper = container.querySelector<HTMLElement>('.recharts-wrapper');
  assertNotNull(wrapper);
  return {
    wrapper,
    container,
    viewport: () => readState()?.zoom.viewport,
    rerender: next => rerender(chart(next)),
  };
}

function width(window: { start: number; end: number } | undefined): number | undefined {
  return window == null ? undefined : window.end - window.start;
}

function ctrlWheel(wrapper: HTMLElement): void {
  act(() => {
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 150, ctrlKey: true });
  });
}

const onlyWheel: ZoomAndPanProps = { pointer: false, keyboard: false, touch: false };

describe('two gestures that handle the same input', () => {
  let consoleWarn: MockInstance<typeof console.warn>;

  beforeEach(() => {
    consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleWarn.mockRestore();
  });

  it('zooms once per wheel notch, and warns about the input', () => {
    const { wrapper, viewport } = renderChart([{}, {}]);

    ctrlWheel(wrapper);

    expect(width(viewport()?.x)).toBeCloseTo(1 / 1.15);
    expect(consoleWarn).toHaveBeenCalledTimes(1);
    expect(consoleWarn.mock.calls[0][0]).toContain('wheel.zoom');
  });

  it('lets nested charts handle the same bubbling wheel event independently', () => {
    const outer = renderChart([{ ...onlyWheel, zoomFactor: 2 }]);
    const inner = renderChart([{ ...onlyWheel, zoomFactor: 4 }]);
    outer.wrapper.appendChild(inner.container);

    ctrlWheel(inner.wrapper);

    expect(width(inner.viewport()?.x)).toBeCloseTo(1 / 4);
    expect(width(outer.viewport()?.x)).toBeCloseTo(1 / 2);
    expect(consoleWarn).not.toHaveBeenCalled();
  });

  it('warns once per input, not on every event', () => {
    const { wrapper, viewport } = renderChart([onlyWheel, onlyWheel]);

    ctrlWheel(wrapper);
    ctrlWheel(wrapper);

    expect(width(viewport()?.x)).toBeCloseTo(1 / 1.15 ** 2);
    expect(consoleWarn).toHaveBeenCalledTimes(1);
  });

  it('lets the gesture installed first handle the input', () => {
    const { wrapper, viewport } = renderChart([
      { ...onlyWheel, zoomFactor: 2 },
      { ...onlyWheel, zoomFactor: 4 },
    ]);

    ctrlWheel(wrapper);

    expect(width(viewport()?.x)).toBeCloseTo(1 / 2);
  });

  it('lets the gesture installed first handle the input in Strict Mode', () => {
    const { wrapper, viewport } = renderChart(
      [
        { ...onlyWheel, zoomFactor: 2 },
        { ...onlyWheel, zoomFactor: 4 },
      ],
      { strict: true },
    );

    ctrlWheel(wrapper);

    expect(width(viewport()?.x)).toBeCloseTo(1 / 2);
  });

  it('keeps the other gesture working when one of them is removed', () => {
    const { wrapper, viewport, rerender } = renderChart([onlyWheel, onlyWheel]);

    rerender([null, onlyWheel]);
    ctrlWheel(wrapper);

    expect(width(viewport()?.x)).toBeCloseTo(1 / 1.15);
  });

  it('does not warn about gestures bound to different inputs', () => {
    const { wrapper, viewport } = renderChart(
      [
        { ...onlyWheel, wheel: { zoom: [], pan: [{ axis: 'x' }] } },
        { ...onlyWheel, wheel: { zoom: [], pan: [{ modifiers: ['Alt'], axis: 'y' }] } },
      ],
      { initialViewport: { x: { start: 0.25, end: 0.75 }, y: { start: 0.25, end: 0.75 } } },
    );

    act(() => {
      fireEvent.wheel(wrapper, { deltaX: 100, clientX: 200, clientY: 150 });
    });
    act(() => {
      fireEvent.wheel(wrapper, { deltaY: 100, clientX: 200, clientY: 150, altKey: true });
    });

    expect(consoleWarn).not.toHaveBeenCalled();
    expect(viewport()?.x.start).not.toBeCloseTo(0.25);
    expect(viewport()?.y.start).not.toBeCloseTo(0.25);
  });

  it('leaves scrolling alone when a losing wheel binding captured the previous event', () => {
    const { wrapper } = renderChart(
      [
        { ...onlyWheel, wheel: { zoom: [], pan: [{ axis: 'x' }] } },
        { ...onlyWheel, wheel: { zoom: [], pan: [{ axis: 'y' }] } },
      ],
      { initialViewport: { x: { start: 0, end: 1 }, y: { start: 0.25, end: 0.75 } } },
    );
    expect(fireEvent.wheel(wrapper, { deltaY: 20, clientX: 30, clientY: 150 })).toBe(false);
    expect(fireEvent.wheel(wrapper, { deltaY: 20, clientX: 200, clientY: 150 })).toBe(true);
  });

  it('does not warn about gestures of different kinds', () => {
    const { wrapper } = renderChart([
      { wheel: false, pointer: false, keyboard: false },
      { wheel: false, pointer: false, touch: false },
      { ...onlyWheel, wheel: defaultZoomWheelBindings },
    ]);

    act(() => {
      fireEvent.click(wrapper, { clientX: 200, clientY: 150 });
      fireEvent.mouseMove(wrapper, { clientX: 210, clientY: 150 });
      fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 150, ctrlKey: true });
    });

    expect(consoleWarn).not.toHaveBeenCalled();
  });

  it('selects once with two pointer gestures, and shows one selection', () => {
    const first = vi.fn();
    const second = vi.fn();
    const { wrapper, container } = renderChart([
      { wheel: false, keyboard: false, touch: false, onSelect: first },
      { wheel: false, keyboard: false, touch: false, onSelect: second },
    ]);

    act(() => {
      wrapper.dispatchEvent(pointerEvent('pointerdown', { clientX: 100, clientY: 50, shiftKey: true }));
    });
    act(() => {
      window.dispatchEvent(pointerEvent('pointermove', { clientX: 300, clientY: 200, shiftKey: true }));
    });
    expect(container.querySelectorAll('.recharts-zoom-selection')).toHaveLength(1);
    act(() => {
      window.dispatchEvent(pointerEvent('pointerup', { clientX: 300, clientY: 200, shiftKey: true, buttons: 0 }));
    });

    expect(first).toHaveBeenCalledTimes(1);
    expect(second).not.toHaveBeenCalled();
    expect(consoleWarn).toHaveBeenCalledTimes(1);
    expect(consoleWarn.mock.calls[0][0]).toContain('pointer.select');
  });

  describe('a plain drag bound to pan on one gesture and to select on the other', () => {
    const pan: ZoomAndPanProps = {
      wheel: false,
      keyboard: false,
      touch: false,
      pointer: { pan: [{ kind: 'drag' }], select: [], zoomIn: [], zoomOut: [], reset: [] },
    };
    const select = (onSelect: (selection: ZoomViewport) => void): ZoomAndPanProps => ({
      wheel: false,
      keyboard: false,
      touch: false,
      pointer: { pan: [], select: [{ kind: 'drag' }], zoomIn: [], zoomOut: [], reset: [] },
      onSelect,
    });

    function drag(wrapper: HTMLElement, container: HTMLElement): number {
      act(() => {
        wrapper.dispatchEvent(pointerEvent('pointerdown', { clientX: 100, clientY: 50 }));
      });
      act(() => {
        window.dispatchEvent(pointerEvent('pointermove', { clientX: 300, clientY: 200 }));
      });
      const selections = container.querySelectorAll('.recharts-zoom-selection').length;
      act(() => {
        window.dispatchEvent(pointerEvent('pointerup', { clientX: 300, clientY: 200, buttons: 0 }));
      });
      return selections;
    }

    const zoomedIn = { x: { start: 0.25, end: 0.75 }, y: { start: 0.25, end: 0.75 } };

    it('pans when the pan gesture is installed first', () => {
      const onSelect = vi.fn();
      const { wrapper, container, viewport } = renderChart([pan, select(onSelect)], { initialViewport: zoomedIn });

      expect(drag(wrapper, container)).toBe(0);

      expect(onSelect).not.toHaveBeenCalled();
      expect(viewport()?.x.start).not.toBeCloseTo(0.25);
      expect(width(viewport()?.x)).toBeCloseTo(0.5);
      expect(container.querySelectorAll('.recharts-zoom-selection')).toHaveLength(0);
      expect(consoleWarn).toHaveBeenCalledTimes(1);
      expect(consoleWarn.mock.calls[0][0]).toContain('pointer.select');
    });

    it('ignores a click after a rejected pan but zooms on the next plain click', () => {
      const { wrapper, container, viewport } = renderChart(
        [
          select(vi.fn()),
          {
            ...pan,
            pointer: { pan: [{ kind: 'drag' }], select: [], zoomIn: [{ kind: 'click' }], zoomOut: [], reset: [] },
          },
        ],
        { initialViewport: zoomedIn },
      );

      expect(drag(wrapper, container)).toBe(1);
      fireEvent.click(wrapper, { clientX: 300, clientY: 200 });
      expect(viewport()).toEqual(zoomedIn);

      act(() => {
        wrapper.dispatchEvent(pointerEvent('pointerdown', { clientX: 300, clientY: 200 }));
        window.dispatchEvent(pointerEvent('pointerup', { clientX: 300, clientY: 200, buttons: 0 }));
      });
      fireEvent.click(wrapper, { clientX: 300, clientY: 200 });
      expect(width(viewport()?.x)).toBeLessThan(0.5);
    });

    it('does not suppress tooltip motion for a rejected pan', () => {
      const { wrapper } = renderChart([select(vi.fn()), pan], { initialViewport: zoomedIn });
      act(() => {
        wrapper.dispatchEvent(pointerEvent('pointerdown', { clientX: 100, clientY: 50 }));
        window.dispatchEvent(pointerEvent('pointermove', { clientX: 300, clientY: 200 }));
      });
      expect(fireEvent.mouseMove(wrapper, { clientX: 300, clientY: 200 })).toBe(true);
      act(() => {
        window.dispatchEvent(pointerEvent('pointerup', { clientX: 300, clientY: 200, buttons: 0 }));
      });
    });

    it('selects when the select gesture is installed first', () => {
      const onSelect = vi.fn();
      const { wrapper, container, viewport } = renderChart([select(onSelect), pan], { initialViewport: zoomedIn });

      expect(drag(wrapper, container)).toBe(1);

      expect(onSelect).toHaveBeenCalledTimes(1);
      expect(viewport()).toEqual(zoomedIn);
      expect(container.querySelectorAll('.recharts-zoom-selection')).toHaveLength(0);
      expect(consoleWarn).toHaveBeenCalledTimes(1);
      expect(consoleWarn.mock.calls[0][0]).toContain('pointer.pan');
    });
  });

  it('pans once with two touch gestures', () => {
    const onlyTouch: ZoomAndPanProps = { wheel: false, pointer: false, keyboard: false };
    const { wrapper, viewport } = renderChart([onlyTouch, onlyTouch]);

    act(() => {
      wrapper.dispatchEvent(
        touchEvent('touchstart', [
          { clientX: 150, clientY: 100 },
          { clientX: 250, clientY: 100 },
        ]),
      );
    });
    // Zoomed in, so a pan has room to move.
    act(() => {
      wrapper.dispatchEvent(
        touchEvent('touchmove', [
          { clientX: 100, clientY: 100 },
          { clientX: 300, clientY: 100 },
        ]),
      );
    });
    const zoomed = width(viewport()?.x);
    expect(zoomed).toBeLessThan(1);
    // The pinch zoomed once, by the spread of the fingers, not twice.
    expect(zoomed).toBeGreaterThan(0.4);
    expect(consoleWarn).toHaveBeenCalledTimes(1);
    expect(consoleWarn.mock.calls[0][0]).toContain('touch.zoom, touch.pan');
  });

  it('zooms once with two keyboard gestures', () => {
    const onlyKeyboard: ZoomAndPanProps = { wheel: false, pointer: false, touch: false };
    const { wrapper, viewport } = renderChart([onlyKeyboard, onlyKeyboard]);

    act(() => {
      fireEvent.keyDown(wrapper, { key: '+' });
    });

    expect(width(viewport()?.x)).toBeCloseTo(1 / 1.15);
    expect(consoleWarn).toHaveBeenCalledTimes(1);
    expect(consoleWarn.mock.calls[0][0]).toContain('keyboard.zoomIn');
  });
});
