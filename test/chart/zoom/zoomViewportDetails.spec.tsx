import React from 'react';
import { describe, expect, it } from 'vitest';
import { Brush, Line, LineChart, Scatter, ScatterChart, XAxis, YAxis } from '../../../src';
import { selectZoomViewportDetails } from '../../../src/chart/zoom/zoomViewportDetails';
import { createSelectorTestCase } from '../../helper/createSelectorTestCase';
import { expectLastCalledWith } from '../../helper/expectLastCalledWith';

const data = Array.from({ length: 10 }, (_, index) => ({ name: `#${index}`, value: index * 10 }));

describe('selectZoomViewportDetails', () => {
  it('reports visible numeric boundaries and every intersecting category band', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart
        width={400}
        height={300}
        data={data}
        zoomViewport={{ x: { start: 0.22, end: 0.78 }, y: { start: 0.25, end: 0.75 } }}
      >
        <XAxis dataKey="name" />
        <YAxis dataKey="value" type="number" domain={[0, 90]} />
        <Line dataKey="value" isAnimationActive={false} />
        {children}
      </LineChart>
    ));
    const { spy } = renderTestCase(selectZoomViewportDetails);

    expectLastCalledWith(spy, {
      xAxes: [
        {
          axisId: 0,
          domain: ['#2', '#3', '#4', '#5', '#6', '#7'],
          indexRange: { startIndex: 2, endIndex: 7 },
        },
      ],
      yAxes: [
        {
          axisId: 0,
          domain: [22.5, 67.5],
          indexRange: { startIndex: 3, endIndex: 6 },
        },
      ],
    });
  });

  it('returns Date boundaries for a time scale', () => {
    const firstDay = Date.UTC(2024, 0, 1);
    const timeData = Array.from({ length: 4 }, (_, index) => ({
      time: new Date(firstDay + index * 24 * 60 * 60 * 1000),
      value: index,
    }));
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart width={400} height={300} data={timeData} zoomViewport={{ x: { start: 0.25, end: 0.75 } }}>
        <XAxis dataKey="time" type="number" scale="time" domain={['dataMin', 'dataMax']} />
        <YAxis type="number" domain={[0, 3]} />
        <Line dataKey="value" isAnimationActive={false} />
        {children}
      </LineChart>
    ));
    const { spy } = renderTestCase(selectZoomViewportDetails);

    expect(spy).toHaveBeenLastCalledWith(
      expect.objectContaining({
        xAxes: [
          {
            axisId: 0,
            domain: [new Date(firstDay + 18 * 60 * 60 * 1000), new Date(firstDay + 54 * 60 * 60 * 1000)],
            indexRange: { startIndex: 1, endIndex: 2 },
          },
        ],
      }),
    );
  });

  it('reports reversed vertical axes independently by axis id', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart
        width={400}
        height={300}
        layout="vertical"
        data={data}
        zoomViewport={{ x: { start: 0.25, end: 0.75 }, y: { start: 0.22, end: 0.78 } }}
      >
        <XAxis xAxisId="value-bottom" dataKey="value" type="number" domain={[0, 90]} reversed />
        <XAxis xAxisId="value-top" dataKey="value" type="number" domain={[0, 90]} reversed orientation="top" />
        <YAxis yAxisId="category-left" dataKey="name" type="category" reversed />
        <YAxis yAxisId="category-right" dataKey="name" type="category" reversed orientation="right" />
        <Line xAxisId="value-bottom" yAxisId="category-left" dataKey="value" isAnimationActive={false} />
        {children}
      </LineChart>
    ));
    const { spy } = renderTestCase(selectZoomViewportDetails);

    expect(spy).toHaveBeenLastCalledWith(
      expect.objectContaining({
        xAxes: expect.arrayContaining([
          expect.objectContaining({
            axisId: 'value-bottom',
            domain: [22.5, 67.5],
            indexRange: { startIndex: 3, endIndex: 6 },
          }),
          expect.objectContaining({
            axisId: 'value-top',
            domain: [22.5, 67.5],
            indexRange: { startIndex: 3, endIndex: 6 },
          }),
        ]),
        yAxes: expect.arrayContaining([
          expect.objectContaining({
            axisId: 'category-left',
            domain: ['#2', '#3', '#4', '#5', '#6', '#7'],
            indexRange: { startIndex: 2, endIndex: 7 },
          }),
          expect.objectContaining({
            axisId: 'category-right',
            domain: ['#2', '#3', '#4', '#5', '#6', '#7'],
            indexRange: { startIndex: 2, endIndex: 7 },
          }),
        ]),
      }),
    );
  });

  it('maps Brush-visible indexes back to chart-level data indexes', () => {
    const numericData = Array.from({ length: 10 }, (_, index) => ({ x: index, y: index }));
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart width={400} height={300} data={numericData} zoomViewport={{ x: { start: 0.25, end: 0.75 } }}>
        <XAxis dataKey="x" type="number" domain={['dataMin', 'dataMax']} />
        <YAxis dataKey="y" type="number" domain={['dataMin', 'dataMax']} />
        <Line dataKey="y" isAnimationActive={false} />
        <Brush startIndex={3} endIndex={7} />
        {children}
      </LineChart>
    ));
    const { spy } = renderTestCase(selectZoomViewportDetails);

    expect(spy).toHaveBeenLastCalledWith(
      expect.objectContaining({
        xAxes: [expect.objectContaining({ domain: [4, 6], indexRange: { startIndex: 4, endIndex: 6 } })],
        yAxes: [expect.objectContaining({ domain: [3, 7], indexRange: { startIndex: 3, endIndex: 7 } })],
      }),
    );
  });

  it('omits a single index range when visible rows in chart-level scatter data are not contiguous', () => {
    const scatterData = [
      { x: 0, y: 0 },
      { x: 10, y: 1 },
      { x: 2, y: 2 },
      { x: 8, y: 3 },
      { x: 4, y: 4 },
      { x: 6, y: 5 },
    ];
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <ScatterChart width={400} height={300} data={scatterData} zoomViewport={{ x: { start: 0, end: 0.4 } }}>
        <XAxis dataKey="x" type="number" domain={[0, 10]} />
        <YAxis dataKey="y" type="number" domain={[0, 5]} />
        <Scatter dataKey="y" />
        {children}
      </ScatterChart>
    ));
    const { spy } = renderTestCase(selectZoomViewportDetails);

    expect(spy).toHaveBeenLastCalledWith(
      expect.objectContaining({
        xAxes: [expect.objectContaining({ domain: [0, 4], indexRange: undefined })],
      }),
    );
  });

  it('omits chart-level index ranges when a graphical item provides its own data', () => {
    const itemData = data.slice(0, 6);
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart width={400} height={300} data={data} zoomViewport={{ x: { start: 0.25, end: 0.75 } }}>
        <XAxis dataKey="name" />
        <YAxis dataKey="value" type="number" domain={[0, 90]} />
        <Line data={itemData} dataKey="value" isAnimationActive={false} />
        {children}
      </LineChart>
    ));
    const { spy } = renderTestCase(selectZoomViewportDetails);

    expect(spy).toHaveBeenLastCalledWith(
      expect.objectContaining({
        xAxes: [expect.objectContaining({ indexRange: undefined })],
        yAxes: [expect.objectContaining({ indexRange: undefined })],
      }),
    );
  });
});
