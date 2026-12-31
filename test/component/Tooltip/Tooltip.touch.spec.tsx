import React, { ReactElement } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import { Line, LineChart, Pie, PieChart, Tooltip, Treemap } from '../../../src';
import { PageData } from '../../_data';
import { assertNotNull } from '../../helper/assertNotNull';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { expectTooltipNotVisible, getTooltip } from './tooltipTestHelpers';

const touchPoint = { clientX: 200, clientY: 200 };

/**
 * A swipe sends pointer and touch events only. Browsers do not follow it with mouse events or a click,
 * the way they do after a tap.
 *
 * @param target the element that the finger lands on
 */
function swipe(target: Element): void {
  fireEvent.pointerDown(target, { pointerType: 'touch' });
  fireEvent.touchStart(target, { touches: [touchPoint] });
  fireEvent.pointerMove(target, { pointerType: 'touch' });
  fireEvent.touchMove(target, { touches: [touchPoint] });
  act(() => {
    vi.runOnlyPendingTimers();
  });
  fireEvent.pointerUp(target, { pointerType: 'touch' });
  fireEvent.touchEnd(target, { touches: [] });
}

/**
 * After a tap, browsers send mouse events and a click.
 *
 * @param target the element that the finger lands on
 */
function tap(target: Element): void {
  fireEvent.mouseMove(target, touchPoint);
  act(() => {
    vi.runOnlyPendingTimers();
  });
  fireEvent(target, new PointerEvent('click', { bubbles: true, pointerType: 'touch', ...touchPoint }));
}

function expectTooltipVisible(container: Element): void {
  expect(getTooltip(container)).toBeVisible();
}

type SwipeTestCase = {
  name: string;
  chart: ReactElement;
  touchSelector: string;
};

const lineChart = (
  <LineChart width={400} height={400} data={PageData}>
    <Line dataKey="uv" isAnimationActive={false} />
    <Tooltip isAnimationActive={false} />
  </LineChart>
);

/*
 * LineChart shows the tooltip for a position on its axis, PieChart for an item, and Treemap handles touches on its own.
 */
const testCases: ReadonlyArray<SwipeTestCase> = [
  { name: 'LineChart', chart: lineChart, touchSelector: '.recharts-surface' },
  {
    name: 'PieChart',
    chart: (
      <PieChart width={400} height={400}>
        <Pie data={PageData} dataKey="uv" isAnimationActive={false} />
        <Tooltip isAnimationActive={false} />
      </PieChart>
    ),
    touchSelector: '.recharts-sector',
  },
  {
    name: 'Treemap',
    chart: (
      <Treemap width={400} height={400} data={PageData} dataKey="uv" isAnimationActive={false}>
        <Tooltip isAnimationActive={false} />
      </Treemap>
    ),
    touchSelector: '.recharts-treemap-depth-1 .recharts-rectangle',
  },
];

function renderChart(chart: ReactElement, touchSelector = '.recharts-surface') {
  const { container, unmount } = render(chart);
  const target = container.querySelector(touchSelector);
  assertNotNull(target);
  // jsdom has no layout, so it cannot tell which element is under the finger
  document.elementFromPoint = () => target;
  return { container, target, unmount };
}

describe('Tooltip after a swipe on a touch screen', () => {
  const originalElementFromPoint = document.elementFromPoint;

  beforeEach(() => {
    mockGetBoundingClientRect({ width: 100, height: 100 });
  });

  afterEach(() => {
    document.elementFromPoint = originalElementFromPoint;
  });

  describe.each(testCases)('$name', ({ chart, touchSelector }) => {
    it('should stay open when the finger lifts, and close when the user touches outside of the chart', () => {
      const { container, target } = renderChart(chart, touchSelector);
      expectTooltipNotVisible(container);

      swipe(target);
      expectTooltipVisible(container);

      fireEvent.pointerDown(document.body, { pointerType: 'touch' });
      expectTooltipNotVisible(container);
    });

    it('should open and close again on the next swipe', () => {
      const { container, target } = renderChart(chart, touchSelector);
      swipe(target);
      fireEvent.pointerDown(document.body, { pointerType: 'touch' });
      expectTooltipNotVisible(container);

      swipe(target);
      expectTooltipVisible(container);

      fireEvent.pointerDown(document.body, { pointerType: 'touch' });
      expectTooltipNotVisible(container);
    });
  });

  it('should stay open when the next touch starts inside of the chart', () => {
    const { container, target } = renderChart(lineChart);
    swipe(target);

    fireEvent.pointerDown(target, { pointerType: 'touch' });
    fireEvent.pointerCancel(target, { pointerType: 'touch' });
    expectTooltipVisible(container);

    fireEvent.pointerDown(document.body, { pointerType: 'touch' });
    expectTooltipNotVisible(container);
  });

  it.each([
    { name: 'swipe', touch: swipe },
    { name: 'tap', touch: tap },
  ])('should stay open after a $name when the wrapper is replaced and the user touches the new one', ({ touch }) => {
    const chart = (responsive: boolean) => (
      <LineChart width={400} height={400} data={PageData} responsive={responsive}>
        <Line dataKey="uv" isAnimationActive={false} />
        <Tooltip isAnimationActive={false} />
      </LineChart>
    );
    const { container, rerender } = render(chart(false));
    const originalWrapper = container.querySelector('.recharts-wrapper');
    const target = container.querySelector('.recharts-surface');
    assertNotNull(target);
    document.elementFromPoint = () => target;
    touch(target);
    expectTooltipVisible(container);

    rerender(chart(true));
    const newWrapper = container.querySelector('.recharts-wrapper');
    assertNotNull(newWrapper);
    expect(newWrapper).not.toBe(originalWrapper);
    expectTooltipVisible(container);

    fireEvent.pointerDown(newWrapper, { pointerType: 'touch' });
    expectTooltipVisible(container);

    fireEvent.pointerDown(document.body, { pointerType: 'touch' });
    expectTooltipNotVisible(container);
  });

  it('should close when an element outside of the chart stops the propagation of the touch', () => {
    const { container, target } = renderChart(lineChart);
    const outside = document.createElement('button');
    outside.addEventListener('pointerdown', e => e.stopPropagation());
    document.body.appendChild(outside);
    try {
      swipe(target);
      expectTooltipVisible(container);

      fireEvent.pointerDown(outside, { pointerType: 'touch' });
      expectTooltipNotVisible(container);
    } finally {
      outside.remove();
    }
  });

  it('should close when a mouse leaves the chart after the swipe', () => {
    const { container, target } = renderChart(lineChart);
    swipe(target);
    expectTooltipVisible(container);

    fireEvent.mouseLeave(target);
    expectTooltipNotVisible(container);
  });

  it('should close in all synchronised charts', () => {
    const chart = (className: string) => (
      <LineChart width={400} height={400} data={PageData} syncId="touch" className={className}>
        <Line dataKey="uv" isAnimationActive={false} />
        <Tooltip isAnimationActive={false} />
      </LineChart>
    );
    const { container, target } = renderChart(
      <>
        {chart('touched')}
        {chart('synchronised')}
      </>,
    );
    const touched = container.querySelector('.touched');
    const synchronised = container.querySelector('.synchronised');
    assertNotNull(touched);
    assertNotNull(synchronised);

    swipe(target);
    expectTooltipVisible(touched);
    expectTooltipVisible(synchronised);

    fireEvent.pointerDown(document.body, { pointerType: 'touch' });
    expectTooltipNotVisible(touched);
    expectTooltipNotVisible(synchronised);
  });

  describe('when a throttled touch is still waiting', () => {
    beforeEach(() => {
      // the default setup only mocks animation frames, and a numeric throttleDelay uses setTimeout
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
      vi.useFakeTimers({
        toFake: ['requestAnimationFrame', 'cancelAnimationFrame'],
      });
    });

    it.each(['raf', 500] as const)('should not open again with throttleDelay=%s', throttleDelay => {
      const { container, target } = renderChart(
        <LineChart width={400} height={400} data={PageData} throttleDelay={throttleDelay}>
          <Line dataKey="uv" isAnimationActive={false} />
          <Tooltip isAnimationActive={false} />
        </LineChart>,
      );
      swipe(target);
      expectTooltipVisible(container);

      // with a numeric delay the first move runs immediately, and the second one waits
      fireEvent.touchMove(target, { touches: [touchPoint] });
      fireEvent.touchMove(target, { touches: [touchPoint] });
      fireEvent.pointerDown(document.body, { pointerType: 'touch' });
      expectTooltipNotVisible(container);

      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expectTooltipNotVisible(container);
    });
  });

  it('should close on a touch outside of the chart in the same iframe', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const frameDocument = frame.contentDocument;
    assertNotNull(frameDocument);
    const mount = frameDocument.createElement('div');
    frameDocument.body.appendChild(mount);
    const { container, unmount } = render(lineChart, { container: mount });
    try {
      const target = container.querySelector('.recharts-surface');
      const tooltip = container.querySelector<HTMLElement>('.recharts-tooltip-wrapper');
      assertNotNull(target);
      assertNotNull(tooltip);
      swipe(target);
      expect(tooltip).toBeVisible();

      fireEvent.pointerDown(frameDocument.body, { pointerType: 'touch' });
      expect(tooltip).not.toBeVisible();
    } finally {
      unmount();
      frame.remove();
    }
  });

  it('should listen for the outside touch once per swipe, and stop when the chart unmounts', () => {
    const addEventListener = vi.spyOn(document, 'addEventListener');
    const removeEventListener = vi.spyOn(document, 'removeEventListener');
    try {
      const { target, unmount } = renderChart(lineChart);
      addEventListener.mockClear();

      fireEvent.touchMove(target, { touches: [touchPoint] });
      fireEvent.touchMove(target, { touches: [touchPoint] });
      fireEvent.touchMove(target, { touches: [touchPoint] });

      const added = addEventListener.mock.calls.filter(([type]) => type.startsWith('pointer'));
      expect(added.map(([type]) => type)).toEqual(['pointerdown', 'pointermove']);

      removeEventListener.mockClear();
      unmount();
      const removed = removeEventListener.mock.calls.filter(([type]) => type.startsWith('pointer'));
      expect(removed).toEqual(added);
    } finally {
      addEventListener.mockRestore();
      removeEventListener.mockRestore();
    }
  });
});
