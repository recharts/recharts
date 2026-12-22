/*
 * Reproducing https://github.com/recharts/recharts/issues/3044
 * https://codesandbox.io/p/sandbox/recharts-issue-template-forked-yhhnky
 */
import React from 'react';
import { render } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { createSelectorTestCase } from '../../helper/createSelectorTestCase';
import { Bar, ComposedChart, Legend, Line, Tooltip, useActiveTooltipDataPoints, XAxis, YAxis } from '../../../src';
import { expectLines } from '../../helper/expectLine';
import {
  selectAxisScale,
  selectCartesianGraphicalItemsData,
  selectDisplayedData,
} from '../../../src/state/selectors/axisSelectors';
import { selectActiveTooltipIndex } from '../../../src/state/selectors/tooltipSelectors';
import { expectTooltipPayload, showTooltipOnCoordinate } from './tooltipTestHelpers';
import { composedChartMouseHoverTooltipSelector } from './tooltipMouseHoverSelectors';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { expectLastCalledWith } from '../../helper/expectLastCalledWith';
import { assertNotNull } from '../../helper/assertNotNull';

describe('Tooltip in chart with multiple data arrays', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 100, height: 100 });
  });

  const data1 = [
    { xAxis: 10, y1: 4 },
    { xAxis: 20, y1: 10 },
    { xAxis: 30, y1: 6 },
    { xAxis: 40, y1: 8 },
  ];

  const data2 = [
    { xAxis: 5, y2: 9 },
    { xAxis: 12, y2: 7 },
    { xAxis: 13, y2: 8 },
    { xAxis: 18, y2: 12 },
    { xAxis: 25, y2: 12 },
    { xAxis: 30, y2: 12 },
  ];

  describe('with default props', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <ComposedChart width={500} height={300}>
        <XAxis dataKey="xAxis" type="number" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line dataKey="y1" data={data1} />
        <Line dataKey="y2" data={data2} />
        {children}
      </ComposedChart>
    ));

    it('should select activeTooltipDataPoints', () => {
      const { container, spy } = renderTestCase(useActiveTooltipDataPoints);

      expectLastCalledWith(spy, undefined);
      expect(spy).toHaveBeenCalledTimes(1);

      showTooltipOnCoordinate(container, composedChartMouseHoverTooltipSelector, { clientX: 387.5, clientY: 100 });

      expectLastCalledWith(spy, [
        { xAxis: 30, y1: 6 },
        { xAxis: 30, y2: 12 },
      ]);
      expect(spy).toHaveBeenCalledTimes(2);

      // it is important that the data points are equal by reference because ActivePoints uses strict equality to compare them
      const activePoints = spy.mock.calls[spy.mock.calls.length - 1][0];
      assertNotNull(activePoints);
      expect(activePoints[0]).toBe(data1[2]);
      expect(activePoints[1]).toBe(data2[5]);
    });

    it('should render two lines', () => {
      const { container } = renderTestCase();
      expectLines(container, [
        { d: 'M172.5,111.667L280,31.667L387.5,85L495,58.333' },
        { d: 'M118.75,45L194,71.667L204.75,58.333L258.5,5L333.75,5L387.5,5' },
      ]);
    });

    it('should select individual items data', () => {
      const { spy } = renderTestCase(state => selectCartesianGraphicalItemsData(state, 'xAxis', 0));

      expectLastCalledWith(spy, [
        { xAxis: 10, y1: 4 },
        { xAxis: 20, y1: 10 },
        { xAxis: 30, y1: 6 },
        { xAxis: 40, y1: 8 },
        { xAxis: 5, y2: 9 },
        { xAxis: 12, y2: 7 },
        { xAxis: 13, y2: 8 },
        { xAxis: 18, y2: 12 },
        { xAxis: 25, y2: 12 },
        { xAxis: 30, y2: 12 },
      ]);
      expect(spy).toHaveBeenCalledTimes(3);
    });

    it('should select displayed data', () => {
      const { spy } = renderTestCase(state => selectDisplayedData(state, 'xAxis', 0, false));

      expectLastCalledWith(spy, [
        { xAxis: 10, y1: 4 },
        { xAxis: 20, y1: 10 },
        { xAxis: 30, y1: 6 },
        { xAxis: 40, y1: 8 },
        { xAxis: 5, y2: 9 },
        { xAxis: 12, y2: 7 },
        { xAxis: 13, y2: 8 },
        { xAxis: 18, y2: 12 },
        { xAxis: 25, y2: 12 },
        { xAxis: 30, y2: 12 },
      ]);
      expect(spy).toHaveBeenCalledTimes(3);
    });

    it('should select scale', () => {
      const { spy } = renderTestCase(state => selectAxisScale(state, 'xAxis', 0, false));

      expectLastCalledWith(
        spy,
        expect.toBeRechartsScale({
          domain: [0, 40],
          range: [65, 495],
        }),
      );
      expect(spy).toHaveBeenCalledTimes(4);
      const scale = spy.mock.calls[2][0];
      assertNotNull(scale);
      const chartX1 = scale.map(5);
      expect(chartX1).toBe(118.75);

      const chartX2 = scale.map(30);
      expect(chartX2).toBe(387.5);

      const chartX3 = scale.map(40);
      expect(chartX3).toBe(495);
    });

    it('should highlight the first dot when hovering the first xaxis tick', () => {
      const { container, spy } = renderTestCase(selectActiveTooltipIndex);
      expectLastCalledWith(spy, null);

      showTooltipOnCoordinate(container, composedChartMouseHoverTooltipSelector, { clientX: 118.75, clientY: 100 });
      // this is 4 because the tick is at xAxis=5 which is the fifth point in the displayedData array
      expectLastCalledWith(spy, '4');
    });

    it('should highlight the last dot when hovering the last xaxis tick', () => {
      const { container, spy } = renderTestCase(selectActiveTooltipIndex);
      expectLastCalledWith(spy, null);

      showTooltipOnCoordinate(container, composedChartMouseHoverTooltipSelector, { clientX: 495, clientY: 100 });
      // this is 3 because the tick is at xAxis=40 which is the fourth point in the displayedData array
      expectLastCalledWith(spy, '3');
    });
  });

  describe('with defaultIndex=0', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <ComposedChart width={500} height={300}>
        <XAxis dataKey="xAxis" type="number" />
        <YAxis />
        <Tooltip defaultIndex={0} />
        <Legend />
        <Line dataKey="y1" data={data1} />
        <Line dataKey="y2" data={data2} />
        {children}
      </ComposedChart>
    ));

    it('should highlight the first dot', () => {
      const { spy } = renderTestCase(selectActiveTooltipIndex);
      expectLastCalledWith(spy, '0');
    });
  });

  describe('when series use separate Date objects for the same instant', () => {
    const day = (date: number): number => Date.UTC(2025, 0, date);
    const seriesA = [
      { time: new Date(day(1)), value: 10 },
      { time: new Date(day(2)), value: 20 },
    ];
    const seriesB = [
      { time: new Date(day(2)), value: 40 },
      { time: new Date(day(3)), value: 60 },
    ];

    it('should show both series at the same date on a time axis', () => {
      const { container } = render(
        <ComposedChart width={400} height={200}>
          <XAxis dataKey="time" type="number" scale="time" domain={[day(1), day(3)]} />
          <Tooltip />
          <Line dataKey="value" name="A" data={seriesA} isAnimationActive={false} />
          <Line dataKey="value" name="B" data={seriesB} isAnimationActive={false} />
        </ComposedChart>,
      );

      showTooltipOnCoordinate(container, composedChartMouseHoverTooltipSelector, { clientX: 5, clientY: 50 });
      expectTooltipPayload(container, String(new Date(day(1))), ['A : 10']);
      expect(container.querySelectorAll('.recharts-active-dot')).toHaveLength(1);

      showTooltipOnCoordinate(container, composedChartMouseHoverTooltipSelector, { clientX: 200, clientY: 50 });
      expectTooltipPayload(container, String(new Date(day(2))), ['A : 20', 'B : 40']);
      expect(container.querySelectorAll('.recharts-active-dot')).toHaveLength(2);
    });

    it('should draw both points at the same date on a category axis', () => {
      const seriesBDot = { className: 'series-b-point' };
      const { container } = render(
        <ComposedChart width={400} height={200}>
          <XAxis dataKey="time" allowDuplicatedCategory={false} />
          <Tooltip />
          <Line dataKey="value" name="A" data={seriesA} isAnimationActive={false} />
          <Line dot={seriesBDot} dataKey="value" name="B" data={seriesB} isAnimationActive={false} />
        </ComposedChart>,
      );

      expect.soft(container.querySelectorAll('.series-b-point[cx="200"]')).toHaveLength(1);

      showTooltipOnCoordinate(container, composedChartMouseHoverTooltipSelector, { clientX: 200, clientY: 50 });
      expectTooltipPayload(container, String(new Date(day(2))), ['A : 20', 'B : 40']);
      expect(container.querySelectorAll('.recharts-active-dot')).toHaveLength(2);
    });
  });

  describe('when a series has no point at the hovered label', () => {
    // https://github.com/recharts/recharts/issues/7903
    it('should leave the series out of the tooltip and draw no active dot for it on a number axis', () => {
      const seriesA = [0, 1, 2, 3, 4, 5].map(x => ({ x, value: x + 1 }));
      const seriesB = [3, 4, 5].map(x => ({ x, value: x + 2 }));
      const { container } = render(
        <ComposedChart width={500} height={300}>
          <XAxis dataKey="x" type="number" />
          <YAxis />
          <Tooltip />
          <Line dataKey="value" name="A" data={seriesA} />
          <Line dataKey="value" name="B" data={seriesB} />
        </ComposedChart>,
      );

      showTooltipOnCoordinate(container, composedChartMouseHoverTooltipSelector, { clientX: 65, clientY: 100 });
      expectTooltipPayload(container, '0', ['A : 1']);
      expect(container.querySelectorAll('.recharts-active-dot')).toHaveLength(1);

      showTooltipOnCoordinate(container, composedChartMouseHoverTooltipSelector, { clientX: 118.75, clientY: 100 });
      expectTooltipPayload(container, '1', ['A : 2']);
      expect(container.querySelectorAll('.recharts-active-dot')).toHaveLength(1);

      showTooltipOnCoordinate(container, composedChartMouseHoverTooltipSelector, { clientX: 172.5, clientY: 100 });
      expectTooltipPayload(container, '2', ['A : 3']);
      expect(container.querySelectorAll('.recharts-active-dot')).toHaveLength(1);

      showTooltipOnCoordinate(container, composedChartMouseHoverTooltipSelector, { clientX: 226.25, clientY: 100 });
      expectTooltipPayload(container, '3', ['A : 4', 'B : 5']);
      expect(container.querySelectorAll('.recharts-active-dot')).toHaveLength(2);
    });

    it('should leave the series out of the tooltip on a category axis with allowDuplicatedCategory=false', () => {
      const seriesA = [
        { name: 'a', value: 1 },
        { name: 'b', value: 2 },
        { name: 'c', value: 3 },
        { name: 'd', value: 4 },
      ];
      const seriesB = [
        { name: 'c', value: 10 },
        { name: 'd', value: 20 },
      ];
      const { container } = render(
        <ComposedChart width={500} height={300}>
          <XAxis dataKey="name" allowDuplicatedCategory={false} />
          <YAxis />
          <Tooltip />
          <Line dataKey="value" name="A" data={seriesA} />
          <Line dataKey="value" name="B" data={seriesB} />
        </ComposedChart>,
      );

      showTooltipOnCoordinate(container, composedChartMouseHoverTooltipSelector, { clientX: 118.75, clientY: 100 });
      expectTooltipPayload(container, 'a', ['A : 1']);
      expect(container.querySelectorAll('.recharts-active-dot')).toHaveLength(1);

      showTooltipOnCoordinate(container, composedChartMouseHoverTooltipSelector, { clientX: 333.75, clientY: 100 });
      expectTooltipPayload(container, 'c', ['A : 3', 'B : 10']);
      expect(container.querySelectorAll('.recharts-active-dot')).toHaveLength(2);
    });
  });

  describe('when a Bar has its own data', () => {
    const data = [
      { name: 'a', value: 1 },
      { name: 'b', value: 2 },
    ];

    it.each([true, false])('should show the hovered row in the tooltip with shared=%s', shared => {
      const { container } = render(
        <ComposedChart width={500} height={300}>
          <XAxis dataKey="name" />
          <Tooltip shared={shared} defaultIndex={1} />
          <Bar dataKey="value" data={data} isAnimationActive={false} />
        </ComposedChart>,
      );

      expectTooltipPayload(container, 'b', ['value : 2']);
    });
  });
});
