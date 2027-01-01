import * as React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  Brush,
  defaultZoomTouchBindings,
  defaultZoomWheelBindings,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
  ZoomAndPan,
  ZoomWheel,
} from '../../src';
import type { ZoomAndPanProps, ChartRegion } from '../../src';
import { assertNotNull } from '../helper/assertNotNull';
import { ZoomViewportProbe } from '../helper/splitZoomProps';

const data = Array.from({ length: 20 }, (_, i) => ({ name: `#${i}`, uv: 1000 + i * 50 }));
const full = { start: 0, end: 1 };
const window3to6 = { start: 0.3, end: 0.6 };
const zoomedIn = { x: window3to6, y: window3to6 };

/** The Brush is as wide as the plot, which spans 65px to 395px of the 400px chart. */
const BRUSH_LEFT = 65;
const BRUSH_WIDTH = 330;
/** The client coordinates of a point at `ratio` of the width of the Brush. */
const at = (ratio: number, clientY = 120) => ({ clientX: BRUSH_LEFT + ratio * BRUSH_WIDTH, clientY });

const charts = [
  { name: 'horizontal', layout: 'horizontal', reversed: false, dimension: 'x', other: 'y' },
  { name: 'horizontal with reversed axes', layout: 'horizontal', reversed: true, dimension: 'x', other: 'y' },
  { name: 'vertical', layout: 'vertical', reversed: false, dimension: 'y', other: 'x' },
  { name: 'vertical with reversed axes', layout: 'vertical', reversed: true, dimension: 'y', other: 'x' },
] as const;

type Chart = Pick<(typeof charts)[number], 'layout' | 'reversed'>;

const horizontal: Chart = { layout: 'horizontal', reversed: false };
const brushOverPlot = <Brush y={100} />;

function flush(): void {
  act(() => {
    vi.runOnlyPendingTimers();
  });
}

function renderChart(
  { layout, reversed }: Chart,
  zoom: ZoomAndPanProps | React.ReactElement,
  brush: React.ReactNode = brushOverPlot,
) {
  const onViewportChange = vi.fn();
  const { container } = render(
    <LineChart width={400} height={300} data={data} layout={layout}>
      <XAxis type={layout === 'horizontal' ? 'category' : 'number'} reversed={reversed} />
      <YAxis type={layout === 'horizontal' ? 'number' : 'category'} reversed={reversed} />
      <Line dataKey="uv" isAnimationActive={false} />
      <ZoomViewportProbe initialViewport={zoomedIn} onViewportChange={onViewportChange} />
      {React.isValidElement(zoom) ? zoom : <ZoomAndPan {...zoom} />}
      {brush}
    </LineChart>,
  );
  flush();
  onViewportChange.mockClear();
  const find = (selector: string): Element => {
    const element = container.querySelector(selector);
    assertNotNull(element);
    return element;
  };
  return { container, find, onViewportChange };
}

function windowLeft(slide: Element): number {
  return Number(slide.getAttribute('x'));
}

const mouse = { pointerId: 1, pointerType: 'mouse', button: 0, buttons: 1 };

function drag(target: Element, from: { clientX: number; clientY: number }, init: PointerEventInit = {}): void {
  const to = { clientX: from.clientX + 30, clientY: from.clientY + 30 };
  fireEvent.pointerDown(target, { ...mouse, ...init, ...from });
  fireEvent.pointerMove(window, { ...mouse, ...init, ...to });
  fireEvent.pointerUp(window, { ...mouse, ...init, buttons: 0, ...to });
}

function doubleTap(target: Element, point: { clientX: number; clientY: number }): void {
  fireEvent.touchStart(target, { touches: [point] });
  fireEvent.touchEnd(target, { touches: [] });
  fireEvent.touchStart(target, { touches: [point] });
  fireEvent.touchEnd(target, { touches: [] });
}

function pinch(target: Element, { clientX, clientY }: { clientX: number; clientY: number }): void {
  const fingers = (offset: number) => ({
    touches: [
      { clientX: clientX - offset, clientY },
      { clientX: clientX + offset, clientY },
    ],
  });
  fireEvent.touchStart(target, fingers(10));
  fireEvent.touchMove(target, fingers(30));
  fireEvent.touchMove(target, fingers(50));
  fireEvent.touchEnd(target, { touches: [] });
}

const brushParts = ['.recharts-brush > rect', '.recharts-brush-slide', '.recharts-brush-traveller rect'];

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe.each(charts)("the 'brush' region in a $name chart", ({ layout, reversed, dimension, other }) => {
  const chart = { layout, reversed };
  /** Where a position on the Brush is along its axis. Only a horizontal chart mirrors its Brush. */
  const axisPosition = (ratio: number): number => (layout === 'horizontal' && reversed ? 1 - ratio : ratio);

  it.each(brushParts)('zooms only the axis of the Brush around the position under the wheel, over %s', part => {
    const { find, onViewportChange } = renderChart(chart, { regions: ['brush'] });
    const focus = axisPosition(0.45);

    fireEvent.wheel(find(part), { deltaY: -100, ctrlKey: true, ...at(0.45) });
    flush();

    expect(onViewportChange).toHaveBeenCalledTimes(1);
    const viewport = onViewportChange.mock.lastCall?.[0];
    // Both edges move toward the position, in proportion to how far they are from it.
    expect(viewport[dimension].start).toBeCloseTo(focus - (focus - 0.3) / 1.15, 6);
    expect(viewport[dimension].end).toBeCloseTo(focus + (0.6 - focus) / 1.15, 6);
    expect(viewport[other]).toEqual(window3to6);
  });

  it.each([
    { name: 'left', ratio: 0.05 },
    { name: 'right', ratio: 0.95 },
  ])('zooms around the edge of the window for a position to the $name of it', ({ ratio }) => {
    const { find, onViewportChange } = renderChart(chart, { regions: ['brush'] });

    fireEvent.wheel(find('.recharts-brush > rect'), { deltaY: -100, ctrlKey: true, ...at(ratio) });
    flush();

    const viewport = onViewportChange.mock.lastCall?.[0];
    const edge = axisPosition(ratio) < 0.5 ? 'start' : 'end';
    expect(viewport[dimension][edge]).toBeCloseTo(window3to6[edge], 6);
    expect(viewport[dimension].end - viewport[dimension].start).toBeCloseTo(0.3 / 1.15, 6);
  });

  it('pans the window of the Brush to the right with a positive wheel delta, and to the left with a negative one', () => {
    const wheel = { zoom: [], pan: [{}] };
    const { find, onViewportChange } = renderChart(chart, { regions: ['brush'], wheel });
    const before = windowLeft(find('.recharts-brush-slide'));

    fireEvent.wheel(find('.recharts-brush-slide'), { deltaY: 100, ...at(0.45) });
    flush();
    const after = windowLeft(find('.recharts-brush-slide'));
    expect(after).toBeGreaterThan(before);
    expect(onViewportChange.mock.lastCall?.[0][other]).toEqual(window3to6);

    fireEvent.wheel(find('.recharts-brush-slide'), { deltaX: -100, ...at(0.45) });
    flush();
    expect(windowLeft(find('.recharts-brush-slide'))).toBeCloseTo(before, 6);
  });

  it.each(brushParts)('resets only the axis of the Brush with a double-click on %s', part => {
    const { find, onViewportChange } = renderChart(chart, { regions: ['brush'] });
    fireEvent.doubleClick(find(part), at(0.45));
    flush();
    expect(onViewportChange).toHaveBeenCalledTimes(1);
    expect(onViewportChange).toHaveBeenCalledWith({ ...zoomedIn, [dimension]: full });
  });

  it.each(brushParts)('resets only the axis of the Brush with a double-tap on %s', part => {
    const { find, onViewportChange } = renderChart(chart, { regions: ['brush'] });
    doubleTap(find(part), at(0.45));
    flush();
    expect(onViewportChange).toHaveBeenCalledTimes(1);
    expect(onViewportChange).toHaveBeenCalledWith({ ...zoomedIn, [dimension]: full });
  });

  it('zooms around the position of a double-tap bound to zoom', () => {
    const touch = { ...defaultZoomTouchBindings, reset: [], zoomIn: [{ kind: 'doubleTap' as const }] };
    const { find, onViewportChange } = renderChart(chart, { regions: ['brush'], touch });
    const focus = axisPosition(0.45);
    doubleTap(find('.recharts-brush-slide'), at(0.45));
    flush();
    const viewport = onViewportChange.mock.lastCall?.[0];
    expect(viewport[dimension].start).toBeCloseTo(focus - (focus - 0.3) / 1.15, 6);
    expect(viewport[other]).toEqual(window3to6);
  });

  it("does nothing over a Brush over the plot without 'brush'", () => {
    brushParts.forEach(part => {
      const { find, onViewportChange } = renderChart(chart, {});
      const isNotPrevented = fireEvent.wheel(find(part), { deltaY: -100, ctrlKey: true, ...at(0.45) });
      fireEvent.doubleClick(find(part), at(0.45));
      doubleTap(find(part), at(0.45));
      drag(find(part), at(0.45));
      drag(find(part), at(0.45), { shiftKey: true });
      pinch(find(part), at(0.45));
      flush();
      expect(onViewportChange).not.toHaveBeenCalled();
      expect(isNotPrevented).toBe(true);
    });
  });
});

describe('drags and pinches over a Brush', () => {
  const allRegions: ReadonlyArray<ChartRegion> = ['plot', 'xAxis', 'yAxis', 'brush'];
  const touch = { ...defaultZoomTouchBindings, pan: [{ kind: 'oneFingerDrag' as const }] };

  it.each(brushParts)('are not handled on %s, also with every region', part => {
    const { container, find, onViewportChange } = renderChart(horizontal, { regions: allRegions, touch });
    const target = find(part);

    drag(target, at(0.45));
    drag(target, at(0.45), { pointerType: 'pen' });
    fireEvent.pointerDown(target, { ...mouse, shiftKey: true, ...at(0.45) });
    fireEvent.pointerMove(window, { ...mouse, shiftKey: true, ...at(0.55) });
    expect(container.querySelector('.recharts-zoom-selection')).toBeNull();
    fireEvent.pointerUp(window, { ...mouse, buttons: 0, shiftKey: true, ...at(0.55) });
    pinch(target, at(0.45));
    flush();

    expect(onViewportChange).not.toHaveBeenCalled();
  });

  it('can still start on the plot next to the Brush', () => {
    const { find, onViewportChange } = renderChart(horizontal, { regions: allRegions });
    drag(find('.recharts-wrapper'), at(0.45, 200));
    flush();
    expect(onViewportChange).toHaveBeenCalled();
  });
});

describe('where the Brush is', () => {
  it.each([
    { name: 'its default place', brush: <Brush />, clientY: 280 },
    { name: 'over the plot with dy', brush: <Brush dy={-150} />, clientY: 130 },
    { name: 'over the plot with a preview', brush: undefined, clientY: 120 },
  ])('works in $name', ({ brush, clientY }) => {
    const preview = (
      <Brush y={100}>
        <LineChart>
          <XAxis dataKey="name" />
          <YAxis />
          <Line dataKey="uv" isAnimationActive={false} />
        </LineChart>
      </Brush>
    );
    const { find, onViewportChange } = renderChart(horizontal, { regions: ['brush'] }, brush ?? preview);
    const target = find(brush == null ? '.recharts-brush .recharts-line path' : '.recharts-brush-slide');
    fireEvent.wheel(target, { deltaY: -100, ctrlKey: true, ...at(0.45, clientY) });
    flush();
    expect(onViewportChange).toHaveBeenCalledTimes(1);
    expect(onViewportChange.mock.lastCall?.[0].x.start).toBeCloseTo(0.45 - 0.15 / 1.15, 6);
    expect(onViewportChange.mock.lastCall?.[0].y).toEqual(window3to6);
  });

  it('uses the place and width of the Brush under the pointer', () => {
    const { container, onViewportChange } = renderChart(
      horizontal,
      { regions: ['brush'] },
      <>
        <Brush y={50} />
        <Brush x={100} y={150} width={100} />
      </>,
    );
    const second = container.querySelectorAll('.recharts-brush-slide')[1];
    assertNotNull(second);
    fireEvent.wheel(second, { deltaY: -100, ctrlKey: true, clientX: 145, clientY: 160 });
    flush();
    expect(onViewportChange.mock.lastCall?.[0].x.start).toBeCloseTo(0.45 - 0.15 / 1.15, 6);
  });
});

describe("other settings with the 'brush' region", () => {
  it('leaves an axis alone that is not in the regions', () => {
    const { find, onViewportChange } = renderChart(horizontal, { regions: ['brush'] });
    fireEvent.wheel(find('.recharts-wrapper'), { deltaY: -100, ctrlKey: true, clientX: 200, clientY: 200 });
    fireEvent.wheel(find('.recharts-xAxis'), { deltaY: -100, ctrlKey: true, clientX: 200, clientY: 240 });
    flush();
    expect(onViewportChange).not.toHaveBeenCalled();
  });

  it('does nothing for a binding of the other axis', () => {
    const wheel = { zoom: [{ axis: 'y' as const }], pan: [] };
    const { find, onViewportChange } = renderChart(horizontal, { regions: ['brush'], wheel });
    fireEvent.wheel(find('.recharts-brush-slide'), { deltaY: -100, ...at(0.45) });
    flush();
    expect(onViewportChange).not.toHaveBeenCalled();
  });

  it.each(brushParts)('leaves the wheel and a double-tap to an interaction island around the Brush, over %s', part => {
    const { find, onViewportChange } = renderChart(
      horizontal,
      { regions: ['brush'] },
      <g data-recharts-zoom-interaction-island="true">{brushOverPlot}</g>,
    );

    fireEvent.wheel(find(part), { deltaY: -100, ctrlKey: true, ...at(0.45) });
    doubleTap(find(part), at(0.45));
    flush();

    expect(onViewportChange).not.toHaveBeenCalled();
  });

  it('leaves the wheel to an interaction island of a custom traveller', () => {
    const traveller = () => <g className="island" data-recharts-zoom-interaction-island="true" />;
    const { find, onViewportChange } = renderChart(
      horizontal,
      { regions: ['plot', 'brush'] },
      <Brush y={100} traveller={traveller} />,
    );
    fireEvent.wheel(find('.island'), { deltaY: -100, ctrlKey: true, ...at(0.45) });
    flush();
    expect(onViewportChange).not.toHaveBeenCalled();
  });

  it('leaves the wheel to an interactive element inside a custom traveller', () => {
    const traveller = () => <a href="https://recharts.org">handle</a>;
    const { find, onViewportChange } = renderChart(
      horizontal,
      { regions: ['brush'] },
      <Brush y={100} traveller={traveller} />,
    );
    fireEvent.wheel(find('.recharts-brush-traveller a'), { deltaY: -100, ctrlKey: true, ...at(0.45) });
    flush();
    expect(onViewportChange).not.toHaveBeenCalled();
  });

  it('can use a plain wheel over the Brush and Ctrl + wheel over the plot', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { find, onViewportChange } = renderChart(
      horizontal,
      <>
        <ZoomWheel regions={['brush']} bindings={{ ...defaultZoomWheelBindings, zoom: [{}] }} />
        <ZoomWheel regions={['plot']} />
      </>,
    );
    fireEvent.wheel(find('.recharts-wrapper'), { deltaY: -100, clientX: 200, clientY: 200 });
    flush();
    expect(onViewportChange).not.toHaveBeenCalled();

    fireEvent.wheel(find('.recharts-brush-slide'), { deltaY: -100, ...at(0.45) });
    flush();
    expect(onViewportChange).toHaveBeenCalledTimes(1);
    expect(onViewportChange.mock.lastCall?.[0].y).toEqual(window3to6);
    expect(warnSpy).not.toHaveBeenCalled();
  });

  it.each([
    {
      name: 'the wheel',
      act: (target: Element) => fireEvent.wheel(target, { deltaY: -100, ctrlKey: true, ...at(0.45) }),
    },
    { name: 'a double-click', act: (target: Element) => fireEvent.doubleClick(target, at(0.45)) },
    { name: 'a double-tap', act: (target: Element) => doubleTap(target, at(0.45)) },
  ])('does not show the tooltip of the data behind the Brush after $name', ({ act: perform }) => {
    const { container, find, onViewportChange } = renderChart(
      horizontal,
      { regions: ['brush', 'plot'] },
      <>
        <Brush y={100} />
        <Tooltip isAnimationActive={false} />
      </>,
    );
    const isTooltipShown = () => container.querySelector('.recharts-tooltip-cursor') != null;

    perform(find('.recharts-brush-slide'));
    flush();
    expect(onViewportChange).toHaveBeenCalled();
    expect(isTooltipShown()).toBe(false);

    // The same wheel over the plot does show it.
    fireEvent.wheel(find('.recharts-wrapper'), { deltaY: -100, ctrlKey: true, ...at(0.45, 200) });
    flush();
    expect(isTooltipShown()).toBe(true);
  });
});
