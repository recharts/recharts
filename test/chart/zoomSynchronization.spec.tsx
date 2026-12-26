import * as React from 'react';
import { act, render, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { zoomBindingsX, LineChart, Pie, PieChart, useZoom, ZoomAndPan } from '../../src';
import type { UseZoomResult, ZoomViewport } from '../../src';
import { useAppDispatch } from '../../src/state/hooks';
import { setZoom } from '../../src/state/zoomSlice';
import { splitZoomProps, ZoomTestProps } from '../helper/splitZoomProps';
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

function SyncedChart({ name, syncId, zoom = {} }: { name: string; syncId: string; zoom?: ZoomTestProps }) {
  const { gestureProps, viewportProbe } = splitZoomProps(zoom);
  return (
    <LineChart width={400} height={300} syncId={syncId}>
      {viewportProbe}
      <ZoomAndPan {...gestureProps} />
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

  it('publishes a viewport that a late chart sets with useZoom on mount, like any other change', async () => {
    const groupViewport = {
      x: { start: 0.6, end: 0.85 },
      y: { start: 0.1, end: 0.4 },
    };
    const initialViewport = { x: { start: 0.1, end: 0.5 }, y: { start: 0.6, end: 0.9 } };
    const renderCharts = (includeLateChart: boolean) => (
      <>
        <SyncedChart name="source" syncId="late-use-zoom" />
        {includeLateChart && <SyncedChart name="late" syncId="late-use-zoom" zoom={{ initialViewport }} />}
      </>
    );
    const { rerender } = render(renderCharts(false));

    act(() => getZoomApi('source').setViewport(groupViewport));
    await waitFor(() => expect(getZoomApi('source').viewport).toEqual(groupViewport));

    rerender(renderCharts(true));

    expect(getZoomApi('late').viewport).toEqual(initialViewport);
    await waitFor(() => expect(getZoomApi('source').viewport).toEqual(initialViewport));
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
    render(<SyncedChart name="target" syncId="rapid-updates" />);
    const intermediateViewport = { x: { start: 0.2, end: 0.8 }, y: { start: 0, end: 1 } };
    const latestViewport = { x: { start: 0, end: 1 }, y: { start: 0.2, end: 0.6 } };

    act(() => {
      getChartDispatch('target')(setZoom({ x: { start: 0, end: 1 }, y: { start: 0.2, end: 0.6 } }));
      eventCenter.emit(ZOOM_SYNC_EVENT, 'rapid-updates', intermediateViewport, Symbol('first-source'), null, null);
      eventCenter.emit(ZOOM_SYNC_EVENT, 'rapid-updates', latestViewport, Symbol('second-source'), null, null);
    });

    expect(getZoomApi('target').viewport).toEqual(latestViewport);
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

  it('follows both dimensions as sent, whatever the gesture settings of the receiving chart', async () => {
    render(
      <>
        <SyncedChart name="source" syncId="limited-viewport" />
        <SyncedChart name="target" syncId="limited-viewport" zoom={{ ...zoomBindingsX, maxZoom: 4 }} />
      </>,
    );
    const viewport = {
      x: { start: 0.45, end: 0.55 },
      y: { start: 0.2, end: 0.4 },
    };

    act(() => getZoomApi('source').setViewport(viewport));

    await waitFor(() => expect(getZoomApi('target').viewport).toEqual(viewport));
  });

  it('does not echo a received viewport back to the other charts', async () => {
    const onSourceChange = vi.fn<(viewport: Required<ZoomViewport>) => void>();
    const onTargetChange = vi.fn<(viewport: Required<ZoomViewport>) => void>();
    const onOtherChange = vi.fn<(viewport: Required<ZoomViewport>) => void>();
    render(
      <>
        <SyncedChart name="source" syncId="no-echo" zoom={{ onViewportChange: onSourceChange }} />
        <SyncedChart name="target" syncId="no-echo" zoom={{ onViewportChange: onTargetChange }} />
        <SyncedChart name="other" syncId="no-echo" zoom={{ onViewportChange: onOtherChange }} />
      </>,
    );
    const viewport = {
      x: { start: 0.3, end: 0.7 },
      y: { start: 0.2, end: 0.4 },
    };

    act(() => getZoomApi('source').setViewport(viewport));

    await waitFor(() => {
      expect(getZoomApi('target').viewport).toEqual(viewport);
      expect(getZoomApi('other').viewport).toEqual(viewport);
    });
    expect(getZoomApi('source').viewport).toEqual(viewport);
    expect(onSourceChange).toHaveBeenCalledTimes(1);
    expect(onTargetChange).toHaveBeenCalledTimes(1);
    expect(onOtherChange).toHaveBeenCalledTimes(1);
  });

  it('does not echo an update back when the receiver has a pending local zoom effect', async () => {
    render(
      <>
        <SyncedChart name="source" syncId="pending-local-update" />
        <SyncedChart name="receiver" syncId="pending-local-update" />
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

    // The synchronised update arrives after the local one, and both charts end up agreeing on it.
    await waitFor(() => expect(getZoomApi('receiver').viewport).toEqual(requestedViewport));
    expect(getZoomApi('source').viewport).toEqual(requestedViewport);
  });
});
