import { Brush, CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, ZoomAndPan, zoomBindingsX } from 'recharts';
import type { ChartRegion } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 17);
const chartStyle = { width: '100%', maxWidth: 700, maxHeight: '70vh', aspectRatio: 1.8 };
const zoomRegions: ReadonlyArray<ChartRegion> = ['plot', 'xAxis', 'yAxis', 'brush'];

/*
 * The Brush shows all the data and a window over the zoom viewport.
 * Zoom with the wheel and the window follows; drag the window or its edges and the chart follows.
 * The 'brush' region makes the wheel and double-click work over the Brush too.
 */
export default function BrushOverviewExample() {
  return (
    <LineChart style={chartStyle} responsive data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="label" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
      <ZoomAndPan {...zoomBindingsX} regions={zoomRegions} />
      <Brush dataKey="label">
        <LineChart>
          <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
        </LineChart>
      </Brush>
      <RechartsDevtools />
    </LineChart>
  );
}
