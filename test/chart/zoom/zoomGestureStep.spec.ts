import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { defaultZoomWheelBindings, wheelGestureStep } from '../../../src/chart/zoom/wheelGesture';
import { defaultZoomKeyboardBindings, keyboardGestureStep } from '../../../src/chart/zoom/keyboardGesture';
import { applyZoomGestureEffects } from '../../../src/chart/zoom/zoomGestureStep';
import { createZoomGestureOwner } from '../../../src/chart/zoom/ZoomGestureApi';
import { createPointerGestureMachine } from '../../../src/chart/zoom/pointerGesture';
import { doubleClickGestureStep } from '../../../src/chart/zoom/doubleClickGesture';
import { createTouchGestureMachine, defaultZoomTouchBindings } from '../../../src/chart/zoom/touchGesture';
import {
  cleanupMockZoomApi,
  createMockZoomApi,
  MockZoomApi,
  pointerEvent,
  touchEvent,
  wheelEvent,
  pointerBindings,
} from './zoomGestureTestHelpers';
import { zoomBindingsX } from '../../../src/chart/zoom/zoomBindingPresets';

function expectChartUntouched(api: MockZoomApi) {
  expect(api.zoomBy).not.toHaveBeenCalled();
  expect(api.panBy).not.toHaveBeenCalled();
  expect(api.reset).not.toHaveBeenCalled();
  expect(api.setSelection).not.toHaveBeenCalled();
  expect(api.refreshPointer).not.toHaveBeenCalled();
}

describe('zoom gesture steps', () => {
  let api: MockZoomApi;

  beforeEach(() => {
    api = createMockZoomApi();
  });

  afterEach(() => {
    cleanupMockZoomApi(api);
  });

  it('keyboard: matches a binding and describes the zoom without applying it', () => {
    const event = new KeyboardEvent('keydown', { key: '+', cancelable: true });
    Object.defineProperty(event, 'target', { value: api.element });

    const step = keyboardGestureStep(
      event,
      { maxZoom: 25, zoomFactor: 2, panStep: 0.1, bindings: zoomBindingsX.keyboard },
      api,
    );

    expect(step).toEqual({
      matches: ['keyboard.zoomIn'],
      effects: [{ type: 'zoom', dimension: 'x', factor: 2, at: 0.5 }, { type: 'preventDefault' }],
    });
    expect(event.defaultPrevented).toBe(false);
    expectChartUntouched(api);
  });

  it('keyboard: reports a conflict instead of acting on it', () => {
    const event = new KeyboardEvent('keydown', { key: 'z' });
    Object.defineProperty(event, 'target', { value: api.element });
    const bindings = { ...defaultZoomKeyboardBindings, zoomIn: [{ key: 'z' }], zoomOut: [{ key: 'z' }] };

    expect(keyboardGestureStep(event, { maxZoom: 25, zoomFactor: 2, panStep: 0.1, bindings }, api)).toEqual({
      matches: [],
      effects: [{ type: 'conflict', input: 'keyboard z' }],
    });
  });

  it('wheel: matches Ctrl + wheel as a zoom around the pointer', () => {
    const event = wheelEvent({ deltaY: -100, ctrlKey: true, clientX: 25, clientY: 75 });

    const step = wheelGestureStep(
      event,
      { maxZoom: 25, regions: ['plot'], zoomFactor: 2, panStep: 0.01, bindings: defaultZoomWheelBindings },
      api,
    );

    expect(step.matches).toEqual(['wheel.zoom']);
    expect(step.effects).toEqual([
      { type: 'zoom', dimension: 'x', factor: 2, at: 0.25 },
      { type: 'zoom', dimension: 'y', factor: 2, at: 0.25 },
    ]);
    expect(step.capture).toBe(true);
    expectChartUntouched(api);
  });

  it('wheel: leaves a plain wheel to the page', () => {
    const step = wheelGestureStep(
      wheelEvent({ deltaY: -100 }),
      { maxZoom: 25, regions: ['plot'], zoomFactor: 2, panStep: 0.01, bindings: defaultZoomWheelBindings },
      api,
    );

    expect(step).toEqual({ matches: [], effects: [], capture: false, overBrush: false });
  });

  it('pointer: follows a drag from press to release through its own state', () => {
    const state = createPointerGestureMachine();
    const config = { maxZoom: 25, regions: ['plot'], bindings: pointerBindings() } as const;

    expect(state.step(pointerEvent('pointerdown', { clientX: 10, clientY: 10 }), config, api)).toEqual({
      matches: ['pointer.pan'],
      effects: [],
    });
    expect(state.step(pointerEvent('pointermove', { clientX: 20, clientY: 10 }), config, api)).toEqual({
      matches: ['pointer.pan'],
      effects: [
        { type: 'pan', dimension: 'x', delta: -0.1 },
        { type: 'pan', dimension: 'y', delta: -0 },
        { type: 'refreshPointer' },
      ],
    });
    expect(state.step(pointerEvent('pointerup', { clientX: 20, clientY: 10, buttons: 0 }), config, api)).toEqual({
      matches: ['pointer.pan'],
      effects: [],
      suppressClickFor: 1,
    });
    expect(state.activeDrag()).toBeNull();
    expectChartUntouched(api);
  });

  it('double-click: matches the default reset binding', () => {
    const event = new MouseEvent('dblclick', { clientX: 10, clientY: 10 });
    const config = { maxZoom: 25, regions: ['plot'], zoomFactor: 2, bindings: pointerBindings() } as const;

    expect(doubleClickGestureStep(event, config, api)).toEqual({
      matches: ['pointer.reset'],
      effects: [
        { type: 'reset', axis: 'xy' },
        { type: 'refreshPointer', clientX: 10, clientY: 10 },
      ],
    });
    expectChartUntouched(api);
  });

  describe('touch', () => {
    const config = {
      maxZoom: 25,
      regions: ['plot', 'xAxis', 'yAxis'],
      pinchThreshold: 0,
      bindings: defaultZoomTouchBindings,
    } as const;

    function stepAt(
      state: ReturnType<typeof createTouchGestureMachine>,
      type: 'touchstart' | 'touchmove' | 'touchend',
      timeStamp: number,
      touches: ReadonlyArray<{ clientX: number; clientY: number }>,
    ) {
      const event = touchEvent(type, touches);
      Object.defineProperty(event, 'timeStamp', { value: timeStamp });
      return state.step(event, config, api);
    }

    it('matches a double-tap from two taps close in time, timed by the events', () => {
      const state = createTouchGestureMachine();
      stepAt(state, 'touchstart', 1000, [{ clientX: 50, clientY: 50 }]);
      stepAt(state, 'touchend', 1050, []);
      stepAt(state, 'touchstart', 1200, [{ clientX: 52, clientY: 50 }]);

      expect(stepAt(state, 'touchend', 1250, []).matches).toEqual(['touch.doubleTap.reset']);
      expectChartUntouched(api);
    });

    it('does not match a double-tap when the second tap comes too late', () => {
      const state = createTouchGestureMachine();
      stepAt(state, 'touchstart', 1000, [{ clientX: 50, clientY: 50 }]);
      stepAt(state, 'touchend', 1050, []);
      stepAt(state, 'touchstart', 1500, [{ clientX: 50, clientY: 50 }]);

      expect(stepAt(state, 'touchend', 1550, []).matches).toEqual([]);
    });

    it('matches a pinch for as long as two fingers move', () => {
      const state = createTouchGestureMachine();
      const start = stepAt(state, 'touchstart', 0, [
        { clientX: 40, clientY: 50 },
        { clientX: 60, clientY: 50 },
      ]);
      expect(start.matches).toEqual(['touch.twoFingers.zoom', 'touch.twoFingers.pan']);

      const move = stepAt(state, 'touchmove', 10, [
        { clientX: 30, clientY: 50 },
        { clientX: 70, clientY: 50 },
      ]);
      expect(move.matches).toEqual(['touch.twoFingers.zoom', 'touch.twoFingers.pan']);
      expect(move.effects).toContainEqual({ type: 'zoom', dimension: 'x', factor: 2, at: 0.5 });
      expectChartUntouched(api);
    });

    it('ends a pinch when a move reports one finger, without starting a gesture for it', () => {
      const state = createTouchGestureMachine();
      stepAt(state, 'touchstart', 0, [
        { clientX: 40, clientY: 50 },
        { clientX: 60, clientY: 50 },
      ]);
      // The touchend of the first finger to lift never arrived.
      const move = stepAt(state, 'touchmove', 10, [{ clientX: 70, clientY: 50 }]);
      expect(move.matches).toEqual([]);
      expect(move.effects).not.toContainEqual(expect.objectContaining({ type: 'pan' }));
      expect(stepAt(state, 'touchmove', 20, [{ clientX: 90, clientY: 50 }]).effects).toEqual([]);

      expect(stepAt(state, 'touchend', 30, []).matches).toEqual([]);
    });

    it('still matches the pinch on the release that ends it', () => {
      const state = createTouchGestureMachine();
      stepAt(state, 'touchstart', 0, [
        { clientX: 40, clientY: 50 },
        { clientX: 60, clientY: 50 },
      ]);

      expect(stepAt(state, 'touchend', 10, [{ clientX: 60, clientY: 50 }]).matches).toEqual([
        'touch.twoFingers.zoom',
        'touch.twoFingers.pan',
      ]);
    });

    it('forgets a pending tap when the machine ends, so the next tap is not a double-tap', () => {
      const state = createTouchGestureMachine();
      stepAt(state, 'touchstart', 1000, [{ clientX: 50, clientY: 50 }]);
      stepAt(state, 'touchend', 1050, []);
      state.end();
      stepAt(state, 'touchstart', 1200, [{ clientX: 52, clientY: 50 }]);

      expect(stepAt(state, 'touchend', 1250, []).matches).toEqual([]);
    });
  });

  describe('applyZoomGestureEffects', () => {
    it('applies an ifChanged pan only after an earlier change', () => {
      const options = { owner: createZoomGestureOwner(api.element) };
      api.panBy.mockReturnValueOnce(false);
      const changed = applyZoomGestureEffects(
        api,
        new Event('wheel'),
        {
          matches: [],
          effects: [
            { type: 'pan', dimension: 'y', delta: 0.1 },
            { type: 'pan', dimension: 'x', delta: 0.1, ifChanged: true },
          ],
        },
        options,
      );

      expect(changed).toBe(false);
      expect(api.panBy).toHaveBeenCalledTimes(1);
    });

    it('prevents the default of a cancelable event only', () => {
      const options = { owner: createZoomGestureOwner(api.element) };
      const cancelable = new Event('touchmove', { cancelable: true });
      const notCancelable = new Event('touchmove');
      applyZoomGestureEffects(api, cancelable, { matches: [], effects: [{ type: 'preventDefault' }] }, options);
      applyZoomGestureEffects(api, notCancelable, { matches: [], effects: [{ type: 'preventDefault' }] }, options);

      expect(cancelable.defaultPrevented).toBe(true);
      expect(notCancelable.defaultPrevented).toBe(false);
    });
  });
});
