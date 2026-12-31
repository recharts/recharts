import {
  Area,
  Brush,
  CartesianGrid,
  createHorizontalChart,
  Line,
  Margin,
  Tooltip,
  XAxis,
  YAxis,
  ZoomAndPan,
} from 'recharts';
import { generateMockData, MockDataType, RechartsDevtools } from '@recharts/devtools';
import { CSSProperties } from 'react';

const data: Array<MockDataType> = generateMockData(6, 2213);

const Typed = createHorizontalChart<MockDataType, string, number>()({ Area, XAxis, YAxis, Tooltip, Line });

const common = (
  <>
    <CartesianGrid />
    <Typed.XAxis dataKey="label" />
    <Typed.YAxis />
    <Tooltip />
  </>
);
const chartStyle: CSSProperties = { width: '100%', maxWidth: '700px', maxHeight: '20vh', aspectRatio: 1.618 };
const margin: Margin = {
  top: 10,
  right: 30,
  left: 0,
  bottom: 0,
};

// #endregion
export default function Example() {
  return (
    <>
      <Typed.LineChart style={chartStyle} responsive data={data} syncId="anyId" margin={margin}>
        {common}
        <Typed.Line type="monotone" dataKey="x" />
        <ZoomAndPan />
        <RechartsDevtools />
      </Typed.LineChart>

      <Typed.LineChart style={chartStyle} responsive data={data} syncId="anyId" margin={margin}>
        {common}
        <Typed.Line type="monotone" dataKey="y" />
        <Brush />
        <ZoomAndPan />
      </Typed.LineChart>

      <Typed.AreaChart style={chartStyle} responsive data={data} syncId="anyId" margin={margin}>
        {common}
        <Typed.Area type="monotone" dataKey="z" />
        <ZoomAndPan />
      </Typed.AreaChart>
    </>
  );
}
