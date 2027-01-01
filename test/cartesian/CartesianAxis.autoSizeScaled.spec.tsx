import React, { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { Bar, BarChart, XAxis, YAxis } from '../../src';
import { getMockDomRect } from '../helper/mockGetBoundingClientRect';
import { mockHTMLElementProperty } from '../helper/mockHTMLElementProperty';
import { assertNotNull } from '../helper/assertNotNull';

const data = [
  { name: 'Page A', amt: 2400 },
  { name: 'Page B', amt: 1398 },
  { name: 'Page C', amt: 9800 },
];

const chartSize = { width: 400, height: 300 };
const tickSize = { width: 80, height: 30 };
const labelSize = { width: 20, height: 12 };

/**
 * Mocks the DOM as if a parent of the chart had `transform: scale(scaleX, scaleY)`:
 * `getBoundingClientRect()` returns the scaled size, `offsetWidth` and `offsetHeight` stay the same.
 *
 * @param scaleX horizontal scale
 * @param scaleY vertical scale
 */
function mockLayoutInScaledParent(scaleX: number, scaleY: number = scaleX): void {
  mockHTMLElementProperty('offsetWidth', chartSize.width);
  mockHTMLElementProperty('offsetHeight', chartSize.height);
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function getScaledRect(this: Element) {
    let size = chartSize;
    if (this.classList.contains('recharts-cartesian-axis-tick-value')) {
      size = tickSize;
    } else if (this.classList.contains('recharts-label')) {
      size = labelSize;
    }
    return getMockDomRect({ width: size.width * scaleX, height: size.height * scaleY });
  });
}

function getAxisSize(container: Element) {
  const yAxisLine = container.querySelector('.yAxis .recharts-cartesian-axis-line');
  const xAxisLine = container.querySelector('.xAxis .recharts-cartesian-axis-line');
  assertNotNull(yAxisLine);
  assertNotNull(xAxisLine);
  return { yAxisWidth: yAxisLine.getAttribute('width'), xAxisHeight: xAxisLine.getAttribute('height') };
}

const renderChart = (children: ReactNode) =>
  render(
    <BarChart {...chartSize} data={data}>
      {children}
      <Bar dataKey="amt" isAnimationActive={false} />
    </BarChart>,
  );

describe('axis with automatic size inside a parent with CSS transform: scale()', () => {
  it.each([
    { scaleX: 1, scaleY: 1 },
    { scaleX: 0.5, scaleY: 0.5 },
    { scaleX: 2, scaleY: 2 },
    { scaleX: 2, scaleY: 0.5 },
  ])('should not include the scale in the axis size when scale($scaleX, $scaleY)', ({ scaleX, scaleY }) => {
    mockLayoutInScaledParent(scaleX, scaleY);

    const { container } = renderChart(
      <>
        <XAxis dataKey="name" height="auto" />
        <YAxis width="auto" />
      </>,
    );

    expect(getAxisSize(container)).toEqual({
      yAxisWidth: '88', // 80 tick width + 6 tick size + 2 tick margin
      xAxisHeight: '38', // 30 tick height + 6 tick size + 2 tick margin
    });
  });

  it('should not include the scale in the size of the axis label', () => {
    mockLayoutInScaledParent(0.5);

    const { container } = renderChart(
      <>
        <XAxis dataKey="name" height="auto" label="Page" />
        <YAxis width="auto" label="Amount" />
      </>,
    );

    expect(getAxisSize(container)).toEqual({
      yAxisWidth: '113', // 80 tick width + 6 tick size + 2 tick margin + 20 label width + 5 gap
      xAxisHeight: '55', // 30 tick height + 6 tick size + 2 tick margin + 12 label height + 5 gap
    });
  });

  it('should measure the ticks without a scale when the chart has no size on the screen', () => {
    mockLayoutInScaledParent(0);

    const { container } = renderChart(
      <>
        <XAxis dataKey="name" height="auto" />
        <YAxis width="auto" />
      </>,
    );

    // The tick labels have no size on the screen either, so only the tick size and margin are left
    expect(getAxisSize(container)).toEqual({ yAxisWidth: '8', xAxisHeight: '8' });
  });
});
