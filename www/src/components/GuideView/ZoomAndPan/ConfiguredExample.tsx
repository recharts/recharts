import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, ZoomAndPan } from 'recharts';
import type { ZoomAndPanProps } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 7);
const chartStyle = { width: '100%', maxWidth: 700, maxHeight: '70vh', aspectRatio: 1.618 };

/**
 * The values used before the reader changes anything in the controls.
 * They match the defaults of ZoomAndPan.
 */
export const configuredExampleDefaultState = {
  axis: 'xy',
  wheel: true,
  pointer: true,
  axisInteractions: true,
  keyboard: true,
  touch: true,
  maxZoom: 25,
  zoomFactor: 1.15,
  keyboardPanStep: 0.1,
  pinchThreshold: 12,
} satisfies ZoomAndPanProps;

/**
 * The same chart as the quick start, with the ZoomAndPan props wired to the controls panel.
 */
export default function ConfiguredExample(props: ZoomAndPanProps) {
  const gestures = { ...configuredExampleDefaultState, ...props };

  return (
    <LineChart style={chartStyle} responsive data={data}>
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
