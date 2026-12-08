import { describe, it, expect } from 'vitest';
import { defaultZoomWheelBindings } from '../../../src/chart/zoom/wheelGesture';
import { defaultZoomKeyboardBindings } from '../../../src/chart/zoom/keyboardGesture';
import { createRechartsStore } from '../../../src/state/store';
import { setAxisViewport } from '../../../src/state/zoomSlice';
import {
  setZoomAxis,
  removeZoomGestureSettings,
  setZoomGestureSettings,
  setZoomLimits,
} from '../../../src/state/zoomSettingsSlice';
import {
  selectAxisViewport,
  selectIsZoomed,
  selectAriaKeyShortcuts,
  selectZoomGestureSettings,
  selectSharedZoomAxis,
  selectSharedZoomLimits,
  selectZoom,
} from '../../../src/state/selectors/zoomSelectors';
import { FULL_VIEWPORT } from '../../../src/util/zoom/viewport';

describe('zoom selectors', () => {
  it('selectZoom returns the full viewport by default', () => {
    const store = createRechartsStore();
    expect(selectZoom(store.getState())).toEqual({ x: FULL_VIEWPORT, y: FULL_VIEWPORT });
  });

  it('selectAxisViewport returns the viewport for a single dimension', () => {
    const store = createRechartsStore();
    store.dispatch(setAxisViewport({ dimension: 'x', viewport: { start: 0.2, end: 0.6 } }));
    expect(selectAxisViewport(store.getState(), 'x')).toEqual({ start: 0.2, end: 0.6 });
    expect(selectAxisViewport(store.getState(), 'y')).toEqual(FULL_VIEWPORT);
  });

  it('selectSharedZoomLimits returns the chart-level zoom limits', () => {
    const store = createRechartsStore();
    const limits = { minZoom: 2, maxZoom: 10 };

    expect(selectSharedZoomLimits(store.getState())).toEqual({ minZoom: 1, maxZoom: 25 });

    store.dispatch(setZoomLimits(limits));

    expect(selectSharedZoomLimits(store.getState())).toEqual(limits);
  });

  it('selectSharedZoomAxis returns the chart-level zoom axis', () => {
    const store = createRechartsStore();

    expect(selectSharedZoomAxis(store.getState())).toBe('xy');

    store.dispatch(setZoomAxis('x'));

    expect(selectSharedZoomAxis(store.getState())).toBe('x');
  });

  it('selectAriaKeyShortcuts returns the shortcuts of the installed keyboard gesture', () => {
    const store = createRechartsStore();
    const keyboard = {
      axis: 'x',
      zoomFactor: 1.15,
      panStep: 0.1,
      ariaKeyShortcuts: 'Plus = - _ 0',
      bindings: defaultZoomKeyboardBindings,
    } as const;

    expect(selectAriaKeyShortcuts(store.getState())).toBeNull();

    store.dispatch(setZoomGestureSettings({ id: 'a', kind: 'keyboard', settings: keyboard }));

    expect(selectAriaKeyShortcuts(store.getState())).toBe('Plus = - _ 0');
  });

  it('selectAriaKeyShortcuts keeps the shortcuts while another keyboard gesture is installed', () => {
    const store = createRechartsStore();
    const keyboard = {
      axis: 'x',
      zoomFactor: 1.15,
      panStep: 0.1,
      ariaKeyShortcuts: 'Plus = - _ 0',
      bindings: defaultZoomKeyboardBindings,
    } as const;
    const otherKeyboard = { ...keyboard, ariaKeyShortcuts: 'z' };

    store.dispatch(setZoomGestureSettings({ id: 'a', kind: 'keyboard', settings: keyboard }));
    store.dispatch(setZoomGestureSettings({ id: 'b', kind: 'keyboard', settings: otherKeyboard }));
    store.dispatch(removeZoomGestureSettings('b'));

    expect(selectAriaKeyShortcuts(store.getState())).toBe('Plus = - _ 0');

    store.dispatch(removeZoomGestureSettings('a'));

    expect(selectAriaKeyShortcuts(store.getState())).toBeNull();
  });

  it('selectZoomGestureSettings returns the registered gesture settings', () => {
    const store = createRechartsStore();
    const wheel = {
      axis: 'xy',
      regions: ['plot'],
      zoomFactor: 2,
      panStep: 0.01,
      bindings: defaultZoomWheelBindings,
    } as const;

    expect(selectZoomGestureSettings(store.getState())).toEqual({
      wheel: null,
      pointer: null,
      keyboard: null,
      touch: null,
    });

    store.dispatch(setZoomGestureSettings({ id: 'a', kind: 'wheel', settings: wheel }));

    expect(selectZoomGestureSettings(store.getState()).wheel).toEqual(wheel);
  });

  it('selectZoomGestureSettings merges the registrations of every component, the latest winning', () => {
    const store = createRechartsStore();
    const wheel = {
      axis: 'xy',
      regions: ['plot'],
      zoomFactor: 2,
      panStep: 0.01,
      bindings: defaultZoomWheelBindings,
    } as const;
    const otherWheel = {
      axis: 'x',
      regions: ['plot'],
      zoomFactor: 3,
      panStep: 0.02,
      bindings: defaultZoomWheelBindings,
    } as const;
    const keyboard = {
      axis: 'xy',
      zoomFactor: 1.15,
      panStep: 0.1,
      ariaKeyShortcuts: '',
      bindings: defaultZoomKeyboardBindings,
    } as const;

    store.dispatch(setZoomGestureSettings({ id: 'a', kind: 'wheel', settings: wheel }));
    store.dispatch(setZoomGestureSettings({ id: 'b', kind: 'wheel', settings: otherWheel }));
    store.dispatch(setZoomGestureSettings({ id: 'c', kind: 'keyboard', settings: keyboard }));
    const merged = selectZoomGestureSettings(store.getState());

    expect(merged).toEqual({ wheel: otherWheel, pointer: null, keyboard, touch: null });
    expect(selectZoomGestureSettings(store.getState())).toBe(merged);

    store.dispatch(removeZoomGestureSettings('b'));

    expect(selectZoomGestureSettings(store.getState()).wheel).toEqual(wheel);
  });

  describe('selectIsZoomed', () => {
    it('is false when fully zoomed out', () => {
      const store = createRechartsStore();
      expect(selectIsZoomed(store.getState())).toBe(false);
    });

    it('is true when the x dimension is zoomed', () => {
      const store = createRechartsStore();
      store.dispatch(setAxisViewport({ dimension: 'x', viewport: { start: 0.2, end: 0.6 } }));
      expect(selectIsZoomed(store.getState())).toBe(true);
    });

    it('is true when the y dimension is zoomed', () => {
      const store = createRechartsStore();
      store.dispatch(setAxisViewport({ dimension: 'y', viewport: { start: 0, end: 0.5 } }));
      expect(selectIsZoomed(store.getState())).toBe(true);
    });
  });
});
