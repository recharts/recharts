import React from 'react';
import { act, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Line, LineChart, Tooltip, XAxis, YAxis } from '../../../src';
import { useAppDispatch } from '../../../src/state/hooks';
import { setAxisViewport } from '../../../src/state/zoomSlice';
import { AxisViewport } from '../../../src/util/zoom/viewport';
import { assertNotNull } from '../../helper/assertNotNull';
import { expectTooltipPayload } from '../../component/Tooltip/tooltipTestHelpers';

const data = [
  { name: 'A', value: 10 },
  { name: 'B', value: 20 },
  { name: 'C', value: 30 },
  { name: 'D', value: 40 },
];

type Zoom = (viewport: AxisViewport) => void;

function ZoomControl({ onZoom }: { onZoom: (zoom: Zoom) => void }): null {
  const dispatch = useAppDispatch();
  onZoom(viewport => act(() => dispatch(setAxisViewport({ dimension: 'x', viewport }))));
  return null;
}

function cursorPath(container: Element): string | null | undefined {
  return container.querySelector('.recharts-tooltip-cursor')?.getAttribute('d');
}

describe('defaultIndex tooltip while zoomed', () => {
  function renderChart() {
    let zoom: Zoom = () => {};
    const { container } = render(
      <LineChart width={320} height={240} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip defaultIndex={1} />
        <Line dataKey="value" isAnimationActive={false} />
        <ZoomControl
          onZoom={z => {
            zoom = z;
          }}
        />
      </LineChart>,
    );
    return { container, zoom: (viewport: AxisViewport) => zoom(viewport) };
  }

  it('follows its point while the point is in view', () => {
    const { container, zoom } = renderChart();
    expectTooltipPayload(container, 'B', ['value : 20']);
    const before = cursorPath(container);

    zoom({ startRatio: 0, endRatio: 0.5 });
    expectTooltipPayload(container, 'B', ['value : 20']);
    expect(cursorPath(container)).not.toEqual(before);
  });

  it('hides while its point is out of view, and shows again when it is back', () => {
    const { container, zoom } = renderChart();

    zoom({ startRatio: 0.5, endRatio: 1 });
    expect(cursorPath(container)).toBeUndefined();
    const wrapper = container.querySelector<HTMLElement>('.recharts-tooltip-wrapper');
    assertNotNull(wrapper);
    expect(wrapper.style.visibility).toBe('hidden');

    zoom({ startRatio: 0, endRatio: 1 });
    expectTooltipPayload(container, 'B', ['value : 20']);
  });
});
