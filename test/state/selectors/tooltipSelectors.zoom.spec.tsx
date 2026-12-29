import React, { type ReactNode } from 'react';
import { act } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Bar, BarChart, Tooltip, XAxis, YAxis } from '../../../src';
import { useAppDispatch } from '../../../src/state/hooks';
import { setMouseOverAxisPointer } from '../../../src/state/tooltipSlice';
import { setAxisViewport } from '../../../src/state/zoomSlice';
import { selectChartOffsetInternal } from '../../../src/state/selectors/selectChartOffsetInternal';
import {
  selectActiveTooltipCoordinate,
  selectTooltipAxisScale,
  selectTooltipAxisTicks,
} from '../../../src/state/selectors/tooltipSelectors';
import type { AppDispatch } from '../../../src/state/store';
import type { CartesianLayout, ChartOffsetInternal, Coordinate, TickItem } from '../../../src/util/types';
import { assertNotNull } from '../../helper/assertNotNull';
import { createSelectorTestCase } from '../../helper/createSelectorTestCase';
import { useAppSelectorWithStableTest } from '../../helper/selectorTestHelpers';

const cartesianData = [
  { name: 'A', value: 10 },
  { name: 'B', value: 20 },
  { name: 'C', value: 30 },
  { name: 'D', value: 40 },
];

type ProbeCallbacks = {
  onDispatch: (dispatch: AppDispatch) => void;
  onTicks: (ticks: ReadonlyArray<TickItem> | undefined) => void;
  onOffset: (offset: ChartOffsetInternal | undefined) => void;
  onPointer: (coordinate: Coordinate | undefined) => void;
};

function SelectorProbes({ onDispatch, onTicks, onOffset, onPointer }: ProbeCallbacks): null {
  onDispatch(useAppDispatch());
  onTicks(useAppSelectorWithStableTest(selectTooltipAxisTicks));
  onOffset(useAppSelectorWithStableTest(selectChartOffsetInternal));
  onPointer(useAppSelectorWithStableTest(selectActiveTooltipCoordinate));
  return null;
}

function createCartesianChart(
  layout: CartesianLayout,
  defaultIndex: number | undefined,
  callbacks: ProbeCallbacks,
): React.ComponentType<{ children: ReactNode }> {
  return function CartesianChart({ children }): React.JSX.Element {
    return (
      <BarChart
        width={320}
        height={240}
        layout={layout}
        data={cartesianData}
        margin={{ top: 10, right: 20, bottom: 30, left: 40 }}
      >
        {layout === 'horizontal' ? <XAxis dataKey="name" /> : <XAxis type="number" dataKey="value" />}
        {layout === 'horizontal' ? <YAxis /> : <YAxis type="category" dataKey="name" />}
        <Bar dataKey="value" />
        <Tooltip defaultIndex={defaultIndex} />
        <SelectorProbes {...callbacks} />
        {children}
      </BarChart>
    );
  };
}

function getLastValue<T>(spy: { mock: { calls: ReadonlyArray<ReadonlyArray<T | undefined>> } }): T {
  const call = spy.mock.calls[spy.mock.calls.length - 1];
  const value = call?.[0];
  assertNotNull(value);
  return value;
}

function dispatchAndFlush(dispatch: AppDispatch | undefined, action: Parameters<AppDispatch>[0]): void {
  assertNotNull(dispatch);
  act(() => {
    dispatch(action);
    vi.runOnlyPendingTimers();
  });
}

describe('tooltip selectors with zoom', () => {
  it('applies the x viewport to a horizontal tooltip scale', () => {
    let dispatch: AppDispatch | undefined;
    const callbacks: ProbeCallbacks = {
      onDispatch: value => {
        dispatch = value;
      },
      onTicks: () => {},
      onOffset: () => {},
      onPointer: () => {},
    };
    const renderTestCase = createSelectorTestCase(createCartesianChart('horizontal', undefined, callbacks));
    const { spy } = renderTestCase(selectTooltipAxisScale);
    const fullScale = getLastValue(spy);

    dispatchAndFlush(dispatch, setAxisViewport({ dimension: 'x', viewport: { start: 0.25, end: 0.75 } }));

    const zoomedScale = getLastValue(spy);
    const fullRange = fullScale.range();
    const zoomedRange = zoomedScale.range();
    expect(zoomedRange[1] - zoomedRange[0]).toBeCloseTo((fullRange[1] - fullRange[0]) * 2);
  });

  it('applies the y viewport to a vertical tooltip scale', () => {
    let dispatch: AppDispatch | undefined;
    const callbacks: ProbeCallbacks = {
      onDispatch: value => {
        dispatch = value;
      },
      onTicks: () => {},
      onOffset: () => {},
      onPointer: () => {},
    };
    const renderTestCase = createSelectorTestCase(createCartesianChart('vertical', undefined, callbacks));
    const { spy } = renderTestCase(selectTooltipAxisScale);
    const fullScale = getLastValue(spy);

    dispatchAndFlush(dispatch, setAxisViewport({ dimension: 'y', viewport: { start: 0.25, end: 0.75 } }));

    const zoomedScale = getLastValue(spy);
    const fullRange = fullScale.range();
    const zoomedRange = zoomedScale.range();
    expect(zoomedRange[1] - zoomedRange[0]).toBeCloseTo((fullRange[1] - fullRange[0]) * 2);
  });

  it('keeps the stored perpendicular coordinate while following a zoomed horizontal index', () => {
    let dispatch: AppDispatch | undefined, ticks: ReadonlyArray<TickItem> | undefined;
    const callbacks: ProbeCallbacks = {
      onDispatch: value => {
        dispatch = value;
      },
      onTicks: value => {
        ticks = value;
      },
      onOffset: () => {},
      onPointer: () => {},
    };
    const renderTestCase = createSelectorTestCase(createCartesianChart('horizontal', undefined, callbacks));
    const { spy } = renderTestCase(selectActiveTooltipCoordinate);
    const storedY = 83;

    const chartDispatch = dispatch;
    assertNotNull(chartDispatch);
    act(() => {
      chartDispatch(setAxisViewport({ dimension: 'x', viewport: { start: 0.25, end: 0.75 } }));
      vi.runOnlyPendingTimers();
    });

    const activeTick = ticks?.find(tick => tick.index === 1);
    assertNotNull(activeTick);
    act(() => {
      chartDispatch(setMouseOverAxisPointer({ pointer: { relativeX: activeTick.coordinate, relativeY: storedY } }));
      vi.runOnlyPendingTimers();
    });

    expect(getLastValue(spy)).toEqual({ x: activeTick.coordinate, y: storedY });
  });

  it('keeps the stored perpendicular coordinate while following a zoomed vertical index', () => {
    let dispatch: AppDispatch | undefined, ticks: ReadonlyArray<TickItem> | undefined;
    const callbacks: ProbeCallbacks = {
      onDispatch: value => {
        dispatch = value;
      },
      onTicks: value => {
        ticks = value;
      },
      onOffset: () => {},
      onPointer: () => {},
    };
    const renderTestCase = createSelectorTestCase(createCartesianChart('vertical', undefined, callbacks));
    const { spy } = renderTestCase(selectActiveTooltipCoordinate);
    const storedX = 150;

    const chartDispatch = dispatch;
    assertNotNull(chartDispatch);
    act(() => {
      chartDispatch(setAxisViewport({ dimension: 'y', viewport: { start: 0.25, end: 0.75 } }));
      vi.runOnlyPendingTimers();
    });

    const activeTick = ticks?.find(tick => tick.index === 2);
    assertNotNull(activeTick);
    act(() => {
      chartDispatch(setMouseOverAxisPointer({ pointer: { relativeX: storedX, relativeY: activeTick.coordinate } }));
      vi.runOnlyPendingTimers();
    });

    expect(getLastValue(spy)).toEqual({ x: storedX, y: activeTick.coordinate });
  });

  it('falls back to the default index coordinate without stored interaction coordinates', () => {
    let dispatch: AppDispatch | undefined,
      ticks: ReadonlyArray<TickItem> | undefined,
      offset: ChartOffsetInternal | undefined;
    const callbacks: ProbeCallbacks = {
      onDispatch: value => {
        dispatch = value;
      },
      onTicks: value => {
        ticks = value;
      },
      onOffset: value => {
        offset = value;
      },
      onPointer: () => {},
    };
    const renderTestCase = createSelectorTestCase(createCartesianChart('horizontal', 2, callbacks));
    const { spy } = renderTestCase(selectActiveTooltipCoordinate);

    expect(dispatch).toBeDefined();
    const activeTick = ticks?.find(tick => tick.index === 2);
    assertNotNull(activeTick);
    assertNotNull(offset);
    const chartOffset = offset;
    expect(getLastValue(spy)).toEqual({
      x: activeTick.coordinate,
      y: (chartOffset.top + 240) / 2,
    });
  });
});
