import { describe, it, expect } from 'vitest';
import {
  removeZoomGestureSettings,
  setControlledZoomViewport,
  setKeyboardShortcuts,
  setZoomGestureSettings,
  setZoomAxis,
  setZoomLimits,
  ZoomSettingsState,
  zoomSettingsReducer,
} from '../../src/state/zoomSettingsSlice';
import { ZoomAxis } from '../../src/state/zoomSlice';

const initialState: ZoomSettingsState = {
  limits: { minZoom: 1, maxZoom: 25 },
  axis: 'xy',
  keyboardShortcuts: null,
  gestures: {},
  controlledViewport: null,
};

describe('zoomSettingsSlice', () => {
  it('starts with the default zoom settings', () => {
    expect(zoomSettingsReducer(undefined, { type: '@@INIT' })).toEqual(initialState);
  });

  describe('setZoomLimits', () => {
    it('updates the shared zoom limits', () => {
      const firstLimits = { minZoom: 1, maxZoom: 40 };
      const nextLimits = { minZoom: 2, maxZoom: 10 };

      const state = zoomSettingsReducer(initialState, setZoomLimits(firstLimits));
      expect(state.limits).toEqual(firstLimits);

      const updated = zoomSettingsReducer(state, setZoomLimits(nextLimits));
      expect(updated.limits).toEqual(nextLimits);
    });

    it('does not change state for redundant limits', () => {
      const limits = { minZoom: 1, maxZoom: 25 };
      const state = zoomSettingsReducer(initialState, setZoomLimits(limits));

      const repeated = zoomSettingsReducer(state, setZoomLimits({ ...limits }));

      expect(repeated).toBe(state);
    });
  });

  describe('setZoomAxis', () => {
    it('updates the shared zoom axis', () => {
      let state = initialState;
      const axes: ZoomAxis[] = ['x', 'y', 'xy'];

      axes.forEach(axis => {
        state = zoomSettingsReducer(state, setZoomAxis(axis));
        expect(state.axis).toBe(axis);
      });
    });
  });

  describe('setKeyboardShortcuts', () => {
    it('registers the installed keyboard gesture shortcuts', () => {
      const shortcuts = 'Plus = - _ 0 Shift+ArrowLeft Shift+ArrowRight';

      expect(zoomSettingsReducer(initialState, setKeyboardShortcuts(shortcuts)).keyboardShortcuts).toBe(shortcuts);
    });

    it('clears the shortcuts when the gesture is removed', () => {
      const state = zoomSettingsReducer(initialState, setKeyboardShortcuts('Plus = - _ 0'));

      expect(zoomSettingsReducer(state, setKeyboardShortcuts(null))).toEqual(initialState);
    });

    it('does not change state for redundant shortcuts', () => {
      const shortcuts = 'Plus = - _ 0';
      const state = zoomSettingsReducer(initialState, setKeyboardShortcuts(shortcuts));

      expect(zoomSettingsReducer(state, setKeyboardShortcuts(shortcuts))).toBe(state);
    });
  });

  describe('setZoomGestureSettings', () => {
    const keyboard = { axis: 'xy', zoomFactor: 1.15, panStep: 0.1 } as const;
    const otherKeyboard = { axis: 'x', zoomFactor: 2, panStep: 0.2 } as const;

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

  describe('setControlledZoomViewport', () => {
    it('tracks the controlled viewport and ignores equal values', () => {
      const viewport = {
        x: { start: 0.2, end: 0.8 },
        y: { start: 0.1, end: 0.9 },
      };
      const state = zoomSettingsReducer(initialState, setControlledZoomViewport(viewport));

      expect(state.controlledViewport).toEqual(viewport);
      expect(
        zoomSettingsReducer(
          state,
          setControlledZoomViewport({
            x: { ...viewport.x },
            y: { ...viewport.y },
          }),
        ),
      ).toBe(state);
      expect(zoomSettingsReducer(state, setControlledZoomViewport(null)).controlledViewport).toBeNull();
    });
  });
});
