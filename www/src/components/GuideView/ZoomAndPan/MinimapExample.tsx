import { CartesianGrid, Line, LineChart, Minimap, Tooltip, XAxis, YAxis, ZoomAndPan } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 17);
const chartStyle = { width: '100%', maxWidth: 700, maxHeight: '70vh', aspectRatio: 1.8 };
const chartMargin = { top: 10, right: 56, bottom: 50, left: 10 };

/*
 * Dual x and y Minimaps keep independent unzoomed previews and edit the zoom viewport directly.
 * Works with or without ZoomAndPan, and without data indexes.
 */
export default function MinimapExample() {
  return (
    <LineChart style={chartStyle} responsive data={data} margin={chartMargin}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="label" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
      <ZoomAndPan />
      <Minimap axis="x">
        <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
      </Minimap>
      <Minimap axis="y" width={40} />
      <RechartsDevtools />
    </LineChart>
  );
}
