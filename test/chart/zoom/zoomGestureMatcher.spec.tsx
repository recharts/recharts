import React from 'react';
import { act, render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { defaultZoomWheelBindings } from '../../../src/chart/zoom/wheelGesture';
import { defaultZoomPointerBindings } from '../../../src/chart/zoom/pointerGesture';
import {
  defaultZoomKeyboardBindings,
  defaultZoomTouchBindings,
  Line,
  LineChart,
  XAxis,
  YAxis,
  ZoomAndPan,
  ZoomAndPanProps,
  useZoom,
  useZoomGestureMatcher,
  useZoomGestures,
} from '../../../src';
import type { ZoomGestureMatch } from '../../../src';
import { assertNotNull } from '../../helper/assertNotNull';
import { pointerEvent, touchEvent, wheelEvent } from './zoomGestureTestHelpers';

const data = Array.from({ length: 10 }, (_, i) => ({ name: `#${i}`, value: i * 10 }));

type Match = (event: Event) => ReadonlyArray<ZoomGestureMatch>;

let match: Match,
  isZoomed: boolean,
  gestures: ReturnType<typeof useZoomGestures>,
  viewport: ReturnType<typeof useZoom>['viewport'];

function Capture() {
  match = useZoomGestureMatcher();
  gestures = useZoomGestures();
  ({ isZoomed, viewport } = useZoom());
  return null;
}

/*
 * jsdom lays nothing out, so client coordinates are chart-wrapper pixels. With a 60px YAxis, a 30px
 * XAxis and the default 5px margin, the 400x300 chart has a 330x260 plot area from (65, 5).
 */
function renderChart(zoom: ZoomAndPanProps | null = {}, second?: ZoomAndPanProps) {
  const chart = (props: ZoomAndPanProps | null) => (
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line dataKey="value" isAnimationActive={false} />
      {props != null && <ZoomAndPan {...props} />}
      {second != null && <ZoomAndPan {...second} />}
      <Capture />
    </LineChart>
  );
  const { container, rerender } = render(chart(zoom));
  const wrapper = container.querySelector<HTMLElement>('.recharts-wrapper');
  assertNotNull(wrapper);
  /*
   * Matches each event in the capture phase on the document, before the chart handles it, the way
   * developer tools would.
   */
  const matched: ZoomGestureMatch[][] = [];
  const types = [
    'wheel',
    'keydown',
    'click',
    'dblclick',
    'pointerdown',
    'pointermove',
    'pointerup',
    'touchstart',
    'touchmove',
    'touchend',
  ];
  const listener = (event: Event) => matched.push([...match(event)]);
  types.forEach(type => window.addEventListener(type, listener, { capture: true }));
  const cleanup = () => types.forEach(type => window.removeEventListener(type, listener, { capture: true }));
  return {
    wrapper,
    matched,
    cleanup,
    rerender: (props: ZoomAndPanProps | null) => rerender(chart(props)),
  };
}

function dispatchOn(target: EventTarget, event: Event, timeStamp?: number): Event {
  if (timeStamp != null) {
    Object.defineProperty(event, 'timeStamp', { value: timeStamp });
  }
  act(() => {
    target.dispatchEvent(event);
  });
  return event;
}

describe('useZoomGestureMatcher', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  it('matches and advertises distinct keys on a later keyboard gesture', () => {
    const { container } = render(
      <LineChart width={400} height={300} data={data}>
        <ZoomAndPan
          keyboard={{ ...defaultZoomKeyboardBindings, zoomIn: [{ key: 'z', ariaKey: 'z', modifiers: ['Alt'] }] }}
        />
        <ZoomAndPan />
        <Capture />
      </LineChart>,
    );
    const wrapper = container.querySelector<HTMLElement>('.recharts-wrapper');
    assertNotNull(wrapper);
    const shortcuts = container.querySelector('[aria-keyshortcuts]')?.getAttribute('aria-keyshortcuts')?.split(' ');
    expect(shortcuts).toContain('Alt+z');
    expect(shortcuts).toContain('Plus');
    const matched: ZoomGestureMatch[] = [];
    wrapper.addEventListener('keydown', event => matched.push(...match(event)), { capture: true, once: true });
    dispatchOn(wrapper, new KeyboardEvent('keydown', { key: '+', cancelable: true, bubbles: true }));
    expect(matched).toEqual(['keyboard.zoomIn']);
  });

  const touchSelect = {
    ...defaultZoomTouchBindings,
    zoom: [{ kind: 'twoFingers' }],
    select: [{ kind: 'doubleTapDrag' }],
  } as const;

  function startTouchSelection(wrapper: HTMLElement, start = 1000) {
    const finger = [{ clientX: 120, clientY: 80 }];
    dispatchOn(wrapper, touchEvent('touchstart', finger), start);
    dispatchOn(wrapper, touchEvent('touchend', []), start + 50);
    dispatchOn(wrapper, touchEvent('touchstart', finger), start + 200);
    dispatchOn(wrapper, touchEvent('touchmove', [{ clientX: 250, clientY: 180 }]), start + 250);
  }

  it('does not commit a hidden touch selection when the winning gesture unmounts before release', () => {
    const onSelect = vi.fn();
    const { wrapper, matched, rerender, cleanup } = renderChart(
      { touch: touchSelect, selectionClassName: 'winner' },
      { touch: touchSelect, onSelect },
    );
    startTouchSelection(wrapper);
    const preview = wrapper.querySelectorAll('.recharts-zoom-selection');
    rerender(null);
    dispatchOn(wrapper, touchEvent('touchend', []), 1300);
    const release = matched.at(-1);
    const hiddenSelections = onSelect.mock.calls.length;
    startTouchSelection(wrapper, 2000);
    dispatchOn(wrapper, touchEvent('touchend', []), 2300);
    cleanup();

    expect(preview).toHaveLength(1);
    expect(preview[0]).toHaveClass('winner');
    expect(hiddenSelections).toBe(0);
    expect(release).toEqual([]);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(matched.at(-1)).toEqual(['touch.select']);
  });

  it('clears the selection when a different touch gesture wins the pinch', () => {
    const { wrapper, cleanup } = renderChart(
      { touch: { ...defaultZoomTouchBindings, zoom: [{ kind: 'twoFingers' }] } },
      { touch: touchSelect },
    );
    startTouchSelection(wrapper);
    const preview = wrapper.querySelector('.recharts-zoom-selection');
    dispatchOn(
      wrapper,
      touchEvent('touchstart', [
        { clientX: 250, clientY: 180 },
        { clientX: 150, clientY: 180 },
      ]),
    );
    const duringPinch = wrapper.querySelector('.recharts-zoom-selection');
    dispatchOn(wrapper, touchEvent('touchcancel', []));
    cleanup();

    expect(preview).not.toBeNull();
    expect(duringPinch).toBeNull();
    expect(wrapper.querySelector('.recharts-zoom-selection')).toBeNull();
  });

  it('does not resume a rejected pan when the winning selection is removed mid-drag', () => {
    const { wrapper, matched, cleanup, rerender } = renderChart(
      { pointer: { ...defaultZoomPointerBindings, pan: [], select: [{ kind: 'drag' }] } },
      { pointer: { ...defaultZoomPointerBindings, zoomIn: [{ kind: 'click' }] } },
    );
    dispatchOn(wrapper, pointerEvent('pointerdown', { clientX: 200, clientY: 100 }));
    rerender(null);
    dispatchOn(window, pointerEvent('pointermove', { clientX: 150, clientY: 100 }));
    dispatchOn(window, pointerEvent('pointerup', { clientX: 150, clientY: 100, buttons: 0 }));
    dispatchOn(wrapper, new MouseEvent('click', { clientX: 150, clientY: 100, bubbles: true }));
    cleanup();

    expect(isZoomed).toBe(false);
    expect(matched).toEqual([['pointer.select'], [], [], []]);
  });

  it.each([
    ['unmounts', null],
    ['changes axes', { xAxisId: 'other', zoomFactor: 2 }],
    ['stops matching', { wheel: { zoom: [], pan: [] } }],
  ] as const)('handles a redispatched wheel event once after the first gesture %s', (_, next) => {
    const { wrapper, matched, cleanup, rerender } = renderChart({ zoomFactor: 2 }, { zoomFactor: 4 });
    const event = wheelEvent({ deltaY: -100, clientX: 230, clientY: 135, ctrlKey: true });
    dispatchOn(wrapper, event);
    const before = viewport.x;
    rerender(next);
    dispatchOn(wrapper, event);
    cleanup();

    expect(matched).toEqual([['wheel.zoom'], ['wheel.zoom']]);
    expect(before.end - before.start).toBeCloseTo(1 / 2);
    expect(viewport.x.end - viewport.x.start).toBeCloseTo(1 / 8);
  });

  it.each(['click', 'dblclick'] as const)(
    'handles a redispatched %s once after the first gesture changes axes',
    kind => {
      const pointer = { ...defaultZoomPointerBindings, reset: [], zoomIn: [{ kind }] };
      const { wrapper, matched, cleanup, rerender } = renderChart(
        { pointer, zoomFactor: 2 },
        { pointer, zoomFactor: 4 },
      );
      const event = new MouseEvent(kind, { bubbles: true, clientX: 230, clientY: 135 });
      dispatchOn(wrapper, event);
      const before = viewport.x;
      rerender({ pointer, zoomFactor: 2, xAxisId: 'other' });
      dispatchOn(wrapper, event);
      cleanup();

      expect(matched).toEqual([['pointer.zoomIn'], ['pointer.zoomIn']]);
      expect(before.end - before.start).toBeCloseTo(1 / 2);
      expect(viewport.x.end - viewport.x.start).toBeCloseTo(1 / 8);
    },
  );

  it.each(['pointerdown', 'pointermove', 'pointerup'])('accepts a reused %s after the first gesture unmounts', type => {
    const first = vi.fn();
    const second = vi.fn();
    const { wrapper, matched, cleanup, rerender } = renderChart({ onSelect: first }, { onSelect: second });
    const down = () => pointerEvent('pointerdown', { clientX: 100, clientY: 50, shiftKey: true });
    const move = () => pointerEvent('pointermove', { clientX: 300, clientY: 200, shiftKey: true });
    const up = () => pointerEvent('pointerup', { clientX: 300, clientY: 200, shiftKey: true, buttons: 0 });
    const press = down();
    const drag = move();
    const release = up();
    dispatchOn(wrapper, press);
    dispatchOn(window, drag);
    dispatchOn(window, release);
    rerender(null);
    dispatchOn(wrapper, type === 'pointerdown' ? press : down());
    dispatchOn(window, type === 'pointermove' ? drag : move());
    dispatchOn(window, type === 'pointerup' ? release : up());
    cleanup();

    expect(matched).toEqual(Array(6).fill(['pointer.select']));
    expect(first).toHaveBeenCalledTimes(1);
    expect(second).toHaveBeenCalledTimes(1);
  });

  it.each([false, true])('respects defaultPrevented on a reused keydown (cancelable: %s)', cancelable => {
    const { wrapper, matched, cleanup, rerender } = renderChart({ zoomFactor: 2 }, { zoomFactor: 4 });
    const key = new KeyboardEvent('keydown', { key: '+', bubbles: true, cancelable });
    dispatchOn(wrapper, key);
    const before = viewport.x;
    rerender(null);
    dispatchOn(wrapper, key);
    cleanup();

    expect(before.end - before.start).toBeCloseTo(1 / 2);
    expect(key.defaultPrevented).toBe(cancelable);
    expect(matched).toEqual([['keyboard.zoomIn'], cancelable ? [] : ['keyboard.zoomIn']]);
    expect(viewport.x.end - viewport.x.start).toBeCloseTo(cancelable ? 1 / 2 : 1 / 8);
  });

  it('handles a reused pinch once per dispatch on a tracked child and its wrapper', () => {
    const { wrapper, cleanup, rerender } = renderChart({ pinchThreshold: 0 }, { pinchThreshold: 0 });
    const target = wrapper.querySelector('svg');
    assertNotNull(target);
    const pinch = [
      touchEvent('touchstart', [
        { clientX: 150, clientY: 100 },
        { clientX: 250, clientY: 100 },
      ]),
      touchEvent('touchmove', [
        { clientX: 100, clientY: 100 },
        { clientX: 300, clientY: 100 },
      ]),
      touchEvent('touchend', []),
    ];
    pinch.forEach(event => dispatchOn(target, event));
    const before = viewport.x;
    rerender(null);
    pinch.forEach(event => dispatchOn(target, event));
    cleanup();

    expect(before.end - before.start).toBeCloseTo(1 / 2);
    expect(viewport.x.end - viewport.x.start).toBeCloseTo(1 / 4);
  });

  it('follows listener order when an axis changes but keeps the order on a settings update', () => {
    const { wrapper, matched, cleanup, rerender } = renderChart(
      { maxZoom: 10 },
      { maxZoom: 20, wheel: { zoom: [], pan: [{ modifiers: ['Control'], axis: 'x' }] } },
    );
    const wheel = () => wheelEvent({ deltaY: -100, clientX: 230, clientY: 135, ctrlKey: true });
    rerender({ maxZoom: 12, zoomFactor: 2 });
    dispatchOn(wrapper, wheel());
    const before = viewport.x;
    const firstMaxZoom = gestures?.wheel?.maxZoom;

    rerender({ maxZoom: 12, zoomFactor: 2, xAxisId: 'other' });
    dispatchOn(wrapper, wheel());
    cleanup();

    expect(firstMaxZoom).toBe(12);
    expect(before.end - before.start).toBeCloseTo(0.5);
    expect(viewport.x.start).not.toBeCloseTo(before.start);
    expect(viewport.x.end - viewport.x.start).toBeCloseTo(0.5);
    expect(matched).toEqual([['wheel.zoom'], ['wheel.pan']]);
    expect(gestures?.wheel?.maxZoom).toBe(20);
    expect(gestures?.keyboard?.maxZoom).toBe(20);
    expect(gestures?.pointer?.maxZoom).toBe(20);
    expect(gestures?.touch?.maxZoom).toBe(20);
  });

  it('forgets a drag when changing the axis reinstalls the pointer gesture', () => {
    const { wrapper, matched, cleanup, rerender } = renderChart();
    dispatchOn(wrapper, pointerEvent('pointerdown', { clientX: 200, clientY: 100 }));
    rerender({ yAxisId: 'other' });
    dispatchOn(window, pointerEvent('pointermove', { clientX: 150, clientY: 100 }));
    dispatchOn(window, pointerEvent('pointerup', { clientX: 150, clientY: 100, buttons: 0 }));
    cleanup();

    expect(matched).toEqual([['pointer.pan'], [], []]);
  });

  it('matches Ctrl + wheel as a zoom, and a plain wheel as nothing', () => {
    const { wrapper, matched, cleanup } = renderChart();
    dispatchOn(wrapper, wheelEvent({ deltaY: -100, clientX: 230, clientY: 135, ctrlKey: true }));
    dispatchOn(wrapper, wheelEvent({ deltaY: -100, clientX: 230, clientY: 135 }));
    cleanup();

    expect(matched).toEqual([['wheel.zoom'], []]);
  });

  it('matches custom bindings', () => {
    const { wrapper, matched, cleanup } = renderChart({
      wheel: { ...defaultZoomWheelBindings, zoom: [{ modifiers: ['Alt'] }] },
    });
    dispatchOn(wrapper, wheelEvent({ deltaY: -100, clientX: 230, clientY: 135, altKey: true }));
    dispatchOn(wrapper, wheelEvent({ deltaY: -100, clientX: 230, clientY: 135, ctrlKey: true }));
    cleanup();

    expect(matched).toEqual([['wheel.zoom'], []]);
  });

  it('matches a key aimed at the chart', () => {
    const { wrapper, matched, cleanup } = renderChart();
    dispatchOn(wrapper, new KeyboardEvent('keydown', { key: '+', bubbles: true, cancelable: true }));
    cleanup();

    expect(matched).toEqual([['keyboard.zoomIn']]);
  });

  it('follows a drag from the press on the chart to the release off it', () => {
    const { wrapper, matched, cleanup } = renderChart();
    dispatchOn(wrapper, pointerEvent('pointerdown', { clientX: 200, clientY: 100 }));
    dispatchOn(window, pointerEvent('pointermove', { clientX: 150, clientY: 100 }));
    dispatchOn(window, pointerEvent('pointerup', { clientX: 150, clientY: 100, buttons: 0 }));
    dispatchOn(window, pointerEvent('pointermove', { clientX: 100, clientY: 100, buttons: 0 }));
    cleanup();

    expect(matched).toEqual([['pointer.pan'], ['pointer.pan'], ['pointer.pan'], []]);
  });

  it('matches the default double-click reset, but not the click that ends a drag', () => {
    const { wrapper, matched, cleanup } = renderChart({
      pointer: { ...defaultZoomPointerBindings, zoomIn: [{ kind: 'click' }] },
    });
    dispatchOn(wrapper, new MouseEvent('dblclick', { clientX: 200, clientY: 100, bubbles: true }));
    dispatchOn(wrapper, pointerEvent('pointerdown', { clientX: 200, clientY: 100 }));
    dispatchOn(window, pointerEvent('pointermove', { clientX: 150, clientY: 100 }));
    dispatchOn(window, pointerEvent('pointerup', { clientX: 150, clientY: 100, buttons: 0 }));
    dispatchOn(wrapper, new MouseEvent('click', { clientX: 150, clientY: 100, bubbles: true }));
    cleanup();

    expect(matched[0]).toEqual(['pointer.reset']);
    expect(matched[4]).toEqual([]);
  });

  it('matches a double-tap only when the second tap comes in time', () => {
    const { wrapper, matched, cleanup } = renderChart();
    const finger = [{ clientX: 200, clientY: 100 }];
    dispatchOn(wrapper, touchEvent('touchstart', finger), 1000);
    dispatchOn(wrapper, touchEvent('touchend', []), 1050);
    dispatchOn(wrapper, touchEvent('touchstart', finger), 1200);
    dispatchOn(wrapper, touchEvent('touchend', []), 1250);
    dispatchOn(wrapper, touchEvent('touchstart', finger), 2000);
    dispatchOn(wrapper, touchEvent('touchend', []), 2050);
    dispatchOn(wrapper, touchEvent('touchstart', finger), 2500);
    dispatchOn(wrapper, touchEvent('touchend', []), 2550);
    cleanup();

    expect(matched[3]).toEqual(['touch.reset']);
    expect(matched[7]).toEqual([]);
  });

  it('matches nothing for a gesture that is switched off, or without ZoomAndPan', () => {
    const { wrapper, matched, cleanup, rerender } = renderChart({ wheel: false });
    dispatchOn(wrapper, wheelEvent({ deltaY: -100, clientX: 230, clientY: 135, ctrlKey: true }));
    rerender(null);
    dispatchOn(wrapper, new KeyboardEvent('keydown', { key: '+', bubbles: true, cancelable: true }));
    cleanup();

    expect(matched).toEqual([[], []]);
  });

  it('forgets a drag in progress when its gesture is switched off and on again', () => {
    const { wrapper, matched, cleanup, rerender } = renderChart();
    dispatchOn(wrapper, pointerEvent('pointerdown', { clientX: 200, clientY: 100 }));
    rerender({ pointer: false });
    rerender({});
    // The reinstalled gesture has no drag in progress, so this move pans nothing.
    dispatchOn(window, pointerEvent('pointermove', { clientX: 150, clientY: 100 }));
    cleanup();

    expect(matched).toEqual([['pointer.pan'], []]);
  });

  it('forgets a pinch in progress when its gesture is switched off and on again', () => {
    const { wrapper, matched, cleanup, rerender } = renderChart();
    const fingers = [
      { clientX: 180, clientY: 100 },
      { clientX: 220, clientY: 100 },
    ];
    dispatchOn(wrapper, touchEvent('touchstart', fingers));
    rerender({ touch: false });
    rerender({});
    dispatchOn(
      wrapper,
      touchEvent('touchmove', [
        { clientX: 170, clientY: 100 },
        { clientX: 230, clientY: 100 },
      ]),
    );
    cleanup();

    expect(matched).toEqual([['touch.zoom', 'touch.pan'], []]);
  });

  it('changes nothing on the chart', () => {
    const { cleanup } = renderChart();
    cleanup();
    // Not dispatched, so only the matcher sees it.
    let result: ReadonlyArray<ZoomGestureMatch> = [];
    act(() => {
      result = match(wheelEvent({ deltaY: -100, clientX: 230, clientY: 135, ctrlKey: true }));
    });

    expect(result).toEqual(['wheel.zoom']);
    expect(isZoomed).toBe(false);
  });
});
