import { useMemo } from 'react';
import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, ZoomAndPan, ZoomAxis } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 7);
const chartStyle = { width: '100%', maxWidth: 700, maxHeight: '70vh', aspectRatio: 1.618 };

export type ZoomConfigControls = {
  zoomAxis: ZoomAxis;
  wheel: boolean;
  plainWheel: 'page' | 'zoom' | 'pan';
  pan: boolean;
  dragToZoom: boolean;
  axisInteractions: boolean;
  doubleClickReset: boolean;
  keyboard: boolean;
  touch: boolean;
  touchDrag: 'tooltip' | 'pan';
  touchDoubleTapDrag: 'zoom' | 'select';
  minZoom: number;
  maxZoom: number;
  zoomFactor: number;
  panStep: number;
  pinchThreshold: number;
};

/**
 * The values used before the reader changes anything in the controls.
 * They match the defaults of ZoomAndPan and of the chart zoom props.
 */
export const configuredExampleDefaultState: ZoomConfigControls = {
  zoomAxis: 'xy',
  wheel: true,
  plainWheel: 'page',
  pan: true,
  dragToZoom: true,
  axisInteractions: true,
  doubleClickReset: true,
  keyboard: true,
  touch: true,
  touchDrag: 'tooltip',
  touchDoubleTapDrag: 'zoom',
  minZoom: 1,
  maxZoom: 25,
  zoomFactor: 1.15,
  panStep: 0.1,
  pinchThreshold: 12,
};

/**
 * The same chart as the quick start, with its zoom props wired to the controls panel: the axis and
 * the limits belong to the chart, everything else to ZoomAndPan.
 */
export default function ConfiguredExample(props: Partial<ZoomConfigControls>) {
  const { zoomAxis, minZoom, maxZoom, ...gestures } = { ...configuredExampleDefaultState, ...props };
  const zoomLimits = useMemo(() => ({ minZoom, maxZoom }), [minZoom, maxZoom]);

  return (
    <LineChart style={chartStyle} responsive data={data} zoomAxis={zoomAxis} zoomLimits={zoomLimits}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="label" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
      <Line type="monotone" dataKey="y" dot={false} isAnimationActive={false} />
      <ZoomAndPan {...gestures} />
      <RechartsDevtools />
    </LineChart>
  );
}
