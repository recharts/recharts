import * as React from 'react';
import { RechartsDevtools } from '@recharts/devtools';
import { Line, LineChart, Pie, PieChart, Tooltip, Treemap } from '../../src';

const data = [
  { name: 'A', value: 4 },
  { name: 'B', value: 3 },
  { name: 'C', value: 5 },
];

export const LineChartWithTooltip = () => (
  <LineChart width={300} height={200} data={data}>
    <Line dataKey="value" isAnimationActive={false} />
    <Tooltip isAnimationActive={false} />
    <RechartsDevtools />
  </LineChart>
);

export const PieChartWithTooltip = () => (
  <PieChart width={300} height={200}>
    <Pie data={data} dataKey="value" isAnimationActive={false} />
    <Tooltip isAnimationActive={false} />
    <RechartsDevtools />
  </PieChart>
);

export const TreemapWithTooltip = () => (
  <Treemap width={300} height={200} data={data} dataKey="value" isAnimationActive={false}>
    <Tooltip isAnimationActive={false} />
    <RechartsDevtools />
  </Treemap>
);
