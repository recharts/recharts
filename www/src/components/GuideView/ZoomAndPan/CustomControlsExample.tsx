import { useState, type SyntheticEvent } from 'react';
import { createPortal } from 'react-dom';
import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, useZoom } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 11);
const chartStyle = { width: '100%', maxWidth: 700, aspectRatio: 2 };
const controlsStyle = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, padding: '8px 0' } as const;
const buttonStyle = { minWidth: 60, padding: '4px 12px', cursor: 'pointer' };
// A portal's events still bubble to the chart: focus and Enter on a button would open its tooltip
const buttonProps = {
  style: buttonStyle,
  onFocus: (event: SyntheticEvent) => event.stopPropagation(),
  onKeyDown: (event: SyntheticEvent) => event.stopPropagation(),
};

/*
 * useZoom works only inside the chart, and the chart draws SVG. A portal lets this component
 * read the zoom from inside the chart and render ordinary HTML buttons outside of it.
 */
function ZoomButtons({ container }: { container: HTMLElement | null }) {
  const { viewport, isZoomed, zoomIn, zoomOut, reset } = useZoom();
  if (container == null) {
    return null;
  }
  return createPortal(
    <div style={controlsStyle}>
      <button type="button" {...buttonProps} aria-label="Zoom in" onClick={() => zoomIn()}>
        +
      </button>
      <button type="button" {...buttonProps} aria-label="Zoom out" onClick={() => zoomOut()}>
        −
      </button>
      <button type="button" {...buttonProps} aria-label="Reset zoom" onClick={() => reset()}>
        Reset
      </button>
      <span aria-live="polite">
        {isZoomed ? `x: ${viewport.x.start.toFixed(2)} – ${viewport.x.end.toFixed(2)}` : 'not zoomed'}
      </span>
    </div>,
    container,
  );
}

export default function CustomControlsExample() {
  const [controls, setControls] = useState<HTMLDivElement | null>(null);

  return (
    <div style={{ width: '100%' }}>
      <LineChart style={chartStyle} responsive data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="label" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
        {/* No ZoomAndPan: the buttons are the only way to zoom. */}
        <ZoomButtons container={controls} />
        <RechartsDevtools />
      </LineChart>
      <div ref={setControls} />
    </div>
  );
}
