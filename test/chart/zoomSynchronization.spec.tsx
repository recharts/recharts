import * as React from 'react';
import { act, render, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { zoomBindingsX, Brush, Line, LineChart, Pie, PieChart, useZoom, XAxis, YAxis, ZoomAndPan } from '../../src';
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

  describe('charts that mount after the others were zoomed', () => {
    const data = Array.from({ length: 6 }, (_, i) => ({ name: `P${i}`, value: i }));
    const selected = { start: 0.4, end: 0.8 };

    function Chart({ name, children }: { name: string; children?: React.ReactNode }) {
      return (
        <LineChart width={600} height={300} data={data} syncId="late-mount">
          <XAxis dataKey="name" />
          <YAxis />
          <Line dataKey="value" isAnimationActive={false} />
          {children}
          <CaptureZoom name={name} />
        </LineChart>
      );
    }

    function Charts({ late, lateChildren }: { late: boolean; lateChildren?: React.ReactNode }) {
      return (
        <>
          <Chart name="source">
            <Brush startIndex={2} endIndex={4} />
          </Chart>
          {late && <Chart name="late">{lateChildren}</Chart>}
        </>
      );
    }

    function renderLate(lateChildren?: React.ReactNode) {
      const { rerender } = render(<Charts late={false} />);
      rerender(<Charts late lateChildren={lateChildren} />);
    }

    it('starts with the range of a Brush in another chart', () => {
      renderLate();

      expect(getZoomApi('late').viewport.x).toEqual(selected);
      expect(getZoomApi('source').viewport.x).toEqual(selected);
    });

    it('starts with that range when it has a Brush of its own, without reporting a change', () => {
      const onChange = vi.fn();
      renderLate(<Brush onChange={onChange} />);

      expect(getZoomApi('late').viewport.x).toEqual(selected);
      expect(onChange).not.toHaveBeenCalled();
    });

    it('selects what its own controlled Brush asks for, and the others follow', () => {
      renderLate(<Brush startIndex={0} endIndex={1} />);

      expect(getZoomApi('late').viewport.x).toEqual({ start: 0, end: 0.2 });
      expect(getZoomApi('source').viewport.x).toEqual({ start: 0, end: 0.2 });
    });

    it('keeps the range when it gets its data after it mounted', () => {
      const chart = (lateData: typeof data | undefined) => (
        <>
          <Chart name="source">
            <Brush startIndex={2} endIndex={4} />
          </Chart>
          {lateData != null && (
            <LineChart width={600} height={300} data={lateData} syncId="late-mount">
              <Brush />
              <CaptureZoom name="late" />
            </LineChart>
          )}
        </>
      );
      const { rerender } = render(chart(undefined));
      rerender(chart([]));
      rerender(chart(data));

      expect(getZoomApi('late').viewport.x).toEqual(selected);
      expect(getZoomApi('source').viewport.x).toEqual(selected);
    });

    it('keeps the start of its own Brush, and the others follow it', () => {
      renderLate(<Brush startIndex={1} />);

      expect(getZoomApi('late').viewport.x.start).toBe(0.2);
      expect(getZoomApi('source').viewport).toEqual(getZoomApi('late').viewport);
    });

    it('fits its value axis to the visible data, like the chart with the Brush', () => {
      renderLate();

      const [source, late] = Array.from(document.querySelectorAll('.recharts-wrapper'), wrapper =>
        Array.from(
          wrapper.querySelectorAll('.recharts-yAxis-tick-labels .recharts-cartesian-axis-tick-value'),
          t => t.textContent,
        ),
      );
      // The data goes from 0 to 5, and the selected points from 2 to 4.
      expect(source).toEqual(['0', '1', '2', '3', '4']);
      expect(late).toEqual(source);
    });

    it('keeps all the data that its own controlled Brush asks for', () => {
      const onChange = vi.fn();
      renderLate(<Brush startIndex={0} endIndex={5} onChange={onChange} />);

      expect(getZoomApi('late').viewport.x).toEqual({ start: 0, end: 1 });
      expect(onChange).not.toHaveBeenCalled();
      // Nothing changed in the late chart, so the others keep their range.
      expect(getZoomApi('source').viewport.x).toEqual(selected);
    });

    it('does not take over a zoom of the value axis, which is not what the Brush selects', () => {
      function Charts2({ late }: { late: boolean }) {
        return (
          <>
            <Chart name="source">
              <Brush startIndex={2} endIndex={4} />
            </Chart>
            {late && <Chart name="late" />}
          </>
        );
      }
      const { rerender } = render(<Charts2 late={false} />);
      act(() => getZoomApi('source').setViewport({ x: selected, y: { start: 0, end: 0.5 } }));
      rerender(<Charts2 late />);

      expect(getZoomApi('late').viewport).toEqual({ x: selected, y: { start: 0, end: 1 } });
      expect(getZoomApi('source').viewport.y).toEqual({ start: 0, end: 0.5 });
    });

    it('takes nothing from a chart whose Brush selects all the data, even if its value axis is zoomed', () => {
      function Charts3({ late }: { late: boolean }) {
        return (
          <>
            <Chart name="source">
              <Brush />
            </Chart>
            {late && <Chart name="late" />}
          </>
        );
      }
      const { rerender } = render(<Charts3 late={false} />);
      act(() => getZoomApi('source').setViewport({ y: { start: 0, end: 0.5 } }));
      rerender(<Charts3 late />);

      expect(getZoomApi('late').viewport).toEqual({ x: { start: 0, end: 1 }, y: { start: 0, end: 1 } });
    });

    it('shows all the data when the zoomed chart is gone', () => {
      const { unmount } = render(<Charts late={false} />);
      unmount();
      render(<Chart name="late" />);

      expect(getZoomApi('late').viewport.x).toEqual({ start: 0, end: 1 });
    });

    it('ignores zoomed charts with a different syncId', () => {
      const { rerender } = render(<Charts late={false} />);
      rerender(
        <>
          <Charts late={false} />
          <SyncedChart name="other" syncId="something-else" />
        </>,
      );

      expect(getZoomApi('other').viewport.x).toEqual({ start: 0, end: 1 });
    });
  });
});
