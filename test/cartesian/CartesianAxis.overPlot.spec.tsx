import * as React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Customized, Line, LineChart, Tooltip, XAxis, XAxisProps } from '../../src';
import { useAppStateReader } from '../../src/state/hooks';
import type { RechartsRootState } from '../../src/state/store';
import { assertNotNull } from '../helper/assertNotNull';

const data = Array.from({ length: 11 }, (_, i) => ({ name: `#${i}`, uv: 100 + i * 10 }));

/* jsdom lays nothing out, so client coordinates are chart-wrapper pixels. */
const ON_LABEL = { clientX: 180, clientY: 120 };
const ON_PLOT = { clientX: 180, clientY: 40 };

function renderChart(xAxis?: Partial<XAxisProps>) {
  let readState: () => RechartsRootState | undefined = () => undefined;
  function Probe(): null {
    readState = useAppStateReader();
    return null;
  }
  const { container } = render(
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="name" {...xAxis} />
      <Tooltip />
      <Line dataKey="uv" isAnimationActive={false} />
      <Customized component={<rect className="custom-overlay" data-recharts-plot-overlay />} />
      <Probe />
    </LineChart>,
  );
  const get = (selector: string): Element => {
    const element = container.querySelector(selector);
    assertNotNull(element);
    return element;
  };
  return {
    plot: get('.recharts-wrapper'),
    label: get('.recharts-xAxis-tick-labels text'),
    customOverlay: get('.custom-overlay'),
    isHovering: () => readState()?.tooltip.axisInteraction.hover.active,
  };
}

function flush(callback: () => void) {
  act(() => {
    callback();
    vi.runOnlyPendingTimers();
  });
}

describe('elements placed over the plot area', () => {
  it('should hide the tooltip when the mouse moves from the plot to an axis label', () => {
    const { plot, label, isHovering } = renderChart();
    flush(() => fireEvent.mouseMove(plot, ON_PLOT));
    expect(isHovering()).toBe(true);
    flush(() => fireEvent.mouseMove(label, ON_LABEL));
    expect(isHovering()).toBe(false);
  });

  it('should keep the tooltip when the mouse is over a mirrored axis label', () => {
    const { label, isHovering } = renderChart({ mirror: true });
    flush(() => fireEvent.mouseMove(label, ON_LABEL));
    expect(isHovering()).toBe(true);
  });

  it('should show the tooltip when a finger that started on an axis label moves to the plot', () => {
    const { plot, label, isHovering } = renderChart();
    // jsdom does not implement elementFromPoint
    document.elementFromPoint = vi.fn(() => plot);
    try {
      flush(() => fireEvent.touchMove(label, { touches: [ON_PLOT] }));
      expect(isHovering()).toBe(true);
    } finally {
      Reflect.deleteProperty(document, 'elementFromPoint');
    }
  });

  it('should hide the tooltip over a custom element with data-recharts-plot-overlay', () => {
    const { plot, customOverlay, isHovering } = renderChart();
    flush(() => fireEvent.mouseMove(plot, ON_PLOT));
    expect(isHovering()).toBe(true);
    flush(() => fireEvent.mouseMove(customOverlay, ON_LABEL));
    expect(isHovering()).toBe(false);
  });
});
