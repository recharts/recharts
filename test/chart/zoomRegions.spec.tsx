import * as React from 'react';
import { act, render, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { isEqual } from 'es-toolkit';
import {
  defaultZoomPointerBindings,
  defaultZoomTouchBindings,
  defaultZoomWheelBindings,
  Line,
  LineChart,
  XAxis,
  YAxis,
  ZoomAndPan,
  zoomBindingsX,
  ZoomPointer,
  ZoomWheel,
} from '../../src';
import type { ZoomAndPanProps, ChartRegion } from '../../src';
import { assertNotNull } from '../helper/assertNotNull';
import { splitZoomProps, ZoomTestProps, ZoomViewportProbe } from '../helper/splitZoomProps';

/** Every region but `'brush'`, which `zoomBrushRegion.spec.tsx` tests. */
type AreaRegion = Exclude<ChartRegion, 'brush'>;

const data = Array.from({ length: 20 }, (_, i) => ({ name: `#${i}`, uv: 1000 + i * 50 }));

function renderChart(zoom: ZoomTestProps & ZoomAndPanProps) {
  const { gestureProps, viewportProbe } = splitZoomProps(zoom);
  const utils = render(
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line type="monotone" dataKey="uv" isAnimationActive={false} />
      {viewportProbe}
      <ZoomAndPan {...gestureProps} />
    </LineChart>,
  );
  const wrapper = utils.container.querySelector<HTMLElement>('.recharts-wrapper');
  assertNotNull(wrapper);
  return { ...utils, wrapper };
}

function flushRaf(): void {
  act(() => {
    vi.runOnlyPendingTimers();
  });
}

describe('zoom gesture regions', () => {
  it('wheel over the x-axis band (below the plot) zooms only x', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({ onViewportChange });
    const xAxis = wrapper.querySelector('.recharts-xAxis');
    if (xAxis == null) {
      throw new Error('Expected an x axis');
    }
    fireEvent.wheel(xAxis, { deltaY: -100, clientX: 200, clientY: 296, ctrlKey: true });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
    const last = onViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeLessThan(1);
    expect(last.y).toEqual({ start: 0, end: 1 });
  });

  it('Shift + wheel over the plot pans instead of zooming', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({
      ...zoomBindingsX,
      initialViewport: { x: { start: 0.3, end: 0.6 } },
      onViewportChange,
    });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
    onViewportChange.mockClear();
    // Plot centre, with Shift held: pans x rather than zooming.
    fireEvent.wheel(wrapper, { deltaY: 100, clientX: 200, clientY: 150, shiftKey: true });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
    const last = onViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeCloseTo(0.3, 5);
    expect(last.x.start).not.toBeCloseTo(0.3, 3);
  });

  it('does nothing over an axis that is not in regions', () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({ regions: ['plot'], onViewportChange });
    const xAxis = wrapper.querySelector('.recharts-xAxis');
    if (xAxis == null) {
      throw new Error('Expected an x axis');
    }
    fireEvent.wheel(xAxis, { deltaY: -100, clientX: 200, clientY: 296, ctrlKey: true });
    flushRaf();
    expect(onViewportChange).not.toHaveBeenCalled();
  });

  /*
   * The tick labels are rendered in their own z-index layer, outside the axis group, and the rest of
   * the band is empty SVG, so the event target alone cannot identify the band. The region has to be
   * measured from the pointer position.
   */
  it('wheel over the x-axis band zooms only x when the target is the chart surface', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({ onViewportChange });
    // The 30px x-axis band sits 265px to 295px below the top of the 300px chart.
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 280, ctrlKey: true });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
    const last = onViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeLessThan(1);
    expect(last.y).toEqual({ start: 0, end: 1 });
  });

  it('wheel over the tick labels zooms only x', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({ onViewportChange });
    const tickLabels = wrapper.querySelector('.recharts-xAxis-tick-labels');
    if (tickLabels == null) {
      throw new Error('Expected x axis tick labels');
    }
    fireEvent.wheel(tickLabels, { deltaY: -100, clientX: 200, clientY: 280, ctrlKey: true });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
    const last = onViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.end - last.x.start).toBeLessThan(1);
    expect(last.y).toEqual({ start: 0, end: 1 });
  });

  it('wheel over the y-axis band zooms only y', async () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({ onViewportChange });
    // The 60px y-axis band sits left of the plot, which starts 65px from the left edge.
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 30, clientY: 150, ctrlKey: true });
    await waitFor(() => expect(onViewportChange).toHaveBeenCalled());
    const last = onViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.y.end - last.y.start).toBeLessThan(1);
    expect(last.x).toEqual({ start: 0, end: 1 });
  });

  it('does not treat an unrelated chart margin as an axis', () => {
    const onViewportChange = vi.fn();
    const { wrapper } = renderChart({ onViewportChange });

    // The x-axis band ends at 295px; 295px to 300px is the default margin.
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 299, ctrlKey: true });
    flushRaf();

    expect(onViewportChange).not.toHaveBeenCalled();
  });
});

/*
 * Points of a 400 x 300 chart with a 60px YAxis on the left and a 30px XAxis at the bottom. In every
 * chart below, the plot spans 65px to 395px horizontally and 5px to 265px vertically.
 */
const points: Record<AreaRegion, { clientX: number; clientY: number }> = {
  plot: { clientX: 200, clientY: 150 },
  xAxis: { clientX: 200, clientY: 280 },
  yAxis: { clientX: 30, clientY: 150 },
};
const allRegions: ReadonlyArray<AreaRegion> = ['plot', 'xAxis', 'yAxis'];
const zoomedIn = { x: { start: 0.3, end: 0.6 }, y: { start: 0.3, end: 0.6 } };

const charts = [
  { name: 'horizontal', layout: 'horizontal', reversed: false },
  { name: 'horizontal with reversed axes', layout: 'horizontal', reversed: true },
  { name: 'vertical', layout: 'vertical', reversed: false },
  { name: 'vertical with reversed axes', layout: 'vertical', reversed: true },
] as const;

const gestures: ReadonlyArray<{ name: string; perform: (target: Element, at: (typeof points)['plot']) => void }> = [
  {
    name: 'wheel',
    perform: (target, at) => {
      fireEvent.wheel(target, { deltaY: -100, ctrlKey: true, ...at });
    },
  },
  {
    name: 'mouse drag',
    perform: (target, { clientX, clientY }) => {
      const pointer = { pointerId: 1, pointerType: 'mouse', button: 0, buttons: 1 };
      fireEvent.pointerDown(target, { ...pointer, clientX, clientY });
      fireEvent.pointerMove(window, { ...pointer, clientX: clientX + 20, clientY: clientY + 20 });
      fireEvent.pointerUp(window, { ...pointer, buttons: 0, clientX: clientX + 20, clientY: clientY + 20 });
    },
  },
  {
    name: 'pen drag',
    perform: (target, { clientX, clientY }) => {
      const pointer = { pointerId: 1, pointerType: 'pen', button: 0, buttons: 1 };
      fireEvent.pointerDown(target, { ...pointer, clientX, clientY });
      fireEvent.pointerMove(window, { ...pointer, clientX: clientX + 20, clientY: clientY + 20 });
      fireEvent.pointerUp(window, { ...pointer, buttons: 0, clientX: clientX + 20, clientY: clientY + 20 });
    },
  },
  {
    name: 'Shift + drag',
    perform: (target, { clientX, clientY }) => {
      const pointer = { pointerId: 1, pointerType: 'mouse', button: 0, buttons: 1, shiftKey: true };
      fireEvent.pointerDown(target, { ...pointer, clientX, clientY });
      fireEvent.pointerMove(window, { ...pointer, clientX: clientX + 20, clientY: clientY + 20 });
      fireEvent.pointerUp(window, { ...pointer, buttons: 0, clientX: clientX + 20, clientY: clientY + 20 });
    },
  },
  {
    name: 'double-click',
    perform: (target, at) => {
      fireEvent.doubleClick(target, at);
    },
  },
  {
    name: 'one-finger drag',
    perform: (target, { clientX, clientY }) => {
      fireEvent.touchStart(target, { touches: [{ clientX, clientY }] });
      fireEvent.touchMove(target, { touches: [{ clientX: clientX + 20, clientY: clientY + 20 }] });
      fireEvent.touchEnd(target, { touches: [] });
    },
  },
  {
    name: 'pinch',
    perform: (target, { clientX, clientY }) => {
      const fingers = (offset: number) => ({
        touches: [
          { clientX: clientX - offset, clientY: clientY - offset },
          { clientX: clientX + offset, clientY: clientY + offset },
        ],
      });
      fireEvent.touchStart(target, fingers(10));
      fireEvent.touchMove(target, fingers(30));
      fireEvent.touchMove(target, fingers(50));
      fireEvent.touchEnd(target, { touches: [] });
    },
  },
  {
    name: 'double-tap',
    perform: (target, at) => {
      fireEvent.touchStart(target, { touches: [at] });
      fireEvent.touchEnd(target, { touches: [] });
      fireEvent.touchStart(target, { touches: [at] });
      fireEvent.touchEnd(target, { touches: [] });
    },
  },
];

/** The dimensions that a gesture changes in each region. */
const dimensions: Record<AreaRegion, ReadonlyArray<'x' | 'y'>> = {
  plot: ['x', 'y'],
  xAxis: ['x'],
  yAxis: ['y'],
};

describe.each(charts)('regions in a $name chart', ({ layout, reversed }) => {
  function renderZoomedChart(regions: ReadonlyArray<AreaRegion>) {
    const onViewportChange = vi.fn();
    const { container } = render(
      <LineChart width={400} height={300} data={data} layout={layout}>
        <XAxis type={layout === 'horizontal' ? 'category' : 'number'} reversed={reversed} />
        <YAxis type={layout === 'horizontal' ? 'number' : 'category'} reversed={reversed} />
        <Line dataKey="uv" isAnimationActive={false} />
        <ZoomViewportProbe initialViewport={zoomedIn} onViewportChange={onViewportChange} />
        <ZoomAndPan
          regions={regions}
          touch={{ ...defaultZoomTouchBindings, pan: [{ kind: 'twoFingers' }, { kind: 'oneFingerDrag' }] }}
        />
      </LineChart>,
    );
    flushRaf();
    onViewportChange.mockClear();
    const wrapper = container.querySelector('.recharts-wrapper');
    assertNotNull(wrapper);
    return { wrapper, onViewportChange };
  }

  describe.each(gestures)('$name', ({ perform }) => {
    it.each([
      [[]],
      [['plot']],
      [['xAxis']],
      [['yAxis']],
      [['plot', 'yAxis']],
      [['xAxis', 'yAxis']],
      [['plot', 'xAxis', 'yAxis']],
    ] satisfies ReadonlyArray<[ReadonlyArray<AreaRegion>]>)('works only in %j', regions => {
      allRegions.forEach(region => {
        const { wrapper, onViewportChange } = renderZoomedChart(regions);
        perform(wrapper, points[region]);
        flushRaf();

        const viewport = onViewportChange.mock.lastCall?.[0] ?? zoomedIn;
        const changed = (['x', 'y'] as const).filter(dimension => !isEqual(viewport[dimension], zoomedIn[dimension]));
        expect(changed, `changed over ${region}`).toEqual(regions.includes(region) ? dimensions[region] : []);
      });
    });
  });
});

describe('two ZoomWheel components with separate regions', () => {
  it('each handles the wheel in its own region, without a conflict warning', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const onViewportChange = vi.fn();
    const { container } = render(
      <LineChart width={400} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Line dataKey="uv" isAnimationActive={false} />
        <ZoomViewportProbe onViewportChange={onViewportChange} />
        <ZoomWheel regions={['yAxis']} bindings={{ ...defaultZoomWheelBindings, zoom: [{}] }} />
        <ZoomWheel regions={['plot']} bindings={{ ...defaultZoomWheelBindings, zoom: [{ modifiers: ['Control'] }] }} />
      </LineChart>,
    );
    const wrapper = container.querySelector('.recharts-wrapper');
    assertNotNull(wrapper);

    // Each binding does nothing in the region of the other component.
    fireEvent.wheel(wrapper, { deltaY: -100, ...points.plot });
    fireEvent.wheel(wrapper, { deltaY: -100, ctrlKey: true, ...points.yAxis });
    flushRaf();
    expect(onViewportChange).not.toHaveBeenCalled();

    fireEvent.wheel(wrapper, { deltaY: -100, ...points.yAxis });
    flushRaf();
    expect(onViewportChange).toHaveBeenCalledTimes(1);
    expect(onViewportChange).toHaveBeenLastCalledWith({
      x: { start: 0, end: 1 },
      y: { start: expect.any(Number), end: expect.any(Number) },
    });

    onViewportChange.mockClear();
    fireEvent.wheel(wrapper, { deltaY: -100, ctrlKey: true, ...points.plot });
    flushRaf();
    expect(onViewportChange).toHaveBeenCalledTimes(1);
    expect(onViewportChange.mock.lastCall?.[0].x).not.toEqual({ start: 0, end: 1 });
    expect(warnSpy).not.toHaveBeenCalled();
    warnSpy.mockRestore();
  });
});

describe('selection over an axis', () => {
  const full = { start: 0, end: 1 };
  const mouse = { pointerId: 1, pointerType: 'mouse', button: 0, buttons: 1 };

  function renderSelectionChart(zoom: React.ReactNode) {
    const onViewportChange = vi.fn();
    const { container } = render(
      <LineChart width={400} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Line dataKey="uv" isAnimationActive={false} />
        <ZoomViewportProbe onViewportChange={onViewportChange} />
        {zoom}
      </LineChart>,
    );
    flushRaf();
    onViewportChange.mockClear();
    const wrapper = container.querySelector('.recharts-wrapper');
    assertNotNull(wrapper);
    return { container, wrapper, onViewportChange };
  }

  it.each([
    {
      region: 'xAxis',
      from: { clientX: 147.5, clientY: 280 },
      to: { clientX: 230, clientY: 290 },
      rect: { x: '147.5', y: '5', width: '82.5', height: '260' },
      viewport: { x: { start: 0.25, end: 0.5 }, y: full },
    },
    {
      region: 'yAxis',
      from: { clientX: 30, clientY: 70 },
      to: { clientX: 40, clientY: 135 },
      rect: { x: '65', y: '70', width: '330', height: '65' },
      viewport: { x: full, y: { start: 0.5, end: 0.75 } },
    },
  ] as const)(
    'Shift + drag over the $region zooms into the range it covers',
    ({ region, from, to, rect, viewport }) => {
      const { container, wrapper, onViewportChange } = renderSelectionChart(<ZoomAndPan regions={[region]} />);

      fireEvent.pointerDown(wrapper, { ...mouse, shiftKey: true, ...from });
      fireEvent.pointerMove(window, { ...mouse, shiftKey: true, ...to });
      const selection = container.querySelector('.recharts-zoom-selection');
      assertNotNull(selection);
      Object.entries(rect).forEach(([name, value]) => expect(selection).toHaveAttribute(name, value));

      fireEvent.pointerUp(window, { ...mouse, buttons: 0, shiftKey: true, ...to });
      flushRaf();
      expect(container.querySelector('.recharts-zoom-selection')).toBeNull();
      expect(onViewportChange).toHaveBeenCalledTimes(1);
      expect(onViewportChange).toHaveBeenCalledWith(viewport);
    },
  );

  it('can select with a plain drag over the plot and pan with one over an axis', () => {
    const { container, wrapper } = renderSelectionChart(
      <>
        <ZoomPointer
          regions={['plot']}
          bindings={{ ...defaultZoomPointerBindings, pan: [], select: [{ kind: 'drag' }] }}
        />
        <ZoomPointer regions={['xAxis', 'yAxis']} />
      </>,
    );
    const isSelecting = (region: AreaRegion): boolean => {
      const { clientX, clientY } = points[region];
      fireEvent.pointerDown(wrapper, { ...mouse, clientX, clientY });
      fireEvent.pointerMove(window, { ...mouse, clientX: clientX + 20, clientY: clientY + 20 });
      const isShown = container.querySelector('.recharts-zoom-selection') != null;
      fireEvent.pointerCancel(window, { ...mouse, clientX, clientY });
      return isShown;
    };

    expect(isSelecting('plot')).toBe(true);
    expect(isSelecting('xAxis')).toBe(false);
    expect(isSelecting('yAxis')).toBe(false);
  });
});
