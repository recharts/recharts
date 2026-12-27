import React, { useState } from 'react';
import { Args } from '@storybook/react-vite';
import {
  ComposedChart,
  ResponsiveContainer,
  Line,
  Brush,
  CartesianGrid,
  Legend,
  LineChart,
  ReferenceLine,
  Tooltip,
  XAxis,
  YAxis,
  ZoomAndPan,
  zoomBindingsX,
} from '../../../../../src';
import { pageData } from '../../../data';

export default {
  component: Brush,
};

export const ControlledBrush = {
  render: (_args: Args) => {
    const [startIndex, setStartIndex] = useState<number | undefined>(2);
    const [endIndex, setEndIndex] = useState<number | undefined>(5);

    return (
      <>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={pageData}>
            <Line dataKey="uv" isAnimationActive={false} />

            <Brush
              startIndex={startIndex}
              endIndex={endIndex}
              onChange={e => {
                setEndIndex(e.endIndex);
                setStartIndex(e.startIndex);
              }}
              alwaysShowText
            />
          </ComposedChart>
        </ResponsiveContainer>
        <input
          type="number"
          aria-label="startIndex"
          value={startIndex}
          onChange={evt => {
            const num = Number(evt.target.value);
            if (Number.isInteger(num)) setStartIndex(num);
          }}
        />
        <input
          aria-label="endIndex"
          value={endIndex}
          onChange={evt => {
            const num = Number(evt.target.value);
            if (Number.isInteger(num)) setEndIndex(num);
          }}
        />
      </>
    );
  },
};

export const PanoramicBrush = {
  render: (_args: Args) => {
    return (
      <ComposedChart width={600} height={300} data={pageData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
        <XAxis dataKey="name" />
        <YAxis />
        <CartesianGrid strokeDasharray="3 3" />
        <Legend />
        <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{ r: 8 }} />
        <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        <ReferenceLine stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
        <Brush dataKey="name">
          <LineChart>
            <ReferenceLine key="test" stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
            <CartesianGrid strokeDasharray="1 1" verticalPoints={[10, 20, 30]} horizontalPoints={[10, 20, 30]} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
          </LineChart>
        </Brush>
        <Tooltip />
      </ComposedChart>
    );
  },
};

const stationA = [
  { day: 1, temperature: 16 },
  { day: 3, temperature: 22 },
  { day: 8, temperature: 18 },
];
const stationB = [
  { day: 2, temperature: 19 },
  { day: 3, temperature: 17 },
  { day: 10, temperature: 24 },
];

export const DataOnEachLine = {
  render: () => (
    <LineChart width={600} height={320} margin={{ top: 12, right: 36, bottom: 8, left: 8 }}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="day" type="number" domain={['dataMin', 'dataMax']} tickCount={10} />
      <YAxis domain={['dataMin - 2', 'dataMax + 2']} unit="°C" />
      <Legend />
      <Line data={stationA} dataKey="temperature" name="Station A" stroke="#4f46b6" />
      <Line data={stationB} dataKey="temperature" name="Station B" stroke="#008474" />
      <ZoomAndPan {...zoomBindingsX} />
      <Brush alwaysShowText height={48}>
        <Line data={stationA} dataKey="temperature" stroke="#4f46b6" dot={false} />
        <Line data={stationB} dataKey="temperature" stroke="#008474" dot={false} />
      </Brush>
    </LineChart>
  ),
};

export const NoChartBrush = {
  render: (_args: Args) => {
    return (
      <ComposedChart width={600} height={300} data={pageData}>
        <Brush>
          <LineChart>
            <ReferenceLine key="test" stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
            <CartesianGrid strokeDasharray="1 1" verticalPoints={[10, 20, 30]} horizontalPoints={[10, 20, 30]} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
          </LineChart>
        </Brush>
      </ComposedChart>
    );
  },
};
