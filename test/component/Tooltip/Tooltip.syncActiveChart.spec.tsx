import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { beforeEach, describe, it } from 'vitest';
import { Bar, BarChart, Line, LineChart, Tooltip, XAxis } from '../../../src';
import { createSynchronisedSelectorTestCase } from '../../helper/createSelectorTestCase';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { assertNotNull } from '../../helper/assertNotNull';
import {
  expectTooltipPayload,
  hideTooltip,
  showTooltipOnCoordinate,
  showTooltipOnCoordinateTouch,
} from './tooltipTestHelpers';
import { lineChartMouseHoverTooltipSelector } from './tooltipMouseHoverSelectors';

const data = [
  { name: 'a', value: 4 },
  { name: 'b', value: 3 },
  { name: 'c', value: 7 },
  { name: 'd', value: 1 },
  { name: 'e', value: 6 },
];

const chartProps = {
  width: 400,
  height: 150,
  data,
  syncId: 's',
};

function SyncedChart({ children, trigger }: { children?: React.ReactNode; trigger?: 'hover' | 'click' }) {
  return (
    <LineChart {...chartProps}>
      <XAxis dataKey="name" />
      <Tooltip trigger={trigger} />
      <Line isAnimationActive={false} dataKey="value" />
      {children}
    </LineChart>
  );
}

function renderThreeCharts(trigger?: 'hover' | 'click') {
  return createSynchronisedSelectorTestCase(
    ({ children }) => <SyncedChart trigger={trigger}>{children}</SyncedChart>,
    ({ children }) => <SyncedChart trigger={trigger}>{children}</SyncedChart>,
    ({ children }) => <SyncedChart trigger={trigger}>{children}</SyncedChart>,
  )();
}

function clickChart(container: Element, clientX: number) {
  const wrapper = container.querySelector('.recharts-wrapper');
  assertNotNull(wrapper);
  fireEvent.click(wrapper, { clientX, clientY: 75 });
  act(() => {
    vi.runOnlyPendingTimers();
  });
}

function focusChart(container: Element) {
  const surface = container.querySelector('.recharts-wrapper > svg.recharts-surface');
  assertNotNull(surface);
  if (!(surface instanceof SVGElement)) {
    throw new Error('Expected the chart surface to be an SVGElement');
  }
  act(() => {
    surface.focus();
  });
}

function pressKey(container: Element, key: string) {
  const surface = container.querySelector('.recharts-wrapper > svg.recharts-surface');
  assertNotNull(surface);
  act(() => {
    fireEvent.keyDown(surface, { key });
    vi.runOnlyPendingTimers();
  });
}

function expectAllTooltips(label: string, value: string, wrappers: ReadonlyArray<Element | null>) {
  wrappers.forEach(wrapper => {
    assertNotNull(wrapper);
    expectTooltipPayload(wrapper, label, [`value : ${value}`]);
  });
}

describe('Tooltip synchronization across charts', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 100, height: 100 });
  });

  it('shows the last clicked point in all charts with trigger=click', () => {
    const { wrapperA, wrapperB, wrapperC } = renderThreeCharts('click');
    const wrappers = [wrapperA, wrapperB, wrapperC];

    clickChart(wrapperA, 100);
    expectAllTooltips('b', '3', wrappers);

    clickChart(wrapperB, 300);
    expectAllTooltips('d', '1', wrappers);

    clickChart(wrapperA, 200);
    expectAllTooltips('c', '7', wrappers);
  });

  it('shows the last touched point in all charts when a finger slides between them', () => {
    const { wrapperA, wrapperB, wrapperC } = renderThreeCharts();
    const wrappers = [wrapperA, wrapperB, wrapperC];

    showTooltipOnCoordinateTouch(wrapperA, lineChartMouseHoverTooltipSelector, { clientX: 100, clientY: 75 });
    expectAllTooltips('b', '3', wrappers);

    showTooltipOnCoordinateTouch(wrapperB, lineChartMouseHoverTooltipSelector, { clientX: 300, clientY: 75 });
    expectAllTooltips('d', '1', wrappers);

    showTooltipOnCoordinateTouch(wrapperA, lineChartMouseHoverTooltipSelector, { clientX: 200, clientY: 75 });
    expectAllTooltips('c', '7', wrappers);
  });

  it('lets a mouse hover in another chart replace the focused chart keyboard point, and keyboard replace the hover again', () => {
    const { wrapperA, wrapperB, wrapperC } = renderThreeCharts();
    const wrappers = [wrapperA, wrapperB, wrapperC];

    focusChart(wrapperA);
    expectAllTooltips('a', '4', wrappers);

    showTooltipOnCoordinate(wrapperB, lineChartMouseHoverTooltipSelector, { clientX: 300, clientY: 75 });
    expectAllTooltips('d', '1', wrappers);

    pressKey(wrapperA, 'ArrowRight');
    expectAllTooltips('b', '3', wrappers);
  });

  it('restores a pinned click tooltip after another hover-triggered chart is left', () => {
    const renderMixedCharts = createSynchronisedSelectorTestCase(
      ({ children }) => <SyncedChart trigger="click">{children}</SyncedChart>,
      ({ children }) => <SyncedChart>{children}</SyncedChart>,
    );
    const { wrapperA, wrapperB } = renderMixedCharts();

    clickChart(wrapperA, 100);
    expectAllTooltips('b', '3', [wrapperA, wrapperB]);

    showTooltipOnCoordinate(wrapperB, lineChartMouseHoverTooltipSelector, { clientX: 300, clientY: 75 });
    expectAllTooltips('d', '1', [wrapperA, wrapperB]);

    hideTooltip(wrapperB, lineChartMouseHoverTooltipSelector);
    expectAllTooltips('b', '3', [wrapperA, wrapperB]);
  });

  it('restores only the latest pinned click after a hover-triggered chart is left', () => {
    const { wrapperA, wrapperB, wrapperC } = createSynchronisedSelectorTestCase(
      ({ children }) => <SyncedChart trigger="click">{children}</SyncedChart>,
      ({ children }) => <SyncedChart trigger="click">{children}</SyncedChart>,
      ({ children }) => <SyncedChart>{children}</SyncedChart>,
    )();
    assertNotNull(wrapperA);
    assertNotNull(wrapperB);
    assertNotNull(wrapperC);
    const wrappers = [wrapperA, wrapperB, wrapperC];

    clickChart(wrapperA, 100);
    expectAllTooltips('b', '3', wrappers);

    clickChart(wrapperB, 300);
    expectAllTooltips('d', '1', wrappers);

    showTooltipOnCoordinate(wrapperC, lineChartMouseHoverTooltipSelector, { clientX: 200, clientY: 75 });
    expectAllTooltips('c', '7', wrappers);

    hideTooltip(wrapperC, lineChartMouseHoverTooltipSelector);
    expectAllTooltips('d', '1', wrappers);
  });

  it('shows all series of the synced point in a shared={false} chart that has an older click', () => {
    const barData = [
      { name: 'a', x: 1, y: 10 },
      { name: 'b', x: 2, y: 20 },
    ];
    const SyncedBarChart = ({ children }: { children?: React.ReactNode }) => (
      <BarChart width={400} height={150} data={barData} syncId="bars">
        <XAxis dataKey="name" />
        <Tooltip shared={false} trigger="click" />
        <Bar isAnimationActive={false} dataKey="x" />
        <Bar isAnimationActive={false} dataKey="y" />
        {children}
      </BarChart>
    );
    const { wrapperA, wrapperB } = createSynchronisedSelectorTestCase(SyncedBarChart, SyncedBarChart)();
    assertNotNull(wrapperA);
    assertNotNull(wrapperB);
    const clickBar = (container: Element, index: number) => {
      const bar = container.querySelectorAll('.recharts-bar-rectangle')[index];
      assertNotNull(bar);
      fireEvent.click(bar, { clientX: 100, clientY: 75 });
      act(() => {
        vi.runOnlyPendingTimers();
      });
    };

    // bars are rendered series by series: x of a, x of b, y of a, y of b
    clickBar(wrapperA, 0);
    expectTooltipPayload(wrapperA, '', ['x : 1']);

    clickBar(wrapperB, 3);
    expectTooltipPayload(wrapperB, '', ['y : 20']);
    expectTooltipPayload(wrapperA, '', ['x : 2', 'y : 20']);
  });

  it('keeps only the clicked series when a synced chart is active without a selected point', () => {
    const renderCharts = (showActiveChart: boolean) => (
      <>
        <div className="clicked">
          <BarChart width={400} height={150} data={[{ name: 'a', x: 1, y: 10 }]} syncId="bars">
            <XAxis dataKey="name" />
            <Tooltip shared={false} trigger="click" />
            <Bar isAnimationActive={false} dataKey="x" />
            <Bar isAnimationActive={false} dataKey="y" />
          </BarChart>
        </div>
        {showActiveChart && (
          <LineChart {...chartProps} syncId="bars">
            <XAxis dataKey="name" />
            <Tooltip active />
            <Line isAnimationActive={false} dataKey="value" />
          </LineChart>
        )}
      </>
    );
    const { container, rerender } = render(renderCharts(false));
    const clicked = container.querySelector('.clicked');
    assertNotNull(clicked);
    const bar = clicked.querySelector('.recharts-bar-rectangle');
    assertNotNull(bar);
    fireEvent.click(bar, { clientX: 100, clientY: 75 });
    act(() => {
      vi.runOnlyPendingTimers();
    });
    expectTooltipPayload(clicked, '', ['x : 1']);

    rerender(renderCharts(true));
    act(() => {
      vi.runOnlyPendingTimers();
    });
    expectTooltipPayload(clicked, '', ['x : 1']);
  });
});
