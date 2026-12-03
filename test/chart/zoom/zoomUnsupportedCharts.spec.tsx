import React, { ReactNode } from 'react';
import { act, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  Funnel,
  FunnelChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  Sankey,
  SunburstChart,
  Treemap,
  useZoom,
  useZoomState,
  ZoomAndPan,
} from '../../../src';
import { useAppStateReader } from '../../../src/state/hooks';
import { RechartsRootState } from '../../../src/state/store';
import { FULL_VIEWPORT } from '../../../src/util/zoom/viewport';
import { assertNotNull } from '../../helper/assertNotNull';
import { ZoomChartProps } from '../../helper/splitZoomProps';
import { keyboardEvent, pointerEvent, touchEvent, wheelEvent } from './zoomGestureTestHelpers';

const data = [
  { name: 'A', value: 30 },
  { name: 'B', value: 20 },
  { name: 'C', value: 10 },
];

const sankeyData = {
  nodes: [{ name: 'A' }, { name: 'B' }, { name: 'C' }],
  links: [
    { source: 0, target: 1, value: 10 },
    { source: 0, target: 2, value: 5 },
  ],
};

const sunburstData = {
  name: 'root',
  children: [
    { name: 'A', value: 30 },
    { name: 'B', value: 20 },
  ],
};

const size = { width: 400, height: 400 };

const unsupportedCharts: ReadonlyArray<[string, (children: ReactNode) => ReactNode]> = [
  [
    'PieChart',
    children => (
      <PieChart {...size}>
        <Pie data={data} dataKey="value" isAnimationActive={false} />
        {children}
      </PieChart>
    ),
  ],
  [
    'RadarChart',
    children => (
      <RadarChart {...size} data={data}>
        <Radar dataKey="value" isAnimationActive={false} />
        {children}
      </RadarChart>
    ),
  ],
  [
    'RadialBarChart',
    children => (
      <RadialBarChart {...size} data={data}>
        <RadialBar dataKey="value" isAnimationActive={false} />
        {children}
      </RadialBarChart>
    ),
  ],
  [
    'FunnelChart',
    children => (
      <FunnelChart {...size}>
        <Funnel data={data} dataKey="value" isAnimationActive={false} />
        {children}
      </FunnelChart>
    ),
  ],
  [
    'Sankey',
    children => (
      <Sankey {...size} data={sankeyData}>
        {children}
      </Sankey>
    ),
  ],
  [
    'SunburstChart',
    children => (
      <SunburstChart {...size} data={sunburstData}>
        {children}
      </SunburstChart>
    ),
  ],
  [
    'Treemap',
    children => (
      <Treemap {...size} data={data} dataKey="value" isAnimationActive={false}>
        {children}
      </Treemap>
    ),
  ],
];

function StateReader({ onState }: { onState: (read: () => RechartsRootState | undefined) => void }): null {
  onState(useAppStateReader());
  return null;
}

function renderChart(chart: (children: ReactNode) => ReactNode, children: ReactNode) {
  let readState: () => RechartsRootState | undefined = () => undefined;
  const { container } = render(
    <>
      {chart(
        <>
          {children}
          <StateReader
            onState={read => {
              readState = read;
            }}
          />
        </>,
      )}
    </>,
  );
  const wrapper = container.querySelector<HTMLElement>('.recharts-wrapper');
  assertNotNull(wrapper);
  const surface = wrapper.querySelector('svg');
  assertNotNull(surface);
  return { wrapper, surface, zoom: () => readState()?.zoom };
}

function dispatch<E extends Event>(target: EventTarget, event: E): E {
  act(() => {
    target.dispatchEvent(event);
  });
  return event;
}

const unzoomed = { x: FULL_VIEWPORT, y: FULL_VIEWPORT };

describe('zoom on charts without cartesian x/y axes', () => {
  describe.each(unsupportedCharts)('%s', (_name, chart) => {
    it('leaves wheel, keyboard, drag and touch input to the page', () => {
      const { wrapper, zoom } = renderChart(chart, <ZoomAndPan />);
      const point = { clientX: 200, clientY: 200 };

      const wheel = dispatch(wrapper, wheelEvent({ ...point, deltaY: -100 }));
      const key = dispatch(wrapper, keyboardEvent({ key: '+' }));
      dispatch(wrapper, pointerEvent('pointerdown', { ...point, shiftKey: true }));
      dispatch(window, pointerEvent('pointermove', { clientX: 300, clientY: 300, shiftKey: true }));
      const selection = wrapper.querySelector('.recharts-zoom-selection');
      dispatch(window, pointerEvent('pointerup', { clientX: 300, clientY: 300, shiftKey: true }));
      dispatch(
        wrapper,
        touchEvent('touchstart', [
          { clientX: 150, clientY: 200 },
          { clientX: 250, clientY: 200 },
        ]),
      );
      const pinch = dispatch(
        wrapper,
        touchEvent('touchmove', [
          { clientX: 100, clientY: 200 },
          { clientX: 300, clientY: 200 },
        ]),
      );

      expect(wheel.defaultPrevented).toBe(false);
      expect(key.defaultPrevented).toBe(false);
      expect(pinch.defaultPrevented).toBe(false);
      expect(selection).toBeNull();
      expect(zoom()).toEqual(unzoomed);
    });

    it('does not advertise keyboard shortcuts or restrict touch scrolling', () => {
      const { wrapper, surface } = renderChart(chart, <ZoomAndPan />);

      expect(surface).not.toHaveAttribute('aria-keyshortcuts');
      expect(wrapper.style.touchAction).toBe('');
    });

    it('ignores viewport changes from useZoom and useZoomState', () => {
      let api: ReturnType<typeof useZoom> | undefined, setWindows: ReturnType<typeof useZoomState>[1] | undefined;
      function Controls(): null {
        api = useZoom();
        [, setWindows] = useZoomState();
        return null;
      }
      const { zoom } = renderChart(chart, <Controls />);

      act(() => {
        api?.zoomIn(2);
        api?.setViewport({ x: { start: 0.2, end: 0.6 } });
        setWindows?.({ y: { start: 0.2, end: 0.6 } });
      });

      expect(zoom()).toEqual(unzoomed);
      expect(api?.isZoomed).toBe(false);
    });
  });

  // FunnelChart shares its props with the cartesian charts, so it accepts the zoom props too.
  it.each<[string, ZoomChartProps]>([
    ['a controlled viewport', { zoomViewport: { x: { start: 0.2, end: 0.6 } } }],
    ['defaultZoomViewport', { defaultZoomViewport: { x: { start: 0.2, end: 0.6 } } }],
    ['minZoom above 1', { zoomLimits: { minZoom: 2 } }],
  ])('keeps FunnelChart un-zoomed with %s', (_case, chartProps) => {
    const onZoomViewportChange = vi.fn();
    const { zoom } = renderChart(
      children => (
        <FunnelChart {...size} {...chartProps} onZoomViewportChange={onZoomViewportChange}>
          <Funnel data={data} dataKey="value" isAnimationActive={false} />
          {children}
        </FunnelChart>
      ),
      <ZoomAndPan />,
    );

    expect(zoom()).toEqual(unzoomed);
    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('still zooms a cartesian chart without visible axes', () => {
    const { wrapper, zoom } = renderChart(
      children => (
        <LineChart {...size} data={data}>
          <Line dataKey="value" isAnimationActive={false} />
          {children}
        </LineChart>
      ),
      <ZoomAndPan />,
    );

    const wheel = dispatch(wrapper, wheelEvent({ clientX: 200, clientY: 200, deltaY: -100 }));

    expect(wheel.defaultPrevented).toBe(true);
    expect(zoom()).not.toEqual(unzoomed);
  });
});
