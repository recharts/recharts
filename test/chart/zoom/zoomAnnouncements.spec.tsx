import * as React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Brush, Line, LineChart, XAxis, ZoomAndPan, ZoomAnnouncements, zoomBindingsX } from '../../../src';
import type { ZoomViewport } from '../../../src';
import { assertNotNull } from '../../helper/assertNotNull';
import { ZoomViewportProbe } from '../../helper/splitZoomProps';

const data = [
  { x: 0, y: 1 },
  { x: 100, y: 2 },
];

function chart(announce?: (viewport: Required<ZoomViewport>) => string, accessibilityLayer = true) {
  return (
    <LineChart width={400} height={300} data={data} accessibilityLayer={accessibilityLayer}>
      <XAxis dataKey="x" type="number" domain={[0, 100]} />
      <Line dataKey="y" isAnimationActive={false} />
      <ZoomAndPan {...zoomBindingsX} zoomFactor={2} announce={announce} />
    </LineChart>
  );
}

function advance(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

describe('zoom announcements', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    return () => {
      vi.useRealTimers();
    };
  });

  it('announces the final viewport after zoom, pan and reset in the consumer’s own words', () => {
    const announce = vi.fn(
      ({ x }: Required<ZoomViewport>) => `Desde ${Math.round(x.start * 100)} hasta ${Math.round(x.end * 100)}`,
    );
    const { getByRole, container } = render(chart(announce));
    const surface = getByRole('application');
    const region = container.querySelector('[aria-live="polite"]');
    assertNotNull(region);
    expect(region.parentElement).toBe(container.querySelector('.recharts-wrapper'));
    expect(region).toHaveAttribute('aria-atomic', 'true');
    advance(500);
    expect(region).toBeEmptyDOMElement();
    expect(announce).not.toHaveBeenCalled();

    fireEvent.keyDown(surface, { key: '+' });
    advance(500);
    expect(region).toHaveTextContent('Desde 25 hasta 75');

    fireEvent.keyDown(surface, { key: 'ArrowRight', shiftKey: true });
    advance(500);
    expect(region).toHaveTextContent('Desde 30 hasta 80');

    fireEvent.keyDown(surface, { key: '0' });
    advance(500);
    expect(region).toHaveTextContent('Desde 0 hasta 100');
    expect(announce).toHaveBeenCalledTimes(3);
  });

  it.each([false, true])('stays silent when a layout effect sets the initial viewport (StrictMode: %s)', strict => {
    const announce = vi.fn(({ x }: Required<ZoomViewport>) => String(x.end));
    const Wrapper = strict ? React.StrictMode : React.Fragment;
    const { getByRole } = render(
      <Wrapper>
        <LineChart width={400} height={300} data={data}>
          <XAxis dataKey="x" type="number" domain={[0, 100]} />
          <Line dataKey="y" isAnimationActive={false} />
          <ZoomAndPan announce={announce} />
          <ZoomViewportProbe initialViewport={{ x: { start: 0.2, end: 0.6 } }} />
        </LineChart>
      </Wrapper>,
    );
    advance(500);
    expect(announce).not.toHaveBeenCalled();

    fireEvent.keyDown(getByRole('application'), { key: '0' });
    advance(500);
    expect(announce).toHaveBeenCalledExactlyOnceWith({ x: { start: 0, end: 1 }, y: { start: 0, end: 1 } });
  });

  it('coalesces repeated keys and uses the latest formatter without announcing a rerender', () => {
    const first = vi.fn(() => 'first');
    const second = vi.fn(() => 'second');
    const { getByRole, rerender } = render(chart(first));
    const surface = getByRole('application');
    fireEvent.keyDown(surface, { key: '+' });
    advance(100);
    fireEvent.keyDown(surface, { key: '+' });
    advance(100);
    rerender(chart(second));
    expect(first).not.toHaveBeenCalled();
    expect(second).not.toHaveBeenCalled();
    advance(500);
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledExactlyOnceWith({ x: { start: 0.375, end: 0.625 }, y: { start: 0, end: 1 } });
    rerender(chart(first));
    advance(500);
    expect(first).not.toHaveBeenCalled();
  });

  it('can repeat the same announcement with tooltip keyboard navigation off', () => {
    const announce = vi.fn(() => 'same label');
    const { container } = render(chart(announce, false));
    const surface = container.querySelector('.recharts-surface');
    const region = container.querySelector('[aria-live="polite"]');
    assertNotNull(surface);
    assertNotNull(region);
    fireEvent.keyDown(surface, { key: '+' });
    advance(500);
    expect(region).toHaveTextContent('same label');

    fireEvent.keyDown(surface, { key: '+' });
    advance(100);
    fireEvent.keyDown(surface, { key: '-' });
    advance(100);
    expect(region).toBeEmptyDOMElement();
    advance(500);
    expect(region).toHaveTextContent('same label');
    expect(announce).toHaveBeenCalledTimes(2);
  });

  it('announces nothing from the panorama of a Brush', () => {
    const announce = vi.fn(() => 'zoomed');
    const { container, getByRole } = render(
      <LineChart width={400} height={300} data={data}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} />
        <Line dataKey="y" isAnimationActive={false} />
        <ZoomAndPan />
        <Brush>
          <LineChart>
            <Line dataKey="y" isAnimationActive={false} />
            <ZoomAnnouncements announce={announce} />
          </LineChart>
        </Brush>
      </LineChart>,
    );
    fireEvent.keyDown(getByRole('application'), { key: '+' });
    advance(500);
    expect(announce).not.toHaveBeenCalled();
    expect(container.querySelector('[aria-live="polite"]')).toBeNull();
  });

  it('only mounts a live region when requested and cancels pending announcements when disabled', () => {
    const announce = vi.fn(() => 'zoomed');
    const { container, getByRole, rerender } = render(chart());
    expect(container.querySelector('[aria-live="polite"]')).toBeNull();
    rerender(chart(announce));
    expect(container.querySelector('[aria-live="polite"]')).not.toBeNull();
    fireEvent.keyDown(getByRole('application'), { key: '+' });
    advance(100);
    rerender(chart());
    advance(500);
    expect(announce).not.toHaveBeenCalled();
    expect(container.querySelector('[aria-live="polite"]')).toBeNull();
  });
});
