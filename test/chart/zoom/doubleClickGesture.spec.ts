import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  clickPointerType,
  doubleClickGestureStep,
  installDoubleClickGesture,
} from '../../../src/chart/zoom/doubleClickGesture';
import {
  installPointerGesture,
  PointerGestureState,
  ZoomPointerBindings,
} from '../../../src/chart/zoom/pointerGesture';
import type { ZoomGestureRegion } from '../../../src/chart/zoom/zoomGestureSettings';
import { ZoomAxis } from '../../../src/state/zoomSlice';
import { DEFAULT_ZOOM_FACTOR } from '../../../src/util/zoom/zoomActions';
import {
  cleanupMockZoomApi,
  createMockZoomApi,
  MockZoomApi,
  pointerEvent,
  pointerBindings,
} from './zoomGestureTestHelpers';

const doubleClick = (target: Element, clientX = 50, clientY = 50): void => {
  target.dispatchEvent(new MouseEvent('dblclick', { bubbles: true, cancelable: true, clientX, clientY }));
};

describe('installDoubleClickGesture', () => {
  let api: MockZoomApi, uninstall: () => void;

  const install = (
    axis: ZoomAxis = 'xy',
    regions: ReadonlyArray<ZoomGestureRegion> = ['plot', 'xAxis', 'yAxis'],
  ): void => {
    uninstall = installDoubleClickGesture(api, () => ({
      maxZoom: 25,
      regions,
      zoomFactor: DEFAULT_ZOOM_FACTOR,
      bindings: pointerBindings({ reset: [{ kind: 'dblclick', axis }] }),
    }));
  };

  beforeEach(() => {
    api = createMockZoomApi();
  });

  afterEach(() => {
    uninstall?.();
    cleanupMockZoomApi(api);
  });

  it('resets the zoom when double-clicking the plot', () => {
    install();
    doubleClick(api.element, 25, 75);

    expect(api.reset).toHaveBeenCalledTimes(1);
    expect(api.reset).toHaveBeenCalledWith('xy');
    expect(api.refreshPointer).toHaveBeenCalledWith(25, 75);
  });

  it('resets only the dimensions of the binding', () => {
    install('x');
    doubleClick(api.element);

    expect(api.reset).toHaveBeenCalledTimes(1);
    expect(api.reset).toHaveBeenCalledWith('x');
  });

  it.each([
    ['x', 'xAxis'],
    ['y', 'yAxis'],
  ] as const)('resets only %s when double-clicking the %s band', (expectedAxis, region) => {
    api.pointerRegion.mockReturnValue(region);
    install();
    doubleClick(api.element);

    expect(api.reset).toHaveBeenCalledTimes(1);
    expect(api.reset).toHaveBeenCalledWith(expectedAxis);
  });

  it('does nothing when an x-only reset double-clicks the y-axis band', () => {
    api.pointerRegion.mockReturnValue('yAxis');
    install('x');
    doubleClick(api.element);

    expect(api.reset).not.toHaveBeenCalled();
    expect(api.refreshPointer).not.toHaveBeenCalled();
  });

  it('does not match pointer.reset for a disallowed axis band', () => {
    api.pointerRegion.mockReturnValue('yAxis');
    const event = new MouseEvent('dblclick', { bubbles: true, cancelable: true, clientX: 50, clientY: 50 });
    const step = doubleClickGestureStep(
      event,
      {
        maxZoom: 25,
        regions: ['plot', 'xAxis', 'yAxis'],
        zoomFactor: DEFAULT_ZOOM_FACTOR,
        bindings: pointerBindings({ reset: [{ kind: 'dblclick', axis: 'x' }] }),
      },
      api,
    );

    expect(step.matches).toEqual([]);
    expect(step.effects).toEqual([]);
  });

  it.each([
    ['plot', ['xAxis', 'yAxis']],
    ['xAxis', ['plot', 'yAxis']],
    ['yAxis', ['plot', 'xAxis']],
  ] as const)('does nothing over the %s when it is not one of the regions', (region, regions) => {
    api.pointerRegion.mockReturnValue(region);
    install('xy', regions);
    doubleClick(api.element);

    expect(api.reset).not.toHaveBeenCalled();
    expect(api.refreshPointer).not.toHaveBeenCalled();
  });

  it('does nothing outside the chart', () => {
    api.pointerRegion.mockReturnValue('outside');
    install();
    doubleClick(api.element);

    expect(api.reset).not.toHaveBeenCalled();
  });

  it('ignores interactive targets', () => {
    const button = document.createElement('button');
    api.element.appendChild(button);
    install();
    doubleClick(button);

    expect(api.reset).not.toHaveBeenCalled();
  });

  it('ignores a descendant of an interactive target', () => {
    const button = document.createElement('button');
    const label = document.createElement('span');
    button.appendChild(label);
    api.element.appendChild(button);
    install();
    doubleClick(label);

    expect(api.reset).not.toHaveBeenCalled();
  });

  it('stops resetting after cleanup', () => {
    install();
    uninstall();
    doubleClick(api.element);

    expect(api.reset).not.toHaveBeenCalled();
  });

  it('can bind an Alt + click to zoom and retain the default double-click reset', () => {
    const bindings = pointerBindings({ zoomIn: [{ kind: 'click', modifiers: ['Alt'] }] });
    uninstall = installDoubleClickGesture(api, () => ({ maxZoom: 25, regions: ['plot'], zoomFactor: 2, bindings }));
    api.element.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 25, clientY: 75, altKey: true }));

    expect(api.zoomBy).toHaveBeenCalledWith('x', 2, 0.25);
    expect(api.zoomBy).toHaveBeenCalledWith('y', 2, 0.25);
    doubleClick(api.element);
    expect(api.reset).toHaveBeenCalledWith('xy');
  });

  it('does not guess the pointer type for a synthetic MouseEvent double-click', () => {
    const pointerState: PointerGestureState = { lastPointer: null, dragged: false };
    const bindings = pointerBindings({ pan: [], select: [], reset: [{ kind: 'dblclick', pointerType: 'pen' }] });
    const uninstallPointer = installPointerGesture(api, () => ({
      maxZoom: 25,
      regions: ['plot'],
      bindings,
      pointerState,
    }));
    uninstall = installDoubleClickGesture(api, () => ({
      maxZoom: 25,
      regions: ['plot', 'xAxis', 'yAxis'],
      zoomFactor: DEFAULT_ZOOM_FACTOR,
      bindings,
      pointerState,
    }));

    doubleClick(api.element);
    expect(api.reset).not.toHaveBeenCalled();
    api.element.dispatchEvent(pointerEvent('pointerdown', { pointerType: 'mouse', clientX: 50, clientY: 50 }));
    doubleClick(api.element);
    expect(api.reset).not.toHaveBeenCalled();
    api.element.dispatchEvent(pointerEvent('pointerdown', { pointerType: 'pen', clientX: 50, clientY: 50 }));
    doubleClick(api.element);
    expect(api.reset).not.toHaveBeenCalled();
    api.element.dispatchEvent(
      new PointerEvent('dblclick', { bubbles: true, clientX: 50, clientY: 50, pointerType: 'pen' }),
    );
    expect(api.reset).toHaveBeenCalledTimes(1);
    uninstallPointer();
  });

  it('associates a trusted native double-click with a recent matching trusted pen press', () => {
    const lastPointer = {
      pointerType: 'pen',
      target: api.element,
      clientX: 50,
      clientY: 50,
      timeStamp: 100,
      trusted: true,
    };
    const pointerState: PointerGestureState = {
      lastPointer,
      dragged: false,
    };
    const event = { target: api.element, clientX: 51, clientY: 50, timeStamp: 200, isTrusted: true };
    expect(clickPointerType(event, pointerState)).toBe('pen');
    expect(clickPointerType({ ...event, isTrusted: false }, pointerState)).toBeUndefined();
    expect(
      clickPointerType(event, { ...pointerState, lastPointer: { ...lastPointer, trusted: false } }),
    ).toBeUndefined();
    expect(clickPointerType({ ...event, clientX: 80 }, pointerState)).toBeUndefined();
    expect(clickPointerType({ ...event, timeStamp: 1200 }, pointerState)).toBeUndefined();
    expect(clickPointerType({ ...event, target: document.body }, pointerState)).toBe('pen');
    expect(clickPointerType({ ...event, target: document.createElement('div') }, pointerState)).toBeUndefined();
  });

  it('recognizes WebKit touch clicks reported as mouse without overriding unrelated pointer types', () => {
    const pointerState: PointerGestureState = {
      lastPointer: {
        pointerType: 'touch',
        target: api.element,
        clientX: 50,
        clientY: 50,
        timeStamp: 100,
        trusted: true,
      },
      dragged: false,
    };
    const event = {
      target: api.element,
      clientX: 51,
      clientY: 50,
      timeStamp: 200,
      isTrusted: true,
      pointerType: 'mouse',
    };

    expect(clickPointerType(event, pointerState)).toBe('touch');
    expect(clickPointerType({ ...event, isTrusted: false }, pointerState)).toBe('mouse');
    expect(clickPointerType({ ...event, clientX: 80 }, pointerState)).toBe('mouse');
    expect(clickPointerType({ ...event, pointerType: 'pen' }, pointerState)).toBe('pen');
  });

  it('does not also zoom on the click following a drag, but accepts the next click', () => {
    const pointerState: PointerGestureState = { lastPointer: null, dragged: false };
    const bindings = pointerBindings({ zoomIn: [{ kind: 'click' }] });
    const uninstallPointer = installPointerGesture(api, () => ({
      maxZoom: 25,
      regions: ['plot'],
      bindings,
      pointerState,
    }));
    uninstall = installDoubleClickGesture(api, () => ({
      maxZoom: 25,
      regions: ['plot', 'xAxis', 'yAxis'],
      zoomFactor: DEFAULT_ZOOM_FACTOR,
      bindings,
      pointerState,
    }));

    api.element.dispatchEvent(pointerEvent('pointerdown', { clientX: 50, clientY: 50 }));
    window.dispatchEvent(pointerEvent('pointermove', { clientX: 60, clientY: 50 }));
    window.dispatchEvent(pointerEvent('pointerup', { clientX: 60, clientY: 50 }));
    api.element.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 60, clientY: 50 }));
    expect(api.panBy).toHaveBeenCalled();
    expect(api.zoomBy).not.toHaveBeenCalled();

    api.element.dispatchEvent(pointerEvent('pointerdown', { clientX: 50, clientY: 50 }));
    window.dispatchEvent(pointerEvent('pointerup', { clientX: 50, clientY: 50 }));
    api.element.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 50, clientY: 50 }));
    expect(api.zoomBy).toHaveBeenCalled();
    uninstallPointer();
  });

  describe('clicks after a pointer press', () => {
    let uninstallPointer: () => void;
    const unboundDragBindings = pointerBindings({ pan: [], select: [], zoomIn: [{ kind: 'click' }] });

    const installGestures = (bindings: ZoomPointerBindings): PointerGestureState => {
      const pointerState: PointerGestureState = { lastPointer: null, dragged: false };
      uninstallPointer = installPointerGesture(api, () => ({
        maxZoom: 25,
        regions: ['plot'],
        bindings,
        pointerState,
      }));
      uninstall = installDoubleClickGesture(api, () => ({
        maxZoom: 25,
        regions: ['plot', 'xAxis', 'yAxis'],
        zoomFactor: DEFAULT_ZOOM_FACTOR,
        bindings,
        pointerState,
      }));
      return pointerState;
    };

    afterEach(() => {
      uninstallPointer?.();
    });

    it.each([1, 4])('allows a double-click after %i pixels of movement', distance => {
      installGestures(pointerBindings());

      api.element.dispatchEvent(pointerEvent('pointerdown', { clientX: 50, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointermove', { clientX: 50 + distance, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointerup', { clientX: 50 + distance, clientY: 50 }));
      doubleClick(api.element, 50 + distance, 50);

      expect(api.reset).toHaveBeenCalledWith('xy');
    });

    it('suppresses a click after an unbound drag that returns to its starting point', () => {
      installGestures(unboundDragBindings);

      api.element.dispatchEvent(pointerEvent('pointerdown', { clientX: 50, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointermove', { clientX: 55, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointermove', { clientX: 50, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointerup', { clientX: 50, clientY: 50 }));
      api.element.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 50, clientY: 50 }));
      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(api.panBy).not.toHaveBeenCalled();

      api.element.dispatchEvent(pointerEvent('pointerdown', { clientX: 50, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointerup', { clientX: 50, clientY: 50 }));
      api.element.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 50, clientY: 50 }));
      expect(api.zoomBy).toHaveBeenCalled();
    });

    it('suppresses a click when only the release reports substantial movement', () => {
      installGestures(unboundDragBindings);

      api.element.dispatchEvent(pointerEvent('pointerdown', { clientX: 50, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointerup', { clientX: 53, clientY: 54 }));
      api.element.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 53, clientY: 54 }));

      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('ignores other pointers and stops tracking after release', () => {
      installGestures(unboundDragBindings);

      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 1, clientX: 50, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointermove', { pointerId: 2, clientX: 60, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointerup', { pointerId: 1, clientX: 50, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointermove', { pointerId: 1, clientX: 60, clientY: 50 }));
      api.element.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 50, clientY: 50 }));

      expect(api.zoomBy).toHaveBeenCalled();
    });

    it('keeps tracking the original pointer after another pointer releases', () => {
      installGestures(unboundDragBindings);

      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 1, clientX: 50, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointerup', { pointerId: 2, clientX: 50, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointermove', { pointerId: 1, clientX: 60, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointerup', { pointerId: 1, clientX: 60, clientY: 50 }));
      api.element.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 60, clientY: 50 }));

      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('keeps tracking the first unbound press after another pointer starts', () => {
      installGestures(unboundDragBindings);

      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 1, clientX: 50, clientY: 50 }));
      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 2, clientX: 50, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointermove', { pointerId: 1, clientX: 60, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointerup', { pointerId: 1, clientX: 60, clientY: 50 }));
      api.element.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 60, clientY: 50 }));

      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('tracks click suppression independently for simultaneous unbound presses', () => {
      installGestures(unboundDragBindings);

      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 2, pointerType: 'pen', clientX: 50 }));
      window.dispatchEvent(pointerEvent('pointermove', { pointerId: 2, pointerType: 'pen', clientX: 60 }));
      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 1, pointerType: 'mouse', clientX: 50 }));
      window.dispatchEvent(pointerEvent('pointerup', { pointerId: 1, pointerType: 'mouse', clientX: 50 }));
      api.element.dispatchEvent(pointerEvent('click', { pointerId: 1, pointerType: 'mouse', clientX: 50 }));
      expect(api.zoomBy).toHaveBeenCalled();

      api.zoomBy.mockClear();
      window.dispatchEvent(pointerEvent('pointerup', { pointerId: 2, pointerType: 'pen', clientX: 50 }));
      api.element.dispatchEvent(pointerEvent('click', { pointerId: 2, pointerType: 'pen', clientX: 50 }));
      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('keeps an active drag running when another unbound press ends', () => {
      const bindings = pointerBindings({
        pan: [{ kind: 'drag', pointerType: 'mouse' }],
        select: [],
        zoomIn: [{ kind: 'click' }],
      });
      installGestures(bindings);

      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 2, pointerType: 'pen', clientX: 50 }));
      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 1, pointerType: 'mouse', clientX: 50 }));
      window.dispatchEvent(pointerEvent('pointermove', { pointerId: 1, pointerType: 'mouse', clientX: 60 }));
      window.dispatchEvent(pointerEvent('pointermove', { pointerId: 2, pointerType: 'pen', clientX: 60 }));
      window.dispatchEvent(pointerEvent('pointerup', { pointerId: 2, pointerType: 'pen', clientX: 60 }));
      api.element.dispatchEvent(pointerEvent('click', { pointerId: 2, pointerType: 'pen', clientX: 60 }));
      expect(api.zoomBy).not.toHaveBeenCalled();

      api.panBy.mockClear();
      window.dispatchEvent(pointerEvent('pointermove', { pointerId: 1, pointerType: 'mouse', clientX: 70 }));
      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
      window.dispatchEvent(pointerEvent('pointerup', { pointerId: 1, pointerType: 'mouse', clientX: 70 }));
    });

    it('stops tracking an unbound press when it is cancelled', () => {
      installGestures(unboundDragBindings);

      api.element.dispatchEvent(pointerEvent('pointerdown', { clientX: 50, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointercancel', { clientX: 50, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointermove', { clientX: 60, clientY: 50 }));
      api.element.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 50, clientY: 50 }));

      expect(api.zoomBy).toHaveBeenCalled();
    });

    it('stops tracking an unbound press when its release is lost', () => {
      installGestures(unboundDragBindings);

      api.element.dispatchEvent(pointerEvent('pointerdown', { clientX: 50, clientY: 50 }));
      window.dispatchEvent(pointerEvent('pointermove', { clientX: 60, clientY: 50, buttons: 0 }));
      window.dispatchEvent(pointerEvent('pointermove', { clientX: 60, clientY: 50 }));
      api.element.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 50, clientY: 50 }));

      expect(api.zoomBy).toHaveBeenCalled();
    });

    it('ends only the press whose button was released without a pointerup', () => {
      installGestures(unboundDragBindings);

      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 2, pointerType: 'pen', clientX: 50 }));
      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 1, pointerType: 'mouse', clientX: 50 }));
      window.dispatchEvent(pointerEvent('pointermove', { pointerId: 2, pointerType: 'pen', clientX: 50, buttons: 0 }));
      window.dispatchEvent(pointerEvent('pointermove', { pointerId: 1, pointerType: 'mouse', clientX: 60 }));
      window.dispatchEvent(pointerEvent('pointerup', { pointerId: 1, pointerType: 'mouse', clientX: 60 }));
      api.element.dispatchEvent(pointerEvent('click', { pointerId: 1, pointerType: 'mouse', clientX: 60 }));

      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('stops tracking unbound presses when the window loses focus', () => {
      const pointerState = installGestures(unboundDragBindings);

      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 2, pointerType: 'pen', clientX: 50 }));
      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 1, pointerType: 'mouse', clientX: 50 }));
      window.dispatchEvent(new Event('blur'));
      window.dispatchEvent(pointerEvent('pointermove', { pointerId: 2, pointerType: 'pen', clientX: 60 }));
      window.dispatchEvent(pointerEvent('pointerup', { pointerId: 2, pointerType: 'pen', clientX: 60 }));
      expect(pointerState.lastPointer?.pointerType).toBe('mouse');
      window.dispatchEvent(pointerEvent('pointermove', { pointerId: 1, pointerType: 'mouse', clientX: 60 }));
      window.dispatchEvent(pointerEvent('pointerup', { pointerId: 1, pointerType: 'mouse', clientX: 60 }));

      expect(pointerState.dragged).toBe(false);
    });

    it('keeps an active drag when dropping unbound presses on window blur', () => {
      const bindings = pointerBindings({
        pan: [{ kind: 'drag', pointerType: 'mouse' }],
        select: [],
      });
      installGestures(bindings);

      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 2, pointerType: 'pen', clientX: 50 }));
      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 1, pointerType: 'mouse', clientX: 50 }));
      window.dispatchEvent(new Event('blur'));
      window.dispatchEvent(pointerEvent('pointermove', { pointerId: 1, pointerType: 'mouse', clientX: 60 }));

      expect(api.panBy).toHaveBeenCalledWith('x', -0.1);
    });

    it('stops tracking an unbound press when the gesture is uninstalled', () => {
      const pointerState = installGestures(unboundDragBindings);

      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 2, pointerType: 'pen', clientX: 50 }));
      api.element.dispatchEvent(pointerEvent('pointerdown', { pointerId: 1, pointerType: 'mouse', clientX: 50 }));
      uninstallPointer();
      window.dispatchEvent(pointerEvent('pointermove', { pointerId: 2, pointerType: 'pen', clientX: 60 }));
      window.dispatchEvent(pointerEvent('pointermove', { pointerId: 1, pointerType: 'mouse', clientX: 60 }));

      expect(pointerState.dragged).toBe(false);
    });
  });

  it('does not execute conflicting explicit click actions', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const bindings = pointerBindings({ zoomIn: [{ kind: 'click' }], reset: [{ kind: 'click' }] });
    uninstall = installDoubleClickGesture(api, () => ({
      maxZoom: 25,
      regions: ['plot', 'xAxis', 'yAxis'],
      zoomFactor: DEFAULT_ZOOM_FACTOR,
      bindings,
    }));
    api.element.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 50, clientY: 50 }));

    expect(api.zoomBy).not.toHaveBeenCalled();
    expect(api.reset).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });
});
