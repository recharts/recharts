import React, { ReactElement, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { act } from '@testing-library/react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  Scatter,
  ScatterChart,
  XAxis,
  YAxis,
} from '../../src';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { assertNotNull } from '../helper/assertNotNull';
import { mockGetTotalLength, restoreMockGetTotalLength } from '../helper/mockGetTotalLength';

/*
 * The `animationMatchBy` and `animationInterpolateFn` props type the item `payload` as the data point.
 * These tests check that at runtime, `payload` really is the data point:
 * they record what `animationMatchBy` receives after the data changes.
 *
 * Funnel is different: its payload is the data point prepared for rendering, see Funnel.fill.spec.tsx.
 */

type DataPoint = { name: string; value: number; x: number };

const initialData: ReadonlyArray<DataPoint> = [
  { name: 'a', value: 10, x: 1 },
  { name: 'b', value: 20, x: 2 },
];
const nextData: ReadonlyArray<DataPoint> = [
  { name: 'a', value: 15, x: 1 },
  { name: 'b', value: 25, x: 2 },
  { name: 'c', value: 35, x: 3 },
];

type MatchBy = (item: { payload?: unknown }) => string | number | null;

function createChangingDataTestCase(renderChart: (data: ReadonlyArray<DataPoint>, matchBy: MatchBy) => ReactElement) {
  const matchBy = vi.fn((item: { payload?: unknown }): string | number | null => {
    const { payload } = item;
    return payload != null && typeof payload === 'object' && 'name' in payload && typeof payload.name === 'string'
      ? payload.name
      : null;
  });

  function ChangingDataChart() {
    const [data, setData] = useState(initialData);
    return (
      <>
        <button type="button" onClick={() => setData(nextData)}>
          change data
        </button>
        {renderChart(data, matchBy)}
      </>
    );
  }

  const renderTestCase = createSelectorTestCase(ChangingDataChart);

  return async (): Promise<ReadonlyArray<unknown>> => {
    const { container, animationManager } = renderTestCase();
    await animationManager.completeAnimation();
    const button = container.querySelector('button');
    assertNotNull(button);
    act(() => button.click());
    return matchBy.mock.calls.map(([item]) => item.payload);
  };
}

function expectDataPointPayloads(payloads: ReadonlyArray<unknown>) {
  expect(payloads.length).toBeGreaterThan(0);
  payloads.forEach(payload => {
    // the very same object as one of the data points, not a copy or a wrapper
    expect([...initialData, ...nextData]).toContain(payload);
  });
}

describe('animationMatchBy item payload is the data point', () => {
  it('Bar', async () => {
    const run = createChangingDataTestCase((data, matchBy) => (
      <BarChart width={400} height={400} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Bar dataKey="value" isAnimationActive animationMatchBy={matchBy} />
      </BarChart>
    ));
    expectDataPointPayloads(await run());
  });

  it('Area', async () => {
    const run = createChangingDataTestCase((data, matchBy) => (
      <AreaChart width={400} height={400} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Area dataKey="value" isAnimationActive animationMatchBy={matchBy} />
      </AreaChart>
    ));
    expectDataPointPayloads(await run());
  });

  it('Line', async () => {
    const run = createChangingDataTestCase((data, matchBy) => (
      <LineChart width={400} height={400} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Line dataKey="value" isAnimationActive animationMatchBy={matchBy} />
      </LineChart>
    ));
    // jsdom measures no path length, and a Line only remembers its previous points once it has one.
    mockGetTotalLength(100);
    try {
      expectDataPointPayloads(await run());
    } finally {
      restoreMockGetTotalLength();
    }
  });

  it('Scatter', async () => {
    const run = createChangingDataTestCase((data, matchBy) => (
      <ScatterChart width={400} height={400}>
        <XAxis dataKey="x" type="number" />
        <YAxis dataKey="value" />
        <Scatter data={data} isAnimationActive animationMatchBy={matchBy} />
      </ScatterChart>
    ));
    expectDataPointPayloads(await run());
  });

  it('RadialBar', async () => {
    const run = createChangingDataTestCase((data, matchBy) => (
      <RadialBarChart width={400} height={400} data={data}>
        <RadialBar dataKey="value" isAnimationActive animationMatchBy={matchBy} />
      </RadialBarChart>
    ));
    expectDataPointPayloads(await run());
  });

  it('Radar', async () => {
    const run = createChangingDataTestCase((data, matchBy) => (
      <RadarChart width={400} height={400} data={data}>
        <PolarAngleAxis dataKey="name" />
        <Radar dataKey="value" isAnimationActive animationMatchBy={matchBy} />
      </RadarChart>
    ));
    expectDataPointPayloads(await run());
  });

  it('Pie gets a copy of the data point, with the props of its Cell if it has one', async () => {
    const run = createChangingDataTestCase((data, matchBy) => (
      <PieChart width={400} height={400}>
        <Pie data={data} dataKey="value" nameKey="name" isAnimationActive animationMatchBy={matchBy} />
      </PieChart>
    ));
    const payloads = await run();
    expect(payloads.length).toBeGreaterThan(0);
    payloads.forEach(payload => {
      expect([...initialData, ...nextData]).toContainEqual(payload);
    });
  });
});
