import React, { ReactNode } from 'react';
import { act } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Line, LineChart, YAxis } from '../../src';
import { useAppDispatch } from '../../src/state/hooks';
import { useRegisterZoomAnimation } from '../../src/animation/zoomAnimationRegistry';
import { zoomAwareAnimation } from '../../src/animation/zoomAwareAnimation';
import { setZoom, ZoomState } from '../../src/state/zoomSlice';
import { FULL_VIEWPORT } from '../../src/util/zoom/viewport';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { assertNotNull } from '../helper/assertNotNull';

/*
 * The chart is 100x100 without visible axes, so its plot spans 5 to 95 on both dimensions.
 * Zooming x into [0.25, 0.75] moves every x position p to 2p - 50 and leaves y alone.
 */
const ZOOM_X: ZoomState = { x: { start: 0.25, end: 0.75 }, y: FULL_VIEWPORT };
const zoomed = (x: number): number => 2 * x - 50;

// Steep and flat segments in turn: stretching x lengthens the flat ones far more than the steep ones.
const data = [{ v: 0 }, { v: 100 }, { v: 100 }, { v: 0 }, { v: 0 }, { v: 100 }];

type Point = { x: number; y: number };

function pathPoints(d: string): ReadonlyArray<Point> {
  return Array.from(d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g), match => ({ x: Number(match[1]), y: Number(match[2]) }));
}

type Segment = { from: Point; to: Point; length: number };

function segments(d: string): ReadonlyArray<Segment> {
  const points = pathPoints(d);
  return points.slice(1).map((to, index) => {
    const from = points[index] ?? to;
    return { from, to, length: Math.hypot(to.x - from.x, to.y - from.y) };
  });
}

function measure(path: Element): number {
  return segments(path.getAttribute('d') ?? '').reduce((length, segment) => length + segment.length, 0);
}

/** jsdom measures no SVG, so measure the polyline that a linear Line draws. */
function polylineLength(this: SVGElement): number {
  return measure(this);
}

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

/** The x position where the drawn part of the line ends. */
function revealEndX(container: Element): number {
  const path = container.querySelector('.recharts-line-curve');
  assertNotNull(path);
  const visible = parseFloat(path.getAttribute('stroke-dasharray') ?? '');
  expect(Number.isFinite(visible)).toBe(true);
  let remaining = visible;
  let end = 0;
  for (const { from, to, length } of segments(path.getAttribute('d') ?? '')) {
    end = to.x;
    if (remaining <= length) {
      return from.x + ((to.x - from.x) * remaining) / length;
    }
    remaining -= length;
  }
  return end;
}

function TestCase({ children }: { children: ReactNode }) {
  return (
    <LineChart data={data} width={100} height={100}>
      <YAxis hide domain={[0, 100]} />
      <Line dataKey="v" animationEasing="linear" />
      <ZoomDispatcher />
      {children}
    </LineChart>
  );
}

describe('Line drawing in while zoomed', () => {
  const renderTestCase = createSelectorTestCase(TestCase);

  beforeEach(() => {
    // @ts-expect-error jsdom has no getTotalLength
    SVGElement.prototype.getTotalLength = polylineLength;
  });

  afterEach(() => {
    // @ts-expect-error jsdom has no getTotalLength
    delete SVGElement.prototype.getTotalLength;
  });

  it('keeps the drawn part ending at the same place in the data when zooming in', async () => {
    const { container, animationManager } = renderTestCase();
    await animationManager.setAnimationProgress(0.5);
    const before = revealEndX(container);

    applyZoom(ZOOM_X);
    expect(revealEndX(container)).toBeCloseTo(zoomed(before), 1);
  });

  it('carries on from there, as if it had been zoomed all along', async () => {
    const { container, animationManager } = renderTestCase();
    await animationManager.setAnimationProgress(0.4);
    applyZoom(ZOOM_X);
    applyZoom({ x: FULL_VIEWPORT, y: FULL_VIEWPORT });
    applyZoom(ZOOM_X);
    await animationManager.setAnimationProgress(0.7);
    const afterZooming = revealEndX(container);

    const { container: reference, animationManager: referenceManager } = renderTestCase();
    await referenceManager.setAnimationProgress(0.7);
    const notZoomed = revealEndX(reference);

    expect(afterZooming).toBeCloseTo(zoomed(notZoomed), 1);
  });

  it('hides the rest of the line on the render that zooms in, before the path is measured again', async () => {
    const { container, animationManager } = renderTestCase();
    await animationManager.setAnimationProgress(0.05);

    // only the render that zooms: the browser paints it before the next animation frame
    act(() => {
      dispatchZoom(ZOOM_X);
    });

    const path = container.querySelector('.recharts-line-curve');
    assertNotNull(path);
    const [dash = NaN, gap = NaN] = (path.getAttribute('stroke-dasharray') ?? '').split(/[\s,]+/).map(parseFloat);
    // a dash pattern shorter than the path repeats, and draws a second piece of line further on
    expect(dash + gap).toBeGreaterThanOrEqual(measure(path));
  });
});
