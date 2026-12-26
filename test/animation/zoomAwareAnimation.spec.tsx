import React, { ComponentType, ReactNode, useLayoutEffect, useState } from 'react';
import { act, fireEvent } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Brush,
  Cell,
  Line,
  LineChart,
  Scatter,
  ScatterChart,
  XAxis,
  YAxis,
} from '../../src';
import { useAppDispatch } from '../../src/state/hooks';
import { useRegisterZoomAnimation } from '../../src/animation/zoomAnimationRegistry';
import { zoomAwareAnimation } from '../../src/animation/zoomAwareAnimation';
import { setZoom, setZoomAnimation, ZoomState } from '../../src/state/zoomSlice';
import { FULL_VIEWPORT } from '../../src/util/zoom/viewport';
import { AnimationInterpolateFn } from '../../src/animation/AnimatedItems';
import { BarRectangleItem } from '../../src/cartesian/Bar';
import { ScatterPointItem } from '../../src/cartesian/Scatter';
import { CartesianLayout } from '../../src/util/types';
import { PageData } from '../_data';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { assertNotNull } from '../helper/assertNotNull';
import { mockGetTotalLength, restoreMockGetTotalLength } from '../helper/mockGetTotalLength';

/*
 * Every chart below is 100x100 without visible axes, so its plot spans 5 to 95 on both dimensions.
 * Zooming a dimension into [0.25, 0.75] stretches that range to [-40, 140], which moves every
 * position p along it to 2p - 50.
 */
const HALF: ZoomState['x'] = { start: 0.25, end: 0.75 };
const ZOOM_X: ZoomState = { x: HALF, y: FULL_VIEWPORT };
const ZOOM_Y: ZoomState = { x: FULL_VIEWPORT, y: HALF };
const zoomed = (position: number): number => 2 * position - 50;

type Point = { x: number; y: number };

/**
 * What a test reads from a series: a position along the zoomed dimension (on the category axis, so
 * data changes leave it alone), and a value that the data change animates and the zoom leaves alone.
 */
type Reading = { position: number; value: number };

let dispatchZoom: (zoom: ZoomState) => void = () => {};

/** Zooms the chart like a zoom control does: series animate through zoom once one is mounted. */
function ZoomDispatcher(): null {
  useRegisterZoomAnimation(zoomAwareAnimation);
  const dispatch = useAppDispatch();
  dispatchZoom = next => dispatch(setZoom(next));
  return null;
}

function applyZoom(state: ZoomState): void {
  act(() => {
    dispatchZoom(state);
    vi.runOnlyPendingTimers();
  });
}

function clickButton(container: Element): void {
  const button = container.querySelector('button');
  assertNotNull(button);
  act(() => {
    button.click();
  });
}

/** The first point of the first path matching `selector`. */
function firstPathPoint(container: Element, selector: string): Point {
  const path = container.querySelector(selector);
  assertNotNull(path);
  const match = /M\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/.exec(path.getAttribute('d') ?? '');
  assertNotNull(match);
  return { x: Number(match[1]), y: Number(match[2]) };
}

function firstBarElement(container: Element): Element {
  const bar = container.querySelector('.recharts-bar-rectangle path.recharts-rectangle');
  assertNotNull(bar);
  return bar;
}

function firstBar(container: Element): Point {
  const bar = firstBarElement(container);
  return { x: Number(bar.getAttribute('x')), y: Number(bar.getAttribute('y')) };
}

function firstSymbol(container: Element): Point {
  const symbol = container.querySelector('.recharts-scatter-symbol .recharts-symbols');
  assertNotNull(symbol);
  const match = /translate\((-?[\d.]+),\s*(-?[\d.]+)\)/.exec(symbol.getAttribute('transform') ?? '');
  assertNotNull(match);
  return { x: Number(match[1]), y: Number(match[2]) };
}

const onAnimationStart = vi.fn();

type SeriesProps = { variant: 'a' | 'b' };

/** A chart whose button switches the series between two datasets of the same length, so its y values animate. */
function withToggle(Series: ComponentType<SeriesProps>): ComponentType<{ children: ReactNode }> {
  return function TestCase({ children }: { children: ReactNode }) {
    const [variant, setVariant] = useState<'a' | 'b'>('a');
    return (
      <div>
        <button type="button" onClick={() => setVariant(prev => (prev === 'a' ? 'b' : 'a'))}>
          Change data
        </button>
        <Series variant={variant} />
        {children}
      </div>
    );
  };
}

const scatterA = PageData.map((entry, index) => ({ x: index, y: entry.uv }));
const scatterB = PageData.map((entry, index) => ({ x: index, y: entry.uv / 2 }));

const xZoomedReading = (point: Point): Reading => ({ position: point.x, value: point.y });

const series: ReadonlyArray<{
  name: string;
  TestCase: ComponentType<{ children: ReactNode }>;
  zoom: ZoomState;
  read: (container: Element) => Reading;
  /** Whether the series reports its animations to `onAnimationStart`. Scatter does not. */
  reportsAnimationStart: boolean;
}> = [
  {
    name: 'Line',
    TestCase: withToggle(({ variant }) => (
      <LineChart data={PageData} width={100} height={100}>
        <YAxis hide domain={[0, 10000]} />
        <Line dataKey={variant === 'a' ? 'uv' : 'pv'} animationEasing="linear" onAnimationStart={onAnimationStart} />
        <ZoomDispatcher />
      </LineChart>
    )),
    zoom: ZOOM_X,
    read: container => xZoomedReading(firstPathPoint(container, '.recharts-line-curve')),
    reportsAnimationStart: true,
  },
  {
    name: 'Area',
    TestCase: withToggle(({ variant }) => (
      <AreaChart data={PageData} width={100} height={100}>
        <YAxis hide domain={[0, 10000]} />
        <Area dataKey={variant === 'a' ? 'uv' : 'pv'} animationEasing="linear" onAnimationStart={onAnimationStart} />
        <ZoomDispatcher />
      </AreaChart>
    )),
    zoom: ZOOM_X,
    read: container => xZoomedReading(firstPathPoint(container, '.recharts-area-curve')),
    reportsAnimationStart: true,
  },
  {
    name: 'Bar',
    TestCase: withToggle(({ variant }) => (
      <BarChart data={PageData} width={100} height={100}>
        <YAxis hide domain={[0, 10000]} />
        <Bar dataKey={variant === 'a' ? 'uv' : 'pv'} animationEasing="linear" onAnimationStart={onAnimationStart} />
        <ZoomDispatcher />
      </BarChart>
    )),
    zoom: ZOOM_X,
    read: container => xZoomedReading(firstBar(container)),
    reportsAnimationStart: true,
  },
  {
    name: 'Bar in a vertical layout',
    TestCase: withToggle(({ variant }) => (
      <BarChart data={PageData} width={100} height={100} layout="vertical">
        <XAxis hide type="number" domain={[0, 10000]} />
        <YAxis hide type="category" dataKey="name" />
        <Bar dataKey={variant === 'a' ? 'uv' : 'pv'} animationEasing="linear" onAnimationStart={onAnimationStart} />
        <ZoomDispatcher />
      </BarChart>
    )),
    // the bars lie down: the categories run along y, and the value is the width of a bar
    zoom: ZOOM_Y,
    read: container => {
      const bar = firstBarElement(container);
      return { position: Number(bar.getAttribute('y')), value: Number(bar.getAttribute('width')) };
    },
    reportsAnimationStart: true,
  },
  {
    name: 'Scatter',
    TestCase: withToggle(({ variant }) => (
      <ScatterChart width={100} height={100}>
        <XAxis dataKey="x" type="number" hide domain={[0, 5]} />
        <YAxis dataKey="y" type="number" hide domain={[0, 500]} />
        <Scatter data={variant === 'a' ? scatterA : scatterB} animationEasing="linear" />
        <ZoomDispatcher />
      </ScatterChart>
    )),
    zoom: ZOOM_X,
    read: container => xZoomedReading(firstSymbol(container)),
    reportsAnimationStart: false,
  },
];

describe.each(series)('zoom-aware animation of $name', ({ TestCase, zoom, read, reportsAnimationStart }) => {
  const renderTestCase = createSelectorTestCase(TestCase);

  /** Asserts how many animations the series has started, where the series reports them. */
  const expectAnimationsStarted = (count: number): void => {
    if (reportsAnimationStart) {
      expect(onAnimationStart).toHaveBeenCalledTimes(count);
    }
  };

  beforeEach(() => {
    onAnimationStart.mockClear();
    // jsdom measures no path length, and a Line only remembers its previous points once it has one.
    mockGetTotalLength(100);
  });

  afterEach(() => {
    restoreMockGetTotalLength();
  });

  it('does not start an animation when zooming a chart at rest', async () => {
    const { container, animationManager } = renderTestCase();
    await animationManager.completeAnimation();
    expectAnimationsStarted(1);
    const before = read(container);

    applyZoom(zoom);

    expect(animationManager.isAnimating()).toBe(false);
    expectAnimationsStarted(1);
    const after = read(container);
    expect(after.position).toBeCloseTo(zoomed(before.position));
    expect(after.value).toBeCloseTo(before.value);
  });

  it('keeps a running animation going through a zoom, and projects its frames', async () => {
    const { container, animationManager } = renderTestCase();
    await animationManager.completeAnimation();
    const start = read(container);
    clickButton(container);
    await animationManager.setAnimationProgress(0.5);
    expectAnimationsStarted(2);
    const halfway = read(container);
    expect(halfway.value).not.toBeCloseTo(start.value);

    applyZoom(zoom);

    // the same animation, at the same point in time, seen through the zoom
    expectAnimationsStarted(2);
    const zoomedHalfway = read(container);
    expect(zoomedHalfway.position).toBeCloseTo(zoomed(halfway.position));
    expect(zoomedHalfway.value).toBeCloseTo(halfway.value);

    /*
     * And it carries on from there instead of starting over: three quarters of the way from the start.
     * A restarted animation would be three quarters of the way from the halfway frame instead.
     */
    await animationManager.setAnimationProgress(0.75);
    const later = read(container);
    expect(later.value).toBeCloseTo(halfway.value + (halfway.value - start.value) / 2);
    await animationManager.completeAnimation();
    expectAnimationsStarted(2);
  });

  it('still animates a data change while zoomed', async () => {
    const { container, animationManager } = renderTestCase();
    await animationManager.completeAnimation();
    applyZoom(zoom);
    const before = read(container);

    clickButton(container);
    expectAnimationsStarted(2);
    await animationManager.setAnimationProgress(0.5);
    const halfway = read(container);
    await animationManager.completeAnimation();
    const after = read(container);

    expect(halfway.position).toBeCloseTo(before.position);
    expect(halfway.value).toBeCloseTo((before.value + after.value) / 2);
    expect(after.value).not.toBeCloseTo(before.value);
  });
});

describe('zoom of a series with the animation switched off', () => {
  type SwitchedProps = { isActive: boolean; variant: 'a' | 'b' };
  const switched = (Series: ComponentType<SwitchedProps>): ComponentType<{ children: ReactNode }> =>
    function TestCase({ children }: { children: ReactNode }) {
      const [isActive, setIsActive] = useState(false);
      const [variant, setVariant] = useState<'a' | 'b'>('a');
      return (
        <div>
          <button type="button" onClick={() => setIsActive(true)}>
            Animate
          </button>
          <input type="checkbox" onChange={() => setVariant('b')} />
          <Series isActive={isActive} variant={variant} />
          {children}
        </div>
      );
    };

  const cases: ReadonlyArray<{
    name: string;
    TestCase: ComponentType<{ children: ReactNode }>;
    read: (container: Element) => Point;
  }> = [
    {
      name: 'Line',
      TestCase: switched(({ isActive, variant }) => (
        <LineChart data={PageData} width={100} height={100}>
          <YAxis hide domain={[0, 10000]} />
          <Line dataKey={variant === 'a' ? 'uv' : 'pv'} isAnimationActive={isActive} animationEasing="linear" />
          <ZoomDispatcher />
        </LineChart>
      )),
      read: container => firstPathPoint(container, '.recharts-line-curve'),
    },
    {
      name: 'Area',
      TestCase: switched(({ isActive, variant }) => (
        <AreaChart data={PageData} width={100} height={100}>
          <YAxis hide domain={[0, 10000]} />
          <Area dataKey={variant === 'a' ? 'uv' : 'pv'} isAnimationActive={isActive} animationEasing="linear" />
          <ZoomDispatcher />
        </AreaChart>
      )),
      read: container => firstPathPoint(container, '.recharts-area-curve'),
    },
    {
      name: 'Bar',
      TestCase: switched(({ isActive, variant }) => (
        <BarChart data={PageData} width={100} height={100}>
          <YAxis hide domain={[0, 10000]} />
          <Bar dataKey={variant === 'a' ? 'uv' : 'pv'} isAnimationActive={isActive} animationEasing="linear" />
          <ZoomDispatcher />
        </BarChart>
      )),
      read: firstBar,
    },
    {
      name: 'Scatter',
      TestCase: switched(({ isActive, variant }) => (
        <ScatterChart width={100} height={100}>
          <XAxis dataKey="x" type="number" hide domain={[0, 5]} />
          <YAxis dataKey="y" type="number" hide domain={[0, 500]} />
          <Scatter data={variant === 'a' ? scatterA : scatterB} isAnimationActive={isActive} animationEasing="linear" />
          <ZoomDispatcher />
        </ScatterChart>
      )),
      read: firstSymbol,
    },
  ];

  beforeEach(() => mockGetTotalLength(100));
  afterEach(() => restoreMockGetTotalLength());

  it.each(cases)('$name follows the zoom, and stays in place when its animation is switched on', async testCase => {
    const { container, animationManager } = createSelectorTestCase(testCase.TestCase)();
    const before = testCase.read(container);
    applyZoom(ZOOM_X);
    const zoomedPoint = testCase.read(container);
    expect(zoomedPoint.x).toBeCloseTo(zoomed(before.x));
    expect(zoomedPoint.y).toBeCloseTo(before.y);

    clickButton(container);
    if (animationManager.isAnimating()) {
      await animationManager.setAnimationProgress(0.5);
    }
    expect(testCase.read(container).x).toBeCloseTo(zoomedPoint.x);
    expect(testCase.read(container).y).toBeCloseTo(zoomedPoint.y);
    if (animationManager.isAnimating()) {
      await animationManager.completeAnimation();
    }

    // A later change of the data animates from where the series is.
    const checkbox = container.querySelector('input');
    assertNotNull(checkbox);
    fireEvent.click(checkbox);
    await animationManager.setAnimationProgress(0.5);
    const halfway = testCase.read(container);
    await animationManager.completeAnimation();
    const after = testCase.read(container);
    expect(halfway.x).toBeCloseTo(zoomedPoint.x);
    expect(halfway.y).toBeCloseTo((zoomedPoint.y + after.y) / 2);
    expect(after.y).not.toBeCloseTo(zoomedPoint.y);
  });

  it('does not bring the items back to their un-zoomed positions', () => {
    const project = vi.fn((points: ReadonlyArray<Point>) => points);
    const projection = { x: { scale: 2, offset: -50 }, y: { scale: 1, offset: 0 } };
    const points: ReadonlyArray<Point> = [{ x: 1, y: 2 }];
    const { animation } = zoomAwareAnimation.step(null, points, points, projection, project, undefined, true);
    expect(animation.geometry).toBe(points);
    expect(animation.toZoomed(points, 1)).toBe(points);
    expect(project).not.toHaveBeenCalled();
  });

  it('keeps the elements in the document when a Brush moves the value axis', () => {
    const { container } = createSelectorTestCase(({ children }) => (
      <BarChart data={PageData} width={400} height={300}>
        <Bar dataKey="uv" isAnimationActive={false} />
        <Brush />
        {children}
      </BarChart>
    ))();
    const lastBar = () => Array.from(container.querySelectorAll('.recharts-bar-rectangle path')).pop();
    const bar = lastBar();
    assertNotNull(bar);
    const height = bar.getAttribute('height');
    const traveller = container.querySelector('.recharts-brush-traveller');
    assertNotNull(traveller);
    fireEvent.mouseDown(traveller, { clientX: 0 });
    fireEvent.mouseMove(window, { clientX: 280 });
    expect(lastBar()).toBe(bar);
    expect(bar.getAttribute('height')).not.toBe(height);
  });
});

describe('zooming a chart at rest', () => {
  const byLabel = (item: { payload?: unknown }) => JSON.stringify(item.payload);

  beforeEach(() => {
    mockGetTotalLength(100);
  });

  afterEach(() => {
    restoreMockGetTotalLength();
  });

  it.each([
    {
      name: 'Line',
      renderSeries: (matchBy: typeof byLabel) => (
        <LineChart data={PageData} width={100} height={100}>
          <Line dataKey="uv" animationMatchBy={matchBy} />
          <ZoomDispatcher />
        </LineChart>
      ),
    },
    {
      name: 'Area',
      renderSeries: (matchBy: typeof byLabel) => (
        <AreaChart data={PageData} width={100} height={100}>
          <Area dataKey="uv" animationMatchBy={matchBy} />
          <ZoomDispatcher />
        </AreaChart>
      ),
    },
    {
      name: 'Bar',
      renderSeries: (matchBy: typeof byLabel) => (
        <BarChart data={PageData} width={100} height={100}>
          <Bar dataKey="uv" animationMatchBy={matchBy} />
          <ZoomDispatcher />
        </BarChart>
      ),
    },
    {
      name: 'Scatter',
      renderSeries: (matchBy: typeof byLabel) => (
        <ScatterChart width={100} height={100}>
          <XAxis dataKey="x" type="number" />
          <YAxis dataKey="y" type="number" />
          <Scatter data={scatterA} animationMatchBy={matchBy} />
          <ZoomDispatcher />
        </ScatterChart>
      ),
    },
  ])('does not match the items of a $name with the previous ones', async ({ renderSeries }) => {
    const matchBy = vi.fn(byLabel);
    const { animationManager } = createSelectorTestCase(({ children }) => (
      <>
        {renderSeries(matchBy)}
        {children}
      </>
    ))();
    await animationManager.completeAnimation();
    matchBy.mockClear();

    applyZoom(ZOOM_X);
    applyZoom({ x: { start: 0.3, end: 0.8 }, y: FULL_VIEWPORT });

    expect(matchBy).not.toHaveBeenCalled();
  });

  it('does not compare the tooltip payloads of a Scatter', async () => {
    const { animationManager } = createSelectorTestCase(({ children }) => (
      <ScatterChart width={100} height={100}>
        <XAxis dataKey="x" type="number" />
        <YAxis dataKey="y" type="number" />
        <Scatter data={scatterA} />
        <ZoomDispatcher />
        {children}
      </ScatterChart>
    ))();
    await animationManager.completeAnimation();
    const keys = vi.spyOn(Object, 'keys');
    applyZoom(ZOOM_X);
    const compared = keys.mock.calls.filter(([object]) => 'graphicalItemId' in object && 'payload' in object);
    keys.mockRestore();
    expect(compared).toHaveLength(0);
  });
});

describe('zoom-aware animation of bars sized in pixels', () => {
  /*
   * A fixed `barSize` and the `barGap` between grouped bars stay the same number of pixels while the
   * zoom stretches the band around them, so no projection maps these bars before and after a zoom.
   */
  const TestCase = withToggle(({ variant }) => (
    <BarChart data={PageData} width={100} height={100} barSize={4} barGap={2}>
      <YAxis hide domain={[0, 10000]} />
      <Bar dataKey={variant === 'a' ? 'uv' : 'pv'} animationEasing="linear" onAnimationStart={onAnimationStart} />
      <Bar dataKey="amt" isAnimationActive={false} />
      <ZoomDispatcher />
    </BarChart>
  ));
  const renderTestCase = createSelectorTestCase(TestCase);

  const readBar = (container: Element) => {
    const bar = firstBarElement(container);
    return {
      center: Number(bar.getAttribute('x')) + Number(bar.getAttribute('width')) / 2,
      width: Number(bar.getAttribute('width')),
      value: Number(bar.getAttribute('y')),
    };
  };

  beforeEach(() => {
    onAnimationStart.mockClear();
  });

  it('does not start an animation when zooming a chart at rest, and keeps the bar size', async () => {
    const { container, animationManager } = renderTestCase();
    await animationManager.completeAnimation();
    const before = readBar(container);

    applyZoom(ZOOM_X);

    expect(animationManager.isAnimating()).toBe(false);
    expect(onAnimationStart).toHaveBeenCalledTimes(1);
    const after = readBar(container);
    expect(after.width).toBeCloseTo(4);
    expect(after.center).not.toBeCloseTo(before.center);
    expect(after.value).toBeCloseTo(before.value);
  });

  it('keeps a running animation going through a zoom', async () => {
    const { container, animationManager } = renderTestCase();
    await animationManager.completeAnimation();
    const start = readBar(container);
    clickButton(container);
    await animationManager.setAnimationProgress(0.5);
    const halfway = readBar(container);

    applyZoom(ZOOM_X);
    expect(onAnimationStart).toHaveBeenCalledTimes(2);
    expect(readBar(container).value).toBeCloseTo(halfway.value);

    await animationManager.setAnimationProgress(0.75);
    expect(readBar(container).value).toBeCloseTo(halfway.value + (halfway.value - start.value) / 2);
    await animationManager.completeAnimation();
    expect(onAnimationStart).toHaveBeenCalledTimes(2);
    expect(readBar(container).width).toBeCloseTo(4);
  });
});

describe('zoom-aware animation with a custom interpolator', () => {
  it('renders what the interpolator returns for the final frame, also while zoomed', async () => {
    const TestCase = ({ children }: { children: ReactNode }) => (
      <BarChart data={PageData} width={100} height={100}>
        <Bar dataKey="uv" animationInterpolateFn={() => []} />
        <ZoomDispatcher />
        {children}
      </BarChart>
    );
    const { container, animationManager } = createSelectorTestCase(TestCase)();
    await animationManager.completeAnimation();
    applyZoom(ZOOM_X);

    expect(container.querySelectorAll('.recharts-bar-rectangle')).toHaveLength(0);
  });

  it('works in pixels while zoomed, as when not zoomed', async () => {
    const received: Array<{ x: number; width: number }> = [];
    // every bar 3 pixels wide, wherever it is
    const narrowBars: AnimationInterpolateFn<BarRectangleItem, CartesianLayout> = items =>
      (items ?? []).flatMap(item => {
        if (item.status === 'removed') {
          return [];
        }
        received.push({ x: item.next.x, width: item.next.width });
        return [{ ...item.next, width: 3 }];
      });
    const TestCase = ({ children }: { children: ReactNode }) => (
      <BarChart data={PageData} width={100} height={100} barSize={4}>
        <Bar dataKey="uv" animationInterpolateFn={narrowBars} />
        <ZoomDispatcher />
        {children}
      </BarChart>
    );
    const { container, animationManager } = createSelectorTestCase(TestCase)();
    await animationManager.completeAnimation();
    received.length = 0;
    applyZoom(ZOOM_X);

    const bar = firstBarElement(container);
    expect(Number(bar.getAttribute('width'))).toBeCloseTo(3);
    expect(received[0]?.width).toBeCloseTo(4);
    expect(received[0]?.x).toBeCloseTo(Number(bar.getAttribute('x')));
  });

  it('animates a Scatter field that only the interpolator knows about, also when it changes together with the zoom', async () => {
    let width: number | undefined;
    const RecordWidth = (props: { width?: number }) => {
      width = props.width;
      return null;
    };
    const animateWidth: AnimationInterpolateFn<ScatterPointItem, CartesianLayout> = (items, t) =>
      (items ?? []).flatMap(item => {
        if (item.status === 'removed') {
          return [];
        }
        const from = item.status === 'matched' ? item.prev.width : 0;
        return [{ ...item.next, width: from + (item.next.width - from) * t }];
      });
    const TestCase = withToggle(({ variant }) => (
      <ScatterChart width={100} height={100}>
        <XAxis dataKey="x" type="number" hide domain={[0, 5]} />
        <YAxis dataKey="y" type="number" hide domain={[0, 500]} />
        <Scatter data={scatterA} animationEasing="linear" animationInterpolateFn={animateWidth} shape={RecordWidth}>
          {scatterA.map(({ x }) => (
            <Cell key={x} width={variant === 'a' ? 10 : 20} />
          ))}
        </Scatter>
        <ZoomDispatcher />
      </ScatterChart>
    ));
    const { container, animationManager } = createSelectorTestCase(TestCase)();
    await animationManager.completeAnimation();
    expect(width).toBeCloseTo(10);

    act(() => {
      dispatchZoom(ZOOM_X);
      container.querySelector('button')?.click();
    });
    await animationManager.setAnimationProgress(0.5);
    expect(width).toBeCloseTo(15);
    await animationManager.completeAnimation();
    expect(width).toBeCloseTo(20);
  });
});

describe('zoom-aware animation of scatter symbols', () => {
  it('animates the default interpolation in pixels, as when not zoomed', async () => {
    const shapeY: Array<number> = [];
    // The default interpolator moves cy, and keeps y (the corner of the symbol) at the target.
    const RecordY = (props: { y?: number }) => {
      if (props.y != null) {
        shapeY.push(props.y);
      }
      return null;
    };
    const TestCase = withToggle(({ variant }) => (
      <ScatterChart width={100} height={100}>
        <XAxis dataKey="x" type="number" hide domain={[0, 5]} />
        <YAxis dataKey="y" type="number" hide domain={[0, 500]} />
        <Scatter data={variant === 'a' ? scatterA : scatterB} animationEasing="linear" shape={RecordY} />
        <ZoomDispatcher />
      </ScatterChart>
    ));
    const { container, animationManager } = createSelectorTestCase(TestCase)();
    await animationManager.completeAnimation();
    clickButton(container);
    await animationManager.setAnimationProgress(0.5);
    applyZoom(ZOOM_Y);
    shapeY.length = 0;
    await animationManager.setAnimationProgress(0.75);
    const midway = shapeY[0];
    shapeY.length = 0;
    await animationManager.completeAnimation();

    expect(midway).toBeCloseTo(shapeY[0] ?? NaN);
  });
});

describe('zoom-aware animation registry', () => {
  /** Zooms in a layout effect on mount, the way to start zoomed, with or without registering. */
  function ZoomOnMount({ register }: { register: boolean }): null {
    const dispatch = useAppDispatch();
    useLayoutEffect(() => {
      if (register) {
        dispatch(setZoomAnimation(zoomAwareAnimation));
      }
      dispatch(setZoom(ZOOM_X));
    }, [dispatch, register]);
    return null;
  }

  function chartWithZoomOnMount(register: boolean) {
    return function TestCase({ children }: { children: ReactNode }) {
      const [zoomNow, setZoomNow] = useState(false);
      return (
        <div>
          <button type="button" onClick={() => setZoomNow(true)}>
            Zoom
          </button>
          <LineChart data={PageData} width={100} height={100}>
            <YAxis hide domain={[0, 10000]} />
            <Line dataKey="uv" animationEasing="linear" onAnimationStart={onAnimationStart} />
            {zoomNow && <ZoomOnMount register={register} />}
          </LineChart>
          {children}
        </div>
      );
    };
  }

  beforeEach(() => {
    onAnimationStart.mockClear();
    mockGetTotalLength(100);
  });

  afterEach(() => {
    restoreMockGetTotalLength();
  });

  it('animates the zoom of a chart when no zoom control registered', async () => {
    const { container, animationManager } = createSelectorTestCase(chartWithZoomOnMount(false))();
    await animationManager.completeAnimation();
    expect(onAnimationStart).toHaveBeenCalledTimes(1);

    clickButton(container);

    expect(onAnimationStart).toHaveBeenCalledTimes(2);
  });

  it('keeps a chart without zoom controls at rest when a Brush in a chart with the same syncId moves', async () => {
    const onTargetAnimationStart = vi.fn();
    const { container, animationManager } = createSelectorTestCase(({ children }) => (
      <>
        <LineChart data={PageData} width={100} height={100} syncId="brush-animation">
          <Line dataKey="uv" isAnimationActive={false} />
          <Brush />
        </LineChart>
        <LineChart className="target" data={PageData} width={100} height={100} syncId="brush-animation">
          <YAxis hide domain={[0, 10000]} />
          <Line dataKey="uv" animationEasing="linear" onAnimationStart={onTargetAnimationStart} />
          {children}
        </LineChart>
      </>
    ))();
    await animationManager.completeAnimation();
    const before = firstPathPoint(container, '.target .recharts-line-curve');
    onTargetAnimationStart.mockClear();
    const traveller = container.querySelector('.recharts-brush-traveller');
    assertNotNull(traveller);

    fireEvent.mouseDown(traveller, { clientX: 0 });
    fireEvent.mouseMove(window, { clientX: 20 });
    fireEvent.mouseMove(window, { clientX: 30 });

    expect(firstPathPoint(container, '.target .recharts-line-curve').x).toBeLessThan(before.x);
    expect(onTargetAnimationStart).not.toHaveBeenCalled();
    expect(animationManager.isAnimating()).toBe(false);
  });

  it('keeps a chart at rest when a zoom control that zooms on mount is added later', async () => {
    const { container, animationManager } = createSelectorTestCase(chartWithZoomOnMount(true))();
    await animationManager.completeAnimation();
    const before = firstPathPoint(container, '.recharts-line-curve');

    clickButton(container);

    expect(onAnimationStart).toHaveBeenCalledTimes(1);
    expect(animationManager.isAnimating()).toBe(false);
    expect(firstPathPoint(container, '.recharts-line-curve').x).toBeCloseTo(zoomed(before.x));
  });
});
