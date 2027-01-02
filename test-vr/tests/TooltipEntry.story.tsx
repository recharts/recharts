import * as React from 'react';
import { RechartsDevtools } from '@recharts/devtools';
import {
  Bar,
  BarChart,
  ReferenceArea,
  ReferenceDot,
  ReferenceLine,
  TooltipEntry,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from '../../src';

const data = [{ x: 50, y: 25 }];
const chartSize = { width: 400, height: 400, margin: { top: 0, right: 0, bottom: 0, left: 0 } };

const renderCircle = ({ x1 }: { x1?: number | string }) => <circle cx={x1} cy={360} r={15} />;

/** One unit of each axis is 4 pixels. */
export const ReferenceShapes = () => (
  <ScatterChart {...chartSize} data={data}>
    <XAxis dataKey="x" type="number" domain={[0, 100]} hide />
    <YAxis dataKey="y" type="number" domain={[0, 100]} hide />
    <Scatter isAnimationActive={false} />
    <Tooltip isAnimationActive={false} />
    <ReferenceArea x1={0} x2={25} y1={90} y2={100} transform="translate(0, 60)">
      <TooltipEntry value="moved area" />
    </ReferenceArea>
    <ReferenceDot x={50} y={85} r={5} stroke="orange" strokeWidth={40}>
      <TooltipEntry value="wide dot" />
    </ReferenceDot>
    <ReferenceLine y={50} style={{ strokeWidth: '2em', fontSize: 16 }}>
      <TooltipEntry value="wide line" />
    </ReferenceLine>
    <ReferenceLine x={80}>
      <TooltipEntry value="thin line" />
    </ReferenceLine>
    <ReferenceLine
      segment={[
        { x: 0, y: 0 },
        { x: 40, y: 40 },
      ]}
    >
      <TooltipEntry value="segment" />
    </ReferenceLine>
    <ReferenceLine x={90} shape={renderCircle}>
      <TooltipEntry value="custom shape" />
    </ReferenceLine>
    <RechartsDevtools />
  </ScatterChart>
);

export const ReferenceShapesInScaledChart = () => (
  <div style={{ width: 300, height: 300, padding: 50 }}>
    <div style={{ position: 'relative', transform: 'scale(0.5)', transformOrigin: '0 0' }}>
      <ScatterChart {...chartSize} data={data}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} hide />
        <YAxis dataKey="y" type="number" domain={[0, 100]} hide />
        <Tooltip isAnimationActive={false} />
        <ReferenceLine x={80}>
          <TooltipEntry value="thin line" />
        </ReferenceLine>
        <ReferenceDot x={25} y={75} r={2}>
          <TooltipEntry value="small dot" />
        </ReferenceDot>
        <ReferenceLine x={50}>
          <TooltipEntry value="hidden line" />
        </ReferenceLine>
        <RechartsDevtools />
      </ScatterChart>
      <div style={{ position: 'absolute', top: 0, left: 180, width: 24, height: 400, background: 'gray' }} />
    </div>
  </div>
);

export const ReferenceShapesBehindBars = () => (
  <BarChart {...chartSize} margin={{ ...chartSize.margin, top: 100 }} data={data}>
    <XAxis dataKey="x" hide />
    <YAxis domain={[0, 30]} hide />
    <Bar dataKey="y" isAnimationActive={false} />
    <Tooltip isAnimationActive={false} />
    <ReferenceArea y1={0} y2={10}>
      <TooltipEntry value="area behind" />
    </ReferenceArea>
    <ReferenceArea y1={28} y2={40} ifOverflow="hidden">
      <TooltipEntry value="clipped area" />
    </ReferenceArea>
    <ReferenceLine y={36} ifOverflow="visible">
      <TooltipEntry value="line in the margin" />
    </ReferenceLine>
    <RechartsDevtools />
  </BarChart>
);
