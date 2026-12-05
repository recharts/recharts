import * as React from 'react';
import { act, render, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LineChart, useZoom, ZoomAndPan } from '../../src';
import type { UseZoomResult, ZoomViewport } from '../../src';
import type { ZoomChartProps } from '../helper/splitZoomProps';

const zoomApis = new Map<string, UseZoomResult>();

function CaptureZoom({ name }: { name: string }) {
  zoomApis.set(name, useZoom());
  return null;
}

function getZoomApi(name: string): UseZoomResult {
  const api = zoomApis.get(name);
  if (api == null) {
    throw new Error(`Expected zoom API for ${name}`);
  }
  return api;
}

function SyncedChart({ name, syncId, zoom = {} }: { name: string; syncId: string; zoom?: ZoomChartProps }) {
  return (
    <LineChart width={400} height={300} syncId={syncId} {...zoom}>
      <ZoomAndPan />
      <CaptureZoom name={name} />
    </LineChart>
  );
}

function HeadlessSyncedChart({ name, syncId }: { name: string; syncId: string }) {
  return (
    <LineChart width={400} height={300} syncId={syncId}>
      <CaptureZoom name={name} />
    </LineChart>
  );
}

beforeEach(() => {
  zoomApis.clear();
});

describe('zoom synchronisation', () => {
  it('synchronises the semantic viewport between charts with the same syncId', async () => {
    render(
      <>
        <SyncedChart name="source" syncId="shared-viewport" />
        <SyncedChart name="target" syncId="shared-viewport" />
      </>,
    );
    const viewport = {
      x: { start: 0.2, end: 0.6 },
      y: { start: 0.1, end: 0.7 },
    };

    act(() => getZoomApi('source').setViewport(viewport));

    await waitFor(() => expect(getZoomApi('target').viewport).toEqual(viewport));
    expect(getZoomApi('source').viewport).toEqual(viewport);
  });

  it('does not synchronise charts with a different syncId', async () => {
    render(
      <>
        <SyncedChart name="source" syncId="first-viewport" />
        <SyncedChart name="target" syncId="second-viewport" />
      </>,
    );

    act(() => getZoomApi('source').setViewport({ x: { start: 0.25, end: 0.75 } }));

    await waitFor(() => expect(getZoomApi('source').isZoomed).toBe(true));
    expect(getZoomApi('target').viewport).toEqual({
      x: { start: 0, end: 1 },
      y: { start: 0, end: 1 },
    });
  });

  it('does not replay the current viewport to a chart mounted later', async () => {
    const renderCharts = (includeLateChart: boolean) => (
      <>
        <SyncedChart name="source" syncId="late-join" />
        {includeLateChart && <SyncedChart name="late" syncId="late-join" />}
      </>
    );
    const { rerender } = render(renderCharts(false));
    const firstViewport = { x: { start: 0.2, end: 0.6 } };

    act(() => getZoomApi('source').setViewport(firstViewport));
    await waitFor(() => expect(getZoomApi('source').viewport.x).toEqual(firstViewport.x));

    rerender(renderCharts(true));
    expect(getZoomApi('late').viewport).toEqual({
      x: { start: 0, end: 1 },
      y: { start: 0, end: 1 },
    });

    const nextViewport = { x: { start: 0.3, end: 0.7 } };
    act(() => getZoomApi('source').setViewport(nextViewport));

    await waitFor(() => expect(getZoomApi('late').viewport.x).toEqual(nextViewport.x));
  });

  it('synchronises programmatic zoom changes without mounted zoom gestures', async () => {
    render(
      <>
        <HeadlessSyncedChart name="source" syncId="headless-viewport" />
        <HeadlessSyncedChart name="target" syncId="headless-viewport" />
      </>,
    );

    act(() => getZoomApi('source').setViewport({ x: { start: 0.3, end: 0.7 } }));

    await waitFor(() => expect(getZoomApi('target').viewport.x).toEqual({ start: 0.3, end: 0.7 }));
  });

  it('syncs viewport fractions independently of syncMethod and data domains', async () => {
    render(
      <>
        <LineChart
          width={400}
          height={300}
          data={[
            { name: 'A', value: 1 },
            { name: 'B', value: 2 },
            { name: 'C', value: 3 },
            { name: 'D', value: 4 },
          ]}
          syncId="different-domains"
          syncMethod="value"
        >
          <CaptureZoom name="source" />
        </LineChart>
        <LineChart
          width={400}
          height={300}
          data={[
            { name: 'North', value: 10 },
            { name: 'South', value: 20 },
          ]}
          syncId="different-domains"
          syncMethod="value"
        >
          <CaptureZoom name="target" />
        </LineChart>
      </>,
    );
    const viewport = {
      x: { start: 0.25, end: 0.75 },
      y: { start: 0.2, end: 0.8 },
    };

    act(() => getZoomApi('source').setViewport(viewport));

    await waitFor(() => expect(getZoomApi('target').viewport).toEqual(viewport));
  });

  it('respects the receiving chart axis and zoom limits', async () => {
    render(
      <>
        <SyncedChart name="source" syncId="limited-viewport" />
        <SyncedChart name="target" syncId="limited-viewport" zoom={{ zoomAxis: 'x', zoomLimits: { maxZoom: 4 } }} />
      </>,
    );

    act(() =>
      getZoomApi('source').setViewport({
        x: { start: 0.45, end: 0.55 },
        y: { start: 0.2, end: 0.4 },
      }),
    );

    await waitFor(() => {
      const target = getZoomApi('target').viewport;
      expect(target.x.end - target.x.start).toBeCloseTo(0.25);
      expect(target.y).toEqual({ start: 0, end: 1 });
    });
  });

  it('does not echo a receiver-clamped viewport back to the other charts', async () => {
    const onSourceChange = vi.fn<(viewport: Required<ZoomViewport>) => void>();
    const onNarrowChange = vi.fn<(viewport: Required<ZoomViewport>) => void>();
    const onWideChange = vi.fn<(viewport: Required<ZoomViewport>) => void>();
    render(
      <>
        <SyncedChart name="source" syncId="receiver-limits" zoom={{ onZoomViewportChange: onSourceChange }} />
        <SyncedChart
          name="narrow"
          syncId="receiver-limits"
          zoom={{ zoomAxis: 'x', zoomLimits: { maxZoom: 2 }, onZoomViewportChange: onNarrowChange }}
        />
        <SyncedChart
          name="wide"
          syncId="receiver-limits"
          zoom={{ zoomLimits: { maxZoom: 4 }, onZoomViewportChange: onWideChange }}
        />
      </>,
    );
    const viewport = {
      x: { start: 0.3, end: 0.7 },
      y: { start: 0.2, end: 0.4 },
    };

    act(() => getZoomApi('source').setViewport(viewport));

    await waitFor(() => {
      expect(getZoomApi('narrow').viewport.x.end - getZoomApi('narrow').viewport.x.start).toBeCloseTo(0.5);
      expect(getZoomApi('wide').viewport.x).toEqual(viewport.x);
      expect(getZoomApi('wide').viewport.y.end - getZoomApi('wide').viewport.y.start).toBeCloseTo(0.25);
    });
    expect(getZoomApi('narrow').viewport.y).toEqual({ start: 0, end: 1 });
    expect(onSourceChange).toHaveBeenCalledTimes(1);
    expect(onNarrowChange).toHaveBeenCalledTimes(1);
    expect(onWideChange).toHaveBeenCalledTimes(1);
  });

  it('treats an incoming viewport as a controlled proposal without overriding the prop', async () => {
    const onZoomViewportChange = vi.fn<(viewport: Required<ZoomViewport>) => void>();
    render(
      <>
        <SyncedChart name="source" syncId="controlled-viewport" />
        <SyncedChart name="target" syncId="controlled-viewport" zoom={{ zoomViewport: {}, onZoomViewportChange }} />
      </>,
    );
    const proposal = {
      x: { start: 0.2, end: 0.6 },
      y: { start: 0.1, end: 0.8 },
    };

    act(() => getZoomApi('source').setViewport(proposal));

    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalledWith(proposal));
    await waitFor(() =>
      expect(getZoomApi('target').viewport).toEqual({
        x: { start: 0, end: 1 },
        y: { start: 0, end: 1 },
      }),
    );
    expect(getZoomApi('source').viewport).toEqual(proposal);
    expect(onZoomViewportChange).toHaveBeenCalledTimes(1);
  });
});
