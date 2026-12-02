import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, ZoomAndPan, ZoomAxis } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 7);
const chartStyle = { width: '100%', maxWidth: 700, maxHeight: '70vh', aspectRatio: 1.618 };

export type ZoomConfigControls = {
  axis: ZoomAxis;
  wheel: boolean;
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
  wheelStep: number;
  panStep: number;
  pinchThreshold: number;
};

/**
 * The values used before the reader changes anything in the controls.
 * They match the defaults of ZoomAndPan.
 */
export const configuredExampleDefaultState: ZoomConfigControls = {
  axis: 'xy',
  wheel: true,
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
  wheelStep: 1.15,
  panStep: 0.1,
  pinchThreshold: 12,
};

/**
 * The same chart as the quick start, with every prop wired to the controls panel.
 */
export default function ConfiguredExample(props: Partial<ZoomConfigControls>) {
  const controls = { ...configuredExampleDefaultState, ...props };

  return (
    <LineChart style={chartStyle} responsive data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="label" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
      <Line type="monotone" dataKey="y" dot={false} isAnimationActive={false} />
      <ZoomAndPan {...controls} />
      <RechartsDevtools />
    </LineChart>
  );
}
