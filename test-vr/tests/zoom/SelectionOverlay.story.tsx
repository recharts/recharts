import * as React from 'react';
import { RechartsDevtools } from '@recharts/devtools';
import { Bar, CartesianGrid, ComposedChart, Line, XAxis, YAxis } from '../../../src';
import { SelectionOverlay } from '../../../src/chart/zoom/SelectionOverlay';
import { useZoomGesture } from '../../../src/chart/zoom/useZoomApi';
import {
  installPointerGesture,
  PointerGestureConfig,
  defaultZoomPointerBindings,
} from '../../../src/chart/zoom/pointerGesture';

const data = [
  { name: 'Page A', uv: 4000, pv: 2400 },
  { name: 'Page B', uv: 3000, pv: 1398 },
  { name: 'Page C', uv: 2000, pv: 9800 },
  { name: 'Page D', uv: 2780, pv: 3908 },
  { name: 'Page E', uv: 1890, pv: 4800 },
  { name: 'Page F', uv: 2390, pv: 3800 },
];

function ChartContent() {
  return (
    <>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Bar dataKey="uv" isAnimationActive={false} />
      <Line dataKey="pv" isAnimationActive={false} />
      <RechartsDevtools />
    </>
  );
}

/*
 * The selection takes the `cursor` styles of the theme and draws in the cursor layer,
 * so the bars, the line and the axes stay visible on top of it.
 */
export const SelectionOverData = () => (
  <ComposedChart width={500} height={300} data={data}>
    <ChartContent />
    <SelectionOverlay selection={{ x: 170, y: 20, width: 180, height: 245 }} />
  </ComposedChart>
);

const selectX: PointerGestureConfig = {
  maxZoom: 25,
  regions: ['plot'],
  bindings: { ...defaultZoomPointerBindings, pan: [], select: [{ kind: 'drag', axis: 'x' }], reset: [] },
};

function DragSelection() {
  const selection = useZoomGesture(installPointerGesture, selectX, { xAxisId: 0, yAxisId: 0 });
  return <SelectionOverlay selection={selection} />;
}

/*
 * The selection drawn by a real drag: dragging along x spans the whole height of the plot,
 * and the rectangle lines up with the pointer.
 */
export const SelectionWhileDragging = () => (
  <ComposedChart width={500} height={300} data={data}>
    <ChartContent />
    <DragSelection />
  </ComposedChart>
);
