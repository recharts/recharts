import { generateMockData, RechartsDevtools } from '@recharts/devtools';
import { Brush, CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';

const data = generateMockData(500, 42);

// Every 10th point, plus the last one so that the preview ends where the data ends
const downsampled = data.filter((_, index) => index % 10 === 0 || index === data.length - 1);

const chartStyle = { width: '100%', maxWidth: '700px', aspectRatio: 1.618 };

export default function DownsampledExample() {
  return (
    <LineChart style={chartStyle} responsive data={data}>
      <CartesianGrid />
      <XAxis dataKey="label" />
      <YAxis width="auto" />
      <Tooltip />
      <Line dataKey="x" dot={false} isAnimationActive={false} />
      <Brush dataKey="label" height={60} startIndex={100} endIndex={200}>
        <LineChart>
          {/* "data" goes on the Line, not on the LineChart, together with a pair of hidden axes */}
          <XAxis xAxisId="preview" hide />
          <YAxis yAxisId="preview" hide />
          <Line
            xAxisId="preview"
            yAxisId="preview"
            data={downsampled}
            dataKey="x"
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </Brush>
      <RechartsDevtools />
    </LineChart>
  );
}
