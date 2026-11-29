import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { installPointerGesture, PointerGestureConfig } from '../../../src/chart/zoom/pointerGesture';
import { cleanupMockZoomApi, createMockZoomApi, MockZoomApi, pointerEvent } from './zoomGestureTestHelpers';

const pan: PointerGestureConfig = { axis: 'xy', action: 'pan', modifier: 'none' };
const shiftSelect: PointerGestureConfig = { axis: 'xy', action: 'select', modifier: 'shift' };

describe('installPointerGesture', () => {
  let api: MockZoomApi, cleanups: Array<() => void>;

  const install = (config: PointerGestureConfig): void => {
    cleanups.push(installPointerGesture(api, () => config));
  };

  const down = (init: PointerEventInit = {}): void => {
    api.element.dispatchEvent(pointerEvent('pointerdown', init));
  };
  const move = (init: PointerEventInit = {}): void => {
    window.dispatchEvent(pointerEvent('pointermove', init));
  };
  const up = (init: PointerEventInit = {}): void => {
    window.dispatchEvent(pointerEvent('pointerup', init));
  };
  const cancel = (init: PointerEventInit = {}): void => {
    window.dispatchEvent(pointerEvent('pointercancel', init));
  };

  beforeEach(() => {
    api = createMockZoomApi();
    cleanups = [];
  });

  afterEach(() => {
    cleanups.forEach(cleanup => cleanup());
    cleanupMockZoomApi(api);
  });

  describe('pan', () => {
    it('moves the view opposite to the pointer, as a fraction of the plot', () => {
      install(pan);
      down({ clientX: 50, clientY: 50 });
      move({ clientX: 60, clientY: 45 });

      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
      expect(api.panBy).toHaveBeenCalledWith('y', 0.05);
      expect(api.refreshPointer).toHaveBeenCalledWith(60, 45);
    });

    it('pans by the delta since the previous move, not since the start', () => {
      install(pan);
      down({ clientX: 50, clientY: 50 });
      move({ clientX: 60, clientY: 50 });
      api.panBy.mockClear();
      move({ clientX: 65, clientY: 50 });

      expect(api.panBy).toHaveBeenCalledWith('x', -0.05);
    });

    it('only pans the configured dimension', () => {
      install({ ...pan, axis: 'x' });
      down({ clientX: 50, clientY: 50 });
      move({ clientX: 60, clientY: 40 });

      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
      expect(api.panBy).not.toHaveBeenCalledWith('y', expect.anything());
    });

    it('stops panning after pointerup', () => {
      install(pan);
      down({ clientX: 50, clientY: 50 });
      up({ clientX: 60, clientY: 50 });
      api.panBy.mockClear();
      move({ clientX: 80, clientY: 50 });

      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('leaves shift drags to a select gesture installed next to it', () => {
      install(pan);
      down({ clientX: 50, clientY: 50, shiftKey: true });
      move({ clientX: 60, clientY: 50, shiftKey: true });

      expect(api.panBy).not.toHaveBeenCalled();
      expect(api.setSelection).not.toHaveBeenCalled();
    });

    it('listens on window only while a drag is active', () => {
      const addSpy = vi.spyOn(window, 'addEventListener');
      install(pan);
      expect(addSpy).not.toHaveBeenCalledWith('pointermove', expect.anything(), expect.anything());

      down({ clientX: 50, clientY: 50 });
      expect(addSpy).toHaveBeenCalledWith('pointermove', expect.any(Function), expect.anything());
      addSpy.mockRestore();
    });
  });

  describe('active pointer ownership', () => {
    /*
     * The move/up/cancel listeners are on `window`, so they see every pointer on the page. A second
     * pointer must neither drive nor commit the gesture the first one started.
     */
    it('ignores moves from a pointer that did not start the gesture', () => {
      install(pan);
      down({ pointerId: 1, clientX: 50, clientY: 50 });
      move({ pointerId: 2, clientX: 90, clientY: 90 });

      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('ignores pointerup from a foreign pointer and lets the original one finish', () => {
      install(pan);
      down({ pointerId: 1, clientX: 50, clientY: 50 });
      up({ pointerId: 2, clientX: 90, clientY: 90 });

      // The gesture is still live, so the original pointer keeps panning.
      move({ pointerId: 1, clientX: 60, clientY: 50 });
      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);

      up({ pointerId: 1, clientX: 60, clientY: 50 });
      api.panBy.mockClear();
      move({ pointerId: 1, clientX: 70, clientY: 50 });
      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('ignores pointercancel from a foreign pointer', () => {
      install({ ...shiftSelect, modifier: 'none' });
      down({ pointerId: 1, clientX: 20, clientY: 20 });
      api.setSelection.mockClear();
      cancel({ pointerId: 2 });

      expect(api.setSelection).not.toHaveBeenCalled();
      // The original selection is still live and can be updated.
      move({ pointerId: 1, clientX: 80, clientY: 80 });
      expect(api.setSelection).toHaveBeenCalled();
    });

    /*
     * A second pointerdown must not take the gesture over: doing so would strand the first pointer's
     * pointerup behind the active-pointer guard, leaving the drag stuck until the second one ends.
     */
    it('ignores a second pointerdown while a gesture is active', () => {
      install(pan);
      down({ pointerId: 1, clientX: 50, clientY: 50 });
      down({ pointerId: 2, clientX: 10, clientY: 10 });

      // Pointer 2 never became the owner, so its moves are still ignored.
      move({ pointerId: 2, clientX: 30, clientY: 10 });
      expect(api.panBy).not.toHaveBeenCalled();

      // Pointer 1 still owns the gesture and pans relative to its own start.
      move({ pointerId: 1, clientX: 60, clientY: 50 });
      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
    });

    it('lets a new pointer start a gesture once the previous one has ended', () => {
      install(pan);
      down({ pointerId: 1, clientX: 50, clientY: 50 });
      up({ pointerId: 1, clientX: 50, clientY: 50 });

      down({ pointerId: 2, clientX: 20, clientY: 20 });
      move({ pointerId: 2, clientX: 30, clientY: 20 });

      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
    });

    it('releases ownership after a cancel so a later pointer can start', () => {
      install(pan);
      down({ pointerId: 1, clientX: 50, clientY: 50 });
      cancel({ pointerId: 1 });

      down({ pointerId: 2, clientX: 20, clientY: 20 });
      move({ pointerId: 2, clientX: 30, clientY: 20 });

      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
    });
  });

  describe('pointerdown opt-outs', () => {
    it('ignores non-primary mouse buttons', () => {
      install(pan);
      down({ button: 2, clientX: 50, clientY: 50 });
      move({ clientX: 60, clientY: 50 });

      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('leaves touch to the dedicated touch gesture', () => {
      install(pan);
      down({ pointerType: 'touch', clientX: 50, clientY: 50 });
      move({ pointerType: 'touch', clientX: 60, clientY: 50 });

      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('ignores interactive targets', () => {
      const button = document.createElement('button');
      api.element.appendChild(button);
      install(pan);
      button.dispatchEvent(pointerEvent('pointerdown', { clientX: 50, clientY: 50 }));
      move({ clientX: 60, clientY: 50 });

      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('leaves axis bands to the axis gesture', () => {
      api.pointerRegion.mockReturnValue('xAxis');
      install(pan);
      down({ clientX: 50, clientY: 50 });
      move({ clientX: 60, clientY: 50 });

      expect(api.panBy).not.toHaveBeenCalled();
    });
  });

  describe('drag to zoom', () => {
    it('shows a selection rectangle while shift-dragging', () => {
      install(shiftSelect);
      down({ clientX: 20, clientY: 20, shiftKey: true });
      expect(api.setSelection).toHaveBeenCalledWith({ x: 20, y: 20, width: 0, height: 0 });

      move({ clientX: 60, clientY: 50, shiftKey: true });
      expect(api.setSelection).toHaveBeenCalledWith({ x: 20, y: 20, width: 40, height: 30 });
    });

    it('ignores a plain drag when it requires shift', () => {
      install(shiftSelect);
      down({ clientX: 20, clientY: 20 });

      expect(api.setSelection).not.toHaveBeenCalled();
    });

    it('selects on a plain drag without a modifier', () => {
      install({ ...shiftSelect, modifier: 'none' });
      down({ clientX: 20, clientY: 20 });

      expect(api.setSelection).toHaveBeenCalledWith({ x: 20, y: 20, width: 0, height: 0 });
      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('normalizes a selection dragged up and to the left', () => {
      install(shiftSelect);
      down({ clientX: 60, clientY: 50, shiftKey: true });
      move({ clientX: 20, clientY: 20, shiftKey: true });

      expect(api.setSelection).toHaveBeenCalledWith({ x: 20, y: 20, width: 40, height: 30 });
    });

    it('zooms into the dragged region and clears the rectangle on release', () => {
      install(shiftSelect);
      down({ clientX: 20, clientY: 80, shiftKey: true });
      move({ clientX: 60, clientY: 40, shiftKey: true });
      up({ clientX: 60, clientY: 40, shiftKey: true });

      expect(api.selectionToViewport).toHaveBeenCalledWith('x', 0.2, 0.6);
      // y fractions follow the data direction, so the drag runs from 0.2 up to 0.6.
      const [, fromY, toY] = api.selectionToViewport.mock.calls.find(([dimension]) => dimension === 'y') ?? [];
      expect(fromY).toBeCloseTo(0.2);
      expect(toY).toBeCloseTo(0.6);
      expect(api.setAxisViewport).toHaveBeenCalledWith('x', { startRatio: 0.25, endRatio: 0.75 });
      expect(api.setAxisViewport).toHaveBeenCalledWith('y', { startRatio: 0.25, endRatio: 0.75 });
      expect(api.setSelection).toHaveBeenLastCalledWith(null);
    });

    it('only zooms the dimension that was actually dragged', () => {
      install(shiftSelect);
      down({ clientX: 20, clientY: 50, shiftKey: true });
      up({ clientX: 60, clientY: 50, shiftKey: true });

      expect(api.setAxisViewport).toHaveBeenCalledWith('x', expect.anything());
      expect(api.setAxisViewport).not.toHaveBeenCalledWith('y', expect.anything());
    });

    it('ignores a drag shorter than the minimum selection fraction', () => {
      install(shiftSelect);
      down({ clientX: 50, clientY: 50, shiftKey: true });
      up({ clientX: 50.5, clientY: 50.5, shiftKey: true });

      expect(api.setAxisViewport).not.toHaveBeenCalled();
      expect(api.setSelection).toHaveBeenLastCalledWith(null);
    });

    it('constrains the rectangle to the full height when only x zooms', () => {
      install({ ...shiftSelect, axis: 'x' });
      down({ clientX: 20, clientY: 30, shiftKey: true });
      move({ clientX: 60, clientY: 70, shiftKey: true });

      expect(api.setSelection).toHaveBeenCalledWith({ x: 20, y: 0, width: 40, height: 100 });
    });

    it('does not commit the zoom when the drag is cancelled', () => {
      install(shiftSelect);
      down({ clientX: 20, clientY: 20, shiftKey: true });
      move({ clientX: 60, clientY: 60, shiftKey: true });
      cancel({});

      expect(api.setAxisViewport).not.toHaveBeenCalled();
      expect(api.setSelection).toHaveBeenLastCalledWith(null);
    });

    it('coexists with a plain-drag pan gesture', () => {
      install(pan);
      install(shiftSelect);
      down({ clientX: 20, clientY: 50, shiftKey: true });
      move({ clientX: 60, clientY: 50, shiftKey: true });
      up({ clientX: 60, clientY: 50, shiftKey: true });

      expect(api.panBy).not.toHaveBeenCalled();
      expect(api.setAxisViewport).toHaveBeenCalledWith('x', expect.anything());
    });
  });

  describe('drag to select', () => {
    it('reports the selected window instead of zooming', () => {
      const onSelect = vi.fn();
      install({ ...shiftSelect, onSelect });
      down({ clientX: 20, clientY: 50, shiftKey: true });
      up({ clientX: 60, clientY: 50, shiftKey: true });

      expect(onSelect).toHaveBeenCalledWith({ x: { startRatio: 0.25, endRatio: 0.75 } });
      expect(api.setAxisViewport).not.toHaveBeenCalled();
    });

    it('does not report when nothing was dragged far enough', () => {
      const onSelect = vi.fn();
      install({ ...shiftSelect, onSelect });
      down({ clientX: 50, clientY: 50, shiftKey: true });
      up({ clientX: 50.2, clientY: 50.2, shiftKey: true });

      expect(onSelect).not.toHaveBeenCalled();
    });
  });

  it('removes its listeners on cleanup, including those of a drag in progress', () => {
    install(pan);
    down({ clientX: 50, clientY: 50 });
    cleanups.forEach(cleanup => cleanup());
    cleanups = [];
    move({ clientX: 60, clientY: 50 });
    down({ clientX: 50, clientY: 50 });
    move({ clientX: 60, clientY: 50 });

    expect(api.panBy).not.toHaveBeenCalled();
  });
});
