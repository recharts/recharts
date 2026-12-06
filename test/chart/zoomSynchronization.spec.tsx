import * as React from 'react';
import { act, render, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LineChart, Pie, PieChart, useZoom, ZoomAndPan } from '../../src';
import type { UseZoomResult, ZoomViewport, ZoomViewportDetails } from '../../src';
import { useAppDispatch } from '../../src/state/hooks';
import { setZoom } from '../../src/state/zoomSlice';
import type { ZoomChartProps } from '../helper/splitZoomProps';
import { eventCenter, ZOOM_SYNC_EVENT } from '../../src/util/Events';

const zoomApis = new Map<string, UseZoomResult>();
const chartDispatches = new Map<string, ReturnType<typeof useAppDispatch>>();

function CaptureZoom({ name }: { name: string }) {
  zoomApis.set(name, useZoom());
  chartDispatches.set(name, useAppDispatch());
  return null;
}

function getZoomApi(name: string): UseZoomResult {
  const api = zoomApis.get(name);
  if (api == null) {
    throw new Error(`Expected zoom API for ${name}`);
  }
  return api;
}

function getChartDispatch(name: string): ReturnType<typeof useAppDispatch> {
  const dispatch = chartDispatches.get(name);
  if (dispatch == null) {
    throw new Error(`Expected chart dispatch for ${name}`);
  }
  return dispatch;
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

function NonZoomableSyncedChart({ name, syncId }: { name: string; syncId: string }) {
  return (
    <PieChart width={400} height={300} syncId={syncId}>
      <Pie data={[{ name: 'A', value: 1 }]} dataKey="value" />
      <CaptureZoom name={name} />
    </PieChart>
  );
}

beforeEach(() => {
  zoomApis.clear();
  chartDispatches.clear();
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

  it('does not apply synced viewports to charts that do not support zoom', async () => {
    render(
      <>
        <HeadlessSyncedChart name="source" syncId="unsupported-receiver" />
        <NonZoomableSyncedChart name="pie" syncId="unsupported-receiver" />
      </>,
    );
    const viewport = { x: { start: 0.2, end: 0.6 } };

    act(() => getZoomApi('source').setViewport(viewport));

    await waitFor(() => expect(getZoomApi('source').viewport.x).toEqual(viewport.x));
    expect(getZoomApi('pie').viewport).toEqual({
      x: { start: 0, end: 1 },
      y: { start: 0, end: 1 },
    });
    expect(getZoomApi('pie').isZoomed).toBe(false);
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

  it.each<[string, ZoomChartProps, Required<ZoomViewport>]>([
    [
      'defaultZoomViewport',
      { defaultZoomViewport: { x: { start: 0.1, end: 0.5 }, y: { start: 0.6, end: 0.9 } } },
      { x: { start: 0.1, end: 0.5 }, y: { start: 0.6, end: 0.9 } },
    ],
    [
      'controlled zoomViewport',
      { zoomViewport: { x: { start: 0.2, end: 0.5 }, y: { start: 0.65, end: 0.95 } } },
      { x: { start: 0.2, end: 0.5 }, y: { start: 0.65, end: 0.95 } },
    ],
    ['minZoom floor', { zoomLimits: { minZoom: 2 } }, { x: { start: 0.25, end: 0.75 }, y: { start: 0.25, end: 0.75 } }],
  ])("does not publish a late chart's %s initialization to its group", async (_name, zoom, lateViewport) => {
    const groupViewport = {
      x: { start: 0.6, end: 0.85 },
      y: { start: 0.1, end: 0.4 },
    };
    const renderCharts = (includeLateChart: boolean) => (
      <>
        <SyncedChart name="source" syncId="late-initialization" />
        {includeLateChart && <SyncedChart name="late" syncId="late-initialization" zoom={zoom} />}
      </>
    );
    const { rerender } = render(renderCharts(false));

    act(() => getZoomApi('source').setViewport(groupViewport));
    await waitFor(() => expect(getZoomApi('source').viewport).toEqual(groupViewport));

    rerender(renderCharts(true));

    expect(getZoomApi('late').viewport).toEqual(lateViewport);
    expect(getZoomApi('source').viewport).toEqual(groupViewport);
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

  it('applies consecutive incoming viewports against the receiver store state', () => {
    render(<SyncedChart name="target" syncId="rapid-updates" zoom={{ zoomAxis: 'x' }} />);
    const intermediateViewport = { x: { start: 0.2, end: 0.8 }, y: { start: 0, end: 1 } };
    const latestViewport = { x: { start: 0, end: 1 }, y: { start: 0, end: 1 } };
    const disabledAxisViewport = { start: 0.2, end: 0.6 };

    act(() => {
      getChartDispatch('target')(setZoom({ x: { start: 0, end: 1 }, y: disabledAxisViewport }));
      eventCenter.emit(ZOOM_SYNC_EVENT, 'rapid-updates', intermediateViewport, Symbol('first-source'));
      eventCenter.emit(ZOOM_SYNC_EVENT, 'rapid-updates', latestViewport, Symbol('second-source'));
    });

    expect(getZoomApi('target').viewport).toEqual({
      x: { start: 0, end: 1 },
      y: disabledAxisViewport,
    });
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

  it('does not echo a clamped update when the receiver has a pending local zoom effect', async () => {
    render(
      <>
        <SyncedChart name="source" syncId="pending-local-update" />
        <SyncedChart name="receiver" syncId="pending-local-update" zoom={{ zoomLimits: { maxZoom: 2 } }} />
      </>,
    );
    const requestedViewport = {
      x: { start: 0.35, end: 0.45 },
      y: { start: 0, end: 1 },
    };
    const pendingLocalViewport = {
      x: { start: 0.5, end: 1 },
      y: { start: 0, end: 1 },
    };

    act(() => {
      getZoomApi('source').setViewport(requestedViewport);
      getZoomApi('receiver').setViewport(pendingLocalViewport);
    });

    await waitFor(() => {
      const { start, end } = getZoomApi('receiver').viewport.x;
      expect(end - start).toBeCloseTo(0.5);
    });
    expect(getZoomApi('source').viewport).toEqual(requestedViewport);
  });

  it('treats an incoming viewport as a controlled proposal without overriding the prop', async () => {
    const onZoomViewportChange = vi.fn<(viewport: Required<ZoomViewport>, details: ZoomViewportDetails) => void>();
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

    await waitFor(() =>
      expect(onZoomViewportChange).toHaveBeenCalledWith(
        proposal,
        expect.objectContaining({ xAxes: expect.any(Array), yAxes: expect.any(Array) }),
      ),
    );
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
