import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Line, LineChart, Tooltip, XAxis, YAxis } from '../../../src';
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

function KeyboardGesture({ onState }: { onState: (read: () => RechartsRootState | undefined) => void }): null {
  useZoomGesture(installKeyboardGesture, config);
  onState(useAppStateReader());
  return null;
}

function renderChart() {
  let readState: () => RechartsRootState | undefined = () => undefined;
  const { container } = render(
    <LineChart width={320} height={240} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Line dataKey="value" isAnimationActive={false} />
      <KeyboardGesture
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

describe('keyboard gesture in a chart', () => {
  it('pans on Shift + arrow without also moving the keyboard tooltip', () => {
    const { container, surface, zoom } = renderChart();
    act(() => surface.focus());
    expectTooltipPayload(container, 'A', ['value : 10']);

    fireEvent.keyDown(surface, { key: '+' });
    expect(zoom()?.x).toEqual({ startRatio: 0.25, endRatio: 0.75 });

    fireEvent.keyDown(surface, { key: 'ArrowRight', shiftKey: true });
    expect(zoom()?.x).toEqual({ startRatio: 0.5, endRatio: 1 });
    expectTooltipPayload(container, 'A', ['value : 10']);
  });

  it('leaves plain arrows to the accessibility layer', () => {
    const { container, surface, zoom } = renderChart();
    act(() => surface.focus());
    fireEvent.keyDown(surface, { key: '+' });

    fireEvent.keyDown(surface, { key: 'ArrowRight' });
    expect(zoom()?.x).toEqual({ startRatio: 0.25, endRatio: 0.75 });
    expectTooltipPayload(container, 'B', ['value : 20']);
  });
});
