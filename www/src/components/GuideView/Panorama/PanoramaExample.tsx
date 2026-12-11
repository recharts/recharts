import { generateMockData, RechartsDevtools } from '@recharts/devtools';
import { Brush, CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';

const data = generateMockData(60, 134);

const chartStyle = { width: '100%', maxWidth: '700px', aspectRatio: 1.618 };

export default function PanoramaExample() {
  return (
    <LineChart style={chartStyle} responsive data={data}>
      <CartesianGrid />
      <XAxis dataKey="label" />
      <YAxis width="auto" />
      <Tooltip />
      <Legend position="top" />
      <Line dataKey="x" />
      <Line dataKey="y" />
      <Brush dataKey="label" height={60} startIndex={10} endIndex={30}>
        {/* The preview needs no data and no size: it gets both from the chart and the Brush around it */}
        <LineChart>
          <Line dataKey="x" dot={false} isAnimationActive={false} />
          <Line dataKey="y" dot={false} isAnimationActive={false} />
        </LineChart>
      </Brush>
      <RechartsDevtools />
    </LineChart>
  );
}
