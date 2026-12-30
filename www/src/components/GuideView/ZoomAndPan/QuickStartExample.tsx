import type { ZoomViewport } from 'recharts';
import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, ZoomAndPan } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 7);
const chartStyle = { width: '100%', maxWidth: 700, maxHeight: '70vh', aspectRatio: 1.618 };

function describeWindow({ x, y }: Required<ZoomViewport>) {
  const percent = (fraction: number) => Math.round(fraction * 100);
  return `Showing x from ${percent(x.start)}% to ${percent(x.end)}%, y from ${percent(y.start)}% to ${percent(y.end)}%`;
}

export default function QuickStartExample() {
  return (
    <LineChart style={chartStyle} responsive data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="label" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
      <Line type="monotone" dataKey="y" dot={false} isAnimationActive={false} />
      {/* Wheel, touch and keyboard gestures, all on by default. Configure them with props. */}
      <ZoomAndPan announce={describeWindow} />
      <RechartsDevtools />
    </LineChart>
  );
}
