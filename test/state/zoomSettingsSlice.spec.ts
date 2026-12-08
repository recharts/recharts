import { describe, it, expect } from 'vitest';
import { defaultZoomKeyboardBindings } from '../../src/chart/zoom/keyboardGesture';
import {
  removeZoomGestureSettings,
  setZoomGestureSettings,
  ZoomSettingsState,
  zoomSettingsReducer,
} from '../../src/state/zoomSettingsSlice';

const initialState: ZoomSettingsState = {
  gestures: {},
};

describe('zoomSettingsSlice', () => {
  it('starts with the default zoom settings', () => {
    expect(zoomSettingsReducer(undefined, { type: '@@INIT' })).toEqual(initialState);
  });

  describe('setZoomGestureSettings', () => {
    const keyboard = {
      axis: 'xy',
      maxZoom: 25,
      zoomFactor: 1.15,
      panStep: 0.1,
      ariaKeyShortcuts: '',
      bindings: defaultZoomKeyboardBindings,
    } as const;
    const otherKeyboard = {
      axis: 'x',
      maxZoom: 25,
      zoomFactor: 2,
      panStep: 0.2,
      ariaKeyShortcuts: '',
      bindings: defaultZoomKeyboardBindings,
    } as const;

    it('registers the settings of an installed gesture under its id', () => {
      const registration = { id: 'a', kind: 'keyboard', settings: keyboard } as const;
      const state = zoomSettingsReducer(initialState, setZoomGestureSettings(registration));

      expect(state.gestures).toEqual({ a: registration });
    });

    it('replaces the registration with the same id', () => {
      let state = zoomSettingsReducer(
        initialState,
        setZoomGestureSettings({ id: 'a', kind: 'keyboard', settings: keyboard }),
      );
      state = zoomSettingsReducer(
        state,
        setZoomGestureSettings({ id: 'a', kind: 'keyboard', settings: otherKeyboard }),
      );

      expect(state.gestures).toEqual({ a: { id: 'a', kind: 'keyboard', settings: otherKeyboard } });
    });

    it('keeps the state when the settings equal the registered ones', () => {
      const state = zoomSettingsReducer(
        initialState,
        setZoomGestureSettings({ id: 'a', kind: 'keyboard', settings: keyboard }),
      );

      expect(
        zoomSettingsReducer(state, setZoomGestureSettings({ id: 'a', kind: 'keyboard', settings: { ...keyboard } })),
      ).toBe(state);
    });

    it('keeps the registration of another id when one of the same kind is removed', () => {
      let state = zoomSettingsReducer(
        initialState,
        setZoomGestureSettings({ id: 'a', kind: 'keyboard', settings: keyboard }),
      );
      state = zoomSettingsReducer(
        state,
        setZoomGestureSettings({ id: 'b', kind: 'keyboard', settings: otherKeyboard }),
      );
      state = zoomSettingsReducer(state, removeZoomGestureSettings('b'));

      expect(state.gestures).toEqual({ a: { id: 'a', kind: 'keyboard', settings: keyboard } });
    });

    it('returns to the initial state when the gesture is removed', () => {
      const state = zoomSettingsReducer(
        initialState,
        setZoomGestureSettings({ id: 'a', kind: 'keyboard', settings: keyboard }),
      );

      expect(zoomSettingsReducer(state, removeZoomGestureSettings('a'))).toEqual(initialState);
    });
  });
});
