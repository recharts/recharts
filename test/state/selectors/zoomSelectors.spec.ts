import { describe, it, expect } from 'vitest';
import { defaultZoomWheelBindings } from '../../../src/chart/zoom/wheelGesture';
import { defaultZoomKeyboardBindings } from '../../../src/chart/zoom/keyboardGesture';
import { createRechartsStore } from '../../../src/state/store';
import {
  removeZoomGestureRegistration,
  setAxisViewport,
  setSlicedDimension,
  setZoomGestureRegistration,
} from '../../../src/state/zoomSlice';
import {
  selectAxisViewport,
  selectIsZoomed,
  selectAriaKeyShortcuts,
  selectZoomGestureSettings,
  selectZoom,
  selectHasZoomedViewport,
  selectStretchingZoom,
} from '../../../src/state/selectors/zoomSelectors';
import { FULL_VIEWPORT } from '../../../src/util/zoom/viewport';

describe('zoom selectors', () => {
  it('selectZoom returns the full viewport by default', () => {
    const store = createRechartsStore();
    expect(selectZoom(store.getState())).toEqual({ x: FULL_VIEWPORT, y: FULL_VIEWPORT });
  });

  it('selectStretchingZoom leaves out the dimension that a Brush slices', () => {
    const store = createRechartsStore();
    store.dispatch(setAxisViewport({ dimension: 'x', viewport: { start: 0.2, end: 0.6 } }));
    store.dispatch(setAxisViewport({ dimension: 'y', viewport: { start: 0.1, end: 0.5 } }));
    store.dispatch(setSlicedDimension('x'));
    expect(selectStretchingZoom(store.getState())).toEqual({ x: FULL_VIEWPORT, y: { start: 0.1, end: 0.5 } });
    expect(selectZoom(store.getState()).x).toEqual({ start: 0.2, end: 0.6 });
  });

  it('selectIsZoomed is false while only the sliced dimension is zoomed, selectHasZoomedViewport is true', () => {
    const store = createRechartsStore();
    store.dispatch(setAxisViewport({ dimension: 'x', viewport: { start: 0.2, end: 0.6 } }));
    store.dispatch(setSlicedDimension('x'));
    expect(selectIsZoomed(store.getState())).toBe(false);
    expect(selectHasZoomedViewport(store.getState())).toBe(true);
    store.dispatch(setSlicedDimension(null));
    expect(selectIsZoomed(store.getState())).toBe(true);
  });

  it('selectAxisViewport returns the viewport for a single dimension', () => {
    const store = createRechartsStore();
    store.dispatch(setAxisViewport({ dimension: 'x', viewport: { start: 0.2, end: 0.6 } }));
    expect(selectAxisViewport(store.getState(), 'x')).toEqual({ start: 0.2, end: 0.6 });
    expect(selectAxisViewport(store.getState(), 'y')).toEqual(FULL_VIEWPORT);
  });

  it('selectAriaKeyShortcuts returns the shortcuts of the installed keyboard gesture', () => {
    const store = createRechartsStore();
    const keyboard = {
      maxZoom: 25,
      zoomFactor: 1.15,
      panStep: 0.1,
      ariaKeyShortcuts: 'Plus = - _ 0',
      bindings: defaultZoomKeyboardBindings,
    } as const;

    expect(selectAriaKeyShortcuts(store.getState())).toBeNull();

    store.dispatch(setZoomGestureRegistration({ id: 'a', kind: 'keyboard', settings: keyboard }));

    expect(selectAriaKeyShortcuts(store.getState())).toBe('Plus = - _ 0');
  });

  it('selectAriaKeyShortcuts keeps the shortcuts while another keyboard gesture is installed', () => {
    const store = createRechartsStore();
    const keyboard = {
      maxZoom: 25,
      zoomFactor: 1.15,
      panStep: 0.1,
      ariaKeyShortcuts: 'Plus = - _ 0',
      bindings: defaultZoomKeyboardBindings,
    } as const;
    const otherKeyboard = { ...keyboard, ariaKeyShortcuts: 'z' };

    store.dispatch(setZoomGestureRegistration({ id: 'a', kind: 'keyboard', settings: keyboard }));
    store.dispatch(setZoomGestureRegistration({ id: 'b', kind: 'keyboard', settings: otherKeyboard }));
    store.dispatch(removeZoomGestureRegistration('b'));

    expect(selectAriaKeyShortcuts(store.getState())).toBe('Plus = - _ 0');

    store.dispatch(removeZoomGestureRegistration('a'));

    expect(selectAriaKeyShortcuts(store.getState())).toBeNull();
  });

  it('selectZoomGestureSettings returns the registered gesture settings', () => {
    const store = createRechartsStore();
    const wheel = {
      maxZoom: 25,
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

    store.dispatch(setZoomGestureRegistration({ id: 'a', kind: 'wheel', settings: wheel }));

    expect(selectZoomGestureSettings(store.getState()).wheel).toEqual(wheel);
  });

  it('selectZoomGestureSettings merges the registrations of every component, the latest winning', () => {
    const store = createRechartsStore();
    const wheel = {
      maxZoom: 25,
      regions: ['plot'],
      zoomFactor: 2,
      panStep: 0.01,
      bindings: defaultZoomWheelBindings,
    } as const;
    const otherWheel = {
      maxZoom: 25,
      regions: ['plot'],
      zoomFactor: 3,
      panStep: 0.02,
      bindings: defaultZoomWheelBindings,
    } as const;
    const keyboard = {
      maxZoom: 25,
      zoomFactor: 1.15,
      panStep: 0.1,
      ariaKeyShortcuts: '',
      bindings: defaultZoomKeyboardBindings,
    } as const;

    store.dispatch(setZoomGestureRegistration({ id: 'a', kind: 'wheel', settings: wheel }));
    store.dispatch(setZoomGestureRegistration({ id: 'b', kind: 'wheel', settings: otherWheel }));
    store.dispatch(setZoomGestureRegistration({ id: 'c', kind: 'keyboard', settings: keyboard }));
    const merged = selectZoomGestureSettings(store.getState());

    expect(merged).toEqual({ wheel: otherWheel, pointer: null, keyboard, touch: null });
    expect(selectZoomGestureSettings(store.getState())).toBe(merged);

    store.dispatch(removeZoomGestureRegistration('b'));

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
