import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Bar, BarChart, Line, LineChart, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from '../../../src';
import { useAppStateReader } from '../../../src/state/hooks';
import { RechartsRootState } from '../../../src/state/store';
import { useZoomGesture } from '../../../src/chart/zoom/useZoomApi';
import { installKeyboardGesture, KeyboardGestureConfig } from '../../../src/chart/zoom/keyboardGesture';
import { assertNotNull } from '../../helper/assertNotNull';
import { expectTooltipPayload } from '../../component/Tooltip/tooltipTestHelpers';

const data = [
  { name: 'A', value: 10 },
  { name: 'B', value: 20 },
  { name: 'C', value: 30 },
  { name: 'D', value: 40 },
];

const config: KeyboardGestureConfig = { axis: 'x', step: 2, panStep: 0.5 };

function KeyboardGesture({
  gestureConfig,
  onState,
}: {
  gestureConfig: KeyboardGestureConfig;
  onState: (read: () => RechartsRootState | undefined) => void;
}): null {
  useZoomGesture(installKeyboardGesture, gestureConfig);
  onState(useAppStateReader());
  return null;
}

function renderChart(gestureConfig: KeyboardGestureConfig = config) {
  let readState: () => RechartsRootState | undefined = () => undefined;
  const { container } = render(
    <LineChart width={320} height={240} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Line dataKey="value" isAnimationActive={false} />
      <KeyboardGesture
        gestureConfig={gestureConfig}
        onState={read => {
          readState = read;
        }}
      />
    </LineChart>,
  );
  const surface = container.querySelector<SVGSVGElement>('svg.recharts-surface');
  assertNotNull(surface);
  return { container, surface, zoom: () => readState()?.zoom };
}

function cursorPath(container: Element): string | null {
  const cursor = container.querySelector('.recharts-tooltip-cursor');
  assertNotNull(cursor);
  return cursor.getAttribute('d');
}

describe('keyboard gesture in a chart', () => {
  it('pans on Shift + arrow without also stepping the keyboard tooltip', () => {
    const { container, surface, zoom } = renderChart();
    act(() => surface.focus());
    expectTooltipPayload(container, 'A', ['value : 10']);

    fireEvent.keyDown(surface, { key: '+' });
    expect(zoom()?.x).toEqual({ startRatio: 0.25, endRatio: 0.75 });

    fireEvent.keyDown(surface, { key: 'ArrowRight', shiftKey: true });
    expect(zoom()?.x).toEqual({ startRatio: 0.5, endRatio: 1 });
    // C is still in view after the pan, so the tooltip stays on it instead of stepping to D
    expectTooltipPayload(container, 'C', ['value : 30']);
  });

  it('leaves plain arrows to the accessibility layer', () => {
    const { container, surface, zoom } = renderChart();
    act(() => surface.focus());
    fireEvent.keyDown(surface, { key: '+' });

    fireEvent.keyDown(surface, { key: 'ArrowRight' });
    expect(zoom()?.x).toEqual({ startRatio: 0.25, endRatio: 0.75 });
    expectTooltipPayload(container, 'C', ['value : 30']);
  });
});

describe('keyboard tooltip while zoomed', () => {
  it('moves to the nearest visible point when a zoom hides its own', () => {
    const { container, surface } = renderChart();
    act(() => surface.focus());
    expectTooltipPayload(container, 'A', ['value : 10']);

    fireEvent.keyDown(surface, { key: '+' });
    expectTooltipPayload(container, 'B', ['value : 20']);
  });

  it('moves to the nearest visible point when a pan hides its own', () => {
    const { container, surface } = renderChart();
    act(() => surface.focus());
    fireEvent.keyDown(surface, { key: '+' });
    expectTooltipPayload(container, 'B', ['value : 20']);

    fireEvent.keyDown(surface, { key: 'ArrowRight', shiftKey: true });
    expectTooltipPayload(container, 'C', ['value : 30']);
  });

  it('follows the point it is on when the zoom moves it', () => {
    const { container, surface } = renderChart();
    act(() => surface.focus());
    fireEvent.keyDown(surface, { key: '+' });
    const before = cursorPath(container);

    fireEvent.keyDown(surface, { key: '0' });
    expectTooltipPayload(container, 'B', ['value : 20']);
    expect(cursorPath(container)).not.toEqual(before);
  });

  it('does not step onto points outside the visible window', () => {
    const { container, surface } = renderChart();
    act(() => surface.focus());
    fireEvent.keyDown(surface, { key: '+' });
    expectTooltipPayload(container, 'B', ['value : 20']);

    fireEvent.keyDown(surface, { key: 'ArrowLeft' });
    expectTooltipPayload(container, 'B', ['value : 20']);
    fireEvent.keyDown(surface, { key: 'ArrowRight' });
    fireEvent.keyDown(surface, { key: 'ArrowRight' });
    expectTooltipPayload(container, 'C', ['value : 30']);
  });

  // a zoom of 5 around the middle shows 0.4 to 0.6 of the axis, between the points B and C
  const zoomBetweenPoints: KeyboardGestureConfig = { ...config, step: 5 };

  it('hides when a zoom leaves no point in view', () => {
    const { container, surface, zoom } = renderChart(zoomBetweenPoints);
    act(() => surface.focus());
    expectTooltipPayload(container, 'A', ['value : 10']);

    fireEvent.keyDown(surface, { key: '+' });
    expect(zoom()?.x?.startRatio).toBeCloseTo(0.4);
    expect(zoom()?.x?.endRatio).toBeCloseTo(0.6);
    expect(container.querySelector('.recharts-tooltip-cursor')).toBeNull();
  });

  it('stays hidden when the chart is focused with no point in view', () => {
    const { container, surface } = renderChart(zoomBetweenPoints);
    fireEvent.keyDown(surface, { key: '+' });
    act(() => surface.focus());
    expect(container.querySelector('.recharts-tooltip-cursor')).toBeNull();

    fireEvent.keyDown(surface, { key: '0' });
    expectTooltipPayload(container, 'A', ['value : 10']);
  });

  it('shows again when a reset brings its point back into view', () => {
    const { container, surface } = renderChart(zoomBetweenPoints);
    act(() => surface.focus());
    fireEvent.keyDown(surface, { key: '+' });
    expect(container.querySelector('.recharts-tooltip-cursor')).toBeNull();

    fireEvent.keyDown(surface, { key: '0' });
    expectTooltipPayload(container, 'A', ['value : 10']);
  });

  it('stays dismissed with Enter while zooming', () => {
    const { container, surface } = renderChart();
    act(() => surface.focus());
    fireEvent.keyDown(surface, { key: 'Enter' });
    expect(container.querySelector('.recharts-tooltip-cursor')).toBeNull();

    fireEvent.keyDown(surface, { key: '+' });
    fireEvent.keyDown(surface, { key: '0' });
    expect(container.querySelector('.recharts-tooltip-cursor')).toBeNull();
  });

  it('stays visible when the plot does not reach the middle of the chart', () => {
    const { container } = render(
      <LineChart width={320} height={240} data={data} margin={{ top: 5, right: 5, bottom: 150, left: 5 }}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line dataKey="value" isAnimationActive={false} />
        <KeyboardGesture gestureConfig={config} onState={() => {}} />
      </LineChart>,
    );
    const surface = container.querySelector<SVGSVGElement>('svg.recharts-surface');
    assertNotNull(surface);
    act(() => surface.focus());
    fireEvent.keyDown(surface, { key: '+' });

    expectTooltipPayload(container, 'B', ['value : 20']);
  });

  it('starts on the first visible point when the chart is focused while zoomed', () => {
    const { container, surface } = renderChart();
    fireEvent.keyDown(surface, { key: '+' });
    act(() => surface.focus());

    expectTooltipPayload(container, 'B', ['value : 20']);
  });
});

describe('keyboard tooltip of an item tooltip while zoomed', () => {
  // BarChart is a chart that supports an item tooltip. An item tooltip shows no label.
  function renderItemChart() {
    const { container } = render(
      <BarChart width={320} height={240} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip shared={false} />
        <Bar dataKey="value" isAnimationActive={false} />
        <KeyboardGesture gestureConfig={config} onState={() => {}} />
      </BarChart>,
    );
    const surface = container.querySelector<SVGSVGElement>('svg.recharts-surface');
    assertNotNull(surface);
    return { container, surface };
  }

  it('moves off a point that the zoom hides, and does not step onto the ones it keeps out of view', () => {
    const { container, surface } = renderItemChart();
    act(() => surface.focus());
    expectTooltipPayload(container, '', ['value : 10']);

    // shows 0.25 to 0.75 of the axis, which hides A and D
    fireEvent.keyDown(surface, { key: '+' });
    expectTooltipPayload(container, '', ['value : 20']);

    fireEvent.keyDown(surface, { key: 'ArrowLeft' });
    expectTooltipPayload(container, '', ['value : 20']);
    fireEvent.keyDown(surface, { key: 'ArrowRight' });
    fireEvent.keyDown(surface, { key: 'ArrowRight' });
    expectTooltipPayload(container, '', ['value : 30']);
  });

  it('starts on the first visible point when the chart is focused while zoomed', () => {
    const { container, surface } = renderItemChart();
    fireEvent.keyDown(surface, { key: '+' });
    act(() => surface.focus());

    expectTooltipPayload(container, '', ['value : 20']);
  });
});

describe('keyboard tooltip in a zoomed scatter chart', () => {
  const points = [
    { x: 0, y: 10 },
    { x: 1, y: 20 },
    { x: 2, y: 30 },
    { x: 3, y: 40 },
  ];

  it('moves off a point that the zoom hides, using the zoomed point positions', () => {
    const { container } = render(
      <ScatterChart width={320} height={240}>
        <XAxis dataKey="x" type="number" domain={[0, 4]} />
        <YAxis dataKey="y" />
        <Tooltip />
        <Scatter data={points} isAnimationActive={false} />
        <KeyboardGesture gestureConfig={config} onState={() => {}} />
      </ScatterChart>,
    );
    const surface = container.querySelector<SVGSVGElement>('svg.recharts-surface');
    assertNotNull(surface);
    act(() => surface.focus());
    expect(container.querySelector('.recharts-tooltip-item')?.textContent).toBe('x : 0');

    // shows 1 to 3 of the 0 to 4 domain
    fireEvent.keyDown(surface, { key: '+' });
    expect(container.querySelector('.recharts-tooltip-item')?.textContent).toBe('x : 1');
  });

  it('moves off a point that a zoom of the other axis hides', () => {
    const { container } = render(
      <ScatterChart width={320} height={240}>
        <XAxis dataKey="x" type="number" domain={[0, 4]} />
        <YAxis dataKey="y" domain={[0, 50]} />
        <Tooltip />
        <Scatter data={points} isAnimationActive={false} />
        <KeyboardGesture gestureConfig={{ ...config, axis: 'y' }} onState={() => {}} />
      </ScatterChart>,
    );
    const surface = container.querySelector<SVGSVGElement>('svg.recharts-surface');
    assertNotNull(surface);
    act(() => surface.focus());
    expect(container.querySelector('.recharts-tooltip-item')?.textContent).toBe('x : 0');

    // shows 12.5 to 37.5 of the 0 to 50 y domain, which hides y = 10
    fireEvent.keyDown(surface, { key: '+' });
    expect(container.querySelector('.recharts-tooltip-item')?.textContent).toBe('x : 1');
  });
});
