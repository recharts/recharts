import * as React from 'react';
import { Bar, BarChart, Brush, Pie, PieChart } from '../../../src';

const data = [
  { name: 'A', value: 1 },
  { name: 'B', value: 2 },
  { name: 'C', value: 3 },
];

export const BarChartWithBrush = () => (
  <BarChart width={300} height={200} data={data}>
    <Bar dataKey="value" isAnimationActive={false} />
    <Brush dataKey="name" height={30} />
  </BarChart>
);

export const SimplePieChart = () => (
  <PieChart width={300} height={200}>
    <Pie data={data} dataKey="value" isAnimationActive={false} />
  </PieChart>
);
