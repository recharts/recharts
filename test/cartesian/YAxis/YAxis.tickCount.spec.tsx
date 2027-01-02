import React from 'react';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  LabelList,
  Line,
  LineChart,
  Scatter,
  ScatterChart,
  XAxis,
  YAxis,
} from '../../../src';
import { expectXAxisTicks, expectYAxisTicks } from '../../helper/expectAxisTicks';
import { expectLines } from '../../helper/expectLine';
import { expectAreaCurve } from '../../helper/expectAreaCurve';
import { expectScatterPoints } from '../../helper/expectScatterPoints';
import { expectBars } from '../../helper/expectBars';

const data = [
  { x: 1, pv: 10 },
  { x: 2, pv: 5 },
  { x: 3, pv: 7 },
];

describe('number axis with tickCount={0}', () => {
  it('should render Line', () => {
    const { container } = render(
      <LineChart width={500} height={300} data={data}>
        <XAxis dataKey="x" />
        <YAxis tickCount={0} />
        <Line dataKey="pv" isAnimationActive={false} />
      </LineChart>,
    );

    expectYAxisTicks(container, []);
    expectLines(container, [{ d: 'M65,5L280,135L495,83' }]);
  });

  it('should render Area', () => {
    const { container } = render(
      <AreaChart width={500} height={300} data={data}>
        <XAxis dataKey="x" />
        <YAxis tickCount={0} />
        <Area dataKey="pv" isAnimationActive={false} />
      </AreaChart>,
    );

    expectYAxisTicks(container, []);
    expectAreaCurve(container, [{ d: 'M65,5L280,135L495,83' }]);
  });

  it('should render Scatter', () => {
    const { container } = render(
      <ScatterChart width={500} height={300}>
        <XAxis dataKey="x" type="number" tickCount={0} />
        <YAxis dataKey="pv" tickCount={0} />
        <Scatter data={data} isAnimationActive={false} />
      </ScatterChart>,
    );
    const symbol = {
      d: 'M4.514,0A4.514,4.514,0,1,1,-4.514,0A4.514,4.514,0,1,1,4.514,0',
      width: '9.0270333367641',
      height: '9.0270333367641',
    };

    expectYAxisTicks(container, []);
    expectScatterPoints(container, [
      { ...symbol, cx: '208.33333333333334', cy: '5', transform: 'translate(208.33333333333334, 5)' },
      { ...symbol, cx: '351.6666666666667', cy: '135', transform: 'translate(351.6666666666667, 135)' },
      { ...symbol, cx: '495', cy: '83.00000000000001', transform: 'translate(495, 83.00000000000001)' },
    ]);
  });

  it('should render Line in a vertical layout', () => {
    const { container } = render(
      <LineChart width={500} height={300} data={data} layout="vertical">
        <XAxis type="number" tickCount={0} />
        <YAxis dataKey="x" type="category" />
        <Line dataKey="pv" isAnimationActive={false} />
      </LineChart>,
    );

    expectXAxisTicks(container, []);
    expectLines(container, [{ d: 'M495,5L280,135L366,265' }]);
  });

  it('should render Bar', () => {
    const { container } = render(
      <BarChart width={500} height={300} data={data}>
        <XAxis dataKey="x" />
        <YAxis tickCount={0} />
        <Bar dataKey="pv" isAnimationActive={false} />
      </BarChart>,
    );

    expectYAxisTicks(container, []);
    expectBars(container, [
      { x: '79.3333', y: '5', width: '115', height: '260', radius: '0', d: 'M 79.3333,5 h 115 v 260 h -115 Z' },
      { x: '222.6667', y: '135', width: '115', height: '130', radius: '0', d: 'M 222.6667,135 h 115 v 130 h -115 Z' },
      { x: '366', y: '83', width: '115', height: '182', radius: '0', d: 'M 366,83 h 115 v 182 h -115 Z' },
    ]);
  });

  it('should render Line and the ticks from the ticks prop', () => {
    const { container } = render(
      <LineChart width={500} height={300} data={data}>
        <XAxis dataKey="x" />
        <YAxis tickCount={0} ticks={[0, 5, 10]} />
        <Line dataKey="pv" isAnimationActive={false} />
      </LineChart>,
    );

    expectYAxisTicks(container, [
      { textContent: '0', x: '57', y: '265' },
      { textContent: '5', x: '57', y: '135' },
      { textContent: '10', x: '57', y: '5' },
    ]);
    expectLines(container, [{ d: 'M65,5L280,135L495,83' }]);
  });
});

describe('category axis without any value it can place', () => {
  it('should not render labels of Line', () => {
    const { container } = render(
      <LineChart width={500} height={300} data={data}>
        <XAxis dataKey="missing" />
        <YAxis />
        <Line dataKey="pv" label isAnimationActive={false} />
      </LineChart>,
    );

    expect(container.querySelectorAll('.recharts-label')).toHaveLength(0);
  });

  it('should not render labels of Area', () => {
    const { container } = render(
      <AreaChart width={500} height={300} data={data}>
        <XAxis dataKey="missing" />
        <YAxis />
        <Area dataKey="pv" label isAnimationActive={false} />
      </AreaChart>,
    );

    expect(container.querySelectorAll('.recharts-label')).toHaveLength(0);
  });

  it('should not render labels of Scatter', () => {
    const { container } = render(
      <ScatterChart width={500} height={300}>
        <XAxis dataKey="missing" />
        <YAxis dataKey="pv" />
        <Scatter data={data} isAnimationActive={false}>
          <LabelList dataKey="pv" />
        </Scatter>
      </ScatterChart>,
    );

    expect(container.querySelectorAll('.recharts-label')).toHaveLength(0);
  });
});
