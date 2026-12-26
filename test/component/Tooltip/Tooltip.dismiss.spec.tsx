import React from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import { Bar, BarChart, Line, LineChart, Pie, PieChart, Tooltip, XAxis } from '../../../src';
import { assertNotNull } from '../../helper/assertNotNull';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { expectTooltipNotVisible, getTooltip } from './tooltipTestHelpers';

const data = [
  { name: 'Alpha', value: 400 },
  { name: 'Beta', value: 300 },
  { name: 'Gamma', value: 200 },
];

function pressEscape() {
  fireEvent.keyDown(document, { key: 'Escape' });
}

function flushTimers() {
  act(() => {
    vi.runOnlyPendingTimers();
  });
}

function getElement(container: Element, selector: string, index = 0): Element {
  const element = container.querySelectorAll(selector)[index];
  assertNotNull(element);
  return element;
}

function expectTooltipVisible(container: Element) {
  expect(getTooltip(container)).toBeVisible();
}

describe('Tooltip dismissed with Escape', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 100, height: 100 });
  });

  describe('in PieChart', () => {
    const sector = '.recharts-pie-sector';

    function renderPie(trigger: 'click' | 'hover', active?: boolean) {
      return render(
        <PieChart width={340} height={240}>
          <Pie data={data} dataKey="value" nameKey="name" isAnimationActive={false} />
          <Tooltip trigger={trigger} active={active} isAnimationActive={false} />
        </PieChart>,
      ).container;
    }

    it.each([undefined, true])('should reopen after clicking the same sector again when active=%s', active => {
      const container = renderPie('click', active);
      fireEvent.click(getElement(container, sector));
      expectTooltipVisible(container);

      pressEscape();
      expectTooltipNotVisible(container);

      fireEvent.click(getElement(container, sector));
      expectTooltipVisible(container);

      pressEscape();
      expectTooltipNotVisible(container);
    });

    it('should stay dismissed when the pointer moves over sectors and trigger=click', () => {
      const container = renderPie('click');
      fireEvent.click(getElement(container, sector));
      pressEscape();

      fireEvent.mouseLeave(getElement(container, sector));
      fireEvent.mouseEnter(getElement(container, sector, 1));
      expectTooltipNotVisible(container);
    });

    it('should stay dismissed when clicking the hovered sector and trigger=hover', () => {
      const container = renderPie('hover');
      fireEvent.mouseEnter(getElement(container, sector));
      expectTooltipVisible(container);
      pressEscape();
      fireEvent.click(getElement(container, sector));
      expectTooltipNotVisible(container);
    });

    it('should reopen after the pointer leaves and enters the same sector again', () => {
      const container = renderPie('hover');
      fireEvent.mouseEnter(getElement(container, sector));
      pressEscape();
      expectTooltipNotVisible(container);

      fireEvent.mouseLeave(getElement(container, sector));
      expectTooltipNotVisible(container);
      fireEvent.mouseEnter(getElement(container, sector));
      expectTooltipVisible(container);
    });

    it('should stay dismissed after the pointer leaves, and reopen when it enters the same sector again when active=true', () => {
      const container = renderPie('hover', true);
      fireEvent.mouseEnter(getElement(container, sector));
      expectTooltipVisible(container);
      pressEscape();
      expectTooltipNotVisible(container);

      fireEvent.mouseLeave(getElement(container, sector));
      expectTooltipNotVisible(container);
      fireEvent.mouseEnter(getElement(container, sector));
      expectTooltipVisible(container);
    });

    it('should stay dismissed when the pointer leaves and enters the clicked sector when active=true and trigger=click', () => {
      const container = renderPie('click', true);
      fireEvent.click(getElement(container, sector));
      expectTooltipVisible(container);
      pressEscape();

      fireEvent.mouseLeave(getElement(container, sector));
      fireEvent.mouseEnter(getElement(container, sector));
      expectTooltipNotVisible(container);
    });

    it('should ignore Escape pressed while the tooltip is hidden', () => {
      const container = renderPie('hover');
      fireEvent.mouseEnter(getElement(container, sector));
      fireEvent.mouseLeave(getElement(container, sector));
      pressEscape();
      fireEvent.mouseEnter(getElement(container, sector));
      expectTooltipVisible(container);
    });
  });

  describe('in charts with axes', () => {
    it('should reopen after clicking the same axis coordinate again', () => {
      const { container } = render(
        <LineChart width={400} height={300} data={data}>
          <XAxis dataKey="name" />
          <Line dataKey="value" isAnimationActive={false} />
          <Tooltip trigger="click" isAnimationActive={false} />
        </LineChart>,
      );
      const chart = getElement(container, '.recharts-wrapper');
      fireEvent.click(chart, { clientX: 200, clientY: 100 });
      expectTooltipVisible(container);

      pressEscape();
      expectTooltipNotVisible(container);

      fireEvent.click(chart, { clientX: 200, clientY: 100 });
      expectTooltipVisible(container);
    });

    it('should reopen after the pointer leaves and returns to the same coordinate', () => {
      const { container } = render(
        <LineChart width={400} height={300} data={data}>
          <XAxis dataKey="name" />
          <Line dataKey="value" isAnimationActive={false} />
          <Tooltip isAnimationActive={false} />
        </LineChart>,
      );
      const chart = getElement(container, '.recharts-wrapper');
      fireEvent.mouseMove(chart, { clientX: 200, clientY: 100 });
      flushTimers();
      expectTooltipVisible(container);

      pressEscape();
      expectTooltipNotVisible(container);

      fireEvent.mouseLeave(chart);
      fireEvent.mouseMove(chart, { clientX: 200, clientY: 100 });
      flushTimers();
      expectTooltipVisible(container);
    });

    it('should stay dismissed after clicking the chart background when the tooltip follows items', () => {
      const { container } = render(
        <BarChart width={400} height={300} data={data}>
          <Bar dataKey="value" isAnimationActive={false} />
          <Tooltip trigger="click" shared={false} isAnimationActive={false} />
        </BarChart>,
      );
      fireEvent.click(getElement(container, '.recharts-bar-rectangle'));
      expectTooltipVisible(container);
      pressEscape();

      fireEvent.click(getElement(container, '.recharts-wrapper'), { clientX: 200, clientY: 100 });
      expectTooltipNotVisible(container);

      fireEvent.click(getElement(container, '.recharts-bar-rectangle'));
      expectTooltipVisible(container);
    });
  });

  describe.each(['index', 'value'] as const)('in synchronized charts with syncMethod=%s', syncMethod => {
    const pointer = { clientX: 200, clientY: 100 };

    function renderCharts(trigger: 'click' | 'hover', active?: boolean) {
      const { container } = render(
        <>
          {['chart-a', 'chart-b'].map(className => (
            <div key={className} className={className}>
              <LineChart width={400} height={300} data={data} syncId="dismiss-sync" syncMethod={syncMethod}>
                <XAxis dataKey="name" />
                <Line dataKey="value" isAnimationActive={false} />
                <Tooltip trigger={trigger} active={active} isAnimationActive={false} />
              </LineChart>
            </div>
          ))}
        </>,
      );
      return { chartA: getElement(container, '.chart-a'), chartB: getElement(container, '.chart-b') };
    }

    function click(chart: Element) {
      fireEvent.click(getElement(chart, '.recharts-wrapper'), pointer);
    }

    function hover(chart: Element) {
      fireEvent.mouseMove(getElement(chart, '.recharts-wrapper'), pointer);
      flushTimers();
    }

    it('should reopen both tooltips after clicking the same coordinate again', () => {
      const { chartA, chartB } = renderCharts('click');
      click(chartA);
      expectTooltipVisible(chartA);
      expectTooltipVisible(chartB);

      pressEscape();
      expectTooltipNotVisible(chartA);
      expectTooltipNotVisible(chartB);

      click(chartA);
      expectTooltipVisible(chartA);
      expectTooltipVisible(chartB);
    });

    it('should reopen the receiving tooltip after clicking the same coordinate in its own chart', () => {
      const { chartA, chartB } = renderCharts('click');
      click(chartA);
      pressEscape();
      expectTooltipNotVisible(chartB);

      click(chartB);
      expectTooltipVisible(chartB);
    });

    it('should reopen both tooltips after the pointer returns to the same coordinate when active=true', () => {
      const { chartA, chartB } = renderCharts('hover', true);
      hover(chartA);
      expectTooltipVisible(chartA);
      expectTooltipVisible(chartB);

      pressEscape();
      fireEvent.mouseLeave(getElement(chartA, '.recharts-wrapper'));
      expectTooltipNotVisible(chartA);
      expectTooltipNotVisible(chartB);

      hover(chartA);
      expectTooltipVisible(chartA);
      expectTooltipVisible(chartB);
    });

    it('should reopen both tooltips after the pointer moves to the same coordinate of the other chart when active=true', () => {
      const { chartA, chartB } = renderCharts('hover', true);
      hover(chartA);
      pressEscape();
      fireEvent.mouseLeave(getElement(chartA, '.recharts-wrapper'));

      hover(chartB);
      expectTooltipVisible(chartA);
      expectTooltipVisible(chartB);
    });

    it('should reopen the clicked tooltip after clicking the same coordinate in the other chart', () => {
      const { chartA, chartB } = renderCharts('click');
      click(chartA);
      pressEscape();
      expectTooltipNotVisible(chartA);

      click(chartB);
      expectTooltipVisible(chartA);
      expectTooltipVisible(chartB);
    });

    it('should stay dismissed when the other chart unmounts, and reopen on the next interaction when active=true', () => {
      const renderChart = (className: string) => (
        <div key={className} className={className}>
          <LineChart width={400} height={300} data={data} syncId="dismiss-sync" syncMethod={syncMethod}>
            <XAxis dataKey="name" />
            <Line dataKey="value" isAnimationActive={false} />
            <Tooltip active isAnimationActive={false} />
          </LineChart>
        </div>
      );
      const { container, rerender } = render(<>{['chart-a', 'chart-b'].map(renderChart)}</>);
      const chartA = getElement(container, '.chart-a');
      const chartB = getElement(container, '.chart-b');
      hover(chartA);
      fireEvent.mouseLeave(getElement(chartA, '.recharts-wrapper'));
      hover(chartB);
      expectTooltipVisible(chartA);
      pressEscape();
      expectTooltipNotVisible(chartA);

      rerender(<>{['chart-a'].map(renderChart)}</>);
      expectTooltipNotVisible(chartA);

      hover(chartA);
      expectTooltipVisible(chartA);
    });
  });

  it('should reopen after clicking the same coordinate in a synchronized chart that has no matching label', () => {
    const otherData = data.map(entry => ({ ...entry, name: `Other ${entry.name}` }));
    const { container } = render(
      <>
        <div className="chart-a">
          <LineChart width={400} height={300} data={data} syncId="dismiss-sync-no-match" syncMethod="index">
            <XAxis dataKey="name" />
            <Line dataKey="value" isAnimationActive={false} />
            <Tooltip trigger="click" isAnimationActive={false} />
          </LineChart>
        </div>
        <div className="chart-b">
          <LineChart width={400} height={300} data={otherData} syncId="dismiss-sync-no-match" syncMethod="value">
            <XAxis dataKey="name" />
            <Line dataKey="value" isAnimationActive={false} />
            <Tooltip trigger="click" isAnimationActive={false} />
          </LineChart>
        </div>
      </>,
    );
    const chartA = getElement(container, '.chart-a');
    const chartB = getElement(container, '.chart-b');
    fireEvent.click(getElement(chartA, '.recharts-wrapper'), { clientX: 200, clientY: 100 });
    expectTooltipVisible(chartA);
    expectTooltipNotVisible(chartB);
    pressEscape();
    expectTooltipNotVisible(chartA);

    fireEvent.click(getElement(chartB, '.recharts-wrapper'), { clientX: 200, clientY: 100 });
    expectTooltipVisible(chartA);
  });
});
