import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { describe, it, expect, vi, Mock, beforeEach } from 'vitest';
import {
  SankeyChartCase,
  SunburstChartCase,
  TreemapChartCase,
  allCartesianChartsExcept,
  allCharts,
  onlyCompact,
} from '../helper/parameterizedTestCases';
import { MouseHandlerDataParam } from '../../src/synchronisation/types';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { Bar, BarChart, Tooltip, XAxis } from '../../src';
import { PageData } from '../_data';
import { mockGetBoundingClientRect } from '../helper/mockGetBoundingClientRect';
import { mockTouchingElement } from '../helper/mockTouchingElement';
import { assertNotNull } from '../helper/assertNotNull';

/**
 * These three charts accept the same named events - but they only trigger them when user interacts with the graphics.
 * There are no calls when user interacts with the chart area alone.
 */
const chartsThatSupportWrapperEvents = allCartesianChartsExcept([TreemapChartCase, SankeyChartCase, SunburstChartCase]);

function expectLastCalledWithData(spy: Mock, expectedNextState: MouseHandlerDataParam) {
  const lastCall = spy.mock.calls[spy.mock.calls.length - 1];
  // first argument is the nextState object, second argument is the React event
  expect(lastCall).toHaveLength(2);
  expect(lastCall[0]).toEqual(expectedNextState);
  /*
   * vitest gets stuck in a loop when trying to parse the SyntheticEvent object, not sure what's going on there.
   * For now let's just see that it's there.
   */
  expect(lastCall[1]).toBeInstanceOf(Object);
}

const spies = {
  onClick: vi.fn(),
  onMouseEnter: vi.fn(),
  onMouseMove: vi.fn(),
  onMouseLeave: vi.fn(),
  onTouchStart: vi.fn(),
  onTouchMove: vi.fn(),
  onTouchEnd: vi.fn(),
};

function getSurface(chartContainer: HTMLElement): Element {
  const surface = chartContainer.querySelector('.recharts-surface');
  assertNotNull(surface);
  return surface;
}

describe('chart wrapper events', () => {
  beforeEach(() => {
    Object.values(spies).forEach(spy => spy.mockClear());
  });

  describe.each(chartsThatSupportWrapperEvents)('in $testName', ({ ChartElement }) => {
    it('should not call any chart events without user interaction', () => {
      render(<ChartElement />);
      Object.values(spies).forEach(spy => {
        expect(spy).not.toHaveBeenCalled();
      });
    });

    it('should call onClick when user clicks on the chart', () => {
      const { container } = render(<ChartElement onClick={spies.onClick} />);
      fireEvent.click(getSurface(container), { clientX: 10, clientY: 10 });
      act(() => {
        // external handler middleware is called within requestAnimationFrame
        vi.runOnlyPendingTimers();
      });

      expect(spies.onClick).toHaveBeenCalled();
    });

    it('should call onMouseEnter, onMouseMove, and onMouseLeave when user hovers over the chart', () => {
      const { container } = render(
        <ChartElement
          onMouseEnter={spies.onMouseEnter}
          onMouseMove={spies.onMouseMove}
          onMouseLeave={spies.onMouseLeave}
        />,
      );
      fireEvent.mouseOver(getSurface(container), { clientX: 10, clientY: 10 });
      act(() => {
        vi.runOnlyPendingTimers();
      });

      expect(spies.onMouseEnter).toHaveBeenCalledTimes(1);
      expect(spies.onMouseMove).not.toHaveBeenCalled();
      expect(spies.onMouseLeave).not.toHaveBeenCalled();
      fireEvent.mouseMove(getSurface(container), { clientX: 20, clientY: 20 });
      act(() => {
        vi.runOnlyPendingTimers();
      });

      expect(spies.onMouseMove).toHaveBeenCalled();
      expect(spies.onMouseLeave).not.toHaveBeenCalled();
      fireEvent.mouseLeave(getSurface(container));
      act(() => {
        vi.runOnlyPendingTimers();
      });

      expect(spies.onMouseLeave).toHaveBeenCalled();
    });

    it('should call onTouchStart, onTouchMove, and onTouchEnd when user touches the chart', () => {
      const { container } = render(
        <ChartElement
          onTouchStart={spies.onTouchStart}
          onTouchMove={spies.onTouchMove}
          onTouchEnd={spies.onTouchEnd}
        />,
      );
      fireEvent.touchStart(getSurface(container), {
        changedTouches: [{ pageX: 10, pageY: 10 }],
      });
      act(() => {
        vi.runOnlyPendingTimers();
      });

      expect(spies.onTouchStart).toHaveBeenCalled();
      expect(spies.onTouchMove).not.toHaveBeenCalled();
      expect(spies.onTouchEnd).not.toHaveBeenCalled();
      fireEvent.touchMove(getSurface(container), {
        changedTouches: [{ pageX: 20, pageY: 20 }],
      });
      act(() => {
        vi.runOnlyPendingTimers();
      });

      expect(spies.onTouchMove).toHaveBeenCalled();
      expect(spies.onTouchEnd).not.toHaveBeenCalled();
      fireEvent.touchEnd(getSurface(container), {
        changedTouches: [{ pageX: 20, pageY: 20 }],
      });
      act(() => {
        vi.runOnlyPendingTimers();
      });

      expect(spies.onTouchEnd).toHaveBeenCalled();
    });
  });

  describe.each(onlyCompact(allCharts))('$testName', ({ ChartElement, tooltipIndex }) => {
    it('should not call onClick when user clicks on the chart', () => {
      const { container } = render(<ChartElement onClick={spies.onClick} />);
      const surface = container.querySelector('.recharts-surface');
      assertNotNull(surface);
      fireEvent.click(surface, { clientX: 10, clientY: 10 });
      expect(spies.onClick).not.toHaveBeenCalled();
    });

    it('should not call onMouseEnter, onMouseMove, or onMouseLeave', () => {
      const { container } = render(
        <ChartElement
          onMouseEnter={spies.onMouseEnter}
          onMouseMove={spies.onMouseMove}
          onMouseLeave={spies.onMouseLeave}
        />,
      );
      const surface = getSurface(container);
      fireEvent.mouseOver(surface, { clientX: 10, clientY: 10 });
      fireEvent.mouseMove(surface, { clientX: 20, clientY: 20 });
      fireEvent.mouseLeave(surface);
      expect(spies.onMouseEnter).not.toHaveBeenCalled();
      expect(spies.onMouseMove).not.toHaveBeenCalled();
      expect(spies.onMouseLeave).not.toHaveBeenCalled();
    });

    it('should not call onTouchStart, onTouchMove, or onTouchEnd', () => {
      mockTouchingElement(tooltipIndex, 'uv');

      const { container } = render(
        <ChartElement
          onTouchStart={spies.onTouchStart}
          onTouchMove={spies.onTouchMove}
          onTouchEnd={spies.onTouchEnd}
        />,
      );
      const surface = getSurface(container);
      fireEvent.touchStart(surface, { touches: [{ clientX: 20, clientY: 20 }] });
      fireEvent.touchMove(surface, { touches: [{ clientX: 20, clientY: 20 }] });
      fireEvent.touchEnd(surface);
      expect(spies.onTouchStart).not.toHaveBeenCalled();
      expect(spies.onTouchMove).not.toHaveBeenCalled();
      expect(spies.onTouchEnd).not.toHaveBeenCalled();
    });
  });
});

describe('chart wrapper event data', () => {
  beforeEach(() => {
    Object.values(spies).forEach(spy => spy.mockClear());
    mockGetBoundingClientRect({ width: 100, height: 100 });
  });

  it('should keep onMouseMove in sync across a click with a numeric throttle delay', ({ onTestFinished }) => {
    // The shared setup fakes animation frames. A numeric throttle also uses setTimeout.
    vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'setTimeout', 'clearTimeout'] });
    onTestFinished(() => {
      vi.useRealTimers();
      vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame'] });
    });

    const { container } = render(
      <BarChart width={400} height={400} data={PageData} {...spies} throttleDelay={50} throttledEvents={['mousemove']}>
        <Bar dataKey="uv" isAnimationActive={false} />
        <XAxis dataKey="name" />
      </BarChart>,
    );
    const surface = getSurface(container);

    fireEvent.mouseMove(surface, { clientX: 10, clientY: 10 });
    act(() => {
      vi.advanceTimersByTime(10);
    });
    fireEvent.click(surface, { clientX: 10, clientY: 10 });
    act(() => {
      vi.advanceTimersByTime(10);
    });
    fireEvent.mouseMove(surface, { clientX: 390, clientY: 10 });
    act(() => {
      vi.advanceTimersByTime(30);
    });

    expect(spies.onMouseMove).toHaveBeenLastCalledWith(
      expect.objectContaining({ activeLabel: 'Page F' }),
      expect.objectContaining({ clientX: 390 }),
    );
    expect(spies.onClick).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ activeLabel: 'Page A' }),
      expect.objectContaining({ clientX: 10 }),
    );
  });

  it('should keep onMouseMove in sync across a click outside the plot with a numeric throttle delay', ({
    onTestFinished,
  }) => {
    // The shared setup fakes animation frames. A numeric throttle also uses setTimeout.
    vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'setTimeout', 'clearTimeout'] });
    onTestFinished(() => {
      vi.useRealTimers();
      vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame'] });
    });

    const { container } = render(
      <BarChart width={400} height={400} data={PageData} {...spies} throttleDelay={50} throttledEvents={['mousemove']}>
        <Bar dataKey="uv" isAnimationActive={false} />
        <XAxis dataKey="name" />
      </BarChart>,
    );
    const surface = getSurface(container);

    fireEvent.mouseMove(surface, { clientX: 0, clientY: 0 });
    act(() => {
      vi.advanceTimersByTime(10);
    });
    fireEvent.click(surface, { clientX: 0, clientY: 0 });
    act(() => {
      vi.advanceTimersByTime(10);
    });
    fireEvent.mouseMove(surface, { clientX: 390, clientY: 10 });
    expect(spies.onMouseMove).toHaveBeenCalledTimes(1);
    act(() => {
      vi.advanceTimersByTime(30);
    });

    expect(spies.onMouseMove).toHaveBeenCalledTimes(2);
    expect(spies.onMouseMove).toHaveBeenLastCalledWith(
      expect.objectContaining({ activeLabel: 'Page F', isTooltipActive: true }),
      expect.objectContaining({ clientX: 390 }),
    );
    expect(spies.onClick).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ isTooltipActive: false }),
      expect.objectContaining({ clientX: 0 }),
    );
  });

  describe('when Tooltip has trigger=click', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart width={400} height={400} data={PageData} {...spies}>
        <Bar dataKey="uv" />
        <Tooltip trigger="click" />
        <XAxis dataKey="name" />
        {children}
      </BarChart>
    ));

    it('should pass tooltip state to onClick when user clicks on the chart', () => {
      const { container } = renderTestCase();
      fireEvent.click(getSurface(container), { clientX: 10, clientY: 10 });
      act(() => {
        vi.runOnlyPendingTimers();
      });

      expectLastCalledWithData(spies.onClick, {
        activeCoordinate: { x: 37.5, y: 10 },
        activeDataKey: undefined,
        activeIndex: '0',
        activeLabel: 'Page A',
        activeTooltipIndex: '0',
        isTooltipActive: true,
      });
    });
  });

  describe.each(['hover', undefined] as const)('when Tooltip has trigger=%s', trigger => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart
        width={400}
        height={400}
        data={PageData}
        {...spies}
        throttledEvents={['mouseenter', 'mousemove', 'mouseleave']}
      >
        <Bar dataKey="uv" />
        <Tooltip trigger={trigger} />
        <XAxis dataKey="name" />
        {children}
      </BarChart>
    ));

    it('should keep the pending hover position when the click has different coordinates', () => {
      const { container } = renderTestCase();
      const surface = getSurface(container);
      fireEvent.mouseMove(surface, { clientX: 10, clientY: 10 });
      fireEvent.click(surface, { clientX: 390, clientY: 10 });
      act(() => {
        vi.runOnlyPendingTimers();
      });

      expect(spies.onMouseMove).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({ activeLabel: 'Page A' }),
        expect.objectContaining({ clientX: 10 }),
      );
    });

    it('should report the clicked point before the pending mousemove frame runs', () => {
      const { container } = renderTestCase();
      const surface = getSurface(container);
      fireEvent.mouseMove(surface, { clientX: 10, clientY: 10 });
      act(() => {
        vi.runOnlyPendingTimers();
      });

      fireEvent.mouseMove(surface, { clientX: 390, clientY: 10 });
      fireEvent.click(surface, { clientX: 390, clientY: 10 });

      expectLastCalledWithData(spies.onClick, {
        activeCoordinate: { x: 362.5, y: 10 },
        activeDataKey: undefined,
        activeIndex: '5',
        activeLabel: 'Page F',
        activeTooltipIndex: '5',
        isTooltipActive: true,
      });
    });

    it('should pass tooltip state to onMouseEnter, onMouseMove, and onMouseLeave when user hovers over the chart', () => {
      const { container } = renderTestCase();
      expect(spies.onMouseEnter).toHaveBeenCalledTimes(0);
      fireEvent.mouseOver(getSurface(container), { clientX: 10, clientY: 10 });
      act(() => {
        vi.runOnlyPendingTimers();
      });
      expect(spies.onMouseEnter).toHaveBeenCalledTimes(1);
      expectLastCalledWithData(spies.onMouseEnter, {
        activeCoordinate: { x: 37.5, y: 10 },
        activeDataKey: undefined,
        activeIndex: '0',
        activeLabel: 'Page A',
        activeTooltipIndex: '0',
        isTooltipActive: true,
      });
      fireEvent.mouseMove(getSurface(container), { clientX: 20, clientY: 20 });
      act(() => {
        vi.runOnlyPendingTimers();
      });

      expectLastCalledWithData(spies.onMouseMove, {
        activeCoordinate: { x: 37.5, y: 20 },
        activeDataKey: undefined,
        activeIndex: '0',
        activeLabel: 'Page A',
        activeTooltipIndex: '0',
        isTooltipActive: true,
      });
      fireEvent.mouseLeave(getSurface(container));
      act(() => {
        vi.runOnlyPendingTimers();
      });

      expectLastCalledWithData(spies.onMouseLeave, {
        activeCoordinate: {
          x: 37.5,
          y: 20,
        },
        activeDataKey: undefined,
        activeIndex: null,
        activeLabel: undefined,
        activeTooltipIndex: null,
        isTooltipActive: false,
      });
    });
  });
});
