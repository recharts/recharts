import * as React from 'react';
import { act, fireEvent, render, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Brush, Line, LineChart, XAxis, YAxis, ZoomAndPan, useZoom } from '../../src';
import type { UseZoomResult, ZoomAndPanProps, ZoomViewport } from '../../src';
import { useAppStateReader } from '../../src/state/hooks';
import { RechartsRootState } from '../../src/state/store';
import { assertNotNull } from '../helper/assertNotNull';
import { splitZoomProps, ZoomChartProps } from '../helper/splitZoomProps';

const data = Array.from({ length: 20 }, (_, i) => ({ name: `#${i}`, uv: 1000 + i * 50 }));

let zoomApi: UseZoomResult;

function Capture() {
  zoomApi = useZoom();
  return null;
}

type ZoomProps = ZoomChartProps & ZoomAndPanProps;

let readState: () => RechartsRootState | undefined = () => undefined;

function StateReader(): null {
  readState = useAppStateReader();
  return null;
}

function TestChart({ zoom }: { zoom: ZoomProps }) {
  const { chartProps, gestureProps } = splitZoomProps(zoom);
  return (
    <LineChart width={400} height={300} data={data} {...chartProps}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line type="monotone" dataKey="uv" isAnimationActive={false} />
      <ZoomAndPan {...gestureProps} />
      <Capture />
    </LineChart>
  );
}

function renderChart(zoom: ZoomProps) {
  const utils = render(<TestChart zoom={zoom} />);
  return {
    ...utils,
    rerenderChart: (nextZoom: ZoomProps) => utils.rerender(<TestChart zoom={nextZoom} />),
  };
}

/** A chart that is zoomed only through `useZoom`, without any gestures. */
function HeadlessChart({ children, ...chartProps }: ZoomChartProps & { children?: React.ReactNode }) {
  return (
    <LineChart width={400} height={300} data={data} {...chartProps}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line type="monotone" dataKey="uv" isAnimationActive={false} />
      <Capture />
      <StateReader />
      {children}
    </LineChart>
  );
}

function AcceptingControlledChart({ onProposal }: { onProposal: (viewport: Required<ZoomViewport>) => void }) {
  const [viewport, setViewport] = React.useState<ZoomViewport>({ x: { start: 0.2, end: 0.8 } });
  const onZoomViewportChange = (proposal: Required<ZoomViewport>) => {
    onProposal(proposal);
    setViewport(proposal);
  };
  return <TestChart zoom={{ zoomViewport: viewport, onZoomViewportChange }} />;
}

describe('controlled / uncontrolled zoom state', () => {
  it('applies defaultZoomViewport and reports it through onZoomViewportChange', async () => {
    const onZoomViewportChange = vi.fn();
    renderChart({ defaultZoomViewport: { x: { start: 0.2, end: 0.6 } }, onZoomViewportChange });

    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalled());
    const last = onZoomViewportChange.mock.lastCall?.[0];
    assertNotNull(last);
    expect(last.x.start).toBeCloseTo(0.2);
    expect(last.x.end).toBeCloseTo(0.6);
    expect(last.y).toEqual({ start: 0, end: 1 });
  });

  it('applies a controlled viewport without reporting the prop as a proposal', async () => {
    const onZoomViewportChange = vi.fn();
    renderChart({ zoomViewport: { x: { start: 0.3, end: 0.7 } }, onZoomViewportChange });

    await waitFor(() => expect(zoomApi.viewport.x).toEqual({ start: 0.3, end: 0.7 }));
    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('applies an external controlled prop update without reporting it as a proposal', async () => {
    const onZoomViewportChange = vi.fn();
    const rendered = renderChart({ zoomViewport: { x: { start: 0.2, end: 0.8 } }, onZoomViewportChange });
    await waitFor(() => expect(zoomApi.viewport.x).toEqual({ start: 0.2, end: 0.8 }));

    rendered.rerenderChart({ zoomViewport: { x: { start: 0.35, end: 0.65 } }, onZoomViewportChange });

    await waitFor(() => expect(zoomApi.viewport.x).toEqual({ start: 0.35, end: 0.65 }));
    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });

  it('reports a rejected proposal exactly once and keeps the controlled viewport authoritative', async () => {
    const fixedViewport = { x: { start: 0.2, end: 0.8 } };
    const onZoomViewportChange = vi.fn();
    renderChart({ zoomViewport: fixedViewport, onZoomViewportChange });

    await waitFor(() => expect(zoomApi.viewport.x).toEqual(fixedViewport.x));
    const proposal = { x: { start: 0.3, end: 0.7 }, y: { start: 0.1, end: 0.9 } };

    act(() => zoomApi.setViewport(proposal));

    await waitFor(() => expect(onZoomViewportChange).toHaveBeenCalledTimes(1));
    expect(onZoomViewportChange).toHaveBeenLastCalledWith(
      proposal,
      expect.objectContaining({ xAxes: expect.any(Array), yAxes: expect.any(Array) }),
    );
    await waitFor(() => expect(zoomApi.viewport.x).toEqual(fixedViewport.x));
    expect(zoomApi.viewport.y).toEqual({ start: 0, end: 1 });
    expect(onZoomViewportChange).toHaveBeenCalledTimes(1);
  });

  it('reports an accepted proposal exactly once without reporting the temporary rollback', async () => {
    const onProposal = vi.fn();
    render(<AcceptingControlledChart onProposal={onProposal} />);
    await waitFor(() => expect(zoomApi.viewport.x).toEqual({ start: 0.2, end: 0.8 }));
    const proposal = { x: { start: 0.3, end: 0.7 }, y: { start: 0.1, end: 0.9 } };

    act(() => zoomApi.setViewport(proposal));

    await waitFor(() => expect(zoomApi.viewport).toEqual(proposal));
    expect(onProposal).toHaveBeenCalledTimes(1);
    expect(onProposal).toHaveBeenLastCalledWith(proposal);
  });

  it('does not call onZoomViewportChange when left at the default (un-zoomed) state', () => {
    const onZoomViewportChange = vi.fn();
    renderChart({ onZoomViewportChange });
    expect(onZoomViewportChange).not.toHaveBeenCalled();
  });
});

describe('zoom chart props without <ZoomAndPan />', () => {
  it('controls the viewport: a rejected proposal is reported once and rolled back', async () => {
    const zoomViewport = { x: { start: 0.2, end: 0.8 } };
    const onZoomViewportChange = vi.fn();
    render(<HeadlessChart zoomViewport={zoomViewport} onZoomViewportChange={onZoomViewportChange} />);
    await waitFor(() => expect(zoomApi.viewport.x).toEqual(zoomViewport.x));

    act(() => zoomApi.setViewport({ x: { start: 0.3, end: 0.7 } }));

    await waitFor(() => expect(zoomApi.viewport.x).toEqual(zoomViewport.x));
    expect(onZoomViewportChange).toHaveBeenCalledTimes(1);
    expect(onZoomViewportChange).toHaveBeenLastCalledWith(
      { x: { start: 0.3, end: 0.7 }, y: { start: 0, end: 1 } },
      expect.objectContaining({ xAxes: expect.any(Array), yAxes: expect.any(Array) }),
    );
  });

  it('combines partial changes from one handler into a single proposal', async () => {
    const zoomViewport = { x: { start: 0.2, end: 0.8 } };
    const onZoomViewportChange = vi.fn();
    render(<HeadlessChart zoomViewport={zoomViewport} onZoomViewportChange={onZoomViewportChange} />);
    await waitFor(() => expect(zoomApi.viewport.x).toEqual(zoomViewport.x));

    act(() => {
      zoomApi.setViewport({ x: { start: 0.3, end: 0.7 } });
      zoomApi.setViewport({ y: { start: 0.1, end: 0.9 } });
    });

    await waitFor(() => expect(zoomApi.viewport.x).toEqual(zoomViewport.x));
    expect(onZoomViewportChange).toHaveBeenCalledTimes(1);
    expect(onZoomViewportChange).toHaveBeenLastCalledWith(
      { x: { start: 0.3, end: 0.7 }, y: { start: 0.1, end: 0.9 } },
      expect.objectContaining({ xAxes: expect.any(Array), yAxes: expect.any(Array) }),
    );
  });

  it('applies defaultZoomViewport once, inside zoomLimits', async () => {
    const { rerender } = render(
      <HeadlessChart zoomLimits={{ maxZoom: 2 }} defaultZoomViewport={{ x: { start: 0.2, end: 0.3 } }} />,
    );
    await waitFor(() => expect(zoomApi.viewport.x.start).toBeCloseTo(0));
    expect(zoomApi.viewport.x.end).toBeCloseTo(0.5);

    rerender(<HeadlessChart zoomLimits={{ maxZoom: 2 }} defaultZoomViewport={{ x: { start: 0.5, end: 1 } }} />);

    expect(zoomApi.viewport.x.end).toBeCloseTo(0.5);
  });

  it('starts at the most zoomed-out allowed view when minZoom is above 1', () => {
    render(<HeadlessChart zoomLimits={{ minZoom: 2 }} />);

    expect(zoomApi.viewport).toEqual({ x: { start: 0.25, end: 0.75 }, y: { start: 0.25, end: 0.75 } });
  });

  it('pulls an uncontrolled viewport inside new limits, and keeps a controlled one as passed', () => {
    const narrow = { x: { start: 0.5, end: 0.54 } };
    const { rerender } = render(<HeadlessChart zoomViewport={narrow} />);
    rerender(<HeadlessChart zoomViewport={narrow} zoomLimits={{ maxZoom: 5 }} />);
    expect(zoomApi.viewport.x).toEqual(narrow.x);

    rerender(<HeadlessChart zoomLimits={{ maxZoom: 5 }} />);

    expect(zoomApi.viewport.x.start).toBeCloseTo(0.42);
    expect(zoomApi.viewport.x.end).toBeCloseTo(0.62);
  });

  it('does not touch the store when equal inline objects are passed again', () => {
    const onZoomViewportChange = vi.fn();
    const chart = () => (
      <HeadlessChart
        zoomViewport={{ x: { start: 0.2, end: 0.8 } }}
        zoomLimits={{ minZoom: 1, maxZoom: 10 }}
        onZoomViewportChange={proposal => onZoomViewportChange(proposal)}
      />
    );
    const { rerender } = render(chart());
    const zoom = readState()?.zoom;
    const zoomSettings = readState()?.zoomSettings;

    rerender(chart());
    rerender(chart());

    expect(readState()?.zoom).toBe(zoom);
    expect(readState()?.zoomSettings).toBe(zoomSettings);
    expect(onZoomViewportChange).not.toHaveBeenCalled();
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

  it('ignores the zoom props of the Brush panorama chart', () => {
    const panoramaChange = vi.fn();
    render(
      <HeadlessChart defaultZoomViewport={{ x: { start: 0.2, end: 0.6 } }} zoomLimits={{ maxZoom: 4 }}>
        <Brush>
          <LineChart
            zoomViewport={{ x: { start: 0.7, end: 0.9 } }}
            zoomLimits={{ maxZoom: 2 }}
            onZoomViewportChange={panoramaChange}
          >
            <Line dataKey="uv" isAnimationActive={false} />
          </LineChart>
        </Brush>
      </HeadlessChart>,
    );

    expect(readState()?.zoom.x).toEqual({ start: 0.2, end: 0.6 });
    expect(readState()?.zoomSettings.limits).toEqual({ minZoom: 1, maxZoom: 4 });
    expect(panoramaChange).not.toHaveBeenCalled();
  });
});

/** Zooms and tightens the limits from one click, so that React commits both changes together. */
function ZoomAndTightenLimits({ onZoomViewportChange }: ZoomChartProps) {
  const [maxZoom, setMaxZoom] = React.useState(25);
  return (
    <>
      <button
        type="button"
        onClick={() => {
          zoomApi.setViewport({ x: { start: 0.5, end: 0.54 } });
          setMaxZoom(5);
        }}
      >
        zoom
      </button>
      <HeadlessChart zoomLimits={{ maxZoom }} onZoomViewportChange={onZoomViewportChange} />
    </>
  );
}

describe('uncontrolled notifications', () => {
  it('reports only the clamped viewport when the viewport and the limits change in the same update', () => {
    const onZoomViewportChange = vi.fn();
    const { getByRole } = render(<ZoomAndTightenLimits onZoomViewportChange={onZoomViewportChange} />);

    fireEvent.click(getByRole('button', { name: 'zoom' }));

    expect(onZoomViewportChange).toHaveBeenCalledTimes(1);
    const reported: Required<ZoomViewport> = onZoomViewportChange.mock.calls[0]?.[0];
    expect(reported.x.start).toBeCloseTo(0.42);
    expect(reported.x.end).toBeCloseTo(0.62);
  });
});
