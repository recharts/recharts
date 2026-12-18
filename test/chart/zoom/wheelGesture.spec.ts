import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  defaultZoomWheelBindings,
  installWheelGesture,
  WheelGestureConfig,
  ZoomWheelBindings,
} from '../../../src/chart/zoom/wheelGesture';
import { zoomBindingsX } from '../../../src/chart/zoom/zoomBindingPresets';
import { cleanupMockZoomApi, createMockZoomApi, MockZoomApi, wheelEvent } from './zoomGestureTestHelpers';

const WHEEL_STEP = 1.15;
const WHEEL_PAN_STEP = 0.0015;

const defaultConfig: WheelGestureConfig = {
  maxZoom: 25,
  regions: ['plot', 'xAxis', 'yAxis'],
  bindings: { ...defaultZoomWheelBindings, zoom: [...defaultZoomWheelBindings.zoom, {}] },
  zoomFactor: WHEEL_STEP,
  panStep: WHEEL_PAN_STEP,
};

/** The bindings with every binding restricted to one dimension. */
function withAxis(axis: 'x' | 'y', bindings: ZoomWheelBindings = defaultConfig.bindings): ZoomWheelBindings {
  return {
    zoom: bindings.zoom.map(binding => ({ ...binding, axis })),
    pan: bindings.pan.map(binding => ({ ...binding, axis })),
  };
}

describe('installWheelGesture', () => {
  let api: MockZoomApi, uninstall: () => void;

  const install = (config: Partial<WheelGestureConfig> = {}): void => {
    uninstall = installWheelGesture(api, () => ({ ...defaultConfig, ...config }));
  };

  beforeEach(() => {
    api = createMockZoomApi();
  });

  afterEach(() => {
    uninstall?.();
    cleanupMockZoomApi(api);
  });

  describe('zoom direction', () => {
    it('zooms in when the wheel scrolls up', () => {
      install();
      api.element.dispatchEvent(wheelEvent({ deltaY: -100, clientX: 50, clientY: 50 }));

      expect(api.zoomBy).toHaveBeenCalledWith('x', WHEEL_STEP, 0.5);
      expect(api.zoomBy).toHaveBeenCalledWith('y', WHEEL_STEP, 0.5);
    });

    it('zooms out when the wheel scrolls down', () => {
      install();
      api.element.dispatchEvent(wheelEvent({ deltaY: 100, clientX: 50, clientY: 50 }));

      expect(api.zoomBy).toHaveBeenCalledWith('x', 1 / WHEEL_STEP, 0.5);
      expect(api.zoomBy).toHaveBeenCalledWith('y', 1 / WHEEL_STEP, 0.5);
    });

    /*
     * A trackpad can report a horizontal-only swipe, where deltaY is 0. Reading the direction off
     * deltaY made both swipe directions zoom out, so the direction must come from the dominant axis.
     */
    it('zooms in for a horizontal-only swipe with a negative deltaX', () => {
      install();
      api.element.dispatchEvent(wheelEvent({ deltaX: -100, deltaY: 0, clientX: 50, clientY: 50 }));

      expect(api.zoomBy).toHaveBeenCalledWith('x', WHEEL_STEP, 0.5);
    });

    it('zooms out for a horizontal-only swipe with a positive deltaX', () => {
      install();
      api.element.dispatchEvent(wheelEvent({ deltaX: 100, deltaY: 0, clientX: 50, clientY: 50 }));

      expect(api.zoomBy).toHaveBeenCalledWith('x', 1 / WHEEL_STEP, 0.5);
    });

    it('gives the two horizontal-only directions opposite zoom factors', () => {
      install();
      api.element.dispatchEvent(wheelEvent({ deltaX: -100, deltaY: 0, clientX: 50, clientY: 50 }));
      api.element.dispatchEvent(wheelEvent({ deltaX: 100, deltaY: 0, clientX: 50, clientY: 50 }));

      const factors = api.zoomBy.mock.calls.filter(([dimension]) => dimension === 'x').map(([, factor]) => factor);
      expect(factors).toHaveLength(2);
      expect(factors[0]).toBeGreaterThan(1);
      expect(factors[1]).toBeLessThan(1);
    });

    it('ignores deltaX when deltaY dominates', () => {
      install();
      api.element.dispatchEvent(wheelEvent({ deltaX: 10, deltaY: -100, clientX: 50, clientY: 50 }));

      expect(api.zoomBy).toHaveBeenCalledWith('x', WHEEL_STEP, 0.5);
    });

    it('zooms around the pointer position', () => {
      install();
      api.element.dispatchEvent(wheelEvent({ deltaY: -100, clientX: 25, clientY: 75 }));

      expect(api.zoomBy).toHaveBeenCalledWith('x', WHEEL_STEP, 0.25);
      // y fractions follow the data direction, so a low client y is a high fraction.
      expect(api.zoomBy).toHaveBeenCalledWith('y', WHEEL_STEP, 0.25);
    });
  });

  describe('modifiers over the plot', () => {
    it('pans x by the larger delta with shift, whichever its direction', () => {
      install();
      api.element.dispatchEvent(wheelEvent({ deltaX: 100, clientX: 50, clientY: 50, shiftKey: true }));
      expect(api.panBy).toHaveBeenCalledTimes(1);
      expect(api.panBy).toHaveBeenCalledWith('x', 100 * WHEEL_PAN_STEP);

      api.panBy.mockClear();
      api.element.dispatchEvent(wheelEvent({ deltaY: 100, clientX: 50, clientY: 50, shiftKey: true }));
      expect(api.panBy).toHaveBeenCalledTimes(1);
      expect(api.panBy).toHaveBeenCalledWith('x', 100 * WHEEL_PAN_STEP);
      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('pans x by the horizontal delta and y by the vertical one with an xy binding', () => {
      install({ bindings: { ...defaultZoomWheelBindings, pan: [{ modifiers: ['Shift'] }] } });
      api.element.dispatchEvent(wheelEvent({ deltaX: 100, clientX: 50, clientY: 50, shiftKey: true }));
      expect(api.panBy).toHaveBeenCalledWith('x', 100 * WHEEL_PAN_STEP);
      expect(api.panBy).not.toHaveBeenCalledWith('y', 100 * WHEEL_PAN_STEP);

      api.panBy.mockClear();
      api.element.dispatchEvent(wheelEvent({ deltaY: 100, clientX: 50, clientY: 50, shiftKey: true }));
      expect(api.panBy).toHaveBeenCalledWith('y', 100 * WHEEL_PAN_STEP);
      expect(api.panBy).not.toHaveBeenCalledWith('x', 100 * WHEEL_PAN_STEP);
      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('pans nothing over an axis band that the binding leaves out', () => {
      api.pointerRegion.mockReturnValue('yAxis');
      install();
      const shift = wheelEvent({ deltaY: 100, clientX: 50, clientY: 50, shiftKey: true });
      api.element.dispatchEvent(shift);
      expect(shift.defaultPrevented).toBe(false);
      expect(api.panBy).not.toHaveBeenCalled();

      api.element.dispatchEvent(wheelEvent({ deltaY: 100, clientX: 50, clientY: 50, shiftKey: true, ctrlKey: true }));
      expect(api.panBy).toHaveBeenCalledWith('y', 100 * WHEEL_PAN_STEP);
    });

    it('pans the only axis of the gesture by the larger delta with shift', () => {
      install({ bindings: withAxis('x') });
      api.element.dispatchEvent(wheelEvent({ deltaY: 100, clientX: 50, clientY: 50, shiftKey: true }));

      expect(api.panBy).toHaveBeenCalledTimes(1);
      expect(api.panBy).toHaveBeenCalledWith('x', 100 * WHEEL_PAN_STEP);
    });

    it.each(['ctrlKey', 'metaKey'] as const)('pans y by the larger delta with Shift and %s', key => {
      install();
      const event = wheelEvent({ deltaX: 100, clientX: 50, clientY: 50, shiftKey: true, [key]: true });
      api.element.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(true);
      expect(api.panBy).toHaveBeenCalledTimes(1);
      expect(api.panBy).toHaveBeenCalledWith('y', 100 * WHEEL_PAN_STEP);
      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('leaves Ctrl + Shift to the browser when no binding pans with it', () => {
      install({ bindings: zoomBindingsX.wheel });
      const event = wheelEvent({ deltaY: 100, clientX: 50, clientY: 50, shiftKey: true, ctrlKey: true });
      api.element.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(false);
      expect(api.panBy).not.toHaveBeenCalled();
      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('uses the dominant delta axis for the pan amount', () => {
      install();
      api.element.dispatchEvent(wheelEvent({ deltaX: -100, deltaY: 0, clientX: 50, clientY: 50, shiftKey: true }));

      expect(api.panBy).toHaveBeenCalledWith('x', -100 * WHEEL_PAN_STEP);
    });

    it('pans toward the screen right for a positive delta, leaving axis orientation to the api', () => {
      install();
      api.element.dispatchEvent(wheelEvent({ deltaX: 100, clientX: 50, clientY: 50, shiftKey: true }));

      expect(api.panBy).toHaveBeenCalledWith('x', 100 * WHEEL_PAN_STEP);
    });
  });

  describe('regions', () => {
    it('zooms only x over the x axis band', () => {
      api.pointerRegion.mockReturnValue('xAxis');
      install();
      api.element.dispatchEvent(wheelEvent({ deltaY: -100, clientX: 50, clientY: 50 }));

      expect(api.zoomBy).toHaveBeenCalledWith('x', WHEEL_STEP, 0.5);
      expect(api.zoomBy).not.toHaveBeenCalledWith('y', expect.anything(), expect.anything());
    });

    it('zooms only y over the y axis band', () => {
      api.pointerRegion.mockReturnValue('yAxis');
      install();
      api.element.dispatchEvent(wheelEvent({ deltaY: -100, clientX: 50, clientY: 50 }));

      expect(api.zoomBy).toHaveBeenCalledWith('y', WHEEL_STEP, 0.5);
      expect(api.zoomBy).not.toHaveBeenCalledWith('x', expect.anything(), expect.anything());
    });

    it('does nothing outside the chart', () => {
      api.pointerRegion.mockReturnValue('outside');
      install();
      const event = wheelEvent({ deltaY: -100, clientX: 50, clientY: 50 });
      api.element.dispatchEvent(event);

      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    });

    it('only handles the configured regions, and lets the page scroll elsewhere', () => {
      api.pointerRegion.mockReturnValue('plot');
      install({ regions: ['xAxis'] });
      const event = wheelEvent({ deltaY: -100, clientX: 50, clientY: 50 });
      api.element.dispatchEvent(event);
      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);

      api.pointerRegion.mockReturnValue('xAxis');
      api.element.dispatchEvent(wheelEvent({ deltaY: -100, clientX: 50, clientY: 50 }));
      expect(api.zoomBy).toHaveBeenCalledWith('x', WHEEL_STEP, 0.5);
    });
  });

  describe('axis', () => {
    it('zooms only the configured dimension over the plot', () => {
      install({ bindings: withAxis('x') });
      api.element.dispatchEvent(wheelEvent({ deltaY: -100, clientX: 50, clientY: 50 }));

      expect(api.zoomBy).toHaveBeenCalledWith('x', WHEEL_STEP, 0.5);
      expect(api.zoomBy).not.toHaveBeenCalledWith('y', expect.anything(), expect.anything());
    });

    it('lets the page scroll when the wheel would only act on a dimension that is not configured', () => {
      api.pointerRegion.mockReturnValue('yAxis');
      install({ bindings: withAxis('x') });
      const event = wheelEvent({ deltaY: -100, clientX: 50, clientY: 50 });
      api.element.dispatchEvent(event);

      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    });

    it('reads the latest config at event time', () => {
      let config: WheelGestureConfig = { ...defaultConfig, bindings: withAxis('x') };
      uninstall = installWheelGesture(api, () => config);
      config = { ...config, bindings: withAxis('y') };
      api.element.dispatchEvent(wheelEvent({ deltaY: -100, clientX: 50, clientY: 50 }));

      expect(api.zoomBy).toHaveBeenCalledWith('y', WHEEL_STEP, 0.5);
      expect(api.zoomBy).not.toHaveBeenCalledWith('x', expect.anything(), expect.anything());
    });
  });

  describe('opt-outs', () => {
    it('leaves interactive targets to their native wheel behavior', () => {
      const button = document.createElement('button');
      api.element.appendChild(button);
      install();
      button.dispatchEvent(wheelEvent({ deltaY: -100, clientX: 50, clientY: 50 }));

      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('does nothing when the plot cannot be measured', () => {
      api.plotFractions.mockReturnValue(null);
      install();
      const event = wheelEvent({ deltaY: -100, clientX: 50, clientY: 50 });
      api.element.dispatchEvent(event);

      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    });
  });

  describe('delta size', () => {
    const factors = () => api.zoomBy.mock.calls.filter(([dimension]) => dimension === 'x').map(([, factor]) => factor);
    const scroll = (init: WheelEventInit) =>
      api.element.dispatchEvent(wheelEvent({ clientX: 50, clientY: 50, ...init }));

    it('zooms in proportion to a small delta', () => {
      install();
      scroll({ deltaY: -10 });

      expect(factors()[0]).toBeCloseTo(WHEEL_STEP ** 0.1, 10);
    });

    it('adds many small deltas up to one notch', () => {
      install();
      for (let i = 0; i < 25; i++) {
        scroll({ deltaY: 4 });
      }

      expect(factors().reduce((total, factor) => total * factor, 1)).toBeCloseTo(1 / WHEEL_STEP, 10);
    });

    it('zooms by at most one step per event', () => {
      install();
      scroll({ deltaY: -1000 });
      scroll({ deltaY: 120 });

      expect(factors()).toEqual([WHEEL_STEP, 1 / WHEEL_STEP]);
    });

    it('counts three lines as one notch', () => {
      install();
      scroll({ deltaY: -3, deltaMode: WheelEvent.DOM_DELTA_LINE });
      scroll({ deltaY: -1, deltaMode: WheelEvent.DOM_DELTA_LINE });

      expect(factors()[0]).toBeCloseTo(WHEEL_STEP, 10);
      expect(factors()[1]).toBeCloseTo(WHEEL_STEP ** (1 / 3), 10);
    });

    it('does not read a Ctrl + wheel of one line as a pinch', () => {
      install();
      scroll({ deltaY: -1, deltaMode: WheelEvent.DOM_DELTA_LINE, ctrlKey: true });

      expect(factors()[0]).toBeCloseTo(WHEEL_STEP ** (1 / 3), 10);
    });

    it('counts a page as one notch', () => {
      install();
      scroll({ deltaY: -1, deltaMode: WheelEvent.DOM_DELTA_PAGE });

      expect(factors()[0]).toBeCloseTo(WHEEL_STEP, 10);
    });

    it('pans by the delta in pixels whatever unit it arrives in', () => {
      install({ bindings: withAxis('x') });
      scroll({ deltaY: 3, deltaMode: WheelEvent.DOM_DELTA_LINE, shiftKey: true });

      expect(api.panBy.mock.lastCall?.[1]).toBeCloseTo(100 * WHEEL_PAN_STEP, 10);
    });

    it('ignores a delta of zero, and leaves the event to the browser', () => {
      install();
      const event = wheelEvent({ deltaX: 0, deltaY: 0, clientX: 50, clientY: 50 });
      api.element.dispatchEvent(event);

      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    });
  });

  describe('trackpad pinch', () => {
    const pinch = (deltaY: number, init: WheelEventInit = {}) => {
      const event = wheelEvent({ deltaY, ctrlKey: true, clientX: 50, clientY: 50, ...init });
      api.element.dispatchEvent(event);
      return event;
    };

    it('follows the finger scale encoded in a small delta', () => {
      install();
      pinch(-5);

      expect(api.zoomBy.mock.calls[0]?.[1]).toBeCloseTo(Math.exp(0.05), 10);
    });

    it('reverses Ctrl + wheel and trackpad pinch when their zoom binding is reversed', () => {
      install({ bindings: { ...defaultZoomWheelBindings, zoom: [{ modifiers: ['Control'], reverse: true }] } });
      pinch(-100);
      expect(api.zoomBy.mock.calls[0]?.[1]).toBeCloseTo(1 / WHEEL_STEP, 10);

      api.zoomBy.mockClear();
      pinch(-5);
      expect(api.zoomBy.mock.calls[0]?.[1]).toBeCloseTo(Math.exp(-0.05), 10);
      pinch(5);
      expect(api.zoomBy.mock.calls[2]?.[1]).toBeCloseTo(Math.exp(0.05), 10);
    });

    it('zooms by at most one step per event', () => {
      install();
      pinch(-60);
      pinch(100);

      expect(api.zoomBy.mock.calls[0]?.[1]).toBeCloseTo(WHEEL_STEP, 10);
      expect(api.zoomBy.mock.calls[2]?.[1]).toBeCloseTo(1 / WHEEL_STEP, 10);
    });

    it('keeps one step for Ctrl + mouse wheel notch with a large step', () => {
      install({ zoomFactor: 4 });
      pinch(-100);

      expect(api.zoomBy.mock.calls[0]?.[1]).toBe(4);
    });

    it('is never left to the page, so that the page does not zoom at a limit', () => {
      api.zoomBy.mockReturnValue(false);
      install();

      expect(pinch(5).defaultPrevented).toBe(true);
      expect(api.refreshPointer).not.toHaveBeenCalled();
    });

    it.each([
      ['page', defaultZoomWheelBindings],
      ['zoom', { ...defaultZoomWheelBindings, zoom: [...defaultZoomWheelBindings.zoom, {}] }],
      ['pan', { ...defaultZoomWheelBindings, pan: [...defaultZoomWheelBindings.pan, {}] }],
    ] as const)('zooms with the plain wheel configured for %s', (_description, bindings) => {
      install({ bindings });

      expect(pinch(-5).defaultPrevented).toBe(true);
      expect(api.zoomBy).toHaveBeenCalledTimes(2);
      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('is kept from the page zoom over an axis the chart does not zoom', () => {
      api.pointerRegion.mockReturnValue('yAxis');
      install({ bindings: withAxis('x') });

      expect(pinch(-5).defaultPrevented).toBe(true);
      expect(api.zoomBy).not.toHaveBeenCalled();
    });
  });

  describe.each(['ctrlKey', 'metaKey'] as const)('wheel with %s where the viewport cannot change', key => {
    const scroll = (init: WheelEventInit = {}) => {
      const event = wheelEvent({ deltaY: 100, clientX: 50, clientY: 50, [key]: true, ...init });
      api.element.dispatchEvent(event);
      return event;
    };

    it('does not scroll the page at a zoom limit', () => {
      api.zoomBy.mockReturnValue(false);
      install({ bindings: defaultZoomWheelBindings });

      expect(scroll().defaultPrevented).toBe(true);
      expect(api.refreshPointer).not.toHaveBeenCalled();
    });

    it('does not scroll the page over an axis the chart does not zoom', () => {
      api.pointerRegion.mockReturnValue('yAxis');
      install({ bindings: zoomBindingsX.wheel });

      expect(scroll().defaultPrevented).toBe(true);
      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('leaves the page alone outside the handled regions', () => {
      api.pointerRegion.mockReturnValue('outside');
      install({ bindings: defaultZoomWheelBindings });

      expect(scroll().defaultPrevented).toBe(false);
    });
  });

  describe('unmodified wheel', () => {
    const scroll = (init: WheelEventInit = {}) => {
      const event = wheelEvent({ deltaY: -100, clientX: 50, clientY: 50, ...init });
      api.element.dispatchEvent(event);
      return event;
    };

    describe('page', () => {
      it.each(['plot', 'xAxis', 'yAxis'] as const)('leaves a plain wheel over the %s to the page', region => {
        api.pointerRegion.mockReturnValue(region);
        install({ bindings: defaultZoomWheelBindings });

        expect(scroll().defaultPrevented).toBe(false);
        expect(api.zoomBy).not.toHaveBeenCalled();
        expect(api.panBy).not.toHaveBeenCalled();
      });

      describe('custom bindings', () => {
        it('reverses plain wheel zoom without reversing Ctrl + wheel or pinch', () => {
          install({
            bindings: { ...defaultZoomWheelBindings, zoom: [{ reverse: true }, ...defaultZoomWheelBindings.zoom] },
          });
          api.element.dispatchEvent(wheelEvent({ deltaY: 100, clientX: 50, clientY: 50 }));
          expect(api.zoomBy).toHaveBeenLastCalledWith('y', WHEEL_STEP, 0.5);

          api.zoomBy.mockClear();
          api.element.dispatchEvent(wheelEvent({ deltaY: -100, clientX: 50, clientY: 50, ctrlKey: true }));
          expect(api.zoomBy).toHaveBeenLastCalledWith('y', WHEEL_STEP, 0.5);
        });

        it('matches modifiers exactly and pans with a configurable direction', () => {
          install({
            bindings: { ...defaultZoomWheelBindings, pan: [{ modifiers: ['Alt'], reverse: true, axis: 'x' }] },
          });
          const plain = wheelEvent({ deltaX: 100, clientX: 50, clientY: 50 });
          const extraModifier = wheelEvent({ deltaX: 100, clientX: 50, clientY: 50, altKey: true, shiftKey: true });
          const matched = wheelEvent({ deltaX: 100, clientX: 50, clientY: 50, altKey: true });
          api.element.dispatchEvent(plain);
          api.element.dispatchEvent(extraModifier);
          api.element.dispatchEvent(matched);

          expect(plain.defaultPrevented).toBe(false);
          expect(extraModifier.defaultPrevented).toBe(false);
          expect(matched.defaultPrevented).toBe(true);
          expect(api.panBy).toHaveBeenCalledTimes(1);
          expect(api.panBy).toHaveBeenCalledWith('x', -100 * WHEEL_PAN_STEP);
        });

        it('treats an input bound by a spread default and a new binding as a conflict', () => {
          const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
          install({ bindings: { ...defaultZoomWheelBindings, zoom: [{ modifiers: ['Shift'] }] } });
          api.element.dispatchEvent(wheelEvent({ deltaY: -100, clientX: 50, clientY: 50, shiftKey: true }));

          expect(api.zoomBy).not.toHaveBeenCalled();
          expect(api.panBy).not.toHaveBeenCalled();
          warn.mockRestore();
        });

        it('treats matching axis lists as the same zoom binding', () => {
          install({ bindings: { zoom: [{ axis: ['x', 'y'] }, { axis: ['y', 'x'] }], pan: [] } });
          const event = wheelEvent({ deltaY: -100, clientX: 50, clientY: 50 });
          api.element.dispatchEvent(event);

          expect(event.defaultPrevented).toBe(true);
          expect(api.zoomBy).toHaveBeenCalledTimes(2);
          expect(api.zoomBy).toHaveBeenCalledWith('x', WHEEL_STEP, 0.5);
          expect(api.zoomBy).toHaveBeenCalledWith('y', WHEEL_STEP, 0.5);
        });

        it('zooms with Shift once the pan bindings no longer use it', () => {
          install({ bindings: { zoom: [{ modifiers: ['Shift'] }], pan: [] } });
          api.element.dispatchEvent(wheelEvent({ deltaY: -100, clientX: 50, clientY: 50, shiftKey: true }));

          expect(api.zoomBy).toHaveBeenCalledWith('x', WHEEL_STEP, 0.5);
          expect(api.panBy).not.toHaveBeenCalled();
        });

        it('updates cached bindings when the configuration changes', () => {
          let config: WheelGestureConfig = {
            ...defaultConfig,
            bindings: { ...defaultZoomWheelBindings, zoom: [{ modifiers: ['Alt'] }] },
          };
          uninstall = installWheelGesture(api, () => config);
          scroll({ altKey: true });
          expect(api.zoomBy).toHaveBeenCalled();

          api.zoomBy.mockClear();
          config = { ...config, bindings: { ...defaultZoomWheelBindings, zoom: [{ modifiers: ['Control'] }] } };
          scroll({ altKey: true });
          expect(api.zoomBy).not.toHaveBeenCalled();
          scroll({ ctrlKey: true });
          expect(api.zoomBy).toHaveBeenCalled();

          api.zoomBy.mockClear();
          config = { ...config, bindings: defaultZoomWheelBindings };
          expect(scroll().defaultPrevented).toBe(false);
          scroll({ ctrlKey: true });
          expect(api.zoomBy).toHaveBeenCalled();
          scroll({ shiftKey: true });
          expect(api.panBy).toHaveBeenCalled();
        });

        it('leaves conflicting explicit bindings to the browser and warns once', () => {
          const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
          install({ bindings: { zoom: [{}], pan: [{}] } });
          const event = wheelEvent({ deltaY: -100, clientX: 50, clientY: 50 });
          api.element.dispatchEvent(event);
          api.element.dispatchEvent(wheelEvent({ deltaY: -100, clientX: 50, clientY: 50 }));

          expect(event.defaultPrevented).toBe(false);
          expect(api.zoomBy).not.toHaveBeenCalled();
          expect(api.panBy).not.toHaveBeenCalled();
          expect(warn).toHaveBeenCalledTimes(1);
          warn.mockRestore();
        });

        it('treats opposing zoom directions for the same input as a conflict', () => {
          const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
          install({ bindings: { ...defaultZoomWheelBindings, zoom: [{}, { reverse: true }] } });
          expect(scroll().defaultPrevented).toBe(false);
          expect(api.zoomBy).not.toHaveBeenCalled();
          expect(warn).toHaveBeenCalledTimes(1);
          warn.mockRestore();
        });
      });

      it.each(['ctrlKey', 'metaKey'] as const)('zooms with %s', key => {
        install({ bindings: defaultZoomWheelBindings });

        expect(scroll({ [key]: true }).defaultPrevented).toBe(true);
        expect(api.zoomBy).toHaveBeenCalledWith('x', WHEEL_STEP, 0.5);
        expect(api.zoomBy).toHaveBeenCalledWith('y', WHEEL_STEP, 0.5);
      });

      it('zooms only that axis with Ctrl over an axis band', () => {
        api.pointerRegion.mockReturnValue('xAxis');
        install({ bindings: defaultZoomWheelBindings });
        scroll({ ctrlKey: true });

        expect(api.zoomBy).toHaveBeenCalledTimes(1);
        expect(api.zoomBy).toHaveBeenCalledWith('x', WHEEL_STEP, 0.5);
      });

      it('pans x with Shift by the larger delta', () => {
        install({ bindings: defaultZoomWheelBindings });
        scroll({ shiftKey: true });
        expect(api.panBy).toHaveBeenCalledWith('x', -100 * WHEEL_PAN_STEP);

        uninstall();
        api.panBy.mockClear();
        install({ bindings: zoomBindingsX.wheel });
        scroll({ shiftKey: true });
        expect(api.panBy).toHaveBeenCalledTimes(1);
        expect(api.panBy).toHaveBeenLastCalledWith('x', -100 * WHEEL_PAN_STEP);
        expect(api.zoomBy).not.toHaveBeenCalled();
      });
    });

    describe('pan', () => {
      it('pans each dimension by its own delta over the plot', () => {
        install({ bindings: { ...defaultZoomWheelBindings, pan: [...defaultZoomWheelBindings.pan, {}] } });

        expect(scroll({ deltaX: 20, deltaY: -40 }).defaultPrevented).toBe(true);
        expect(api.panBy).toHaveBeenCalledWith('x', 20 * WHEEL_PAN_STEP);
        expect(api.panBy).toHaveBeenCalledWith('y', -40 * WHEEL_PAN_STEP);
        expect(api.zoomBy).not.toHaveBeenCalled();
      });

      it('pans only that axis over an axis band, by the dominant delta', () => {
        api.pointerRegion.mockReturnValue('xAxis');
        install({ bindings: { ...defaultZoomWheelBindings, pan: [...defaultZoomWheelBindings.pan, {}] } });
        scroll({ deltaY: 40 });

        expect(api.panBy).toHaveBeenCalledTimes(1);
        expect(api.panBy).toHaveBeenCalledWith('x', 40 * WHEEL_PAN_STEP);
      });

      it('leaves a mostly vertical swipe to the page on a chart that only pans x', () => {
        install({ bindings: { ...zoomBindingsX.wheel, pan: [...zoomBindingsX.wheel.pan, { axis: 'x' }] } });

        expect(scroll({ deltaX: 3, deltaY: 40 }).defaultPrevented).toBe(false);
        expect(api.panBy).not.toHaveBeenCalled();
        expect(scroll({ deltaX: 40, deltaY: 3 }).defaultPrevented).toBe(true);
        expect(api.panBy).toHaveBeenCalledWith('x', 40 * WHEEL_PAN_STEP);
      });

      it('scrolls the page when the larger delta cannot move, without drifting sideways', () => {
        api.panBy.mockImplementation(dimension => dimension === 'x');
        install({ bindings: { ...defaultZoomWheelBindings, pan: [...defaultZoomWheelBindings.pan, {}] } });

        expect(scroll({ deltaX: 3, deltaY: 40 }).defaultPrevented).toBe(false);
        expect(api.panBy).not.toHaveBeenCalledWith('x', expect.anything());
      });

      it('zooms with Ctrl', () => {
        install({ bindings: { ...defaultZoomWheelBindings, pan: [...defaultZoomWheelBindings.pan, {}] } });
        scroll({ ctrlKey: true });

        expect(api.zoomBy).toHaveBeenCalledWith('x', WHEEL_STEP, 0.5);
        expect(api.panBy).not.toHaveBeenCalled();
      });
    });
  });

  describe('page scrolling', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    const scrollAfter = (ms: number, init: WheelEventInit = {}) => {
      vi.advanceTimersByTime(ms);
      const event = wheelEvent({ deltaY: 100, clientX: 50, clientY: 50, ...init });
      api.element.dispatchEvent(event);
      return event;
    };

    it('scrolls when the viewport cannot zoom any further', () => {
      api.zoomBy.mockReturnValue(false);
      install();

      expect(scrollAfter(0).defaultPrevented).toBe(false);
      expect(api.refreshPointer).not.toHaveBeenCalled();
    });

    it('scrolls when the viewport cannot pan any further', () => {
      api.panBy.mockReturnValue(false);
      install();

      expect(scrollAfter(0, { shiftKey: true }).defaultPrevented).toBe(false);
    });

    it('does not scroll while at least one dimension can still zoom', () => {
      api.zoomBy.mockImplementation(dimension => dimension === 'y');
      install();

      expect(scrollAfter(0).defaultPrevented).toBe(true);
    });

    it('zooms every dimension even after the first one changed', () => {
      install();
      scrollAfter(0);

      expect(api.zoomBy).toHaveBeenCalledTimes(2);
    });

    it('holds the page for the rest of a continuous scroll that reached a limit', () => {
      install();
      expect(scrollAfter(0).defaultPrevented).toBe(true);
      api.zoomBy.mockReturnValue(false);

      expect(scrollAfter(150).defaultPrevented).toBe(true);
      // each event extends the hold
      expect(scrollAfter(150).defaultPrevented).toBe(true);
      expect(scrollAfter(150).defaultPrevented).toBe(true);
    });

    it('scrolls once the wheel has paused at a limit', () => {
      install();
      scrollAfter(0);
      api.zoomBy.mockReturnValue(false);

      expect(scrollAfter(250).defaultPrevented).toBe(false);
      expect(scrollAfter(10).defaultPrevented).toBe(false);
    });

    it('does not hold a plain wheel that belongs to the page', () => {
      install({ bindings: defaultZoomWheelBindings });
      scrollAfter(0, { shiftKey: true });

      expect(scrollAfter(10).defaultPrevented).toBe(false);
    });

    it('does not zoom during a scroll the browser no longer lets it cancel', () => {
      install();
      scrollAfter(0, { cancelable: false });

      expect(api.zoomBy).not.toHaveBeenCalled();
    });
  });

  it('prevents the page from scrolling and refreshes the tooltip', () => {
    install();
    const event = wheelEvent({ deltaY: -100, clientX: 25, clientY: 75 });
    api.element.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    expect(api.refreshPointer).toHaveBeenCalledWith(25, 75);
  });

  it('stops handling wheel events after cleanup', () => {
    install();
    uninstall();
    api.element.dispatchEvent(wheelEvent({ deltaY: -100, clientX: 50, clientY: 50 }));

    expect(api.zoomBy).not.toHaveBeenCalled();
  });
});
