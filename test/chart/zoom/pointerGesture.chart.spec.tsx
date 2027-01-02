import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Bar, BarChart, Line, LineChart, Tooltip, XAxis, YAxis, ZoomAndPan } from '../../../src';
import { useAppStateReader } from '../../../src/state/hooks';
import { RechartsRootState } from '../../../src/state/store';
import { useZoomGesture } from '../../../src/chart/zoom/useZoomApi';
import { installPointerGesture, PointerGestureConfig } from '../../../src/chart/zoom/pointerGesture';
import { assertNotNull } from '../../helper/assertNotNull';
import { rechartsTestRender } from '../../helper/createSelectorTestCase';
import { getMockDomRect } from '../../helper/mockGetBoundingClientRect';
import { ZoomViewportProbe } from '../../helper/splitZoomProps';
import { expectTooltipNotVisible, expectTooltipPayload } from '../../component/Tooltip/tooltipTestHelpers';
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
    tooltipIndex: () => readState()?.tooltip.axisInteraction.hover.index ?? null,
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

describe('clicks on a bar with ZoomAndPan (#8863)', () => {
  const bars = [
    { name: 'A', value: 10 },
    { name: 'B', value: 20 },
    { name: 'C', value: 15 },
  ];
  const start = { clientX: 350, clientY: 200 };

  function renderBars(zoomed = true, zoom = <ZoomAndPan />) {
    const onBarClick = vi.fn();
    const onChartClick = vi.fn();
    const { container } = rechartsTestRender(
      <BarChart width={640} height={360} data={bars} onClick={onChartClick}>
        <XAxis dataKey="name" />
        <YAxis />
        <Bar dataKey="value" isAnimationActive={false} onClick={onBarClick} />
        <Tooltip trigger="click" />
        {zoom}
        {zoomed && <ZoomViewportProbe initialViewport={{ x: { start: 0.125, end: 0.875 } }} />}
      </BarChart>,
    );
    const bar = container.querySelectorAll('.recharts-bar-rectangle path')[1];
    const plot = container.querySelector('.recharts-surface');
    assertNotNull(bar);
    assertNotNull(plot);
    return { container, bar, plot, onBarClick, onChartClick };
  }

  // jsdom does not synthesize the click that follows pointerup and mouseup in the browser.
  function pressAndRelease(bar: Element, target: Element, distance: number, shiftKey = false): void {
    const end = { clientX: start.clientX + distance, clientY: start.clientY, shiftKey };
    fireEvent(bar, pointerEvent('pointerdown', { ...start, shiftKey }));
    fireEvent(target, pointerEvent('pointermove', end));
    fireEvent(target, pointerEvent('pointerup', { ...end, buttons: 0 }));
    fireEvent.mouseUp(target, end);
    fireEvent.click(target, { ...end, detail: 1 });
    act(() => {
      vi.runOnlyPendingTimers();
    });
  }

  it.each([
    ['panning', 50, false, true],
    ['panning at full extent', 50, false, false],
    ['Shift-selecting', 10, true, true],
  ] as const)('does not click the bar or chart after %s within the same bar', (_action, distance, shiftKey, zoomed) => {
    const { container, bar, onBarClick, onChartClick } = renderBars(zoomed);
    pressAndRelease(bar, bar, distance, shiftKey);

    expect(bar).toBeInTheDocument();
    expect.soft(onBarClick).not.toHaveBeenCalled();
    expect.soft(onChartClick).not.toHaveBeenCalled();
    expectTooltipNotVisible(container);
  });

  it.each([false, true])('does not click the chart after dragging off the bar (Shift: %s)', shiftKey => {
    const { bar, plot, onChartClick } = renderBars();
    pressAndRelease(bar, plot, 250, shiftKey);

    expect(onChartClick).not.toHaveBeenCalled();
  });

  it('suppresses only the drag click when onSelect disables pointer gestures', () => {
    const selectOnDrag = pointerBindings({ pan: [], select: [{ kind: 'drag' }] });
    const onSelect = vi.fn();

    function OneShotSelection() {
      const [selecting, setSelecting] = React.useState(true);
      return (
        <ZoomAndPan
          pointer={selecting ? selectOnDrag : false}
          onSelect={range => {
            onSelect(range);
            setSelecting(false);
          }}
        />
      );
    }

    const { bar, onBarClick, onChartClick } = renderBars(false, <OneShotSelection />);
    pressAndRelease(bar, bar, 50);

    expect(onSelect).toHaveBeenCalledOnce();
    expect.soft(onBarClick).not.toHaveBeenCalled();
    expect.soft(onChartClick).not.toHaveBeenCalled();

    pressAndRelease(bar, bar, 0);
    expect(onBarClick).toHaveBeenCalledOnce();
    expect(onChartClick).toHaveBeenCalledOnce();
  });

  it('suppresses only the drag click when a second pointer gesture loses the drag', () => {
    const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { bar, onBarClick, onChartClick } = renderBars(
      true,
      <>
        <ZoomAndPan />
        <ZoomAndPan />
      </>,
    );
    pressAndRelease(bar, bar, 50);

    expect(consoleWarn).toHaveBeenCalledOnce();
    expect(consoleWarn.mock.calls[0]?.[0]).toContain('pointer.pan');
    consoleWarn.mockRestore();
    expect.soft(onBarClick).not.toHaveBeenCalled();
    expect.soft(onChartClick).not.toHaveBeenCalled();

    pressAndRelease(bar, bar, 0);
    expect(onBarClick).toHaveBeenCalledOnce();
    expect(onChartClick).toHaveBeenCalledOnce();
  });

  it.each([0, 3])('clicks the bar and chart and opens the tooltip after %i px of movement', distance => {
    const { container, bar, onBarClick, onChartClick } = renderBars();
    pressAndRelease(bar, bar, distance);

    expect(onBarClick).toHaveBeenCalledOnce();
    expect(onChartClick).toHaveBeenCalledOnce();
    expectTooltipPayload(container, 'B', ['value : 20']);
  });

  it('accepts the next click immediately after a release outside the chart', () => {
    const { bar, onBarClick, onChartClick } = renderBars();
    fireEvent(bar, pointerEvent('pointerdown', start));
    fireEvent(document.body, pointerEvent('pointermove', { clientX: 700, clientY: 200 }));
    fireEvent(document.body, pointerEvent('pointerup', { clientX: 700, clientY: 200, buttons: 0 }));
    pressAndRelease(bar, bar, 0);

    expect(onBarClick).toHaveBeenCalledOnce();
    expect(onChartClick).toHaveBeenCalledOnce();
  });
});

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

describe('panning with the mouse in a chart scaled with CSS', () => {
  it('moves the view by the distance the pointer moved', () => {
    const { wrapper, zoom } = renderChart();
    // `transform: scale(2)`: the wrapper keeps its 320x240 layout size but covers twice that on screen.
    vi.spyOn(wrapper, 'getBoundingClientRect').mockReturnValue(getMockDomRect({ width: 640, height: 480 }));
    Object.defineProperty(wrapper, 'offsetWidth', { configurable: true, value: 320 });
    Object.defineProperty(wrapper, 'offsetHeight', { configurable: true, value: 240 });

    act(() => {
      wrapper.dispatchEvent(pointerEvent('pointerdown', { clientX: 200, clientY: 200 }));
    });
    // 50px on screen is 25px of the 250px plot: a tenth of the visible half of the data.
    moveMouse(wrapper, 250, 200);

    expect(zoom()?.x.start).toBeCloseTo(0.2);
    expect(zoom()?.x.end).toBeCloseTo(0.7);
  });
});
