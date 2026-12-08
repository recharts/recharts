import * as React from 'react';
import { RechartsDevtools } from '@recharts/devtools';
import {
  CartesianGrid,
  defaultZoomKeyboardBindings,
  defaultZoomPointerBindings,
  defaultZoomTouchBindings,
  defaultZoomWheelBindings,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
  ZoomAndPan,
  ZoomKeyboardBindings,
  ZoomPointerBindings,
  ZoomTouchBindings,
  ZoomViewport,
  ZoomWheelBindings,
  useZoom,
} from '../../../src';

const data = [
  { x: 0, y: 1 },
  { x: 1, y: 3 },
  { x: 2, y: 2 },
  { x: 3, y: 4 },
];

const initialViewport: ZoomViewport = { x: { start: 0.25, end: 0.75 } };
const wheel: ZoomWheelBindings = { ...defaultZoomWheelBindings, zoom: [{ reverse: true }] };
const keyboard: ZoomKeyboardBindings = { ...defaultZoomKeyboardBindings, panRight: [{ key: 'ArrowRight' }] };
const pointer: ZoomPointerBindings = {
  ...defaultZoomPointerBindings,
  zoomIn: [{ kind: 'click', modifiers: ['Alt'] }],
  reset: [{ kind: 'dblclick', pointerType: 'mouse' }],
};
const touch: ZoomTouchBindings = { ...defaultZoomTouchBindings, doubleTap: [{ action: 'zoomIn' }], doubleTapDrag: [] };

/** Starts the chart at `initialViewport` and reports every viewport change, through `useZoom`. */
function ViewportConnector({ onChange }: { onChange: (viewport: ZoomViewport) => void }): null {
  const { viewport, setViewport } = useZoom();
  React.useLayoutEffect(() => {
    setViewport(initialViewport);
    // Only on mount, like an initial value.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // The viewport the chart mounts with is not a change: report only later ones.
  const reportedRef = React.useRef(viewport);
  React.useEffect(() => {
    if (reportedRef.current === viewport) {
      return;
    }
    reportedRef.current = viewport;
    onChange(viewport);
  }, [viewport, onChange]);
  return null;
}

export function GestureBindings() {
  const [viewport, setViewport] = React.useState(initialViewport);
  return (
    <div>
      <output data-testid="viewport-start">{viewport.x?.start}</output>
      <LineChart width={400} height={300} data={data} zoomAxis="x">
        <ViewportConnector onChange={setViewport} />
        <CartesianGrid />
        <XAxis dataKey="x" />
        <YAxis />
        <Line dataKey="y" isAnimationActive={false} />
        <Tooltip />
        <ZoomAndPan zoomFactor={2} wheel={wheel} keyboard={keyboard} pointer={pointer} touch={touch} />
        <RechartsDevtools />
      </LineChart>
    </div>
  );
}
