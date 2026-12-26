import { describe, it, expect } from 'vitest';
import { defaultZoomKeyboardBindings } from '../../src/chart/zoom/keyboardGesture';
import {
  removeZoomGestureRegistration,
  setAxisViewport,
  setZoom,
  setZoomGestureRegistration,
  zoomReducer,
  ZoomSliceState,
} from '../../src/state/zoomSlice';
import { FULL_VIEWPORT } from '../../src/util/zoom/viewport';

const initialState: ZoomSliceState = {
  viewport: { x: FULL_VIEWPORT, y: FULL_VIEWPORT },
  gestures: {},
  controls: {},
  valueAxisFit: null,
  animation: null,
};

describe('zoomSlice', () => {
  it('starts fully zoomed out, with no gestures', () => {
    expect(zoomReducer(undefined, { type: '@@INIT' })).toEqual(initialState);
  });

  describe('setAxisViewport', () => {
    it('updates a single dimension and leaves the other untouched', () => {
      const state = zoomReducer(initialState, setAxisViewport({ dimension: 'x', viewport: { start: 0.2, end: 0.6 } }));
      expect(state.viewport.x).toEqual({ start: 0.2, end: 0.6 });
      expect(state.viewport.y).toBe(FULL_VIEWPORT);
    });

    it('stores the viewport as given: the code that writes it clamps it', () => {
      const viewport = { start: 0.9, end: 0.1 };
      const state = zoomReducer(initialState, setAxisViewport({ dimension: 'y', viewport }));
      expect(state.viewport.y).toEqual(viewport);
    });
  });

  describe('setZoom', () => {
    it('replaces both viewports', () => {
      const viewport = { x: { start: 0.1, end: 0.4 }, y: { start: 0.3, end: 0.5 } };
      const state = zoomReducer(initialState, setZoom(viewport));
      expect(state.viewport).toEqual(viewport);
    });

    it('leaves the gesture registrations untouched', () => {
      const state = zoomReducer(initialState, setZoom({ x: { start: 0.1, end: 0.4 }, y: FULL_VIEWPORT }));
      expect(state.gestures).toBe(initialState.gestures);
    });
  });

  describe('gesture registrations', () => {
    const keyboard = {
      maxZoom: 25,
      zoomFactor: 1.15,
      panStep: 0.1,
      ariaKeyShortcuts: '',
      bindings: defaultZoomKeyboardBindings,
    } as const;
    const otherKeyboard = { ...keyboard, zoomFactor: 2, panStep: 0.2 } as const;

    it('registers the settings of an installed gesture under its id', () => {
      const registration = { id: 'a', kind: 'keyboard', settings: keyboard } as const;
      const state = zoomReducer(initialState, setZoomGestureRegistration(registration));

      expect(state.gestures).toEqual({ a: registration });
      expect(state.viewport).toBe(initialState.viewport);
    });

    it('replaces the registration with the same id', () => {
      let state = zoomReducer(
        initialState,
        setZoomGestureRegistration({ id: 'a', kind: 'keyboard', settings: keyboard }),
      );
      state = zoomReducer(state, setZoomGestureRegistration({ id: 'a', kind: 'keyboard', settings: otherKeyboard }));

      expect(state.gestures).toEqual({ a: { id: 'a', kind: 'keyboard', settings: otherKeyboard } });
    });

    it('keeps the registration of another id when one of the same kind is removed', () => {
      let state = zoomReducer(
        initialState,
        setZoomGestureRegistration({ id: 'a', kind: 'keyboard', settings: keyboard }),
      );
      state = zoomReducer(state, setZoomGestureRegistration({ id: 'b', kind: 'keyboard', settings: otherKeyboard }));
      state = zoomReducer(state, removeZoomGestureRegistration('b'));

      expect(state.gestures).toEqual({ a: { id: 'a', kind: 'keyboard', settings: keyboard } });
    });

    it('returns to the initial state when the gesture is removed', () => {
      const state = zoomReducer(
        initialState,
        setZoomGestureRegistration({ id: 'a', kind: 'keyboard', settings: keyboard }),
      );

      expect(zoomReducer(state, removeZoomGestureRegistration('a'))).toEqual(initialState);
    });
  });
});
