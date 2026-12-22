import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, ZoomPointer, ZoomWheel } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 23);
const chartStyle = { width: '100%', maxWidth: 700, maxHeight: '70vh', aspectRatio: 1.618 };

/*
 * Only the wheel and the mouse: the keyboard and touch gestures are not bundled at all.
 */
export default function SingleGesturesExample() {
  return (
    <LineChart style={chartStyle} responsive data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="label" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
      <ZoomWheel />
      <ZoomPointer />
      <RechartsDevtools />
    </LineChart>
  );
}
