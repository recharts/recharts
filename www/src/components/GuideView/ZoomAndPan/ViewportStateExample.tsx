import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, ZoomAndPan, useZoom, zoomBindingsX } from 'recharts';
import type { ZoomViewport } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';

const data = generateMockData(60, 23);
const chartStyle = { width: '100%', maxWidth: 700, maxHeight: '60vh', aspectRatio: 1.618 };

type Viewport = Required<ZoomViewport>;

const lastQuarter: Viewport = { x: { start: 0.75, end: 1 }, y: { start: 0, end: 1 } };
const fullView: Viewport = { x: { start: 0, end: 1 }, y: { start: 0, end: 1 } };

function sameViewport(a: Viewport, b: Viewport): boolean {
  return a.x.start === b.x.start && a.x.end === b.x.end && a.y.start === b.y.start && a.y.end === b.y.end;
}

/*
 * Connects the chart's viewport with your own state, in both directions. Render it inside the chart:
 * it applies `viewport` whenever your state changes, and reports every change made in the chart.
 */
function ZoomStateBridge({
  viewport,
  onViewportChange,
}: {
  viewport: Viewport;
  onViewportChange: (viewport: Viewport) => void;
}) {
  const { viewport: chartViewport, setViewport } = useZoom();
  // The app viewport last applied to the chart: apply it again only when your state changes.
  const appliedRef = useRef<Viewport | null>(null);
  // The chart viewport last reported: the one the chart starts with is not a change.
  const reportedRef = useRef(chartViewport);

  useLayoutEffect(() => {
    if (appliedRef.current === viewport) {
      return;
    }
    appliedRef.current = viewport;
    if (!sameViewport(viewport, chartViewport)) {
      setViewport(viewport);
    }
  }, [viewport, chartViewport, setViewport]);

  useEffect(() => {
    // useZoom keeps the same viewport object until the viewport changes.
    if (reportedRef.current === chartViewport) {
      return;
    }
    reportedRef.current = chartViewport;
    onViewportChange(chartViewport);
  }, [chartViewport, onViewportChange]);

  return null;
}

export default function ViewportStateExample() {
  // Your state: it could also live in the URL, a store, or a date range picker.
  const [viewport, setViewport] = useState<Viewport>(lastQuarter);

  return (
    <div style={{ width: '100%' }}>
      <p>
        <button type="button" onClick={() => setViewport(lastQuarter)}>
          Last quarter
        </button>{' '}
        <button type="button" onClick={() => setViewport(fullView)}>
          Everything
        </button>{' '}
        <output>
          x: {viewport.x.start.toFixed(2)} to {viewport.x.end.toFixed(2)}
        </output>
      </p>
      <LineChart style={chartStyle} responsive data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="label" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
        <ZoomAndPan {...zoomBindingsX} />
        <ZoomStateBridge viewport={viewport} onViewportChange={setViewport} />
        <RechartsDevtools />
      </LineChart>
    </div>
  );
}
