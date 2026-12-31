import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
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

const urlParam = 'zoom';

// Reads `?zoom=0.2-0.6`. Returns null when the parameter is missing or is not a valid range.
function readViewportFromUrl(): Viewport | null {
  const value = new URLSearchParams(window.location.search).get(urlParam) ?? '';
  // Exactly two numbers: the URL can be edited by hand, and `-0.2-0.6` must not become 0 to 0.2.
  if (!/^\d+(\.\d+)?-\d+(\.\d+)?$/.test(value)) {
    return null;
  }
  const [start, end] = value.split('-').map(Number);
  if (start < end && end <= 1) {
    return { x: { start, end }, y: fullView.y };
  }
  return null;
}

// Only x is stored, because this chart zooms only along x.
function formatRange({ x }: Viewport): string {
  return `${Number(x.start.toFixed(4))}-${Number(x.end.toFixed(4))}`;
}

function writeViewportToUrl(viewport: Viewport) {
  const url = new URL(window.location.href);
  url.searchParams.set(urlParam, formatRange(viewport));
  // Replace the history entry, so that panning does not fill up the Back button.
  // Keep `history.state`: your router may use it.
  window.history.replaceState(window.history.state, '', url);
}

/*
 * State that is stored in the URL. It is null until the URL has been read, which happens after mount,
 * so that server rendering works too. If your router has a hook for search parameters, use that instead.
 */
function useViewportInUrl() {
  const [viewport, setViewport] = useState<Viewport | null>(null);

  useLayoutEffect(() => {
    setViewport(readViewportFromUrl() ?? lastQuarter);
  }, []);

  useEffect(() => {
    if (viewport === null) {
      return undefined;
    }
    // Wait until the gesture settles: browsers limit how often the URL can change.
    const timeout = setTimeout(() => writeViewportToUrl(viewport), 200);
    return () => clearTimeout(timeout);
  }, [viewport]);

  return [viewport, setViewport] as const;
}

// The CSS variables come from the page around the chart; the fallbacks apply where there are none.
function buttonStyle(active: boolean): CSSProperties {
  return {
    padding: '4px 12px',
    cursor: 'pointer',
    borderRadius: 4,
    border: '1px solid var(--color-solid-brand-1, #1074b6)',
    background: active ? 'var(--color-solid-brand-1, #1074b6)' : 'transparent',
    color: active ? 'Canvas' : 'var(--color-solid-brand-1, #1074b6)',
  };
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
  // Your state, here kept in the URL. It could also live in a store, or a date range picker.
  const [viewport, setViewport] = useViewportInUrl();
  // A button is active while the chart shows its range. After zooming or panning, none may be.
  const isShowing = (preset: Viewport) => viewport !== null && formatRange(viewport) === formatRange(preset);

  return (
    <div style={{ width: '100%' }}>
      <p>
        <button
          type="button"
          aria-pressed={isShowing(lastQuarter)}
          style={buttonStyle(isShowing(lastQuarter))}
          onClick={() => setViewport(lastQuarter)}
        >
          Last quarter
        </button>{' '}
        <button
          type="button"
          aria-pressed={isShowing(fullView)}
          style={buttonStyle(isShowing(fullView))}
          onClick={() => setViewport(fullView)}
        >
          Everything
        </button>{' '}
        {viewport && (
          <output>
            x: {viewport.x.start.toFixed(2)} to {viewport.x.end.toFixed(2)}
          </output>
        )}
      </p>
      <LineChart style={chartStyle} responsive data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="label" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="x" dot={false} isAnimationActive={false} />
        <ZoomAndPan {...zoomBindingsX} />
        {viewport && <ZoomStateBridge viewport={viewport} onViewportChange={setViewport} />}
        <RechartsDevtools />
      </LineChart>
    </div>
  );
}
