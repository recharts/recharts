import {
  CartesianGrid,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
  ZoomAndPan,
  zoomBindingsX,
  zoomBindingsXY,
  zoomBindingsY,
} from 'recharts';
import type { ZoomAndPanProps } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 7);
const chartStyle = { width: '100%', maxWidth: 700, maxHeight: '70vh', aspectRatio: 1.618 };

const presets = { xy: zoomBindingsXY, x: zoomBindingsX, y: zoomBindingsY };

/** The ZoomAndPan props, and which preset of bindings the gestures use. */
export type ConfiguredExampleProps = ZoomAndPanProps & { preset?: keyof typeof presets };

/**
 * The values used before the reader changes anything in the controls.
 * They match the defaults of ZoomAndPan.
 */
export const configuredExampleDefaultState = {
  preset: 'xy',
  wheel: true,
  pointer: true,
  regions: ['plot', 'xAxis', 'yAxis'],
  keyboard: true,
  touch: true,
  maxZoom: 25,
  zoomFactor: 1.15,
  keyboardPanStep: 0.1,
  pinchThreshold: 12,
} satisfies ConfiguredExampleProps;

/**
 * The same chart as the quick start, with the ZoomAndPan props wired to the controls panel. A
 * gesture that is on uses the bindings of the chosen preset, which decide the dimensions it changes.
 */
export default function ConfiguredExample(props: ConfiguredExampleProps) {
  const { preset, wheel, pointer, keyboard, touch, ...options } = { ...configuredExampleDefaultState, ...props };
  const bindings = presets[preset];

  return (
    <LineChart style={chartStyle} responsive data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="label" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
      <Line type="monotone" dataKey="y" dot={false} isAnimationActive={false} />
      <ZoomAndPan
        {...options}
        wheel={wheel === true ? bindings.wheel : wheel}
        pointer={pointer === true ? bindings.pointer : pointer}
        keyboard={keyboard === true ? bindings.keyboard : keyboard}
        touch={touch === true ? bindings.touch : touch}
      />
      <RechartsDevtools />
    </LineChart>
  );
}
