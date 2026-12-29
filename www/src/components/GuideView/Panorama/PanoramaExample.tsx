import { generateMockData, MockDataType, RechartsDevtools } from '@recharts/devtools';
import {
  Brush,
  CartesianGrid,
  createHorizontalChart,
  DotType,
  Legend,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CSSProperties } from 'react';

const data: ReadonlyArray<MockDataType> = generateMockData(60, 134);
const Typed = createHorizontalChart<MockDataType>()({ LineChart, Line, XAxis, YAxis, Brush });
const chartStyle: CSSProperties = { width: '100%', maxWidth: '700px', aspectRatio: 1.618 };
// Use clipDot: true|false to clip or not clip dots at the edge of the plot area
const dotProps: DotType = { clipDot: false };

export default function PanoramaExample() {
  return (
    <Typed.LineChart style={chartStyle} responsive data={data}>
      <CartesianGrid />
      <Typed.XAxis dataKey="label" />
      <Typed.YAxis width="auto" />
      <Tooltip />
      <Legend position="top" />
      <Typed.Line dataKey="x" dot={dotProps} />
      <Typed.Line dataKey="y" />
      <Typed.Brush dataKey="label" height={60} startIndex={10} endIndex={30}>
        {/* The preview gets both data and size from the chart and the surrounding Brush. It has dot={false} to declutter the view. */}
        <Typed.Line dataKey="x" dot={false} isAnimationActive={false} />
        <Typed.Line dataKey="y" dot={false} isAnimationActive={false} />
      </Typed.Brush>
      <RechartsDevtools />
    </Typed.LineChart>
  );
}
