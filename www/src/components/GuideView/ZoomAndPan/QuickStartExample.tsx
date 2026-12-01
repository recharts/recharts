import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, ZoomAndPan } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 7);
const chartStyle = { width: '100%', maxWidth: 700, maxHeight: '70vh', aspectRatio: 1.618 };

export default function QuickStartExample() {
  return (
    <LineChart style={chartStyle} responsive data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="label" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
      <Line type="monotone" dataKey="y" dot={false} isAnimationActive={false} />
      {/* Wheel to zoom, drag to pan, Shift + drag to zoom into a region, double-click to reset. */}
      <ZoomAndPan />
      <RechartsDevtools />
    </LineChart>
  );
}
