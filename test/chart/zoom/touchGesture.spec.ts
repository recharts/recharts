import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  defaultZoomTouchBindings,
  installTouchGesture,
  TouchGestureConfig,
} from '../../../src/chart/zoom/touchGesture';
import { PointerRegion } from '../../../src/chart/zoom/ZoomGestureApi';
import { zoomBindingsX, zoomBindingsY } from '../../../src/chart/zoom/zoomBindingPresets';
import { cleanupMockZoomApi, createMockZoomApi, MockZoomApi, touchEvent } from './zoomGestureTestHelpers';

type Finger = { clientX: number; clientY: number };

const config: TouchGestureConfig = {
  bindings: defaultZoomTouchBindings,
  maxZoom: 25,
  regions: ['plot', 'xAxis', 'yAxis'],
  pinchThreshold: 0,
};

const at = (clientX: number, clientY: number): Finger => ({ clientX, clientY });

describe('installTouchGesture', () => {
  let api: MockZoomApi, cleanups: Array<() => void>;

  const install = (overrides: Partial<TouchGestureConfig> = {}): void => {
    const merged = { ...config, ...overrides };
    cleanups.push(installTouchGesture(api, () => merged));
  };

  /** Dispatches the event and returns whether the gesture claimed it (prevented its default). */
  const dispatch = (
    type: 'touchstart' | 'touchmove' | 'touchend' | 'touchcancel',
    touches: ReadonlyArray<Finger>,
  ): boolean => {
    const event = touchEvent(type, touches);
    api.element.dispatchEvent(event);
    return event.defaultPrevented;
  };
  /** Like `dispatch`, but on a given element inside the chart, or one already removed from it. */
  const dispatchOn = (
    target: Element,
    type: 'touchstart' | 'touchmove' | 'touchend' | 'touchcancel',
    touches: ReadonlyArray<Finger>,
  ): boolean => {
    const event = touchEvent(type, touches);
    target.dispatchEvent(event);
    return event.defaultPrevented;
  };
  const start = (...touches: Finger[]) => dispatch('touchstart', touches);
  const move = (...touches: Finger[]) => dispatch('touchmove', touches);
  const end = (...touches: Finger[]) => dispatch('touchend', touches);

  const regionIs = (region: PointerRegion) => api.pointerRegion.mockReturnValue(region);

  const tap = (finger: Finger) => {
    start(finger);
    end();
  };

  beforeEach(() => {
    api = createMockZoomApi();
    cleanups = [];
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanups.forEach(cleanup => cleanup());
    cleanupMockZoomApi(api);
    vi.useRealTimers();
  });

  describe('custom bindings', () => {
    it('can zoom with two fingers without panning', () => {
      install({ bindings: { ...defaultZoomTouchBindings, pan: [] } });
      start(at(40, 50), at(60, 50));
      move(at(40, 40), at(80, 40));

      expect(api.zoomBy).toHaveBeenCalledWith('x', 2, 0.6);
      expect(api.panBy).not.toHaveBeenCalled();
      expect(api.refreshPointer).toHaveBeenCalledWith();
    });

    it('can pan with two fingers without zooming', () => {
      install({ bindings: { ...defaultZoomTouchBindings, zoom: [] } });
      start(at(40, 50), at(60, 50));
      move(at(40, 40), at(80, 40));

      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
      expect(api.panBy).toHaveBeenCalledWith('y', 0.1);
      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('zooms and pans different dimensions with separate bindings', () => {
      install({
        bindings: {
          ...defaultZoomTouchBindings,
          zoom: [{ kind: 'twoFingers', axis: 'x' }],
          pan: [{ kind: 'twoFingers', axis: 'y' }],
        },
      });
      start(at(40, 50), at(60, 50));
      move(at(40, 40), at(80, 40));

      expect(api.zoomBy.mock.calls.map(([dimension]) => dimension)).toEqual(['x']);
      expect(api.panBy.mock.calls.map(([dimension]) => dimension)).toEqual(['y']);
    });

    it('leaves two-finger touches to the page when the bindings of one action conflict', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      install({
        bindings: { ...defaultZoomTouchBindings, zoom: [{ kind: 'twoFingers' }, { kind: 'twoFingers', axis: 'x' }] },
      });
      expect(start(at(40, 50), at(60, 50))).toBe(false);
      expect(move(at(30, 50), at(70, 50))).toBe(false);
      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(api.panBy).not.toHaveBeenCalled();
      expect(warn).toHaveBeenCalledTimes(1);
      warn.mockRestore();
    });

    it('leaves two-finger touches to the page when no action binds them', () => {
      install({ bindings: { ...defaultZoomTouchBindings, zoom: [], pan: [] } });
      expect(start(at(40, 50), at(60, 50))).toBe(false);
      expect(move(at(30, 50), at(70, 50))).toBe(false);
      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('matches touch modifiers when the gesture starts', () => {
      install({
        bindings: { ...defaultZoomTouchBindings, zoom: [{ kind: 'twoFingers', modifiers: ['Shift'] }], pan: [] },
      });
      expect(start(at(40, 50), at(60, 50))).toBe(false);
      end();
      const event = touchEvent('touchstart', [at(40, 50), at(60, 50)]);
      Object.defineProperty(event, 'shiftKey', { value: true });
      api.element.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(true);
      move(at(30, 50), at(70, 50));
      expect(api.zoomBy).toHaveBeenCalledWith('x', 2, 0.5);
    });

    it('remaps a one-finger drag on the plot and can disable it over an axis', () => {
      install({ bindings: { ...defaultZoomTouchBindings, pan: [{ kind: 'oneFingerDrag', regions: ['plot'] }] } });
      start(at(50, 50));
      move(at(60, 50));
      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
      end();
      api.panBy.mockClear();

      regionIs('xAxis');
      expect(start(at(50, 50))).toBe(false);
      move(at(60, 50));
      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('remaps a double-tap to zoom around the tap', () => {
      install({ zoomFactor: 2, bindings: { ...defaultZoomTouchBindings, reset: [], zoomIn: [{ kind: 'doubleTap' }] } });
      tap(at(25, 75));
      tap(at(25, 75));

      expect(api.zoomBy).toHaveBeenCalledWith('x', 2, 0.25);
      expect(api.zoomBy).toHaveBeenCalledWith('y', 2, 0.25);
      expect(api.reset).not.toHaveBeenCalled();
    });

    it('remaps double-tap then drag to pan without resetting', () => {
      install({ bindings: { ...defaultZoomTouchBindings, zoom: [], pan: [{ kind: 'doubleTapDrag' }] } });
      tap(at(50, 50));
      start(at(50, 50));
      move(at(70, 50));
      end();

      expect(api.panBy).toHaveBeenCalledWith('x', -0.2);
      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(api.reset).not.toHaveBeenCalled();
    });

    it('pans one finger only over the axis band listed in its regions', () => {
      install({
        bindings: { ...defaultZoomTouchBindings, pan: [{ kind: 'oneFingerDrag', regions: ['xAxis'] }] },
      });
      regionIs('yAxis');
      expect(start(at(50, 50))).toBe(false);
      move(at(50, 60));
      expect(api.panBy).not.toHaveBeenCalled();
      end();

      regionIs('xAxis');
      expect(start(at(50, 50))).toBe(true);
      move(at(60, 50));
      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
    });

    it('does nothing and warns when two actions bind the same touch', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      install({ bindings: { ...defaultZoomTouchBindings, select: [{ kind: 'doubleTapDrag' }] } });
      tap(at(50, 50));
      start(at(50, 50));
      move(at(50, 20));
      end();

      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(api.setAxisViewport).not.toHaveBeenCalled();
      expect(warn).toHaveBeenCalledTimes(1);
      warn.mockRestore();
    });

    it('does not claim the second tap when no action binds a double-tap', () => {
      install({ bindings: { ...defaultZoomTouchBindings, zoom: [{ kind: 'twoFingers' }], reset: [] } });
      tap(at(50, 50));
      expect(start(at(50, 50))).toBe(false);
      end();
      expect(api.reset).not.toHaveBeenCalled();
    });
  });

  describe('pinch', () => {
    it('zooms every dimension around the midpoint of the fingers', () => {
      install();
      expect(start(at(40, 50), at(60, 50))).toBe(true);
      expect(move(at(30, 50), at(70, 50))).toBe(true);

      expect(api.zoomBy).toHaveBeenCalledWith('x', 2, 0.5);
      expect(api.zoomBy).toHaveBeenCalledWith('y', 2, 0.5);
    });

    it('zooms by the spread since the previous move, not since the start', () => {
      install();
      start(at(40, 50), at(60, 50));
      move(at(30, 50), at(70, 50));
      api.zoomBy.mockClear();
      move(at(10, 50), at(90, 50));

      expect(api.zoomBy).toHaveBeenCalledWith('x', 2, 0.5);
    });

    it('waits for the fingers to spread past the threshold, then zooms without a jump', () => {
      install({ pinchThreshold: 10 });
      start(at(40, 50), at(60, 50));
      move(at(35, 50), at(65, 50));
      expect(api.zoomBy).not.toHaveBeenCalled();

      // 40px apart: the zoom starts from the 30px edge of the dead zone, not from the 20px start
      move(at(30, 50), at(70, 50));
      expect(api.zoomBy).toHaveBeenCalledWith('x', 40 / 30, 0.5);
    });

    it('pans with the midpoint of the fingers, the content following them', () => {
      install();
      start(at(40, 50), at(60, 50));
      move(at(50, 40), at(70, 40));

      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
      expect(api.panBy).toHaveBeenCalledWith('y', 0.1);
    });

    it('shows no tooltip where the fingers are, and keeps an active one on its data point', () => {
      install();
      start(at(40, 50), at(60, 50));
      move(at(30, 40), at(90, 40));

      expect(api.refreshPointer).toHaveBeenCalledWith();
      expect(api.refreshPointer).not.toHaveBeenCalledWith(expect.any(Number), expect.any(Number));
    });

    it('only changes the dimension of the binding', () => {
      install({ bindings: zoomBindingsX.touch });
      start(at(40, 50), at(60, 50));
      move(at(25, 60), at(75, 60));

      expect(api.zoomBy).toHaveBeenCalledWith('x', expect.any(Number), expect.any(Number));
      expect(api.zoomBy).not.toHaveBeenCalledWith('y', expect.anything(), expect.anything());
      expect(api.panBy).not.toHaveBeenCalledWith('y', expect.anything());
    });

    it('over an axis band, changes only that axis', () => {
      install();
      regionIs('yAxis');
      start(at(40, 50), at(60, 50));
      move(at(30, 50), at(70, 50));

      expect(api.zoomBy).toHaveBeenCalledWith('y', 2, 0.5);
      expect(api.zoomBy).not.toHaveBeenCalledWith('x', expect.anything(), expect.anything());
    });

    it('leaves a pinch outside its regions to the browser', () => {
      install({ regions: ['plot'] });
      regionIs('xAxis');

      expect(start(at(40, 50), at(60, 50))).toBe(false);
      expect(move(at(30, 50), at(70, 50))).toBe(false);
      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('leaves a pinch outside the chart to the browser', () => {
      install();
      regionIs('outside');

      expect(start(at(40, 50), at(60, 50))).toBe(false);
    });

    it('carries on from the remaining pair when a third finger lifts, without a jump', () => {
      install();
      start(at(40, 50), at(60, 50), at(10, 10));
      move(at(30, 50), at(70, 50), at(10, 10));
      api.zoomBy.mockClear();
      api.panBy.mockClear();

      // The first finger lifts: the pair is now the second and the third finger.
      end(at(70, 50), at(10, 10));
      move(at(70, 50), at(10, 10));
      expect(api.zoomBy).toHaveBeenCalledWith('x', 1, expect.any(Number));
      expect(api.panBy).toHaveBeenCalledWith('x', expect.closeTo(0));

      api.zoomBy.mockClear();
      move(at(75, 50), at(5, 10));
      expect(api.zoomBy).toHaveBeenCalledWith('x', expect.closeTo(Math.hypot(70, 40) / Math.hypot(60, 40)), 0.4);
    });

    it('waits for the dead zone again after a finger change before it starts zooming', () => {
      install({ pinchThreshold: 10 });
      start(at(40, 50), at(60, 50), at(10, 10));
      end(at(60, 50), at(10, 10));
      // 50 apart -> 55 apart: still inside the dead zone of the new pair
      move(at(60, 50), at(5, 50));
      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('ends when a finger lifts, and the remaining finger does not pan', () => {
      install({ bindings: { ...defaultZoomTouchBindings, pan: [{ kind: 'twoFingers' }, { kind: 'oneFingerDrag' }] } });
      start(at(40, 50), at(60, 50));
      end(at(40, 50));
      api.panBy.mockClear();

      expect(move(at(20, 50))).toBe(false);
      expect(api.panBy).not.toHaveBeenCalled();
    });
  });

  describe('one finger on the plot', () => {
    it('is left to the tooltip and the page by default', () => {
      install();

      expect(start(at(50, 50))).toBe(false);
      expect(move(at(80, 50))).toBe(false);
      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('pans once it moves past the tap tolerance when a one-finger pan is bound', () => {
      install({ bindings: { ...defaultZoomTouchBindings, pan: [{ kind: 'twoFingers' }, { kind: 'oneFingerDrag' }] } });
      start(at(50, 50));
      expect(move(at(52, 50))).toBe(false);
      expect(api.panBy).not.toHaveBeenCalled();

      expect(move(at(60, 50))).toBe(true);
      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
      expect(api.refreshPointer).toHaveBeenCalledWith();
    });

    it('is ignored when the plot is not one of its regions', () => {
      install({
        regions: ['xAxis'],
        bindings: { ...defaultZoomTouchBindings, pan: [{ kind: 'twoFingers' }, { kind: 'oneFingerDrag' }] },
      });
      start(at(50, 50));

      expect(move(at(80, 50))).toBe(false);
      expect(api.panBy).not.toHaveBeenCalled();
    });
  });

  describe('one finger on an axis band', () => {
    it('pans only that axis', () => {
      install();
      regionIs('xAxis');

      expect(start(at(50, 50))).toBe(true);
      move(at(60, 70));

      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
      expect(api.panBy).not.toHaveBeenCalledWith('y', expect.anything());
    });

    it('is left to the page when the binding leaves that axis out', () => {
      install({ bindings: zoomBindingsY.touch });
      regionIs('xAxis');

      expect(start(at(50, 50))).toBe(false);
      move(at(60, 50));
      expect(api.panBy).not.toHaveBeenCalled();
    });
  });

  describe('double-tap', () => {
    it('resets the dimension of the binding', () => {
      install({ bindings: zoomBindingsX.touch });
      tap(at(50, 50));
      expect(start(at(52, 50))).toBe(true);
      end();

      expect(api.reset).toHaveBeenCalledWith('x');
      expect(api.refreshPointer).toHaveBeenCalledWith(52, 50);
    });

    it('needs the second tap close to the first one', () => {
      install();
      tap(at(10, 10));
      tap(at(80, 80));

      expect(api.reset).not.toHaveBeenCalled();
    });

    it('needs the second tap soon after the first one', () => {
      install();
      tap(at(50, 50));
      vi.advanceTimersByTime(400);
      tap(at(50, 50));

      expect(api.reset).not.toHaveBeenCalled();
    });

    it('does not count a drag as the first tap', () => {
      install();
      start(at(50, 50));
      move(at(70, 50));
      end();
      tap(at(70, 50));

      expect(api.reset).not.toHaveBeenCalled();
    });

    it('does nothing when double-tap is disabled', () => {
      install({ bindings: { ...defaultZoomTouchBindings, reset: [] } });
      tap(at(50, 50));
      tap(at(50, 50));

      expect(api.reset).not.toHaveBeenCalled();
    });

    it('leaves the second tap to the tooltip when neither double-tap gesture is enabled', () => {
      install({ bindings: { ...defaultZoomTouchBindings, zoom: [{ kind: 'twoFingers' }], reset: [] } });
      tap(at(50, 50));

      expect(start(at(50, 50))).toBe(false);
    });

    it('resets both axes on a default double-tap over the plot', () => {
      install();
      tap(at(50, 50));
      tap(at(50, 50));

      expect(api.reset).toHaveBeenCalledTimes(1);
      expect(api.reset).toHaveBeenCalledWith('xy');
    });

    it.each([
      ['x', 'xAxis'],
      ['y', 'yAxis'],
    ] as const)('resets only %s on a default double-tap over the %s band', (expectedAxis, region) => {
      install();
      regionIs(region);
      tap(at(50, 50));
      tap(at(50, 50));

      expect(api.reset).toHaveBeenCalledTimes(1);
      expect(api.reset).toHaveBeenCalledWith(expectedAxis);
    });

    it('does nothing on an x-only double-tap over the y-axis band', () => {
      install({ bindings: zoomBindingsX.touch });
      regionIs('yAxis');
      expect(start(at(50, 50))).toBe(false);
      end();
      expect(start(at(50, 50))).toBe(false);
      end();

      expect(api.reset).not.toHaveBeenCalled();
    });

    it('resets only the axis when double-tapping an axis band with one-finger axis pan disabled', () => {
      install({ bindings: { ...defaultZoomTouchBindings, pan: [{ kind: 'oneFingerDrag', regions: ['plot'] }] } });
      regionIs('xAxis');
      expect(start(at(50, 50))).toBe(false);
      end();
      expect(start(at(50, 50))).toBe(true);
      end();

      expect(api.reset).toHaveBeenCalledTimes(1);
      expect(api.reset).toHaveBeenCalledWith('x');
    });

    it('still recognizes an axis-band double-tap when the first tap moves within tap tolerance', () => {
      install();
      regionIs('xAxis');
      start(at(50, 50));
      move(at(52, 50));
      end();
      tap(at(52, 50));

      expect(api.reset).toHaveBeenCalledTimes(1);
      expect(api.reset).toHaveBeenCalledWith('x');
    });

    it('does not count an axis-band drag that returns to its start as the first tap', () => {
      install();
      regionIs('xAxis');
      start(at(50, 50));
      move(at(70, 50));
      move(at(50, 50));
      end();
      tap(at(50, 50));

      expect(api.reset).not.toHaveBeenCalled();
    });

    it('does not pair a tap on the plot with a tap on an axis band', () => {
      install();
      regionIs('plot');
      tap(at(50, 50));
      regionIs('xAxis');
      tap(at(50, 55));

      expect(api.reset).not.toHaveBeenCalled();
    });

    it('zooms only the band axis on a double-tap zoom over an axis band', () => {
      install({ zoomFactor: 2, bindings: { ...defaultZoomTouchBindings, reset: [], zoomIn: [{ kind: 'doubleTap' }] } });
      regionIs('xAxis');
      tap(at(25, 75));
      tap(at(25, 75));

      expect(api.zoomBy).toHaveBeenCalledTimes(1);
      expect(api.zoomBy).toHaveBeenCalledWith('x', 2, 0.25);
    });

    it('zooms only the band axis on a double-tap-drag over an axis band', () => {
      install();
      regionIs('yAxis');
      tap(at(25, 50));
      start(at(25, 50));
      move(at(25, 30));

      expect(api.zoomBy).toHaveBeenCalledTimes(1);
      expect(api.zoomBy).toHaveBeenCalledWith('y', 1.2, 0.5);
    });
  });

  describe('double-tap, then drag', () => {
    it('zooms in when dragging up and out when dragging down, around the tap', () => {
      install();
      tap(at(25, 50));
      start(at(25, 50));
      expect(move(at(25, 30))).toBe(true);

      expect(api.zoomBy).toHaveBeenCalledWith('x', 1.2, 0.25);
      expect(api.zoomBy).toHaveBeenCalledWith('y', 1.2, 0.5);

      api.zoomBy.mockClear();
      move(at(25, 40));
      expect(api.zoomBy).toHaveBeenCalledWith('x', 0.9, 0.25);
    });

    it('is a drag, not a double-tap, so lifting the finger does not reset', () => {
      install();
      tap(at(50, 50));
      start(at(50, 50));
      move(at(50, 30));
      end();

      expect(api.reset).not.toHaveBeenCalled();
    });

    it('draws a selection and zooms into it on select', () => {
      install({
        bindings: { ...defaultZoomTouchBindings, zoom: [{ kind: 'twoFingers' }], select: [{ kind: 'doubleTapDrag' }] },
      });
      tap(at(20, 20));
      start(at(20, 20));
      move(at(60, 80));

      expect(api.setSelection).toHaveBeenLastCalledWith({ x: 20, y: 20, width: 40, height: 60 });

      end();
      expect(api.selectionToViewport).toHaveBeenCalledWith('x', 0.2, 0.6);
      expect(api.selectionToViewport).toHaveBeenCalledWith('y', 0.8, expect.closeTo(0.2));
      expect(api.setAxisViewport).toHaveBeenCalledWith('x', { start: 0.25, end: 0.75 });
      expect(api.setAxisViewport).toHaveBeenCalledWith('y', { start: 0.25, end: 0.75 });
      expect(api.setSelection).toHaveBeenLastCalledWith(null);
    });

    it('spans the whole plot in a dimension it may not change', () => {
      install({
        maxZoom: 25,
        bindings: {
          ...defaultZoomTouchBindings,
          zoom: [{ kind: 'twoFingers' }],
          select: [{ kind: 'doubleTapDrag', axis: 'x' }],
        },
      });
      tap(at(20, 20));
      start(at(20, 20));
      move(at(60, 80));

      expect(api.setSelection).toHaveBeenLastCalledWith({ x: 20, y: 0, width: 40, height: 100 });
      end();
      expect(api.setAxisViewport).toHaveBeenCalledTimes(1);
      expect(api.setAxisViewport).toHaveBeenCalledWith('x', expect.anything());
    });

    it('reports the selection to onSelect instead of zooming', () => {
      const onSelect = vi.fn();
      install({
        bindings: { ...defaultZoomTouchBindings, zoom: [{ kind: 'twoFingers' }], select: [{ kind: 'doubleTapDrag' }] },
        onSelect,
      });
      tap(at(20, 20));
      start(at(20, 20));
      move(at(60, 20));
      end();

      expect(onSelect).toHaveBeenCalledWith({ x: { start: 0.25, end: 0.75 } });
      expect(api.setAxisViewport).not.toHaveBeenCalled();
    });

    it('is abandoned when double-tap-drag is disabled, so it neither zooms nor resets', () => {
      install({ bindings: { ...defaultZoomTouchBindings, zoom: [{ kind: 'twoFingers' }] } });
      tap(at(50, 50));
      start(at(50, 50));
      move(at(50, 20));
      end();

      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(api.reset).not.toHaveBeenCalled();
    });
  });

  describe('cancellation and cleanup', () => {
    it('ignores touches on interactive elements inside the chart', () => {
      install();
      const button = document.createElement('button');
      api.element.appendChild(button);
      const event = touchEvent('touchstart', [at(40, 50), at(60, 50)]);
      button.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(false);
      move(at(30, 50), at(70, 50));
      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('drops a selection in progress on touchcancel, without committing it', () => {
      install({
        bindings: { ...defaultZoomTouchBindings, zoom: [{ kind: 'twoFingers' }], select: [{ kind: 'doubleTapDrag' }] },
      });
      tap(at(20, 20));
      start(at(20, 20));
      move(at(60, 80));
      dispatch('touchcancel', []);

      expect(api.setSelection).toHaveBeenLastCalledWith(null);
      end();
      expect(api.setAxisViewport).not.toHaveBeenCalled();
    });

    it('keeps a gesture going after the element it started on leaves the document', () => {
      install();
      regionIs('xAxis');
      const tick = document.createElement('span');
      api.element.appendChild(tick);
      dispatchOn(tick, 'touchstart', [at(50, 50)]);
      tick.remove();

      expect(dispatchOn(tick, 'touchmove', [at(60, 50)])).toBe(true);
      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
    });

    it('handles a move once, though both the touched element and the chart see it', () => {
      install();
      regionIs('xAxis');
      const tick = document.createElement('span');
      api.element.appendChild(tick);
      dispatchOn(tick, 'touchstart', [at(50, 50)]);
      dispatchOn(tick, 'touchmove', [at(60, 50)]);

      expect(api.panBy).toHaveBeenCalledTimes(1);
    });

    it('stops listening to a removed element once every finger lifts', () => {
      install();
      regionIs('xAxis');
      const tick = document.createElement('span');
      api.element.appendChild(tick);
      dispatchOn(tick, 'touchstart', [at(50, 50)]);
      tick.remove();
      dispatchOn(tick, 'touchend', []);
      api.panBy.mockClear();

      expect(dispatchOn(tick, 'touchmove', [at(70, 50)])).toBe(false);
      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('stops listening to a removed element on touchcancel and on cleanup', () => {
      install();
      regionIs('xAxis');
      const tick = document.createElement('span');
      api.element.appendChild(tick);
      dispatchOn(tick, 'touchstart', [at(50, 50)]);
      tick.remove();
      dispatchOn(tick, 'touchcancel', []);
      // a new touch on the same element is tracked again, until cleanup
      api.element.appendChild(tick);
      dispatchOn(tick, 'touchstart', [at(50, 50)]);
      tick.remove();
      cleanups.forEach(cleanup => cleanup());
      cleanups = [];

      expect(dispatchOn(tick, 'touchmove', [at(70, 50)])).toBe(false);
      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('removes its listeners on cleanup', () => {
      install();
      cleanups.forEach(cleanup => cleanup());
      cleanups = [];

      expect(start(at(40, 50), at(60, 50))).toBe(false);
      move(at(30, 50), at(70, 50));
      expect(api.zoomBy).not.toHaveBeenCalled();
    });
  });
});
