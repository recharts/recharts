import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, ZoomAndPan } from 'recharts';
import type { CartesianZoomProps, ZoomAndPanProps } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 7);
const chartStyle = { width: '100%', maxWidth: 700, maxHeight: '70vh', aspectRatio: 1.618 };

/**
 * The values used before the reader changes anything in the controls.
 * They match the defaults of ZoomAndPan and of the chart zoom props.
 */
export const configuredExampleDefaultState = {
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
  zoomLimits: { minZoom: 1, maxZoom: 25 },
  zoomFactor: 1.15,
  panStep: 0.1,
  pinchThreshold: 12,
} satisfies ZoomAndPanProps & CartesianZoomProps;

/**
 * The same chart as the quick start, with its zoom props wired to the controls panel: the viewport,
 * axis, and limits belong to the chart, while the gesture options belong to ZoomAndPan.
 */
export default function ConfiguredExample(props: ZoomAndPanProps & CartesianZoomProps) {
  const { zoomAxis, zoomLimits, zoomViewport, defaultZoomViewport, onZoomViewportChange, ...gestures } = {
    ...configuredExampleDefaultState,
    ...props,
  };

  return (
    <LineChart
      style={chartStyle}
      responsive
      data={data}
      zoomAxis={zoomAxis}
      zoomLimits={zoomLimits}
      zoomViewport={zoomViewport}
      defaultZoomViewport={defaultZoomViewport}
      onZoomViewportChange={onZoomViewportChange}
    >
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
