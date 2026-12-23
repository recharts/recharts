import React from 'react';
import { act, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { installTouchGesture, TouchGestureConfig } from '../../../src/chart/zoom/touchGesture';
import { zoomBindingsX } from '../../../src/chart/zoom/zoomBindingPresets';
import { Line, LineChart, Tooltip, XAxis, YAxis } from '../../../src';
import { useAppStateReader } from '../../../src/state/hooks';
import { RechartsRootState } from '../../../src/state/store';
import { selectActiveTooltipIndex } from '../../../src/state/selectors/tooltipSelectors';
import { useZoomGesture } from '../../../src/chart/zoom/useZoomApi';
import { assertNotNull } from '../../helper/assertNotNull';
import { touchEvent } from './zoomGestureTestHelpers';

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

function renderChart(throttleDelay: number | 'raf' = 'raf'): RenderedChart {
  let readState: () => RechartsRootState | undefined = () => undefined;
  const { container } = render(
    <LineChart width={320} height={240} data={data} throttleDelay={throttleDelay}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Line dataKey="value" isAnimationActive={false} />
      <TouchGesture
        onState={read => {
          readState = read;
        }}
      />
    </LineChart>,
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
    tooltipIndex: () => {
      const state = readState();
      return state == null ? null : selectActiveTooltipIndex(state);
    },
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
