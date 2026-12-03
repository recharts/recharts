import { useState } from 'react';
import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, ZoomAndPan, ZoomViewport } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 17);
const chartStyle = { width: '100%', maxWidth: 700, maxHeight: '35vh', aspectRatio: 3.5 };

/*
 * The viewport lives in React state and both charts receive it as the controlled zoomViewport prop:
 * zoom or pan either chart and the other one follows. The same pattern keeps the zoom across remounts or puts
 * it in the URL.
 */
export default function ControlledSyncExample() {
  const [viewport, setViewport] = useState<ZoomViewport>({ x: { start: 0, end: 1 } });

  return (
    <div style={{ width: '100%' }}>
      <LineChart
        style={chartStyle}
        responsive
        data={data}
        zoomAxis="x"
        zoomViewport={viewport}
        onZoomViewportChange={setViewport}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="label" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
        <ZoomAndPan />
        <RechartsDevtools />
      </LineChart>
      <LineChart
        style={chartStyle}
        responsive
        data={data}
        zoomAxis="x"
        zoomViewport={viewport}
        onZoomViewportChange={setViewport}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="label" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="y" dot={false} isAnimationActive={false} />
        <ZoomAndPan />
      </LineChart>
    </div>
  );
}
