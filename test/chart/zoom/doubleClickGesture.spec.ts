import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { clickPointerType, installDoubleClickGesture } from '../../../src/chart/zoom/doubleClickGesture';
import {
  installPointerGesture,
  PointerGestureState,
  resolvePointerBindings,
} from '../../../src/chart/zoom/pointerGesture';
import { ZoomAxis } from '../../../src/state/zoomSlice';
import { DEFAULT_ZOOM_FACTOR } from '../../../src/util/zoom/zoomActions';
import { cleanupMockZoomApi, createMockZoomApi, MockZoomApi, pointerEvent } from './zoomGestureTestHelpers';

const doubleClick = (target: Element, clientX = 50, clientY = 50): void => {
  target.dispatchEvent(new MouseEvent('dblclick', { bubbles: true, cancelable: true, clientX, clientY }));
};

describe('installDoubleClickGesture', () => {
  let api: MockZoomApi, uninstall: () => void;

  const install = (axis: ZoomAxis = 'xy'): void => {
    uninstall = installDoubleClickGesture(api, () => ({
      axis,
      zoomFactor: DEFAULT_ZOOM_FACTOR,
      bindings: resolvePointerBindings(undefined, true, true, true),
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

  it('resets only the configured dimensions', () => {
    install('x');
    doubleClick(api.element);

    expect(api.reset).toHaveBeenCalledTimes(1);
    expect(api.reset).toHaveBeenCalledWith('x');
  });

  it.each(['xAxis', 'yAxis'] as const)('resets when double-clicking the %s band', region => {
    api.pointerRegion.mockReturnValue(region);
    install();
    doubleClick(api.element);

    expect(api.reset).toHaveBeenCalledTimes(1);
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

  it('leaves a scrollbar double-click to the scrollbar itself', () => {
    const scrollbar = document.createElement('div');
    scrollbar.setAttribute('data-recharts-zoom-scrollbar', 'x');
    api.element.appendChild(scrollbar);
    install();
    doubleClick(scrollbar);

    expect(api.reset).not.toHaveBeenCalled();
  });

  it('stops resetting after cleanup', () => {
    install();
    uninstall();
    doubleClick(api.element);

    expect(api.reset).not.toHaveBeenCalled();
  });

  it('can bind an Alt + click to zoom and retain the default double-click reset', () => {
    const bindings = resolvePointerBindings({ zoomIn: [{ kind: 'click', modifiers: ['Alt'] }] }, true, true, true);
    uninstall = installDoubleClickGesture(api, () => ({ axis: 'xy', zoomFactor: 2, bindings }));
    api.element.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 25, clientY: 75, altKey: true }));

    expect(api.zoomBy).toHaveBeenCalledWith('x', 2, 0.25);
    expect(api.zoomBy).toHaveBeenCalledWith('y', 2, 0.25);
    doubleClick(api.element);
    expect(api.reset).toHaveBeenCalledWith('xy');
  });

  it('does not guess the pointer type for a synthetic MouseEvent double-click', () => {
    const pointerState: PointerGestureState = { lastPointer: null, dragged: false };
    const bindings = resolvePointerBindings(
      { pan: [], select: [], reset: [{ kind: 'dblclick', pointerType: 'pen' }] },
      true,
      true,
      true,
    );
    const uninstallPointer = installPointerGesture(api, () => ({
      axis: 'xy',
      regions: ['plot'],
      bindings,
      pointerState,
    }));
    uninstall = installDoubleClickGesture(api, () => ({
      axis: 'xy',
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

  it('does not also zoom on the click following a drag, but accepts the next click', () => {
    const pointerState: PointerGestureState = { lastPointer: null, dragged: false };
    const bindings = resolvePointerBindings({ zoomIn: [{ kind: 'click' }] }, true, true, true);
    const uninstallPointer = installPointerGesture(api, () => ({
      axis: 'xy',
      regions: ['plot'],
      bindings,
      pointerState,
    }));
    uninstall = installDoubleClickGesture(api, () => ({
      axis: 'xy',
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

  it('does not execute conflicting explicit click actions', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const bindings = resolvePointerBindings(
      { zoomIn: [{ kind: 'click' }], reset: [{ kind: 'click' }] },
      true,
      true,
      true,
    );
    uninstall = installDoubleClickGesture(api, () => ({ axis: 'xy', zoomFactor: DEFAULT_ZOOM_FACTOR, bindings }));
    api.element.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 50, clientY: 50 }));

    expect(api.zoomBy).not.toHaveBeenCalled();
    expect(api.reset).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });
});
