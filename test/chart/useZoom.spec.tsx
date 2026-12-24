import * as React from 'react';
import { render, act, waitFor } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Line, LineChart, XAxis, YAxis, useYAxisScale, useZoom } from '../../src';
import type { UseZoomResult } from '../../src';
import { assertNotNull } from '../helper/assertNotNull';
import { ZoomViewportProbe } from '../helper/splitZoomProps';
import { RechartsReduxContext } from '../../src/state/RechartsReduxContext';

const data = Array.from({ length: 20 }, (_, i) => ({ name: `#${i}`, uv: 1000 + i * 50 }));

let api: UseZoomResult, chartStore: NonNullable<React.ContextType<typeof RechartsReduxContext>>['store'];

function Capture({ maxZoom }: { maxZoom?: number }) {
  api = useZoom({ maxZoom });
  const context = React.useContext(RechartsReduxContext);
  if (context == null) {
    throw new Error('Expected a Recharts Redux store');
  }
  chartStore = context.store;
  return null;
}

function renderChart() {
  return render(
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line dataKey="uv" isAnimationActive={false} />
      <Capture />
    </LineChart>,
  );
}

describe('useZoom', () => {
  it('starts un-zoomed at the full viewport', () => {
    renderChart();
    expect(api.isZoomed).toBe(false);
    expect(api.viewport.x).toEqual({ start: 0, end: 1 });
  });

  it('zoomIn narrows the window and flags isZoomed', () => {
    renderChart();
    act(() => api.zoomIn(2));
    expect(api.isZoomed).toBe(true);
    // factor 2 around the centre halves the visible window.
    expect(api.viewport.x.end - api.viewport.x.start).toBeCloseTo(0.5, 5);
  });

  it('builds each call on the latest viewport, also within one handler', () => {
    renderChart();
    const { zoomIn, pan } = api;
    act(() => {
      zoomIn(2);
      zoomIn(2);
    });
    expect(api.viewport.x.start).toBeCloseTo(0.375);
    expect(api.viewport.x.end).toBeCloseTo(0.625);

    // callbacks kept from an earlier render still act on the current viewport
    act(() => pan(1, 0));
    expect(api.viewport.x.start).toBeCloseTo(0.625);
    expect(api.viewport.x.end).toBeCloseTo(0.875);
  });

  it('setViewport applies a window and reset clears it', () => {
    renderChart();
    act(() => api.setViewport({ x: { start: 0.2, end: 0.6 } }));
    expect(api.viewport.x).toEqual({ start: 0.2, end: 0.6 });
    expect(api.isZoomed).toBe(true);

    act(() => api.reset());
    expect(api.isZoomed).toBe(false);
    expect(api.viewport.x).toEqual({ start: 0, end: 1 });
  });

  it('pans by a fraction of the visible window exactly once', () => {
    renderChart();
    act(() => api.setViewport({ x: { start: 0.2, end: 0.6 } }));

    act(() => api.pan(0.5, 0));

    expect(api.viewport.x.start).toBeCloseTo(0.4);
    expect(api.viewport.x.end).toBeCloseTo(0.8);
  });

  it('zooms and resets only the axes passed', () => {
    renderChart();
    act(() => api.zoomIn(2, 'x'));

    expect(api.viewport.x).toEqual({ start: 0.25, end: 0.75 });
    expect(api.viewport.y).toEqual({ start: 0, end: 1 });

    act(() => api.zoomIn(2, 'y'));
    act(() => api.zoomOut(2, 'x'));
    expect(api.viewport.x).toEqual({ start: 0, end: 1 });
    expect(api.viewport.y).toEqual({ start: 0.25, end: 0.75 });

    act(() => api.zoomIn(2));
    act(() => api.reset('y'));
    expect(api.viewport.x).toEqual({ start: 0.25, end: 0.75 });
    expect(api.viewport.y).toEqual({ start: 0, end: 1 });

    act(() => api.reset());
    expect(api.viewport).toEqual({ x: { start: 0, end: 1 }, y: { start: 0, end: 1 } });
  });

  it('cannot zoom out past the full view', () => {
    renderChart();
    act(() => api.setViewport({ x: { start: 0.1, end: 0.3 } }));
    act(() => api.zoomOut(100));

    expect(api.viewport.x).toEqual({ start: 0, end: 1 });
  });
});

describe('zoom steps and pan direction', () => {
  it('keeps the same viewport object until the viewport changes', () => {
    renderChart();
    const first = api.viewport;

    act(() => api.pan(0, 0));
    expect(api.viewport).toBe(first);

    act(() => api.zoomIn());
    expect(api.viewport).not.toBe(first);
  });

  it('zoomIn and zoomOut default to a factor of 1.15', () => {
    renderChart();
    act(() => api.zoomIn());
    expect(api.viewport.x.end - api.viewport.x.start).toBeCloseTo(1 / 1.15);
    act(() => api.zoomOut());
    expect(api.viewport.x.end - api.viewport.x.start).toBeCloseTo(1);
  });

  it.each<[string, 'horizontal' | 'vertical', boolean, 'up' | 'down']>([
    ['horizontal layout', 'horizontal', false, 'up'],
    ['horizontal layout, reversed', 'horizontal', true, 'down'],
    ['vertical layout', 'vertical', false, 'down'],
    ['vertical layout, reversed', 'vertical', true, 'up'],
  ])('pans y towards the end of the domain: %s', (_case, layout, reversed, direction) => {
    let pixel: number | undefined;
    function Probe() {
      pixel = useYAxisScale()?.(1000);
      return null;
    }
    render(
      <LineChart width={400} height={300} data={data} layout={layout}>
        {layout === 'horizontal' ? <XAxis dataKey="name" /> : <XAxis type="number" />}
        {layout === 'horizontal' ? (
          <YAxis domain={[0, 2000]} reversed={reversed} />
        ) : (
          <YAxis type="number" domain={[0, 2000]} reversed={reversed} />
        )}
        <Line dataKey="uv" isAnimationActive={false} />
        <Capture />
        <Probe />
      </LineChart>,
    );
    act(() => api.setViewport({ y: { start: 0.25, end: 0.75 } }));
    const before = pixel;
    assertNotNull(before);

    act(() => api.pan(0, 0.25));

    expect(api.viewport.y.start).toBeCloseTo(0.375);
    // Moving the viewport towards one screen edge shifts the content towards the opposite one.
    assertNotNull(pixel);
    expect(pixel > before ? 'up' : 'down').toBe(direction);
  });
});

describe('retained callbacks', () => {
  function chart(maxZoom: number) {
    return (
      <LineChart width={400} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Line dataKey="uv" isAnimationActive={false} />
        <Capture maxZoom={maxZoom} />
      </LineChart>
    );
  }

  it('zoomIn applies the maxZoom current at call time', () => {
    const { rerender } = render(chart(25));
    const { zoomIn } = api;
    act(() => api.setViewport({ x: { start: 0.4, end: 0.6 } }));
    rerender(chart(5));

    // width 0.2 is already the narrowest maxZoom 5 allows
    act(() => zoomIn(2, 'x'));
    expect(api.viewport.x.end - api.viewport.x.start).toBeCloseTo(0.2);
  });

  it('zoomIn does not pull back a viewport zoomed in deeper than its maxZoom', () => {
    const { rerender } = render(chart(25));
    act(() => api.setViewport({ x: { start: 0.45, end: 0.55 } }));
    rerender(chart(5));

    act(() => api.zoomIn(2, 'x'));
    expect(api.viewport.x.start).toBeCloseTo(0.45);
    expect(api.viewport.x.end).toBeCloseTo(0.55);
  });

  it('setViewport applies the maxZoom current at call time', () => {
    const { rerender } = render(chart(25));
    const { setViewport } = api;
    rerender(chart(5));

    act(() => setViewport({ x: { start: 0.45, end: 0.55 } }));
    expect(api.viewport.x.end - api.viewport.x.start).toBeCloseTo(0.2);
  });
});

describe('setViewport', () => {
  it('keeps the window of an omitted axis', () => {
    renderChart();
    act(() => api.setViewport({ x: { start: 0.2, end: 0.6 } }));
    act(() => api.setViewport({ y: { start: 0.3, end: 0.7 } }));

    expect(api.viewport).toEqual({ x: { start: 0.2, end: 0.6 }, y: { start: 0.3, end: 0.7 } });
  });

  it('updates both axes in one store notification', () => {
    renderChart();
    let zoomNotificationCount = 0;
    let previousZoom = chartStore.getState().zoom;
    const unsubscribe = chartStore.subscribe(() => {
      const nextZoom = chartStore.getState().zoom;
      if (nextZoom !== previousZoom) {
        zoomNotificationCount += 1;
        previousZoom = nextZoom;
      }
    });

    act(() => api.setViewport({ x: { start: 0.1, end: 0.5 }, y: { start: 0.3, end: 0.7 } }));
    unsubscribe();

    expect(zoomNotificationCount).toBe(1);
    expect(api.viewport).toEqual({ x: { start: 0.1, end: 0.5 }, y: { start: 0.3, end: 0.7 } });
  });

  it('merges same-tick partial updates and applies maxZoom', async () => {
    render(
      <LineChart width={400} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Line dataKey="uv" isAnimationActive={false} />
        <ZoomViewportProbe maxZoom={4} initialViewport={{ x: { start: 0.1, end: 0.3 } }} />
        <Capture maxZoom={4} />
      </LineChart>,
    );
    await waitFor(() => expect(api.viewport.x.end - api.viewport.x.start).toBeCloseTo(0.25, 5));

    act(() => {
      api.setViewport({ x: { start: 0.1, end: 0.2 } });
      api.setViewport({ y: { start: 0.1, end: 0.2 } });
    });

    await waitFor(() => expect(api.viewport.x.end - api.viewport.x.start).toBeCloseTo(0.25, 5));
    expect(api.viewport.x.start).toBeCloseTo(0.025, 5);
    expect(api.viewport.y.end - api.viewport.y.start).toBeCloseTo(0.25, 5);
    expect(api.viewport.y.start).toBeCloseTo(0.025, 5);
  });
});
