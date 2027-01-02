import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { it, vi } from 'vitest';
import { Area, Bar, CartesianGrid, ComposedChart, Legend, Line, Tooltip, XAxis, YAxis } from '../../src';
import { assertNotNull } from '../helper/assertNotNull';
import { mockGetBoundingClientRect } from '../helper/mockGetBoundingClientRect';
import { useChartHeight, useChartWidth, useViewBox } from '../../src/context/chartLayoutContext';

import { useClipPathId } from '../../src/container/ClipPathProvider';
import { expectBars } from '../helper/expectBars';
import { expectLines } from '../helper/expectLine';
import { expectAreaCurve } from '../helper/expectAreaCurve';
import { expectXAxisTicks } from '../helper/expectAxisTicks';

describe('<ComposedChart />', () => {
  const data = [
    { name: 'Page A', uv: 590, pv: 800, amt: 1400 },
    { name: 'Page B', uv: 868, pv: 967, amt: 1506 },
    { name: 'Page C', uv: 1397, pv: 1098, amt: 989 },
    { name: 'Page D', uv: 1480, pv: 1200, amt: 1228 },
    { name: 'Page E', uv: 1520, pv: 1108, amt: 1100 },
    { name: 'Page F', uv: 1400, pv: 680, amt: 1700 },
  ];

  test('Render 1 line, 1 area, 1bar in the ComposedChart', () => {
    const { container } = render(
      <ComposedChart width={800} height={400} data={data} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
        <XAxis dataKey="name" />
        <YAxis />
        <CartesianGrid stroke="#f5f5f5" />
        <Area type="monotone" dataKey="amt" fill="#8884d8" stroke="#8884d8" />
        <Bar dataKey="pv" barSize={20} fill="#413ea0" />
        <Line type="monotone" dataKey="uv" stroke="#ff7300" />
      </ComposedChart>,
    );

    expect(container.querySelectorAll('.recharts-line .recharts-line-curve')).toHaveLength(1);
    expect(container.querySelectorAll('.recharts-bar')).toHaveLength(1);
    expect(container.querySelectorAll('.recharts-area .recharts-area-area')).toHaveLength(1);
  });

  test('Render 1 bar, 1 dot when data has only one element', () => {
    const singleData = [data[0]];
    const { container } = render(
      <ComposedChart width={800} height={400} data={singleData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
        <XAxis dataKey="name" />
        <YAxis dataKey="pv" orientation="left" yAxisId="left" />
        <YAxis dataKey="uv" orientation="right" yAxisId="right" />
        <CartesianGrid stroke="#f5f5f5" />
        <Bar dataKey="pv" barSize={20} fill="#413ea0" yAxisId="left" />
        <Line type="monotone" dataKey="uv" stroke="#ff7300" yAxisId="right" />
      </ComposedChart>,
    );
    expect(container.querySelectorAll('.recharts-line-dot')).toHaveLength(1);
    expect(container.querySelectorAll('.recharts-bar .recharts-bar-rectangle')).toHaveLength(1);
  });

  test('MouseEnter ComposedChart should show tooltip, active dot, and cursor', () => {
    mockGetBoundingClientRect({ width: 100, height: 100 });

    const { container } = render(
      <ComposedChart width={800} height={400} data={data} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
        <XAxis dataKey="name" />
        <YAxis />
        <Legend />
        <Tooltip />
        <CartesianGrid stroke="#f5f5f5" />
        <Area isAnimationActive={false} type="monotone" dataKey="amt" fill="#8884d8" stroke="#8884d8" />
        <Bar isAnimationActive={false} dataKey="pv" barSize={20} fill="#413ea0" />
        <Line isAnimationActive={false} type="monotone" dataKey="uv" stroke="#ff7300" />
      </ComposedChart>,
    );

    const chart = container.querySelector('.recharts-wrapper');
    assertNotNull(chart);
    fireEvent.mouseEnter(chart, { clientX: 200, clientY: 100 });

    act(() => {
      vi.runOnlyPendingTimers();
    });

    expect(container.querySelectorAll('.recharts-tooltip-cursor')).toHaveLength(1);
    expect(container.querySelectorAll('.recharts-active-dot')).toHaveLength(2);
  });

  test('should draw each point on the tick of its own category when a row has no category', () => {
    const dataWithMissingCategory = [{ name: 'A', uv: 10 }, { uv: 20 }, { name: 'C', uv: 30 }, { name: 'D', uv: 40 }];
    const { container } = render(
      <ComposedChart width={400} height={300} data={dataWithMissingCategory}>
        <XAxis dataKey="name" />
        <YAxis domain={[0, 40]} />
        <Bar dataKey="uv" isAnimationActive={false} />
        <Line dataKey="uv" isAnimationActive={false} />
        <Area dataKey="uv" isAnimationActive={false} />
      </ComposedChart>,
    );

    expectXAxisTicks(container, [
      { textContent: 'A', x: '120', y: '273' },
      { textContent: 'C', x: '230', y: '273' },
      { textContent: 'D', x: '340', y: '273' },
    ]);
    // 10 on A, 30 on C, 40 on D; the row with no category is not drawn
    expectBars(container, [
      { x: '76', y: '200', width: '88', height: '65', radius: '0', d: 'M 76,200 h 88 v 65 h -88 Z' },
      { x: '186', y: '70', width: '88', height: '195', radius: '0', d: 'M 186,70 h 88 v 195 h -88 Z' },
      { x: '296', y: '5', width: '88', height: '260', radius: '0', d: 'M 296,5 h 88 v 260 h -88 Z' },
    ]);
    expectLines(container, [{ d: 'M120,200ZM230,70L340,5' }]);
    expectAreaCurve(container, [{ d: 'M120,200ZM230,70L340,5' }]);
  });

  describe('ComposedChart layout context', () => {
    it('should provide viewBox', () => {
      const spy = vi.fn();
      const Comp = (): null => {
        spy(useViewBox());
        return null;
      };
      render(
        <ComposedChart width={100} height={50} barSize={20}>
          <Comp />
        </ComposedChart>,
      );

      expect(spy).toHaveBeenCalledWith({ height: 40, width: 90, x: 5, y: 5 });
      expect(spy).toHaveBeenCalledTimes(1);
    });

    it('should provide clipPathId', () => {
      const spy = vi.fn();
      const Comp = (): null => {
        spy(useClipPathId());
        return null;
      };
      render(
        <ComposedChart width={100} height={50} barSize={20}>
          <Comp />
        </ComposedChart>,
      );

      expect(spy).toHaveBeenCalledWith(expect.stringMatching(/recharts\d+-clip/));
      expect(spy).toHaveBeenCalledTimes(1);
    });

    it('should provide width', () => {
      const spy = vi.fn();
      const Comp = (): null => {
        spy(useChartWidth());
        return null;
      };
      render(
        <ComposedChart width={100} height={50} barSize={20}>
          <Comp />
        </ComposedChart>,
      );

      expect(spy).toHaveBeenCalledWith(100);
      expect(spy).toHaveBeenCalledTimes(1);
    });

    it('should provide height', () => {
      const spy = vi.fn();
      const Comp = (): null => {
        spy(useChartHeight());
        return null;
      };
      render(
        <ComposedChart width={100} height={50} barSize={20}>
          <Comp />
        </ComposedChart>,
      );

      expect(spy).toHaveBeenCalledWith(50);
      expect(spy).toHaveBeenCalledTimes(1);
    });
  });

  describe('category axis with a scale that has no bandwidth', () => {
    const numericData = [
      { n: 10, v: 7 },
      { n: 20, v: 14 },
      { n: 50, v: 21 },
    ];

    const readCenters = (elements: NodeListOf<Element>, position: string, size?: string): number[] =>
      Array.from(elements).map(
        element => Number(element.getAttribute(position)) + (size == null ? 0 : Number(element.getAttribute(size)) / 2),
      );

    test.each(['linear', 'sqrt', 'time'] as const)('puts items on the XAxis ticks with scale="%s"', scale => {
      const { container } = render(
        <ComposedChart width={400} height={400} data={numericData}>
          <XAxis dataKey="n" type="category" scale={scale} ticks={[10, 20, 50]} interval={0} />
          <Line dataKey="v" isAnimationActive={false} />
          <Area dataKey="v" dot isAnimationActive={false} />
          <Bar dataKey="v" barSize={20} isAnimationActive={false} />
        </ComposedChart>,
      );

      const ticks = readCenters(container.querySelectorAll('.recharts-xAxis-tick-lines line'), 'x1');
      expect(ticks).toHaveLength(3);
      expect(readCenters(container.querySelectorAll('.recharts-line-dot'), 'cx')).toEqual(ticks);
      expect(readCenters(container.querySelectorAll('.recharts-area-dot'), 'cx')).toEqual(ticks);
      const bars = readCenters(container.querySelectorAll('.recharts-bar-rectangle path'), 'x', 'width');
      expect(bars).toHaveLength(3);
      // bar positions are rounded to whole pixels
      bars.forEach((bar, i) => expect(Math.abs(bar - (ticks[i] ?? NaN))).toBeLessThanOrEqual(0.5));
    });

    test.each(['linear', 'sqrt', 'time'] as const)('puts items on the YAxis ticks with scale="%s"', scale => {
      const { container } = render(
        <ComposedChart layout="vertical" width={400} height={400} data={numericData}>
          <XAxis type="number" />
          <YAxis dataKey="n" type="category" scale={scale} ticks={[10, 20, 50]} interval={0} />
          <Line dataKey="v" isAnimationActive={false} />
          <Area dataKey="v" dot isAnimationActive={false} />
          <Bar dataKey="v" barSize={20} isAnimationActive={false} />
        </ComposedChart>,
      );

      const ticks = readCenters(container.querySelectorAll('.recharts-yAxis-tick-lines line'), 'y1');
      expect(ticks).toHaveLength(3);
      expect(readCenters(container.querySelectorAll('.recharts-line-dot'), 'cy')).toEqual(ticks);
      expect(readCenters(container.querySelectorAll('.recharts-area-dot'), 'cy')).toEqual(ticks);
      const bars = readCenters(container.querySelectorAll('.recharts-bar-rectangle path'), 'y', 'height');
      expect(bars).toHaveLength(3);
      bars.forEach((bar, i) => expect(Math.abs(bar - (ticks[i] ?? NaN))).toBeLessThanOrEqual(0.5));
    });
  });
});
