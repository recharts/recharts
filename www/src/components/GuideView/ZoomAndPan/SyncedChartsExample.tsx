import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, ZoomAndPan, zoomBindingsX } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 17);
const chartStyle = { width: '100%', maxWidth: 700, maxHeight: '35vh', aspectRatio: 3.5 };

/*
 * Charts with the same syncId share their zoom viewport: zoom or pan either chart and the other one follows.
 * The viewport is shared as sent; the bindings of each ZoomAndPan only decide what its own gestures change.
 */
export default function SyncedChartsExample() {
  return (
    <div style={{ width: '100%' }}>
      <LineChart style={chartStyle} responsive data={data} syncId="zoom-guide">
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="label" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
        <ZoomAndPan {...zoomBindingsX} />
        <RechartsDevtools />
      </LineChart>
      <LineChart style={chartStyle} responsive data={data} syncId="zoom-guide">
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="label" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="y" dot={false} isAnimationActive={false} />
        <ZoomAndPan {...zoomBindingsX} />
      </LineChart>
    </div>
  );
}
