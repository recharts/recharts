/**
 * @fileOverview https://github.com/recharts/recharts/issues/3264
 */
import * as React from 'react';
import { RechartsDevtools } from '@recharts/devtools';
import { Pie, PieChart } from '../../src';

const data = [
  { name: 'Group A', value: 400, fill: '#0088FE' },
  { name: 'Group B', value: 300, fill: '#00C49F' },
  { name: 'Group C', value: 300, fill: '#FFBB28' },
  { name: 'Group D', value: 200, fill: '#FF8042' },
];

export const DonutWithFocusableSlices = () => (
  <PieChart width={300} height={300}>
    <Pie data={data} dataKey="value" innerRadius={60} outerRadius={120} cornerRadius={12} isAnimationActive={false} />
    <RechartsDevtools />
  </PieChart>
);
