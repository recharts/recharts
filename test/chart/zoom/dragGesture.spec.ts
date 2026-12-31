import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { dimensionsToAxis, getSelectionRect, panWithDrag } from '../../../src/chart/zoom/dragGesture';
import { cleanupMockZoomApi, createMockZoomApi, MockZoomApi } from './zoomGestureTestHelpers';

describe('dragGesture', () => {
  let api: MockZoomApi;

  beforeEach(() => {
    api = createMockZoomApi();
  });

  afterEach(() => {
    cleanupMockZoomApi(api);
  });

  describe('dimensionsToAxis', () => {
    it('maps selected dimensions to the matching ZoomAxis or null when empty', () => {
      expect(dimensionsToAxis([])).toBeNull();
      expect(dimensionsToAxis(['x'])).toBe('x');
      expect(dimensionsToAxis(['y'])).toBe('y');
      expect(dimensionsToAxis(['x', 'y'])).toBe('xy');
      expect(dimensionsToAxis(['y', 'x'])).toBe('xy');
    });
  });

  describe('panWithDrag', () => {
    it.each([
      ['not measured', undefined],
      ['zero wide', { left: 0, top: 0, width: 0, height: 100 }],
      ['zero high', { left: 0, top: 0, width: 100, height: 0 }],
    ])('does not pan while the plot is %s', (_, offset) => {
      api.getOffset.mockReturnValue(offset);

      expect(panWithDrag(api, ['x', 'y'], { clientX: 10, clientY: 10 }, { clientX: 20, clientY: 20 })).toEqual([]);
    });

    it('pans each dimension against the drag, by the fraction of the plot it moved', () => {
      expect(panWithDrag(api, ['x', 'y'], { clientX: 10, clientY: 10 }, { clientX: 20, clientY: 30 })).toEqual([
        { type: 'pan', dimension: 'x', delta: -0.1 },
        { type: 'pan', dimension: 'y', delta: -0.2 },
      ]);
      expect(panWithDrag(api, ['y'], { clientX: 10, clientY: 10 }, { clientX: 20, clientY: 30 })).toEqual([
        { type: 'pan', dimension: 'y', delta: -0.2 },
      ]);
    });

    it('measures the drag in chart pixels, so the content follows the pointer on a scaled chart', () => {
      // `transform: scale(2)`: each chart pixel covers two client pixels.
      api.chartPixels.mockImplementation((clientX, clientY) => ({ x: clientX / 2, y: clientY / 2 }));

      expect(panWithDrag(api, ['x', 'y'], { clientX: 10, clientY: 10 }, { clientX: 30, clientY: 50 })).toEqual([
        { type: 'pan', dimension: 'x', delta: -0.1 },
        { type: 'pan', dimension: 'y', delta: -0.2 },
      ]);
    });
  });

  describe('getSelectionRect', () => {
    beforeEach(() => {
      api.getOffset.mockReturnValue({ left: 5, top: 10, width: 200, height: 100 });
    });

    it('spans the full width when only y is selected', () => {
      expect(getSelectionRect(api, ['y'], { x: 50, y: 60 }, { x: 70, y: 40 })).toEqual({
        x: 5,
        y: 40,
        width: 200,
        height: 20,
      });
    });

    it('spans the full height when only x is selected', () => {
      expect(getSelectionRect(api, ['x'], { x: 50, y: 60 }, { x: 70, y: 40 })).toEqual({
        x: 50,
        y: 10,
        width: 20,
        height: 100,
      });
    });
  });
});
