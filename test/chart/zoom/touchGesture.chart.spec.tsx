import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { installTouchGesture, TouchGestureConfig } from '../../../src/chart/zoom/touchGesture';
import { installPointerGesture } from '../../../src/chart/zoom/pointerGesture';
import { zoomBindingsX } from '../../../src/chart/zoom/zoomBindingPresets';
import { Line, LineChart, Tooltip, XAxis, YAxis } from '../../../src';
import { useAppStateReader } from '../../../src/state/hooks';
import { RechartsRootState } from '../../../src/state/store';
import { useZoomGesture } from '../../../src/chart/zoom/useZoomApi';
import { assertNotNull } from '../../helper/assertNotNull';
import { pointerEvent, touchEvent } from './zoomGestureTestHelpers';

const data = [
  { name: 'A', value: 10 },
  { name: 'B', value: 20 },
  { name: 'C', value: 30 },
  { name: 'D', value: 40 },
];

const config: TouchGestureConfig = {
  bindings: zoomBindingsX.touch,
  maxZoom: 25,
  regions: ['plot', 'xAxis', 'yAxis'],
  pinchThreshold: 0,
};

function PointerPan({ allowPen }: { allowPen: boolean }): null {
  useZoomGesture(
    installPointerGesture,
    {
      bindings: {
        ...zoomBindingsX.pointer,
        pan: allowPen ? zoomBindingsX.pointer.pan : [{ kind: 'drag', axis: 'x', pointerType: 'mouse' }],
      },
      maxZoom: 25,
      regions: ['plot', 'xAxis'],
    },
    { xAxisId: 0, yAxisId: 0 },
  );
  return null;
}

function TouchGesture({ onState }: { onState: (read: () => RechartsRootState | undefined) => void }): null {
  useZoomGesture(installTouchGesture, config, { xAxisId: 0, yAxisId: 0 });
  onState(useAppStateReader());
  return null;
}

/*
 * jsdom lays nothing out, so client coordinates are chart-wrapper pixels. With a 60px YAxis, a 30px
 * XAxis and the default 5px margin, the 320x240 chart has a 250x200 plot area from (65, 5).
 */
const PLOT_CENTER = { clientX: 190, clientY: 105 };

type RenderedChart = {
  wrapper: HTMLElement;
  /** The x-axis line, queried on demand because zooming re-renders the axis. */
  xAxisLine: () => Element;
  zoom: () => RechartsRootState['zoom']['viewport'] | undefined;
  /** Whether the tooltip shows, for the default `axis` tooltip of a Line. */
  tooltipActive: () => boolean;
  /** The data index that the tooltip shows. */
  tooltipIndex: () => string | null;
};

function renderChart(throttleDelay: number | 'raf' = 'raf', allowPen = false): RenderedChart {
  let readState: () => RechartsRootState | undefined = () => undefined;
  const { container } = render(
    <>
      <LineChart width={320} height={240} data={data} throttleDelay={throttleDelay}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line dataKey="value" isAnimationActive={false} />
        <PointerPan allowPen={allowPen} />
        <TouchGesture
          onState={read => {
            readState = read;
          }}
        />
      </LineChart>
      <button type="button">outside</button>
    </>,
  );
  const wrapper = container.querySelector<HTMLElement>('.recharts-wrapper');
  assertNotNull(wrapper);
  // Queried on demand: zooming re-renders the axis ticks.
  const xAxisLine = (): Element => {
    const line = container.querySelector('.recharts-xAxis line');
    assertNotNull(line);
    return line;
  };
  return {
    wrapper,
    xAxisLine,
    zoom: () => readState()?.zoom.viewport,
    tooltipActive: () => readState()?.tooltip.axisInteraction.hover.active ?? false,
    tooltipIndex: () => readState()?.tooltip.axisInteraction.hover.index ?? null,
  };
}

function touch(
  target: Element,
  type: 'touchstart' | 'touchmove' | 'touchend',
  touches: ReadonlyArray<{ clientX: number; clientY: number }>,
): boolean {
  const event = touchEvent(type, touches);
  act(() => {
    target.dispatchEvent(event);
  });
  return event.defaultPrevented;
}

/** Spreads two fingers around the plot center from 100px to 200px apart: a 2x zoom. */
function pinchOut(target: Element) {
  const { clientX, clientY } = PLOT_CENTER;
  touch(target, 'touchstart', [
    { clientX: clientX - 50, clientY },
    { clientX: clientX + 50, clientY },
  ]);
  touch(target, 'touchmove', [
    { clientX: clientX - 100, clientY },
    { clientX: clientX + 100, clientY },
  ]);
  touch(target, 'touchend', []);
}

describe('touch gesture in a chart', () => {
  it('pinch zooms the configured axis around the fingers', () => {
    const { wrapper, zoom } = renderChart();
    pinchOut(wrapper);

    expect(zoom()?.x).toEqual({ start: 0.25, end: 0.75 });
    expect(zoom()?.y).toEqual({ start: 0, end: 1 });
  });

  it('pans the x axis with one finger on the x-axis band', () => {
    const { wrapper, xAxisLine, zoom } = renderChart();
    pinchOut(wrapper);
    const xAxis = xAxisLine();

    expect(touch(xAxis, 'touchstart', [{ clientX: 150, clientY: 220 }])).toBe(true);
    // 25px of the 250px plot is a tenth of the visible half, i.e. 0.05 of the axis
    touch(xAxis, 'touchmove', [{ clientX: 125, clientY: 220 }]);
    touch(xAxis, 'touchend', []);

    expect(zoom()?.x?.start).toBeCloseTo(0.3);
    expect(zoom()?.x?.end).toBeCloseTo(0.8);
  });

  it('leaves a one-finger drag on the plot to the page', () => {
    const { wrapper, zoom } = renderChart();
    pinchOut(wrapper);

    expect(touch(wrapper, 'touchstart', [PLOT_CENTER])).toBe(false);
    expect(touch(wrapper, 'touchmove', [{ clientX: 120, clientY: 105 }])).toBe(false);
    expect(zoom()?.x).toEqual({ start: 0.25, end: 0.75 });
  });

  it('resets on a double-tap', () => {
    const { wrapper, zoom } = renderChart();
    pinchOut(wrapper);

    touch(wrapper, 'touchstart', [PLOT_CENTER]);
    touch(wrapper, 'touchend', []);
    touch(wrapper, 'touchstart', [PLOT_CENTER]);
    touch(wrapper, 'touchend', []);

    expect(zoom()?.x).toEqual({ start: 0, end: 1 });
  });
});

describe('pen pan in a chart', () => {
  it.each(['pointerdown', 'touchstart'])('claims the pen pan when %s arrives first', firstEvent => {
    const { wrapper, zoom, tooltipActive } = renderChart('raf', true);
    pinchOut(wrapper);

    // A browser can send compatibility mouseover before it sends the pen press.
    act(() => {
      fireEvent.mouseOver(wrapper, PLOT_CENTER);
      vi.runOnlyPendingTimers();
    });
    expect(tooltipActive()).toBe(true);

    const end = { clientX: PLOT_CENTER.clientX - 25, clientY: PLOT_CENTER.clientY };
    const penDown = pointerEvent('pointerdown', { ...PLOT_CENTER, pointerType: 'pen' });
    const penMove = pointerEvent('pointermove', { ...end, pointerType: 'pen' });
    const stylusStart = touchEvent('touchstart', [{ ...PLOT_CENTER, touchType: 'stylus' }]);
    const stylusMove = touchEvent('touchmove', [{ ...end, touchType: 'stylus' }]);
    act(() => {
      const [first, second] = firstEvent === 'pointerdown' ? [penDown, stylusStart] : [stylusStart, penDown];
      wrapper.dispatchEvent(first);
      wrapper.dispatchEvent(second);
      wrapper.dispatchEvent(penMove);
      wrapper.dispatchEvent(stylusMove);
      vi.runOnlyPendingTimers();
    });

    expect(zoom()?.x?.start).toBeCloseTo(0.3);
    expect(zoom()?.x?.end).toBeCloseTo(0.8);
    expect(tooltipActive()).toBe(false);
    // The press itself is left alone, because it may still become a tap.
    expect(penDown.defaultPrevented).toBe(false);
    expect(stylusStart.defaultPrevented).toBe(false);
    expect(stylusMove.defaultPrevented).toBe(true);
  });

  it('leaves an Apple Pencil touch alone when the pan binding only accepts a mouse', () => {
    const { wrapper, zoom, tooltipActive } = renderChart();
    pinchOut(wrapper);

    const stylus = { ...PLOT_CENTER, touchType: 'stylus' } as const;
    const stylusStart = touchEvent('touchstart', [stylus]);
    const stylusMove = touchEvent('touchmove', [{ ...stylus, clientX: stylus.clientX - 25 }]);
    act(() => {
      wrapper.dispatchEvent(stylusStart);
      wrapper.dispatchEvent(pointerEvent('pointerdown', { ...PLOT_CENTER, pointerType: 'pen' }));
      wrapper.dispatchEvent(stylusMove);
      vi.runOnlyPendingTimers();
    });

    expect(zoom()?.x).toEqual({ start: 0.25, end: 0.75 });
    expect(tooltipActive()).toBe(true);
    expect(stylusStart.defaultPrevented).toBe(false);
    expect(stylusMove.defaultPrevented).toBe(false);
  });

  it('does not count taps on either side of a pen pan as a double-tap', () => {
    const { wrapper, zoom } = renderChart('raf', true);
    pinchOut(wrapper);
    touch(wrapper, 'touchstart', [PLOT_CENTER]);
    touch(wrapper, 'touchend', []);

    const stylus = { ...PLOT_CENTER, clientY: PLOT_CENTER.clientY + 30, touchType: 'stylus' } as const;
    const end = { ...stylus, clientX: stylus.clientX - 25 };
    act(() => {
      wrapper.dispatchEvent(pointerEvent('pointerdown', { ...stylus, pointerType: 'pen' }));
      wrapper.dispatchEvent(touchEvent('touchstart', [stylus]));
      wrapper.dispatchEvent(pointerEvent('pointermove', { ...end, pointerType: 'pen' }));
      wrapper.dispatchEvent(touchEvent('touchmove', [end]));
      wrapper.dispatchEvent(pointerEvent('pointerup', { ...end, pointerType: 'pen' }));
      wrapper.dispatchEvent(touchEvent('touchend', []));
    });
    expect(zoom()?.x.start).toBeCloseTo(0.3);

    touch(wrapper, 'touchstart', [PLOT_CENTER]);
    touch(wrapper, 'touchend', []);

    expect(zoom()?.x.start).toBeCloseTo(0.3);
    expect(zoom()?.x.end).toBeCloseTo(0.8);
  });

  it('resets on a pen double-tap, also when the pen jitters', () => {
    const { wrapper, zoom } = renderChart('raf', true);
    pinchOut(wrapper);

    const stylus = { ...PLOT_CENTER, touchType: 'stylus' } as const;
    const jitter = { ...stylus, clientX: stylus.clientX + 1 };
    for (let tap = 0; tap < 2; tap++) {
      act(() => {
        wrapper.dispatchEvent(pointerEvent('pointerdown', { ...stylus, pointerType: 'pen' }));
        wrapper.dispatchEvent(touchEvent('touchstart', [stylus]));
        wrapper.dispatchEvent(pointerEvent('pointermove', { ...jitter, pointerType: 'pen' }));
        wrapper.dispatchEvent(touchEvent('touchmove', [jitter]));
        wrapper.dispatchEvent(pointerEvent('pointerup', { ...jitter, pointerType: 'pen' }));
        wrapper.dispatchEvent(touchEvent('touchend', []));
      });
    }

    expect(zoom()?.x).toEqual({ start: 0, end: 1 });
  });

  it.each(['pointerdown', 'touchstart'])(
    'does not pinch with a resting finger and a panning pen when %s arrives first',
    firstEvent => {
      const { wrapper, zoom, tooltipActive } = renderChart('raf', true);
      pinchOut(wrapper);
      const finger = { clientX: PLOT_CENTER.clientX - 60, clientY: PLOT_CENTER.clientY };
      const stylus = { ...PLOT_CENTER, touchType: 'stylus' } as const;
      const end = { ...stylus, clientX: stylus.clientX - 25 };
      touch(wrapper, 'touchstart', [finger]);

      const penDown = pointerEvent('pointerdown', { ...stylus, pointerId: 2, pointerType: 'pen' });
      const stylusStart = touchEvent('touchstart', [finger, stylus], [stylus]);
      const stylusMove = touchEvent('touchmove', [finger, end], [end]);
      act(() => {
        const [first, second] = firstEvent === 'pointerdown' ? [penDown, stylusStart] : [stylusStart, penDown];
        wrapper.dispatchEvent(first);
        wrapper.dispatchEvent(second);
        wrapper.dispatchEvent(pointerEvent('pointermove', { ...end, pointerId: 2, pointerType: 'pen' }));
        wrapper.dispatchEvent(stylusMove);
        vi.runOnlyPendingTimers();
      });

      // Only the pan: the visible half of the axis keeps its width.
      expect(zoom()?.x?.start).toBeCloseTo(0.3);
      expect(zoom()?.x?.end).toBeCloseTo(0.8);
      expect(tooltipActive()).toBe(false);
      expect(stylusStart.defaultPrevented).toBe(true);
      expect(stylusMove.defaultPrevented).toBe(true);
    },
  );

  it('still pinches with a finger and a pen when no pan binding accepts the pen', () => {
    const { wrapper, zoom } = renderChart();
    const finger = { clientX: PLOT_CENTER.clientX - 50, clientY: PLOT_CENTER.clientY };
    const stylus = { clientX: PLOT_CENTER.clientX + 50, clientY: PLOT_CENTER.clientY, touchType: 'stylus' } as const;
    act(() => {
      wrapper.dispatchEvent(touchEvent('touchstart', [finger, stylus], [stylus]));
      wrapper.dispatchEvent(
        touchEvent('touchmove', [
          { ...finger, clientX: finger.clientX - 50 },
          { ...stylus, clientX: stylus.clientX + 50 },
        ]),
      );
    });

    expect(zoom()?.x).toEqual({ start: 0.25, end: 0.75 });
  });

  it.each([
    { from: 'outside the page', outside: false },
    { from: 'another element', outside: true },
  ])('keeps the tooltip hidden when a panning pen returns to the chart from $from', ({ outside }) => {
    const { wrapper, tooltipActive } = renderChart('raf', true);
    const enter = () =>
      act(() => {
        // React derives mouseenter from the mouseover of the chart, or the mouseout of a React element.
        if (outside) {
          fireEvent.mouseOut(screen.getByText('outside'), { ...PLOT_CENTER, relatedTarget: wrapper });
        } else {
          fireEvent.mouseOver(wrapper, PLOT_CENTER);
        }
        vi.runOnlyPendingTimers();
      });

    act(() => {
      wrapper.dispatchEvent(pointerEvent('pointerdown', { ...PLOT_CENTER, pointerType: 'pen' }));
    });
    enter();
    expect(tooltipActive()).toBe(false);

    act(() => {
      wrapper.dispatchEvent(pointerEvent('pointerup', { ...PLOT_CENTER, pointerType: 'pen' }));
    });
    enter();
    expect(tooltipActive()).toBe(true);
  });

  it('pans once when the pen starts on a tick label that the pan removes', () => {
    const { wrapper, zoom } = renderChart('raf', true);
    pinchOut(wrapper);
    const label = wrapper.querySelector('.recharts-xAxis-tick-labels text');
    assertNotNull(label);
    const start = { clientX: 150, clientY: 220 };

    act(() => {
      label.dispatchEvent(pointerEvent('pointerdown', { ...start, pointerType: 'pen' }));
      label.dispatchEvent(touchEvent('touchstart', [{ ...start, touchType: 'stylus' }]));
    });
    for (const distance of [10, 25]) {
      const at = { ...start, clientX: start.clientX - distance };
      const stylusMove = touchEvent('touchmove', [{ ...at, touchType: 'stylus' }]);
      act(() => {
        window.dispatchEvent(pointerEvent('pointermove', { ...at, pointerType: 'pen' }));
      });
      expect(label.isConnected).toBe(false);
      act(() => {
        label.dispatchEvent(stylusMove);
      });
      expect(stylusMove.defaultPrevented).toBe(true);
    }

    expect(zoom()?.x?.start).toBeCloseTo(0.3);
    expect(zoom()?.x?.end).toBeCloseTo(0.8);
  });

  it('keeps the tooltip of a hovering pen when it taps without moving', () => {
    const { wrapper, tooltipActive } = renderChart('raf', true);
    act(() => {
      fireEvent.mouseOver(wrapper, PLOT_CENTER);
      vi.runOnlyPendingTimers();
    });
    act(() => {
      wrapper.dispatchEvent(pointerEvent('pointerdown', { ...PLOT_CENTER, pointerType: 'pen' }));
      wrapper.dispatchEvent(pointerEvent('pointerup', { ...PLOT_CENTER, pointerType: 'pen' }));
      vi.runOnlyPendingTimers();
    });

    expect(tooltipActive()).toBe(true);
  });

  it('cancels a queued finger tooltip update when a pen pan starts', () => {
    const { wrapper, tooltipActive } = renderChart('raf', true);
    pinchOut(wrapper);
    const finger = { ...PLOT_CENTER, clientX: PLOT_CENTER.clientX - 15 };

    touch(wrapper, 'touchstart', [finger]);
    touch(wrapper, 'touchmove', [PLOT_CENTER]);
    expect(tooltipActive()).toBe(false);
    act(() => {
      wrapper.dispatchEvent(pointerEvent('pointerdown', { ...PLOT_CENTER, pointerType: 'pen' }));
      wrapper.dispatchEvent(pointerEvent('pointermove', { ...finger, pointerType: 'pen' }));
      vi.runOnlyPendingTimers();
    });
    expect(tooltipActive()).toBe(false);

    act(() => {
      wrapper.dispatchEvent(pointerEvent('pointerup', { ...PLOT_CENTER, pointerType: 'pen' }));
    });
    touch(wrapper, 'touchend', []);
    touch(wrapper, 'touchstart', [finger]);
    touch(wrapper, 'touchmove', [PLOT_CENTER]);
    act(() => {
      vi.runOnlyPendingTimers();
    });
    expect(tooltipActive()).toBe(true);
  });
});

describe('the tooltip under a multi-finger touch', () => {
  /** Lets throttled touch moves through. */
  const flush = (): void => {
    act(() => {
      vi.runOnlyPendingTimers();
    });
  };

  it('stays hidden while pinching, and while the last finger of the pinch moves on', () => {
    const { wrapper, tooltipActive } = renderChart();
    const { clientX, clientY } = PLOT_CENTER;
    const left = { clientX: clientX - 50, clientY };
    const right = { clientX: clientX + 50, clientY };

    touch(wrapper, 'touchstart', [left]);
    touch(wrapper, 'touchstart', [left, right]);
    touch(wrapper, 'touchmove', [
      { clientX: clientX - 100, clientY },
      { clientX: clientX + 100, clientY },
    ]);
    flush();
    expect(tooltipActive()).toBe(false);

    touch(wrapper, 'touchend', [{ clientX: clientX - 100, clientY }]);
    touch(wrapper, 'touchmove', [{ clientX: clientX - 80, clientY }]);
    flush();
    expect(tooltipActive()).toBe(false);
  });

  it('shows again for the next touch with one finger', () => {
    const { wrapper, tooltipActive } = renderChart();
    pinchOut(wrapper);

    touch(wrapper, 'touchstart', [PLOT_CENTER]);
    touch(wrapper, 'touchmove', [{ clientX: PLOT_CENTER.clientX + 10, clientY: PLOT_CENTER.clientY }]);
    flush();
    expect(tooltipActive()).toBe(true);
  });

  it('drops a move of the first finger that was still waiting when the second one landed', () => {
    const { wrapper, tooltipActive } = renderChart('raf');
    const { clientX, clientY } = PLOT_CENTER;

    touch(wrapper, 'touchstart', [{ clientX, clientY }]);
    touch(wrapper, 'touchmove', [{ clientX: clientX + 10, clientY }]);
    // the move waits for the next animation frame; the second finger lands first
    touch(wrapper, 'touchstart', [
      { clientX: clientX + 10, clientY },
      { clientX: clientX + 60, clientY },
    ]);
    flush();

    expect(tooltipActive()).toBe(false);
  });

  it('keeps the tooltip where one finger left it when a second finger joins, with a throttle delay', () => {
    const { wrapper, tooltipIndex } = renderChart(50);
    const { clientX, clientY } = PLOT_CENTER;

    // a throttle delay shows the first move at once, and holds later ones back
    touch(wrapper, 'touchstart', [{ clientX: 70, clientY }]);
    touch(wrapper, 'touchmove', [{ clientX: 75, clientY }]);
    const shown = tooltipIndex();
    expect(shown).not.toBeNull();

    touch(wrapper, 'touchstart', [
      { clientX: 75, clientY },
      { clientX: clientX + 60, clientY },
    ]);
    touch(wrapper, 'touchmove', [
      { clientX: clientX + 40, clientY },
      { clientX: clientX + 100, clientY },
    ]);
    flush();

    expect(tooltipIndex()).toBe(shown);
  });
});
