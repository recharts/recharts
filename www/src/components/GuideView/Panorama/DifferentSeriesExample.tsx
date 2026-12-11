import { generateMockData, RechartsDevtools } from '@recharts/devtools';
import {
  Area,
  AreaChart,
  Bar,
  Brush,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const data = generateMockData(60, 7);

const chartStyle = { width: '100%', maxWidth: '700px', aspectRatio: 1.618 };

export default function DifferentSeriesExample() {
  return (
    // ComposedChart, because the main chart draws a Line and a Bar while the preview draws an Area
    <ComposedChart style={chartStyle} responsive data={data}>
      <CartesianGrid />
      <XAxis dataKey="label" />
      <YAxis width="auto" />
      <Tooltip />
      <Legend position="top" />
      <Bar dataKey="x" />
      <Line dataKey="y" dot={false} />
      <Brush dataKey="label" height={60} startIndex={10} endIndex={30}>
        <AreaChart>
          {/* The main chart has no "preview" axis, so "z" gets a scale of its own */}
          <Area yAxisId="preview" dataKey="z" dot={false} isAnimationActive={false} />
        </AreaChart>
      </Brush>
      <RechartsDevtools />
    </ComposedChart>
  );
}
