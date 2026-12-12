import { generateMockData, RechartsDevtools } from '@recharts/devtools';
import { Area, Bar, Brush, CartesianGrid, ComposedChart, Legend, Line, Tooltip, XAxis, YAxis } from 'recharts';

const data = generateMockData(60, 7);

const chartStyle = { width: '100%', maxWidth: '700px', aspectRatio: 1.618 };

export default function DifferentSeriesExample() {
  return (
    <ComposedChart style={chartStyle} responsive data={data}>
      <CartesianGrid />
      <XAxis dataKey="label" />
      <YAxis width="auto" />
      <Tooltip />
      <Legend position="top" />
      <Bar dataKey="x" />
      <Line dataKey="y" dot={false} />
      <Brush dataKey="label" height={60} startIndex={10} endIndex={30}>
        <Area dataKey="z" dot={false} isAnimationActive={false} />
      </Brush>
      <RechartsDevtools />
    </ComposedChart>
  );
}
