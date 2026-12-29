import React, { useCallback } from 'react';
import { act, render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  defaultZoomWheelBindings,
  installWheelGesture,
  WheelGestureConfig,
} from '../../../src/chart/zoom/wheelGesture';
import { Brush, Line, LineChart, Tooltip, XAxis, YAxis } from '../../../src';
import { ChartElementContext, createChartElementHost } from '../../../src/context/chartElementContext';
import { TooltipPortalContext } from '../../../src/context/tooltipPortalContext';
import { useAppDispatch, useAppStateReader } from '../../../src/state/hooks';
import { RechartsRootState } from '../../../src/state/store';
import { setAxisViewport, ZoomAxis } from '../../../src/state/zoomSlice';
import { mouseLeaveChart } from '../../../src/state/tooltipSlice';
import { selectActiveTooltipIndex } from '../../../src/state/selectors/tooltipSelectors';
import {
  useZoomApi,
  useZoomGesture,
  useZoomGestureRegistration,
  ZoomAxisIds,
} from '../../../src/chart/zoom/useZoomApi';
import { defaultZoomKeyboardBindings } from '../../../src/chart/zoom/keyboardGesture';
import type { ZoomKeyboardGestureSettings } from '../../../src/chart/zoom/zoomGestureSettings';
import { SelectionRect, ZoomGestureApi } from '../../../src/chart/zoom/ZoomGestureApi';
import { assertNotNull } from '../../helper/assertNotNull';
import { getMockDomRect } from '../../helper/mockGetBoundingClientRect';

const data = [
  { name: 'A', value: 10 },
  { name: 'B', value: 20 },
  { name: 'C', value: 30 },
  { name: 'D', value: 40 },
];

const noopSelection = (_rect: SelectionRect | null): void => {};

type Captured = {
  apis: Array<ZoomGestureApi | null>;
  readState: () => RechartsRootState | undefined;
  dispatch: ReturnType<typeof useAppDispatch>;
  /** The `maxZoom` the api zooms to, read at call time like a gesture's config. */
  maxZoom: number;
};

const defaultAxisIds: ZoomAxisIds = { xAxisId: 0, yAxisId: 0 };

function Probe({ captured, axisIds = defaultAxisIds }: { captured: Captured; axisIds?: ZoomAxisIds }): null {
  const getMaxZoom = useCallback(() => captured.maxZoom, [captured]);
  captured.apis.push(useZoomApi(noopSelection, getMaxZoom, axisIds));
  captured.readState = useAppStateReader();
  captured.dispatch = useAppDispatch();
  return null;
}

function WheelGesture({ axis }: { axis: ZoomAxis }): null {
  const config: WheelGestureConfig = {
    maxZoom: 25,
    regions: ['plot'],
    bindings: { ...defaultZoomWheelBindings, zoom: [{ axis }] },
    zoomFactor: 2,
    panStep: 0.001,
  };
  useZoomGesture(installWheelGesture, config, defaultAxisIds);
  return null;
}

function Chart({
  captured,
  reversed = false,
  children,
}: {
  captured: Captured;
  reversed?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <LineChart width={320} height={240} data={data}>
      <XAxis dataKey="name" reversed={reversed} />
      <YAxis />
      <Line dataKey="value" isAnimationActive={false} />
      <Probe captured={captured} />
      {children}
    </LineChart>
  );
}

describe('useZoomApi', () => {
  let captured: Captured;

  const api = (): ZoomGestureApi => {
    const latest = captured.apis[captured.apis.length - 1];
    assertNotNull(latest);
    return latest;
  };
  const zoom = () => captured.readState()?.zoom.viewport;
  const plot = () => {
    const offset = api().getOffset();
    assertNotNull(offset);
    return offset;
  };

  beforeEach(() => {
    captured = { apis: [], readState: () => undefined, dispatch: a => a, maxZoom: 25 };
  });

  it('keeps the same api object while the chart zooms', () => {
    render(<Chart captured={captured} />);
    const first = api();
    act(() => first.zoomBy('x', 2, 0.5));

    expect(zoom()?.x).toEqual({ start: 0.25, end: 0.75 });
    expect(new Set(captured.apis.filter(Boolean)).size).toBe(1);
  });

  it('sees its own previous change within the same event', () => {
    render(<Chart captured={captured} />);
    act(() => {
      api().zoomBy('x', 2, 0.5);
      api().panBy('x', 0.5);
    });

    expect(zoom()?.x).toEqual({ start: 0.5, end: 1 });
  });

  it('clamps zooming to the default limits', () => {
    render(<Chart captured={captured} />);
    act(() => api().zoomBy('x', 1000, 0));

    expect(zoom()?.x.end).toBeCloseTo(1 / 25);
  });

  it('clamps zooming to the maxZoom it reads when the gesture zooms', () => {
    render(<Chart captured={captured} />);
    captured.maxZoom = 2;
    act(() => api().zoomBy('x', 10, 0));

    expect(zoom()?.x).toEqual({ start: 0, end: 0.5 });
  });

  describe('reports whether the viewport changed', () => {
    it('is false when zooming out of the full data, and true when zooming in', () => {
      render(<Chart captured={captured} />);
      act(() => {
        expect(api().zoomBy('x', 0.5, 0.3)).toBe(false);
        expect(api().zoomBy('x', 2, 0.3)).toBe(true);
      });
    });

    it('is false at the deepest zoom', () => {
      render(<Chart captured={captured} />);
      act(() => {
        api().zoomBy('x', 1000, 0.3);
        expect(api().zoomBy('x', 1.15, 0.3)).toBe(false);
      });
    });

    it('is false when panning past an edge', () => {
      render(<Chart captured={captured} />);
      act(() => {
        expect(api().panBy('x', 0.1)).toBe(false);
        api().zoomBy('x', 2, 0);
        expect(api().panBy('x', -0.1)).toBe(false);
        expect(api().panBy('x', 0.1)).toBe(true);
      });
    });

    it('is false for a change too small for the store to keep', () => {
      render(<Chart captured={captured} />);
      act(() => {
        api().setAxisViewport('x', { start: 0.5, end: 0.5001 });
        expect(api().panBy('x', 0.001)).toBe(false);
      });
      expect(zoom()?.x.start).toBe(0.5);
    });
  });

  describe('panBy works in screen directions', () => {
    it('moves a normal x axis toward its end for a positive delta', () => {
      render(<Chart captured={captured} />);
      act(() => {
        captured.dispatch(setAxisViewport({ dimension: 'x', viewport: { start: 0.25, end: 0.5 } }));
      });
      act(() => api().panBy('x', 1));

      expect(zoom()?.x).toEqual({ start: 0.5, end: 0.75 });
    });

    it('moves a reversed x axis toward its start for a positive delta', () => {
      render(<Chart captured={captured} reversed />);
      act(() => {
        captured.dispatch(setAxisViewport({ dimension: 'x', viewport: { start: 0.25, end: 0.5 } }));
      });
      act(() => api().panBy('x', 1));

      expect(zoom()?.x).toEqual({ start: 0, end: 0.25 });
    });

    it('follows the direction of the x axis it is given, not of the other x axes', () => {
      const renderWith = (xAxisId: string) =>
        render(
          <LineChart width={320} height={240} data={data}>
            <XAxis xAxisId="normal" dataKey="name" />
            <XAxis xAxisId="reversed" dataKey="name" reversed />
            <YAxis />
            <Line xAxisId="normal" dataKey="value" isAnimationActive={false} />
            <Probe captured={captured} axisIds={{ xAxisId, yAxisId: 0 }} />
          </LineChart>,
        );
      const panFromQuarter = () => {
        act(() => {
          captured.dispatch(setAxisViewport({ dimension: 'x', viewport: { start: 0.25, end: 0.5 } }));
        });
        act(() => api().panBy('x', 1));
        return zoom()?.x;
      };

      const reversed = renderWith('reversed');
      expect(panFromQuarter()).toEqual({ start: 0, end: 0.25 });
      reversed.unmount();

      renderWith('normal');
      expect(panFromQuarter()).toEqual({ start: 0.5, end: 0.75 });
    });

    it('moves a value y axis toward lower values (the screen bottom) for a positive delta', () => {
      render(<Chart captured={captured} />);
      act(() => {
        captured.dispatch(setAxisViewport({ dimension: 'y', viewport: { start: 0.5, end: 0.75 } }));
      });
      act(() => api().panBy('y', 1));

      expect(zoom()?.y).toEqual({ start: 0.25, end: 0.5 });
    });
  });

  describe('plotFractions', () => {
    it('measures x from the left and y from the bottom of the plot', () => {
      render(<Chart captured={captured} />);
      const { left, top, width, height } = plot();

      expect(api().plotFractions(left + width / 4, top)).toEqual({ x: 0.25, y: 1 });
      expect(api().plotFractions(left, top + height)).toEqual({ x: 0, y: 0 });
    });

    it('measures a reversed x axis from the right', () => {
      render(<Chart captured={captured} reversed />);
      const { left, top, width } = plot();

      expect(api().plotFractions(left + width / 4, top)?.x).toBe(0.75);
    });
  });

  describe('pointerRegion', () => {
    it('tells the plot from the outside', () => {
      const { container } = render(<Chart captured={captured} />);
      const { left, top, width, height } = plot();
      const surface = container.querySelector('.recharts-surface');

      expect(api().pointerRegion(left + width / 2, top + height / 2, surface)).toBe('plot');
      expect(api().pointerRegion(-10, -10, surface)).toBe('outside');
    });

    it('recognizes the axis bands from the event target', () => {
      const { container } = render(<Chart captured={captured} />);

      expect(api().pointerRegion(0, 0, container.querySelector('.recharts-xAxis line'))).toBe('xAxis');
      expect(api().pointerRegion(0, 0, container.querySelector('.recharts-yAxis line'))).toBe('yAxis');
    });

    /*
     * The tick labels are rendered in their own z-index layer, outside the axis group, so a pointer
     * over them has no axis ancestor. The bands have to be measured instead.
     */
    it('recognizes the axis bands from the pointer position', () => {
      const { container } = render(<Chart captured={captured} />);
      const { left, top, width, height } = plot();
      const surface = container.querySelector('.recharts-surface');
      const xTickLabels = container.querySelector('.recharts-xAxis-tick-labels');
      const yTickLabels = container.querySelector('.recharts-yAxis-tick-labels');

      expect(api().pointerRegion(left + width / 2, top + height + 10, xTickLabels)).toBe('xAxis');
      expect(api().pointerRegion(left + width / 2, top + height + 10, surface)).toBe('xAxis');
      expect(api().pointerRegion(left - 10, top + height / 2, yTickLabels)).toBe('yAxis');
      expect(api().pointerRegion(left - 10, top + height / 2, surface)).toBe('yAxis');
    });

    it('keeps the margins around the axis bands outside', () => {
      const { container } = render(<Chart captured={captured} />);
      const { left, top, width, height } = plot();
      const surface = container.querySelector('.recharts-surface');

      // 30px x axis plus the default 5px margin: 40px below the plot is past both.
      expect(api().pointerRegion(left + width / 2, top + height + 40, surface)).toBe('outside');
      // 60px y axis plus the default 5px margin.
      expect(api().pointerRegion(left - 70, top + height / 2, surface)).toBe('outside');
    });
  });

  describe('in a chart scaled with CSS', () => {
    // The wrapper's position on screen, and its CSS `transform: scale(2)`.
    const screenLeft = 100;
    const screenTop = 50;
    const scale = 2;
    const renderScaled = (): HTMLElement => {
      const { container } = render(<Chart captured={captured} />);
      const wrapper = container.querySelector<HTMLElement>('.recharts-wrapper');
      assertNotNull(wrapper);
      // The wrapper keeps its 320x240 layout size but covers twice that on screen.
      vi.spyOn(wrapper, 'getBoundingClientRect').mockReturnValue(
        getMockDomRect({ left: screenLeft, top: screenTop, width: 320 * scale, height: 240 * scale }),
      );
      Object.defineProperty(wrapper, 'offsetWidth', { configurable: true, value: 320 });
      Object.defineProperty(wrapper, 'offsetHeight', { configurable: true, value: 240 });
      return container;
    };
    const clientX = (chartX: number): number => screenLeft + chartX * scale;
    const clientY = (chartY: number): number => screenTop + chartY * scale;

    it('maps client coordinates to chart pixels', () => {
      renderScaled();

      expect(api().chartPixels(clientX(20), clientY(30))).toEqual({ x: 20, y: 30 });
    });

    it('maps client coordinates to plot fractions', () => {
      renderScaled();
      const { left, top, width, height } = plot();

      expect(api().plotFractions(clientX(left + width / 4), clientY(top))).toEqual({ x: 0.25, y: 1 });
      expect(api().plotFractions(clientX(left), clientY(top + height))).toEqual({ x: 0, y: 0 });
    });

    it('maps client coordinates to plot pixels', () => {
      renderScaled();
      const { left, top } = plot();

      expect(api().plotPixels(clientX(left + 10), clientY(top + 20))).toEqual({ x: left + 10, y: top + 20 });
    });

    it('tells the plot, the axis bands and the outside apart', () => {
      const container = renderScaled();
      const { left, top, width, height } = plot();
      const surface = container.querySelector('.recharts-surface');

      expect(api().pointerRegion(clientX(left + width / 2), clientY(top + height / 2), surface)).toBe('plot');
      expect(api().pointerRegion(clientX(left + width / 2), clientY(top + height + 10), surface)).toBe('xAxis');
      expect(api().pointerRegion(clientX(left - 10), clientY(top + height / 2), surface)).toBe('yAxis');
      expect(api().pointerRegion(clientX(left + width / 2), clientY(top + height + 40), surface)).toBe('outside');
    });
  });

  describe('refreshPointer without a position', () => {
    const tooltipActive = () => captured.readState()?.tooltip.axisInteraction.hover.active ?? false;
    const refresh = (...position: [] | [number, number]): void => {
      act(() => {
        api().refreshPointer(...position);
        vi.runOnlyPendingTimers();
      });
    };

    it('keeps an active tooltip active', () => {
      render(
        <Chart captured={captured}>
          <Tooltip />
        </Chart>,
      );
      refresh(150, 100);
      expect(tooltipActive()).toBe(true);

      refresh();
      expect(tooltipActive()).toBe(true);
    });

    it('does not show a tooltip that the pointer left, where it was last', () => {
      render(
        <Chart captured={captured}>
          <Tooltip />
        </Chart>,
      );
      refresh(150, 100);
      act(() => {
        captured.dispatch(mouseLeaveChart());
      });
      expect(tooltipActive()).toBe(false);

      refresh();
      expect(tooltipActive()).toBe(false);
    });

    it('keeps the tooltip on its data point in a chart scaled with CSS', () => {
      const { container } = render(
        <Chart captured={captured}>
          <Tooltip />
        </Chart>,
      );
      const wrapper = container.querySelector<HTMLElement>('.recharts-wrapper');
      assertNotNull(wrapper);
      // `transform: scale(2)`: the wrapper keeps its 320x240 layout size but covers twice that on screen.
      vi.spyOn(wrapper, 'getBoundingClientRect').mockReturnValue(getMockDomRect({ width: 640, height: 480 }));
      Object.defineProperty(wrapper, 'offsetWidth', { configurable: true, value: 320 });
      Object.defineProperty(wrapper, 'offsetHeight', { configurable: true, value: 240 });
      const tooltipIndex = () => {
        const state = captured.readState();
        return state == null ? undefined : selectActiveTooltipIndex(state);
      };

      // The last point, at x = 315 in the chart, is at x = 630 on screen.
      refresh(630, 200);
      expect(tooltipIndex()).toBe('3');

      refresh();
      expect(tooltipIndex()).toBe('3');
    });
  });

  it('turns a selection into a viewport without applying it', () => {
    render(<Chart captured={captured} />);

    expect(api().selectionToViewport('x', 0.6, 0.2)).toEqual({ start: 0.2, end: 0.6 });
    expect(zoom()?.x).toEqual({ start: 0, end: 1 });
  });

  it('resets only the given dimensions', () => {
    render(<Chart captured={captured} />);
    act(() => {
      api().zoomBy('x', 2, 0.5);
      api().zoomBy('y', 2, 0.5);
    });
    act(() => api().reset('x'));

    expect(zoom()?.x).toEqual({ start: 0, end: 1 });
    expect(zoom()?.y).toEqual({ start: 0.25, end: 0.75 });
  });
});

describe('useZoomGesture', () => {
  let captured: Captured;

  beforeEach(() => {
    captured = { apis: [], readState: () => undefined, dispatch: a => a, maxZoom: 25 };
  });

  const wheelOverPlot = (container: HTMLElement) => {
    const offset = captured.apis[captured.apis.length - 1]?.getOffset();
    assertNotNull(offset);
    const surface = container.querySelector('.recharts-surface');
    assertNotNull(surface);
    act(() => {
      surface.dispatchEvent(
        new WheelEvent('wheel', {
          bubbles: true,
          cancelable: true,
          deltaY: -100,
          clientX: offset.left + offset.width / 2,
          clientY: offset.top + offset.height / 2,
        }),
      );
    });
  };

  it('installs the gesture on the chart', () => {
    const { container } = render(
      <Chart captured={captured}>
        <WheelGesture axis="x" />
      </Chart>,
    );
    wheelOverPlot(container);

    expect(captured.readState()?.zoom.viewport.x).toEqual({ start: 0.25, end: 0.75 });
    expect(captured.readState()?.zoom.viewport.y).toEqual({ start: 0, end: 1 });
  });

  it('installs the gesture on the chart when the tooltip portal is elsewhere', () => {
    const tooltipPortal = document.createElement('div');
    const { container } = render(
      <Chart captured={captured}>
        <TooltipPortalContext.Provider value={tooltipPortal}>
          <WheelGesture axis="x" />
        </TooltipPortalContext.Provider>
      </Chart>,
    );
    wheelOverPlot(container);

    expect(captured.readState()?.zoom.viewport.x).toEqual({ start: 0.25, end: 0.75 });
  });

  it('reattaches when the chart element changes without re-rendering the gesture component', () => {
    const host = createChartElementHost();
    const firstElement = document.createElement('div');
    const secondElement = document.createElement('div');
    const attached: HTMLElement[] = [];
    const cleanedUp: HTMLElement[] = [];
    const installer = vi.fn((gestureApi: ZoomGestureApi) => {
      attached.push(gestureApi.element);
      return () => {
        cleanedUp.push(gestureApi.element);
      };
    });
    let renders = 0;

    function CountingGesture(): null {
      renders += 1;
      useZoomGesture(installer, { maxZoom: 25 }, defaultAxisIds);
      return null;
    }

    host.setElement(firstElement);
    const { unmount } = render(
      <ChartElementContext.Provider value={host}>
        <CountingGesture />
      </ChartElementContext.Provider>,
    );

    expect(renders).toBe(1);
    expect(attached).toEqual([firstElement]);
    expect(cleanedUp).toEqual([]);

    host.setElement(secondElement);
    expect(renders).toBe(1);
    expect(attached).toEqual([firstElement, secondElement]);
    expect(cleanedUp).toEqual([firstElement]);

    unmount();
    expect(cleanedUp).toEqual([firstElement, secondElement]);
  });

  it('uses the latest config without re-installing', () => {
    const { container, rerender } = render(
      <Chart captured={captured}>
        <WheelGesture axis="x" />
      </Chart>,
    );
    rerender(
      <Chart captured={captured}>
        <WheelGesture axis="y" />
      </Chart>,
    );
    wheelOverPlot(container);

    expect(captured.readState()?.zoom.viewport.x).toEqual({ start: 0, end: 1 });
    expect(captured.readState()?.zoom.viewport.y).toEqual({ start: 0.25, end: 0.75 });
  });

  it('removes the gesture on unmount', () => {
    const { container, rerender } = render(
      <Chart captured={captured}>
        <WheelGesture axis="x" />
      </Chart>,
    );
    rerender(<Chart captured={captured} />);
    wheelOverPlot(container);

    expect(captured.readState()?.zoom.viewport.x).toEqual({ start: 0, end: 1 });
  });
});

describe('useZoomGestureRegistration', () => {
  let captured: Captured;

  beforeEach(() => {
    captured = { apis: [], readState: () => undefined, dispatch: a => a, maxZoom: 25 };
  });

  const keyboard: ZoomKeyboardGestureSettings = {
    maxZoom: 25,
    zoomFactor: 1.15,
    panStep: 0.1,
    ariaKeyShortcuts: '',
    bindings: defaultZoomKeyboardBindings,
  };

  function KeyboardRegistration() {
    useZoomGestureRegistration('keyboard', keyboard);
    return null;
  }

  it('registers the gesture while mounted', () => {
    const { rerender } = render(
      <Chart captured={captured}>
        <KeyboardRegistration />
      </Chart>,
    );

    expect(Object.values(captured.readState()?.zoom.gestures ?? {})).toEqual([
      expect.objectContaining({ kind: 'keyboard', settings: keyboard }),
    ]);

    rerender(<Chart captured={captured} />);

    expect(captured.readState()?.zoom.gestures).toEqual({});
  });

  it('registers nothing from the Brush panorama', () => {
    render(
      <Chart captured={captured}>
        <Brush>
          <LineChart>
            <Line dataKey="value" isAnimationActive={false} />
            <KeyboardRegistration />
          </LineChart>
        </Brush>
      </Chart>,
    );

    expect(captured.readState()?.zoom.gestures).toEqual({});
  });
});
