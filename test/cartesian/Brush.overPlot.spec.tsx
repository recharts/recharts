import * as React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Brush, BrushProps, Line, LineChart, Tooltip, TooltipProps, XAxis, ZoomAndPan } from '../../src';
import type { CartesianChartProps } from '../../src/util/types';
import { useAppStateReader } from '../../src/state/hooks';
import type { RechartsRootState } from '../../src/state/store';
import { assertNotNull } from '../helper/assertNotNull';
import { pointerEvent, touchEvent } from '../chart/zoom/zoomGestureTestHelpers';

const data = Array.from({ length: 11 }, (_, i) => ({ name: `#${i}`, uv: 100 + i * 10 }));

/* jsdom lays nothing out, so client coordinates are chart-wrapper pixels. */
const ON_BRUSH = { clientX: 180, clientY: 120 };
const ON_PLOT = { clientX: 180, clientY: 40 };

function renderChart({
  brush,
  trigger,
  throttleDelay,
  onMouseMove,
  onClick,
}: {
  brush?: BrushProps;
  trigger?: TooltipProps['trigger'];
  throttleDelay?: CartesianChartProps['throttleDelay'];
  onMouseMove?: () => void;
  onClick?: () => void;
} = {}) {
  let readState: () => RechartsRootState | undefined = () => undefined;
  function Probe(): null {
    readState = useAppStateReader();
    return null;
  }
  const { container } = render(
    <LineChart
      width={400}
      height={300}
      data={data}
      throttleDelay={throttleDelay}
      onMouseMove={onMouseMove}
      onClick={onClick}
    >
      <XAxis dataKey="name" />
      <Tooltip trigger={trigger} />
      <Line dataKey="uv" isAnimationActive={false} />
      <ZoomAndPan />
      <Brush y={100} startIndex={3} endIndex={6} {...brush} />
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
    slide: get('.recharts-brush-slide'),
    background: get('.recharts-brush > rect'),
    traveller: get('.recharts-brush-traveller'),
    viewport: () => readState()?.zoom.viewport.x,
    hoverIndex: () => readState()?.tooltip.axisInteraction.hover.index ?? null,
    isHovering: () => readState()?.tooltip.axisInteraction.hover.active,
    isClicked: () => readState()?.tooltip.axisInteraction.click.active,
    cursor: () => container.querySelector('.recharts-tooltip-cursor'),
  };
}

function flush(callback: () => void) {
  act(() => {
    callback();
    vi.runOnlyPendingTimers();
  });
}

/** Presses, moves and releases the mouse, with both the pointer and the mouse events that a browser fires. */
function dragMouse(element: Element, distance: number) {
  const from = ON_BRUSH;
  const to = { ...from, clientX: from.clientX + distance };
  flush(() => {
    element.dispatchEvent(pointerEvent('pointerdown', from));
    fireEvent.mouseDown(element, from);
  });
  flush(() => {
    window.dispatchEvent(pointerEvent('pointermove', to));
    fireEvent.mouseMove(element, to);
  });
  flush(() => {
    window.dispatchEvent(pointerEvent('pointerup', { ...to, buttons: 0 }));
    fireEvent.mouseUp(element, to);
  });
}

describe('a Brush placed over the plot area', () => {
  describe('with ZoomAndPan', () => {
    it('should pan the chart when the plot is dragged', () => {
      const { plot, viewport } = renderChart();
      const before = viewport();
      dragMouse(plot, 40);
      expect(viewport()).not.toEqual(before);
    });

    it('should move the viewport in the direction of the slide only', () => {
      const { slide, viewport } = renderChart();
      const before = viewport();
      assertNotNull(before);
      dragMouse(slide, 40);
      const after = viewport();
      assertNotNull(after);
      // The rail is the 390 px plot less the 5 px wide traveller.
      expect(after.start - before.start).toBeCloseTo(40 / 385, 5);
      expect(after.end - before.end).toBeCloseTo(40 / 385, 5);
    });

    it('should not pan the chart when the background is dragged', () => {
      const { background, viewport } = renderChart();
      const before = viewport();
      dragMouse(background, 40);
      expect(viewport()).toEqual(before);
    });

    it('should leave a touch that starts on the Brush to the Brush', () => {
      const { background, viewport } = renderChart();
      const before = viewport();
      flush(() => {
        background.dispatchEvent(touchEvent('touchstart', [ON_BRUSH]));
      });
      flush(() => {
        background.dispatchEvent(touchEvent('touchmove', [{ ...ON_BRUSH, clientX: ON_BRUSH.clientX + 40 }]));
      });
      flush(() => {
        background.dispatchEvent(touchEvent('touchend', []));
      });
      expect(viewport()).toEqual(before);
    });
  });

  describe('with Tooltip', () => {
    it.each(['slide', 'background', 'traveller'] as const)('should not show when the mouse is over the %s', part => {
      const chart = renderChart();
      flush(() => fireEvent.mouseMove(chart[part], ON_BRUSH));
      expect(chart.isHovering()).toBe(false);
      expect(chart.cursor()).not.toBeInTheDocument();
    });

    it('should not show when the mouse enters the chart over the Brush', () => {
      const { slide, isHovering } = renderChart();
      flush(() => fireEvent.mouseOver(slide, ON_BRUSH));
      expect(isHovering()).toBe(false);
    });

    it('should hide when the mouse moves from the plot to the Brush, and show again on the way back', () => {
      const { plot, slide, isHovering, hoverIndex, cursor } = renderChart();
      flush(() => fireEvent.mouseMove(plot, ON_PLOT));
      expect(isHovering()).toBe(true);
      expect(hoverIndex()).not.toBeNull();
      expect(cursor()).toBeInTheDocument();

      flush(() => fireEvent.mouseMove(slide, ON_BRUSH));
      expect(isHovering()).toBe(false);
      expect(cursor()).not.toBeInTheDocument();

      flush(() => fireEvent.mouseMove(plot, ON_PLOT));
      expect(isHovering()).toBe(true);
    });

    it('should drop a mouse move over the plot that is still waiting for its frame', () => {
      const { plot, slide, isHovering } = renderChart();
      flush(() => {
        fireEvent.mouseMove(plot, ON_PLOT);
        fireEvent.mouseMove(slide, ON_BRUSH);
      });
      expect(isHovering()).toBe(false);
    });

    it('should not show when a finger moves on the Brush', () => {
      const { slide, plot, isHovering } = renderChart();
      flush(() => fireEvent.touchMove(slide, { touches: [ON_BRUSH] }));
      expect(isHovering()).toBe(false);

      flush(() => fireEvent.touchMove(plot, { touches: [ON_PLOT] }));
      expect(isHovering()).toBe(true);
    });

    it.each(['raf', 1000] as const)(
      'should drop a touch move over the plot that is still waiting when throttleDelay=%s',
      throttleDelay => {
        vi.useFakeTimers({
          toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'setTimeout', 'clearTimeout'],
        });
        const { plot, slide, isHovering } = renderChart({ throttleDelay });
        flush(() => {
          // A numeric throttleDelay handles the first move at once, and keeps the second one waiting.
          fireEvent.touchMove(plot, { touches: [ON_PLOT] });
          fireEvent.touchMove(plot, { touches: [{ ...ON_PLOT, clientX: ON_PLOT.clientX + 40 }] });
          fireEvent.touchMove(slide, { touches: [ON_BRUSH] });
        });
        vi.useRealTimers();
        expect(isHovering()).toBe(false);
      },
    );

    it('should hide when a finger that started on the plot moves over the Brush', () => {
      const { plot, slide, isHovering } = renderChart();
      flush(() => fireEvent.touchMove(plot, { touches: [ON_PLOT] }));
      expect(isHovering()).toBe(true);

      // jsdom does not implement elementFromPoint
      document.elementFromPoint = vi.fn(() => slide);
      try {
        // the target of a touch stays the element where it started
        flush(() => fireEvent.touchMove(plot, { touches: [ON_BRUSH] }));
        expect(document.elementFromPoint).toHaveBeenCalledWith(ON_BRUSH.clientX, ON_BRUSH.clientY);
        expect(isHovering()).toBe(false);
      } finally {
        Reflect.deleteProperty(document, 'elementFromPoint');
      }
    });

    it('should stay hidden after two fingers touched while the first one was over the Brush', () => {
      const { plot, slide, isHovering } = renderChart();
      flush(() => fireEvent.touchStart(plot, { touches: [ON_PLOT] }));

      // jsdom does not implement elementFromPoint
      document.elementFromPoint = vi.fn(() => slide);
      try {
        // the second finger is outside of the chart, so the chart gets no touchstart for it
        flush(() => fireEvent.touchMove(plot, { touches: [ON_BRUSH, { clientX: 180, clientY: 900 }] }));
      } finally {
        Reflect.deleteProperty(document, 'elementFromPoint');
      }
      flush(() => fireEvent.touchMove(plot, { touches: [ON_PLOT] }));
      expect(isHovering()).toBe(false);

      flush(() => fireEvent.touchStart(plot, { touches: [ON_PLOT] }));
      flush(() => fireEvent.touchMove(plot, { touches: [ON_PLOT] }));
      expect(isHovering()).toBe(true);
    });

    it.each(['raf', 1000] as const)(
      'should not let a mouse move from before a touch hide the tooltip of the touch when throttleDelay=%s',
      throttleDelay => {
        vi.useFakeTimers({
          toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'setTimeout', 'clearTimeout'],
        });
        try {
          const { plot, isHovering } = renderChart({ throttleDelay });
          act(() => {
            // outside of the plot area, still waiting when the touch starts
            fireEvent.mouseMove(plot, { clientX: 180, clientY: 299 });
            fireEvent.touchStart(plot, { touches: [ON_PLOT] });
            fireEvent.touchMove(plot, { touches: [ON_PLOT] });
            fireEvent.touchMove(plot, { touches: [{ ...ON_PLOT, clientX: ON_PLOT.clientX + 40 }] });
          });
          act(() => {
            vi.advanceTimersByTime(2000);
          });
          expect(isHovering()).toBe(true);
        } finally {
          vi.useRealTimers();
        }
      },
    );

    it('should not show when trigger=click and the Brush is clicked', () => {
      const { slide, plot, isClicked } = renderChart({ trigger: 'click' });
      flush(() => fireEvent.click(slide, ON_BRUSH));
      expect(isClicked()).toBe(false);

      flush(() => fireEvent.click(plot, ON_PLOT));
      expect(isClicked()).toBe(true);
    });
  });

  it('should still call the event handlers of the chart', () => {
    const onMouseMove = vi.fn();
    const onClick = vi.fn();
    const { slide } = renderChart({ onMouseMove, onClick });
    flush(() => {
      fireEvent.mouseMove(slide, ON_BRUSH);
      fireEvent.click(slide, ON_BRUSH);
    });
    expect(onMouseMove).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
