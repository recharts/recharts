import { describe, it, expect } from 'vitest';
import {
  setKeyboardShortcuts,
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
});
