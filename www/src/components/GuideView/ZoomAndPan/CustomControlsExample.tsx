import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, useZoom } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 11);
const buttonStyle = { cursor: 'pointer' };
// room below the x axis for the buttons
const margin = { bottom: 50 };

/*
 * useZoom works inside the chart. This component renders its buttons as SVG, so they sit in the
 * chart's bottom margin; for HTML controls outside the chart, use a controlled ZoomAndPan instead.
 */
function ZoomButtons() {
  const { viewport, isZoomed, zoomIn, zoomOut, reset } = useZoom();
  const buttons = [
    { label: '+', onClick: () => zoomIn() },
    { label: '−', onClick: () => zoomOut() },
    { label: 'Reset', onClick: reset },
  ];
  return (
    <g transform="translate(70, 330)">
      {buttons.map(({ label, onClick }, index) => (
        <g key={label} transform={`translate(${index * 70}, 0)`} onClick={onClick} style={buttonStyle}>
          <rect width={60} height={26} rx={4} fill="none" stroke="currentColor" />
          <text x={30} y={18} textAnchor="middle" fill="currentColor">
            {label}
          </text>
        </g>
      ))}
      <text x={220} y={18} fill="currentColor">
        {isZoomed ? `x: ${viewport.x.start.toFixed(2)} – ${viewport.x.end.toFixed(2)}` : 'not zoomed'}
      </text>
    </g>
  );
}

export default function CustomControlsExample() {
  return (
    <LineChart width={700} height={370} data={data} margin={margin}>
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
