import * as React from 'react';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { act, render } from '@testing-library/react';
import { beforeEach, describe, it, expect, vi } from 'vitest';
import { Brush, Line, LineChart, XAxis, YAxis, ZoomAndPan, useZoom } from '../../src';
import type { CartesianZoomProps, UseZoomResult, ZoomViewport } from '../../src';
import { useAppStateReader } from '../../src/state/hooks';
import { RechartsRootState } from '../../src/state/store';
import { ZoomViewportProbe, ZoomViewportProbeProps } from '../helper/splitZoomProps';

const data = Array.from({ length: 20 }, (_, i) => ({ name: `#${i}`, uv: 1000 + i * 50 }));

let zoomApi: UseZoomResult;

function Capture() {
  zoomApi = useZoom();
  return null;
}

let readState: () => RechartsRootState | undefined = () => undefined;

function StateReader(): null {
  readState = useAppStateReader();
  return null;
}

/** A chart that is zoomed only through `useZoom`, without any gestures. */
function HeadlessChart({
  children,
  initialViewport,
  onViewportChange,
  ...chartProps
}: CartesianZoomProps & ZoomViewportProbeProps & { children?: React.ReactNode }) {
  return (
    <LineChart width={400} height={300} data={data} {...chartProps}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line type="monotone" dataKey="uv" isAnimationActive={false} />
      <ZoomViewportProbe initialViewport={initialViewport} onViewportChange={onViewportChange} />
      <Capture />
      <StateReader />
      {children}
    </LineChart>
  );
}

describe('the zoom viewport through useZoom', () => {
  it('starts at a viewport set on mount and reports it', () => {
    const onViewportChange = vi.fn();
    render(<HeadlessChart initialViewport={{ x: { start: 0.2, end: 0.6 } }} onViewportChange={onViewportChange} />);

    expect(zoomApi.viewport).toEqual({ x: { start: 0.2, end: 0.6 }, y: { start: 0, end: 1 } });
    expect(onViewportChange).toHaveBeenCalledTimes(1);
    expect(onViewportChange).toHaveBeenLastCalledWith({ x: { start: 0.2, end: 0.6 }, y: { start: 0, end: 1 } });
  });

  it('reports nothing while the chart is left at its full view', () => {
    const onViewportChange = vi.fn();
    render(<HeadlessChart onViewportChange={onViewportChange} />);

    expect(onViewportChange).not.toHaveBeenCalled();
  });

  it('keeps a viewport set on mount inside zoomLimits, and does not apply it again', () => {
    const { rerender } = render(
      <HeadlessChart zoomLimits={{ maxZoom: 2 }} initialViewport={{ x: { start: 0.2, end: 0.3 } }} />,
    );
    expect(zoomApi.viewport.x.start).toBeCloseTo(0);
    expect(zoomApi.viewport.x.end).toBeCloseTo(0.5);

    rerender(<HeadlessChart zoomLimits={{ maxZoom: 2 }} initialViewport={{ x: { start: 0.5, end: 1 } }} />);

    expect(zoomApi.viewport.x.end).toBeCloseTo(0.5);
  });

  it('starts at the most zoomed-out allowed view when minZoom is above 1', () => {
    render(<HeadlessChart zoomLimits={{ minZoom: 2 }} />);

    expect(zoomApi.viewport).toEqual({ x: { start: 0.25, end: 0.75 }, y: { start: 0.25, end: 0.75 } });
  });

  it('pulls the viewport inside new limits', () => {
    const { rerender } = render(<HeadlessChart />);
    act(() => zoomApi.setViewport({ x: { start: 0.5, end: 0.54 } }));
    expect(zoomApi.viewport.x).toEqual({ start: 0.5, end: 0.54 });

    rerender(<HeadlessChart zoomLimits={{ maxZoom: 5 }} />);

    expect(zoomApi.viewport.x.start).toBeCloseTo(0.42);
    expect(zoomApi.viewport.x.end).toBeCloseTo(0.62);
  });

  it('does not touch the store when equal inline settings are passed again', () => {
    const chart = () => <HeadlessChart zoomLimits={{ minZoom: 1, maxZoom: 10 }} zoomAxis="xy" />;
    const { rerender } = render(chart());
    const zoom = readState()?.zoom;
    const zoomSettings = readState()?.zoomSettings;

    rerender(chart());
    rerender(chart());

    expect(readState()?.zoom).toBe(zoom);
    expect(readState()?.zoomSettings).toBe(zoomSettings);
  });
});

type Viewport = Required<ZoomViewport>;

const fullView: Viewport = { x: { start: 0, end: 1 }, y: { start: 0, end: 1 } };

function sameViewport(a: Viewport, b: Viewport): boolean {
  return a.x.start === b.x.start && a.x.end === b.x.end && a.y.start === b.y.start && a.y.end === b.y.end;
}

/**
 * Connects the chart's viewport with app state in both directions, the same way as the website example
 * "The viewport in your own state": applies the app viewport whenever it changes, and reports every change
 * made in the chart.
 */
function ZoomStateBridge({
  viewport,
  onViewportChange,
}: {
  viewport: Viewport;
  onViewportChange: (viewport: Viewport) => void;
}): null {
  const { viewport: chartViewport, setViewport } = useZoom();
  const appliedRef = useRef<Viewport | null>(null);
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
    if (reportedRef.current === chartViewport) {
      return;
    }
    reportedRef.current = chartViewport;
    onViewportChange(chartViewport);
  }, [chartViewport, onViewportChange]);

  return null;
}

let setAppViewport: (viewport: Viewport) => void = () => {};
let appViewport: Viewport = fullView;
let reportedViewports: Viewport[] = [];

function reportViewport(viewport: Viewport): void {
  reportedViewports.push(viewport);
}

function AppWithViewportState({ initial, chartKey = 1 }: { initial: Viewport; chartKey?: number }) {
  const [viewport, setViewport] = React.useState<Viewport>(initial);
  setAppViewport = setViewport;
  appViewport = viewport;
  const onViewportChange = React.useCallback((next: Viewport) => {
    reportViewport(next);
    setViewport(next);
  }, []);
  return (
    <LineChart key={chartKey} width={400} height={300} data={data} zoomLimits={{ maxZoom: 5 }}>
      <Line dataKey="uv" isAnimationActive={false} />
      <ZoomAndPan />
      <ZoomStateBridge viewport={viewport} onViewportChange={onViewportChange} />
      <Capture />
    </LineChart>
  );
}

describe('keeping the viewport in app state', () => {
  const lastQuarter: Viewport = { x: { start: 0.75, end: 1 }, y: { start: 0, end: 1 } };

  beforeEach(() => {
    reportedViewports = [];
  });

  it('starts the chart at the app viewport without reporting the full view it mounted with', () => {
    render(<AppWithViewportState initial={lastQuarter} />);

    expect(zoomApi.viewport).toEqual(lastQuarter);
    expect(appViewport).toEqual(lastQuarter);
    for (const reported of reportedViewports) {
      expect(reported).toEqual(lastQuarter);
    }
  });

  it('applies app state changes to the chart', () => {
    render(<AppWithViewportState initial={lastQuarter} />);

    act(() => setAppViewport(fullView));

    expect(zoomApi.viewport).toEqual(fullView);
    expect(appViewport).toEqual(fullView);
  });

  it('reports changes made in the chart to app state', () => {
    render(<AppWithViewportState initial={fullView} />);

    act(() => zoomApi.setViewport({ x: { start: 0.3, end: 0.7 } }));

    expect(appViewport).toEqual({ x: { start: 0.3, end: 0.7 }, y: { start: 0, end: 1 } });
  });

  it('reports the clamped viewport when app state is outside the limits', () => {
    render(<AppWithViewportState initial={fullView} />);

    act(() => setAppViewport({ x: { start: 0.5, end: 0.54 }, y: { start: 0, end: 1 } }));

    expect(appViewport.x.start).toBeCloseTo(0.42);
    expect(appViewport.x.end).toBeCloseTo(0.62);
    expect(zoomApi.viewport).toEqual(appViewport);
  });

  it('restores the app viewport when the chart remounts', () => {
    const { rerender } = render(<AppWithViewportState initial={fullView} />);
    act(() => zoomApi.setViewport({ x: { start: 0.3, end: 0.7 } }));

    rerender(<AppWithViewportState initial={fullView} chartKey={2} />);

    expect(zoomApi.viewport).toEqual({ x: { start: 0.3, end: 0.7 }, y: { start: 0, end: 1 } });
  });
});

describe('zoom limits belong to the chart', () => {
  // https://github.com/recharts/recharts/issues/8393
  it('keeps the limits when one of two <ZoomAndPan /> is removed', () => {
    const chart = (second: boolean) => (
      <HeadlessChart zoomLimits={{ maxZoom: 2 }}>
        <ZoomAndPan />
        {second && <ZoomAndPan />}
      </HeadlessChart>
    );
    const { rerender } = render(chart(true));
    rerender(chart(false));

    act(() => zoomApi.setViewport({ x: { start: 0, end: 0.1 } }));

    expect(zoomApi.viewport.x.end - zoomApi.viewport.x.start).toBeCloseTo(0.5);
  });

  it('ignores the zoom settings of the Brush panorama chart', () => {
    render(
      <HeadlessChart initialViewport={{ x: { start: 0.2, end: 0.6 } }} zoomLimits={{ maxZoom: 4 }}>
        <Brush>
          <LineChart zoomLimits={{ maxZoom: 2 }}>
            <Line dataKey="uv" isAnimationActive={false} />
          </LineChart>
        </Brush>
      </HeadlessChart>,
    );

    expect(readState()?.zoom.x).toEqual({ start: 0.2, end: 0.6 });
    expect(readState()?.zoomSettings.limits).toEqual({ minZoom: 1, maxZoom: 4 });
  });
});
