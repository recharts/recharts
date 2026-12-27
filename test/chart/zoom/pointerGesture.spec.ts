import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { installPointerGesture, PointerGestureConfig } from '../../../src/chart/zoom/pointerGesture';
import {
  cleanupMockZoomApi,
  createMockZoomApi,
  MockZoomApi,
  pointerEvent,
  pointerBindings,
} from './zoomGestureTestHelpers';

const pan: PointerGestureConfig = {
  maxZoom: 25,
  regions: ['plot'],
  bindings: pointerBindings({ select: [], reset: [] }),
};
const shiftSelect: PointerGestureConfig = {
  maxZoom: 25,
  regions: ['plot'],
  bindings: pointerBindings({ pan: [], reset: [] }),
};
/** Pans only x. */
const xPan: PointerGestureConfig = {
  ...pan,
  bindings: pointerBindings({ pan: [{ kind: 'drag', axis: 'x' }], select: [], reset: [] }),
};
const plainSelect: PointerGestureConfig = {
  ...shiftSelect,
  bindings: pointerBindings({ pan: [], select: [{ kind: 'drag' }], reset: [] }),
};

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
  /** The mousemove a browser sends the chart after each pointermove; returns whether it was marked. */
  const mouseMove = (): boolean => {
    const event = new MouseEvent('mousemove', { bubbles: true, cancelable: true });
    api.element.dispatchEvent(event);
    return event.defaultPrevented;
  };

  beforeEach(() => {
    api = createMockZoomApi();
    cleanups = [];
  });

  afterEach(() => {
    cleanups.forEach(cleanup => cleanup());
    cleanupMockZoomApi(api);
  });

  describe('custom bindings', () => {
    it('matches a pen drag and its modifiers exactly', () => {
      const bindings = pointerBindings({ pan: [{ kind: 'drag', pointerType: 'pen', modifiers: ['Alt'] }] });
      install({ maxZoom: 25, regions: ['plot'], bindings });

      down({ pointerType: 'mouse', altKey: true, clientX: 50, clientY: 50 });
      move({ clientX: 60, clientY: 50 });
      down({ pointerType: 'pen', altKey: true, shiftKey: true, clientX: 50, clientY: 50 });
      move({ clientX: 60, clientY: 50 });
      expect(api.panBy).not.toHaveBeenCalled();

      down({ pointerType: 'pen', altKey: true, clientX: 50, clientY: 50 });
      move({ pointerType: 'pen', clientX: 60, clientY: 50 });
      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
    });

    it('pans with Shift + drag once the select bindings no longer use it', () => {
      const bindings = pointerBindings({ pan: [{ kind: 'drag', modifiers: ['Shift'] }], select: [] });
      install({ maxZoom: 25, regions: ['plot'], bindings });
      down({ shiftKey: true, clientX: 50, clientY: 50 });
      move({ shiftKey: true, clientX: 60, clientY: 50 });

      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
      expect(api.setSelection).not.toHaveBeenCalled();
    });

    it('uses the pan binding on an axis when selection is limited to the plot', () => {
      const bindings = pointerBindings({ select: [{ kind: 'drag' }], reset: [] });
      install({ maxZoom: 25, regions: ['plot', 'xAxis'], selectRegions: ['plot'], bindings });
      api.pointerRegion.mockReturnValue('xAxis');
      down({ clientX: 20, clientY: 110 });
      move({ clientX: 60, clientY: 110 });

      expect(api.panBy).toHaveBeenCalledWith('x', -0.4);
      expect(api.setSelection).not.toHaveBeenCalled();
    });

    it('does not perform conflicting explicit drag actions', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const bindings = pointerBindings({ pan: [{ kind: 'drag' }], select: [{ kind: 'drag' }] });
      install({ maxZoom: 25, regions: ['plot'], bindings });
      down({ clientX: 50, clientY: 50 });
      move({ clientX: 60, clientY: 50 });

      expect(api.panBy).not.toHaveBeenCalled();
      expect(api.setSelection).not.toHaveBeenCalled();
      expect(warn).toHaveBeenCalledTimes(1);
      warn.mockRestore();
    });
  });

  describe('pan', () => {
    it('moves the view opposite to the pointer, as a fraction of the plot', () => {
      install(pan);
      down({ clientX: 50, clientY: 50 });
      move({ clientX: 60, clientY: 45 });

      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
      expect(api.panBy).toHaveBeenCalledWith('y', 0.05);
    });

    it('keeps the tooltip on its data point rather than moving it to the pointer', () => {
      install(pan);
      down({ clientX: 50, clientY: 50 });
      move({ clientX: 60, clientY: 45 });

      expect(api.refreshPointer).toHaveBeenCalledWith();
      expect(api.refreshPointer).not.toHaveBeenCalledWith(expect.any(Number), expect.any(Number));
    });

    it('marks the mouse moves of a pan as handled, so the chart does not move the tooltip to them', () => {
      install(pan);
      expect(mouseMove()).toBe(false);

      down({ clientX: 50, clientY: 50 });
      move({ clientX: 60, clientY: 50 });
      expect(mouseMove()).toBe(true);

      up({ clientX: 60, clientY: 50 });
      expect(mouseMove()).toBe(false);
    });

    it('pans by the delta since the previous move, not since the start', () => {
      install(pan);
      down({ clientX: 50, clientY: 50 });
      move({ clientX: 60, clientY: 50 });
      api.panBy.mockClear();
      move({ clientX: 65, clientY: 50 });

      expect(api.panBy).toHaveBeenCalledWith('x', -0.05);
    });

    it('only pans the dimension of the binding', () => {
      install(xPan);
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

  describe('the click after a drag', () => {
    const click = (detail = 1): boolean => {
      const event = new MouseEvent('click', { bubbles: true, cancelable: true, detail });
      api.element.dispatchEvent(event);
      return event.defaultPrevented;
    };

    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('cancels only the first click, even if the pan returned to its start and a microtask ran', async () => {
      install(pan);
      down();
      move({ clientX: 5 });
      up();
      await Promise.resolve();

      expect(click()).toBe(true);
      expect(click()).toBe(false);
      expect(vi.getTimerCount()).toBe(0);
    });

    it('counts movement first seen on release, even when selection is reported to onSelect', () => {
      const onSelect = vi.fn();
      install({ ...shiftSelect, onSelect });
      down({ shiftKey: true });
      up({ shiftKey: true, clientX: 10 });

      expect(onSelect).toHaveBeenCalledOnce();
      expect(click()).toBe(true);
    });

    it('allows movement up to and including the click tolerance', () => {
      install(pan);
      down();
      move({ clientX: 4 });
      up({ clientX: 4 });

      expect(click()).toBe(false);
    });

    it('leaves keyboard clicks and clicks from a different pointer alone after a pen drag', () => {
      install(pan);
      down({ pointerType: 'pen', pointerId: 2 });
      move({ pointerType: 'pen', pointerId: 2, clientX: 20 });
      up({ pointerId: 1 });
      expect(click()).toBe(false);
      up({ pointerType: 'pen', pointerId: 2, clientX: 20 });

      expect(click(0)).toBe(false);
      const mouseClick = pointerEvent('click', { pointerId: 1, detail: 1 });
      const penClick = pointerEvent('click', { pointerType: 'pen', pointerId: 2, detail: 1 });
      api.element.dispatchEvent(mouseClick);
      api.element.dispatchEvent(penClick);
      expect(mouseClick.defaultPrevented).toBe(false);
      expect(penClick.defaultPrevented).toBe(true);
    });

    it.each([{ ctrlKey: true }, { pointerType: 'touch' }])('leaves unbound presses alone (%j)', init => {
      install({ ...pan, pointerState: { lastPointer: null, dragged: false } });
      down(init);
      move({ ...init, clientX: 20 });
      up({ ...init, clientX: 20 });

      expect(click()).toBe(false);
    });

    it('does not cancel a click after pointercancel', () => {
      install(pan);
      down();
      move({ clientX: 20 });
      cancel();

      expect(click()).toBe(false);
    });

    it('expires before the next task if the browser sends no click', () => {
      install(pan);
      down();
      up({ clientX: 20 });
      vi.advanceTimersByTime(0);

      expect(click()).toBe(false);
    });

    describe('when the gesture is uninstalled before the click', () => {
      beforeEach(() => {
        const uninstall = installPointerGesture(api, () => pan);
        down();
        up({ clientX: 20 });
        uninstall();
      });

      it('still suppresses the drag click and immediately accepts the next click', () => {
        expect(click()).toBe(true);
        expect(vi.getTimerCount()).toBe(0);
        expect(click()).toBe(false);
      });

      it('clears suppression on the next press even if it does not bubble from the child', () => {
        expect(vi.getTimerCount()).toBe(1);
        const child = api.element.appendChild(document.createElement('div'));
        child.dispatchEvent(pointerEvent('pointerdown', { bubbles: false }));

        expect(vi.getTimerCount()).toBe(0);
        expect(click()).toBe(false);
      });

      it('expires on the next task if no click or press arrives', () => {
        expect(vi.getTimerCount()).toBe(1);
        vi.advanceTimersByTime(0);

        expect(vi.getTimerCount()).toBe(0);
        expect(click()).toBe(false);
      });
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
      install(plainSelect);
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

    it.each([
      ['pan', false],
      ['select', true],
    ] as const)('starts mouse %s after an unbound pen press loses its release', (_action, shiftKey) => {
      const bindings = pointerBindings({
        pan: [{ kind: 'drag', pointerType: 'mouse' }],
        select: [{ kind: 'drag', pointerType: 'mouse', modifiers: ['Shift'] }],
      });
      install({
        maxZoom: 25,
        regions: ['plot'],
        bindings,
        pointerState: { lastPointer: null, dragged: false },
      });

      down({ pointerId: 2, pointerType: 'pen', clientX: 20, clientY: 20 });
      down({ pointerId: 1, pointerType: 'mouse', clientX: 20, clientY: 20, shiftKey });
      move({ pointerId: 1, pointerType: 'mouse', clientX: 60, clientY: 60, shiftKey });
      up({ pointerId: 1, pointerType: 'mouse', clientX: 60, clientY: 60, shiftKey });

      if (shiftKey) {
        expect(api.setAxisViewport).toHaveBeenCalledWith('x', { start: 0.25, end: 0.75 });
        expect(api.panBy).not.toHaveBeenCalled();
      } else {
        expect(api.panBy).toHaveBeenCalledWith('x', -0.4);
        expect(api.setAxisViewport).not.toHaveBeenCalled();
      }
    });
  });

  it('times the last pointer from its release, so a click after a long press still knows its pointer type', () => {
    const pointerState = { lastPointer: null, dragged: false };
    install({ ...pan, pointerState });
    const at = (event: PointerEvent, timeStamp: number): PointerEvent => {
      Object.defineProperty(event, 'timeStamp', { value: timeStamp });
      return event;
    };

    api.element.dispatchEvent(at(pointerEvent('pointerdown', { clientX: 50, clientY: 50 }), 100));
    expect(pointerState.lastPointer).toMatchObject({ pointerType: 'mouse', clientX: 50, timeStamp: 100 });
    window.dispatchEvent(at(pointerEvent('pointerup', { clientX: 51, clientY: 50, buttons: 0 }), 1500));

    expect(pointerState.lastPointer).toMatchObject({ pointerType: 'mouse', clientX: 50, timeStamp: 1500 });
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

    it('ignores a region that is not configured', () => {
      api.pointerRegion.mockReturnValue('xAxis');
      install(pan);
      down({ clientX: 50, clientY: 50 });
      move({ clientX: 60, clientY: 50 });

      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('never starts a drag outside the chart', () => {
      api.pointerRegion.mockReturnValue('outside');
      install({ ...pan, regions: ['plot', 'xAxis', 'yAxis'] });
      down({ clientX: 50, clientY: 50 });
      move({ clientX: 60, clientY: 60 });

      expect(api.panBy).not.toHaveBeenCalled();
    });
  });

  describe('axis bands', () => {
    const axisPan: PointerGestureConfig = { ...pan, regions: ['plot', 'xAxis', 'yAxis'] };

    it('pans only x when the drag starts on the x axis band', () => {
      api.pointerRegion.mockReturnValue('xAxis');
      install(axisPan);
      down({ clientX: 50, clientY: 110 });
      move({ clientX: 60, clientY: 130 });

      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
      expect(api.panBy).not.toHaveBeenCalledWith('y', expect.anything());
    });

    it('pans only y when the drag starts on the y axis band', () => {
      api.pointerRegion.mockReturnValue('yAxis');
      install(axisPan);
      down({ clientX: -10, clientY: 50 });
      move({ clientX: 10, clientY: 40 });

      expect(api.panBy).toHaveBeenCalledWith('y', 0.1);
      expect(api.panBy).not.toHaveBeenCalledWith('x', expect.anything());
    });

    it('keeps the axis of the band for the whole drag, even when the pointer moves onto the plot', () => {
      api.pointerRegion.mockReturnValueOnce('xAxis').mockReturnValue('plot');
      install(axisPan);
      down({ clientX: 50, clientY: 110 });
      move({ clientX: 60, clientY: 50 });

      expect(api.panBy).not.toHaveBeenCalledWith('y', expect.anything());
    });

    it('refreshes the tooltip at its own position, since the pointer is off the plot', () => {
      api.pointerRegion.mockReturnValue('xAxis');
      install(axisPan);
      down({ clientX: 50, clientY: 110 });
      move({ clientX: 60, clientY: 110 });

      expect(api.refreshPointer).toHaveBeenCalledWith();
    });

    it('does nothing on a band whose axis the binding leaves out', () => {
      api.pointerRegion.mockReturnValue('yAxis');
      install({ ...xPan, regions: axisPan.regions });
      down({ clientX: -10, clientY: 50 });
      move({ clientX: 10, clientY: 40 });

      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('selects a range of the band axis only, spanning the full plot height', () => {
      api.pointerRegion.mockReturnValue('xAxis');
      install({ ...shiftSelect, regions: ['xAxis'] });
      down({ clientX: 20, clientY: 110, shiftKey: true });
      move({ clientX: 60, clientY: 130, shiftKey: true });
      expect(api.setSelection).toHaveBeenLastCalledWith({ x: 20, y: 0, width: 40, height: 100 });

      up({ clientX: 60, clientY: 30, shiftKey: true });
      expect(api.setAxisViewport).toHaveBeenCalledWith('x', expect.anything());
      expect(api.setAxisViewport).not.toHaveBeenCalledWith('y', expect.anything());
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
      install(plainSelect);
      down({ clientX: 20, clientY: 20 });

      expect(api.setSelection).toHaveBeenCalledWith({ x: 20, y: 20, width: 0, height: 0 });
      expect(api.panBy).not.toHaveBeenCalled();
    });

    it('leaves the mouse moves of a selection to the tooltip', () => {
      install(shiftSelect);
      down({ clientX: 20, clientY: 20, shiftKey: true });
      move({ clientX: 60, clientY: 50, shiftKey: true });

      expect(mouseMove()).toBe(false);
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
      expect(api.setAxisViewport).toHaveBeenCalledWith('x', { start: 0.25, end: 0.75 });
      expect(api.setAxisViewport).toHaveBeenCalledWith('y', { start: 0.25, end: 0.75 });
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
      install({
        ...shiftSelect,
        bindings: pointerBindings({ pan: [], select: [{ kind: 'drag', modifiers: ['Shift'], axis: 'x' }], reset: [] }),
      });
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

      expect(onSelect).toHaveBeenCalledWith({ x: { start: 0.25, end: 0.75 } });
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

  describe('text selection', () => {
    const selectStart = (): Event => {
      const event = new Event('selectstart', { bubbles: true, cancelable: true });
      document.body.dispatchEvent(event);
      return event;
    };

    it.each([
      ['select', shiftSelect, true],
      ['pan', pan, false],
    ] as const)('does not select the text that a %s drag passes over', (_name, config, shiftKey) => {
      install(config);
      down({ clientX: 50, clientY: 50, shiftKey });
      move({ clientX: 60, clientY: 50, shiftKey });

      expect(selectStart().defaultPrevented).toBe(true);
    });

    it('leaves text selection alone outside a drag', () => {
      install(shiftSelect);
      expect(selectStart().defaultPrevented).toBe(false);

      down({ clientX: 50, clientY: 50, shiftKey: true });
      up({ clientX: 60, clientY: 50, shiftKey: true });
      expect(selectStart().defaultPrevented).toBe(false);
    });

    it('ends a drag whose release was lost, at the next move without a button', () => {
      install(shiftSelect);
      down({ clientX: 50, clientY: 50, shiftKey: true, buttons: 1 });
      move({ clientX: 60, clientY: 50, shiftKey: true, buttons: 0 });

      expect(selectStart().defaultPrevented).toBe(false);
      expect(api.setSelection).toHaveBeenLastCalledWith(null);
      expect(api.setAxisViewport).not.toHaveBeenCalled();
    });

    it('leaves text selection alone for a press the gesture does not take', () => {
      install({ ...shiftSelect, pointerState: { lastPointer: null, dragged: false } });
      down({ clientX: 50, clientY: 50 });

      expect(selectStart().defaultPrevented).toBe(false);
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
