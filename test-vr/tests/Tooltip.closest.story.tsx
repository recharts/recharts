import * as React from 'react';
import { RechartsDevtools } from '@recharts/devtools';
import { Line, LineChart, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from '../../src';
import { pageData } from '../../storybook/stories/data';

const seriesA = [
  { x: 10, y: 10 },
  { x: 20, y: 30 },
  { x: 30, y: 20 },
];

const seriesB = [
  { x: 12, y: 12 },
  { x: 25, y: 15 },
];

export const ScatterChartWithClosestTooltip = () => (
  <ScatterChart width={360} height={300}>
    <XAxis dataKey="x" type="number" domain={[0, 40]} />
    <YAxis dataKey="y" type="number" domain={[0, 40]} />
    <Scatter name="A" data={seriesA} isAnimationActive={false} activeShape={{ fill: 'red' }} />
    <Scatter name="B" data={seriesB} isAnimationActive={false} activeShape={{ fill: 'red' }} />
    <Tooltip eventType="closest" isAnimationActive={false} />
    <RechartsDevtools />
  </ScatterChart>
);

export const LineChartWithClosestTooltip = () => (
  <LineChart width={500} height={300} data={pageData}>
    <XAxis dataKey="name" />
    <YAxis />
    <Line dataKey="uv" isAnimationActive={false} />
    <Line dataKey="pv" isAnimationActive={false} />
    <Tooltip eventType="closest" isAnimationActive={false} />
    <RechartsDevtools />
  </LineChart>
);
