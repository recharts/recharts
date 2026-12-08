import type { KeyboardEvent } from 'react';
import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, useZoom } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 11);
const buttonStyle = { cursor: 'pointer' };
// room below the x axis for the buttons
const margin = { bottom: 50 };
// A fixed height keeps the SVG buttons in place; the width shrinks to fit narrow screens
const chartStyle = { width: '100%', maxWidth: 700, height: 370 };

/*
 * useZoom works inside the chart. This component renders its buttons as SVG, so they sit in the
 * chart's bottom margin; for HTML controls outside the chart, keep the viewport in your own state instead.
 */
function ZoomButtons() {
  const { viewport, isZoomed, zoomIn, zoomOut, reset } = useZoom();
  const buttons = [
    { label: '+', name: 'Zoom in', onClick: () => zoomIn() },
    { label: '−', name: 'Zoom out', onClick: () => zoomOut() },
    { label: 'Reset', name: 'Reset zoom', onClick: () => reset() },
  ];
  return (
    <g transform="translate(70, 330)">
      {buttons.map(({ label, name, onClick }, index) => (
        // SVG has no <button>: role, tabIndex and the Enter / Space handler make these keyboard-operable
        <g
          key={label}
          transform={`translate(${index * 70}, 0)`}
          role="button"
          tabIndex={0}
          aria-label={name}
          onClick={onClick}
          onKeyDown={(event: KeyboardEvent) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onClick();
            }
          }}
          style={buttonStyle}
        >
          <rect width={60} height={26} rx={4} fill="none" stroke="currentColor" />
          <text x={30} y={18} textAnchor="middle" fill="currentColor">
            {label}
          </text>
        </g>
      ))}
      <text x={220} y={18} fill="currentColor" aria-live="polite">
        {isZoomed ? `x: ${viewport.x.start.toFixed(2)} – ${viewport.x.end.toFixed(2)}` : 'not zoomed'}
      </text>
    </g>
  );
}

export default function CustomControlsExample() {
  return (
    <LineChart style={chartStyle} responsive data={data} margin={margin}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="label" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
      {/* No ZoomAndPan: the buttons are the only way to zoom. */}
      <ZoomButtons />
      <RechartsDevtools />
    </LineChart>
  );
}
