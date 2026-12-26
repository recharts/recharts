import React, { StrictMode, useState } from 'react';
import { assert, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render } from '@testing-library/react';
import { Bar, BarChart, BarShapeProps, Brush, Scatter, ScatterChart, useZoom, XAxis, ZoomAndPan } from '../../src';
import { noop } from '../../src/util/DataUtils';
import { useAppSelector } from '../../src/state/hooks';
import type { TooltipPayloadConfiguration } from '../../src/state/tooltipSlice';

type Point = { x: number; uv: number };

const makeData = (length: number): ReadonlyArray<Point> => Array.from({ length }, (_, x) => ({ x, uv: 1 + (x % 10) }));

const data = makeData(1000);
const size = { width: 500, height: 300 };

/** Which data entries any render has drawn, also one that was replaced before the browser could paint it. */
const drawn = new Set<number>();
const drawBar = ({ index }: BarShapeProps) => {
  drawn.add(index);
  return <g />;
};

/** Every viewport that a render of the chart has seen since there is a series to draw. */
const viewports = vi.fn();
function ViewportProbe(): null {
  const { viewport } = useZoom();
  const hasSeries = useAppSelector(state => state.graphicalItems.cartesianItems.length > 0);
  if (hasSeries) {
    viewports(viewport.x);
  }
  return null;
}

describe('first render of a Brush with startIndex and endIndex', () => {
  beforeEach(() => {
    drawn.clear();
    viewports.mockClear();
  });

  /** A custom shape is drawn up to the width of the plot area away, so three times as many as are selected. */
  const expectOnlySelectionDrawn = () => {
    expect(drawn.size).toBeGreaterThanOrEqual(100);
    expect(drawn.size).toBeLessThanOrEqual(302);
    expect(drawn).toContain(450);
    expect(drawn).toContain(549);
  };

  it('never draws all the data', () => {
    render(
      <BarChart {...size} data={data}>
        <Bar dataKey="uv" isAnimationActive={false} shape={drawBar} />
        <Brush startIndex={450} endIndex={549} />
      </BarChart>,
    );
    expectOnlySelectionDrawn();
  });

  it('never draws all the data when the Brush comes before the axis and the series', () => {
    render(
      <BarChart {...size} data={data}>
        <Brush startIndex={450} endIndex={549} />
        <XAxis dataKey="x" />
        <Bar dataKey="uv" isAnimationActive={false} shape={drawBar} />
      </BarChart>,
    );
    expectOnlySelectionDrawn();
  });

  it('never draws all the data when the Brush and the series mount later than the chart', () => {
    let show: () => void = noop;
    const Later = () => {
      const [isShown, setIsShown] = useState(false);
      show = () => setIsShown(true);
      return (
        isShown && (
          <>
            <Bar dataKey="uv" isAnimationActive={false} shape={drawBar} />
            <Brush startIndex={450} endIndex={549} />
          </>
        )
      );
    };
    render(
      <BarChart {...size} data={data}>
        <Later />
      </BarChart>,
    );
    expect(drawn.size).toBe(0);
    act(() => show());
    expectOnlySelectionDrawn();
  });

  it('never draws all the data when the data comes later than the chart', () => {
    const renderChart = (chartData: ReadonlyArray<Point>) => (
      <BarChart {...size} data={chartData}>
        <Bar dataKey="uv" isAnimationActive={false} shape={drawBar} />
        <Brush startIndex={450} endIndex={549} />
      </BarChart>
    );
    const { rerender } = render(renderChart([]));
    expect(drawn.size).toBe(0);
    rerender(renderChart(data));
    expectOnlySelectionDrawn();
  });

  it('shows the selection already in the first render that has a series', () => {
    render(
      <BarChart {...size} data={data}>
        <Bar dataKey="uv" isAnimationActive={false} />
        <Brush startIndex={450} endIndex={549} />
        <ViewportProbe />
      </BarChart>,
    );
    expect(viewports).toHaveBeenCalled();
    viewports.mock.calls.forEach(([viewport]) => {
      expect(viewport.start).toBeCloseTo(0.45);
      expect(viewport.end).toBeCloseTo(0.55);
    });
  });

  it('does not report the indexes that the props ask for', () => {
    const onChange = vi.fn();
    render(
      <StrictMode>
        <BarChart {...size} data={data}>
          <Bar dataKey="uv" isAnimationActive={false} />
          <Brush startIndex={450} endIndex={549} onChange={onChange} />
        </BarChart>
      </StrictMode>,
    );
    expect(onChange).not.toHaveBeenCalled();
  });

  it.each(['before', 'after'] as const)('never draws all the data with a ZoomAndPan %s the Brush', position => {
    render(
      <BarChart {...size} data={data}>
        {position === 'before' && <ZoomAndPan maxZoom={10} />}
        <Bar dataKey="uv" isAnimationActive={false} shape={drawBar} />
        <Brush startIndex={450} endIndex={549} />
        {position === 'after' && <ZoomAndPan maxZoom={10} />}
      </BarChart>,
    );
    expectOnlySelectionDrawn();
  });

  it.each(['before', 'after'] as const)('never exceeds the maxZoom of a ZoomAndPan %s the Brush', position => {
    render(
      <BarChart {...size} data={data}>
        {position === 'before' && <ZoomAndPan maxZoom={2} />}
        <Bar dataKey="uv" isAnimationActive={false} />
        <Brush startIndex={450} endIndex={549} />
        {position === 'after' && <ZoomAndPan maxZoom={2} />}
        <ViewportProbe />
      </BarChart>,
    );
    expect(viewports).toHaveBeenCalled();
    viewports.mock.calls.forEach(([viewport]) => {
      expect(viewport.end - viewport.start).toBeCloseTo(0.5);
    });
  });

  it('moves a synchronised chart that mounts together with it', () => {
    const probe = vi.fn();
    const Probe = (): null => {
      probe(useZoom().viewport.x);
      return null;
    };
    render(
      <>
        <BarChart {...size} data={data} syncId="first-render">
          <Bar dataKey="uv" isAnimationActive={false} />
          <Brush startIndex={450} endIndex={549} />
        </BarChart>
        <BarChart {...size} data={data} syncId="first-render">
          <Bar dataKey="uv" isAnimationActive={false} />
          <Probe />
        </BarChart>
      </>,
    );
    expect(probe.mock.lastCall?.[0].start).toBeCloseTo(0.45);
    expect(probe.mock.lastCall?.[0].end).toBeCloseTo(0.55);
  });
});

describe('Tooltip payload of a Scatter', () => {
  it('is stored without walking through the payload of every point', () => {
    const stored = vi.fn<(payloads: ReadonlyArray<TooltipPayloadConfiguration> | undefined) => void>();
    const Probe = (): null => {
      stored(useAppSelector(state => state.tooltip.tooltipItemPayloads));
      return null;
    };
    render(
      <ScatterChart {...size} data={makeData(10)}>
        <XAxis dataKey="x" type="number" />
        <Scatter dataKey="uv" isAnimationActive={false} />
        <Probe />
      </ScatterChart>,
    );
    const payloads = stored.mock.lastCall?.[0]?.[0]?.dataDefinedOnItem;
    assert(Array.isArray(payloads));
    expect(payloads).toHaveLength(10);
    const firstPayload: unknown = payloads[0];
    // The store freezes everything it walks through.
    expect(Object.isFrozen(firstPayload)).toBe(false);
  });
});
