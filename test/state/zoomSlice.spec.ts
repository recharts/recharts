import { describe, it, expect } from 'vitest';
import { resetZoom, setAxisViewport, setZoom, zoomReducer, ZoomState } from '../../src/state/zoomSlice';
import { FULL_VIEWPORT, MIN_VIEWPORT_WIDTH, getViewportWidth } from '../../src/util/zoom/viewport';

const initialState: ZoomState = { x: FULL_VIEWPORT, y: FULL_VIEWPORT };

describe('zoomSlice', () => {
  it('starts fully zoomed out', () => {
    expect(zoomReducer(undefined, { type: '@@INIT' })).toEqual(initialState);
  });

  describe('setAxisViewport', () => {
    it('updates a single dimension and leaves the other untouched', () => {
      const state = zoomReducer(initialState, setAxisViewport({ dimension: 'x', viewport: { start: 0.2, end: 0.6 } }));
      expect(state.x).toEqual({ start: 0.2, end: 0.6 });
      expect(state.y).toEqual(FULL_VIEWPORT);
    });

    it('normalizes the incoming viewport', () => {
      const state = zoomReducer(initialState, setAxisViewport({ dimension: 'y', viewport: { start: 0.9, end: 0.1 } }));
      // reversed ratios get swapped
      expect(state.y).toEqual({ start: 0.1, end: 0.9 });
    });

    it('clamps an out-of-range viewport', () => {
      const state = zoomReducer(initialState, setAxisViewport({ dimension: 'x', viewport: { start: -1, end: 2 } }));
      expect(state.x).toEqual(FULL_VIEWPORT);
    });

    it('does not change state when a normalized viewport is set repeatedly', () => {
      const viewport = { start: 0.9, end: 0.1 };
      const state = zoomReducer(initialState, setAxisViewport({ dimension: 'x', viewport }));
      const repeated = zoomReducer(state, setAxisViewport({ dimension: 'x', viewport }));

      expect(repeated).toBe(state);
    });
  });

  describe('setZoom', () => {
    it('replaces both viewports', () => {
      const state = zoomReducer(initialState, setZoom({ x: { start: 0.1, end: 0.4 }, y: { start: 0.3, end: 0.5 } }));
      expect(state).toEqual({ x: { start: 0.1, end: 0.4 }, y: { start: 0.3, end: 0.5 } });
    });

    it('normalizes both viewports', () => {
      const state = zoomReducer(initialState, setZoom({ x: { start: 0.5, end: 0.5 }, y: { start: 2, end: -1 } }));
      expect(getViewportWidth(state.x)).toBeCloseTo(MIN_VIEWPORT_WIDTH);
      expect(state.y).toEqual(FULL_VIEWPORT);
    });

    it('does not change state when normalized viewports are set repeatedly', () => {
      const viewports = {
        x: { start: 0.9, end: 0.1 },
        y: { start: -1, end: 2 },
      };
      const state = zoomReducer(initialState, setZoom(viewports));
      const repeated = zoomReducer(state, setZoom(viewports));

      expect(repeated).toBe(state);
    });
  });

  describe('resetZoom', () => {
    it('restores the full viewport', () => {
      const zoomed = zoomReducer(initialState, setZoom({ x: { start: 0.1, end: 0.4 }, y: { start: 0.3, end: 0.5 } }));
      expect(zoomReducer(zoomed, resetZoom())).toEqual(initialState);
    });

    it('does not change state when already at the full viewport', () => {
      expect(zoomReducer(initialState, resetZoom())).toBe(initialState);
    });
  });
});
