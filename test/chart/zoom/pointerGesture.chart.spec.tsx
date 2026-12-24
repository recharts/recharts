import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Line, LineChart, Tooltip, XAxis, YAxis } from '../../../src';
import { useAppStateReader } from '../../../src/state/hooks';
import { RechartsRootState } from '../../../src/state/store';
import { selectActiveTooltipIndex } from '../../../src/state/selectors/tooltipSelectors';
import { useZoomGesture } from '../../../src/chart/zoom/useZoomApi';
import { installPointerGesture, PointerGestureConfig } from '../../../src/chart/zoom/pointerGesture';
import { assertNotNull } from '../../helper/assertNotNull';
import { ZoomViewportProbe } from '../../helper/splitZoomProps';
import { pointerEvent, pointerBindings } from './zoomGestureTestHelpers';

const data = Array.from({ length: 10 }, (_, i) => ({ name: `#${i}`, value: i * 10 }));

const pan: PointerGestureConfig = {
  maxZoom: 25,
  regions: ['plot'],
  bindings: pointerBindings({ pan: [{ kind: 'drag', axis: 'x' }], select: [], reset: [] }),
};

function PointerGesture({ onState }: { onState: (read: () => RechartsRootState | undefined) => void }): null {
  useZoomGesture(installPointerGesture, pan, { xAxisId: 0, yAxisId: 0 });
  onState(useAppStateReader());
  return null;
}

type RenderedChart = {
  wrapper: HTMLElement;
  zoom: () => RechartsRootState['zoom']['viewport'] | undefined;
  /** The data index that the tooltip shows. */
  tooltipIndex: () => string | null;
};

/*
 * jsdom lays nothing out, so client coordinates are chart-wrapper pixels. With a 60px YAxis, a 30px
 * XAxis and the default 5px margin, the 320x240 chart has a 250x200 plot area from (65, 5).
 */
function renderChart(): RenderedChart {
  let readState: () => RechartsRootState | undefined = () => undefined;
  const { container } = render(
    <LineChart width={320} height={240} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Line dataKey="value" isAnimationActive={false} />
      <ZoomViewportProbe initialViewport={{ x: { start: 0.25, end: 0.75 } }} />
      <PointerGesture
        onState={read => {
          readState = read;
        }}
      />
    </LineChart>,
  );
  const wrapper = container.querySelector<HTMLElement>('.recharts-wrapper');
  assertNotNull(wrapper);
  return {
    wrapper,
    zoom: () => readState()?.zoom.viewport,
    tooltipIndex: () => {
      const state = readState();
      return state == null ? null : selectActiveTooltipIndex(state);
    },
  };
}

/** Moves the mouse as a browser does: a pointermove, then a mousemove on the element under it. */
function moveMouse(wrapper: HTMLElement, clientX: number, clientY: number): void {
  act(() => {
    window.dispatchEvent(pointerEvent('pointermove', { clientX, clientY }));
    fireEvent.mouseMove(wrapper, { clientX, clientY });
    vi.runOnlyPendingTimers();
  });
}

describe('the tooltip while panning with the mouse', () => {
  it('stays on the data point it showed when the pan started', () => {
    const { wrapper, zoom, tooltipIndex } = renderChart();
    act(() => {
      fireEvent.mouseMove(wrapper, { clientX: 100, clientY: 105 });
      vi.runOnlyPendingTimers();
    });
    const shown = tooltipIndex();
    expect(shown).not.toBeNull();

    act(() => {
      wrapper.dispatchEvent(pointerEvent('pointerdown', { clientX: 100, clientY: 105 }));
    });
    // Further than the view can pan, so the pointer ends up over another data point.
    moveMouse(wrapper, 200, 60);
    moveMouse(wrapper, 300, 20);

    expect(zoom()?.x).toEqual({ start: 0, end: 0.5 });
    expect(tooltipIndex()).toBe(shown);
  });

  it('follows the mouse again after the pan', () => {
    const { wrapper, tooltipIndex } = renderChart();
    act(() => {
      wrapper.dispatchEvent(pointerEvent('pointerdown', { clientX: 100, clientY: 105 }));
    });
    moveMouse(wrapper, 300, 105);
    act(() => {
      window.dispatchEvent(pointerEvent('pointerup', { clientX: 300, clientY: 105, buttons: 0 }));
    });
    const panned = tooltipIndex();

    moveMouse(wrapper, 70, 105);

    expect(tooltipIndex()).not.toBeNull();
    expect(tooltipIndex()).not.toBe(panned);
  });
});
