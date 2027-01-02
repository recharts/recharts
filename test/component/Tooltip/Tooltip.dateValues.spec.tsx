import React from 'react';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Bar, BarChart, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from '../../../src';
import { getTooltip, showTooltip } from './tooltipTestHelpers';
import { barChartMouseHoverTooltipSelector, scatterChartMouseHoverTooltipSelector } from './tooltipMouseHoverSelectors';

describe('Tooltip with Date values', () => {
  const start = new Date(2020, 0, 1);
  const end = new Date(2020, 1, 1);

  it('shows the Date of a hovered Scatter point', () => {
    const data = [
      { day: start, value: 1 },
      { day: end, value: 3 },
    ];
    const { container } = render(
      <ScatterChart width={400} height={400}>
        <XAxis dataKey="day" type="number" scale="time" domain={['dataMin', 'dataMax']} />
        <YAxis dataKey="value" />
        <Scatter data={data} isAnimationActive={false} />
        <Tooltip />
      </ScatterChart>,
    );

    showTooltip(container, scatterChartMouseHoverTooltipSelector);

    expect(getTooltip(container)).toHaveTextContent(`day : ${start}`);
    expect(getTooltip(container)).toHaveTextContent('value : 1');
  });

  it('shows both ends of a hovered Bar that spans two Dates', () => {
    const { container } = render(
      <BarChart width={400} height={400} layout="vertical" data={[{ task: 'design', period: [start, end] }]}>
        <XAxis type="number" scale="time" domain={['dataMin', 'dataMax']} />
        <YAxis type="category" dataKey="task" />
        <Bar dataKey="period" isAnimationActive={false} />
        <Tooltip />
      </BarChart>,
    );

    showTooltip(container, barChartMouseHoverTooltipSelector);

    expect(getTooltip(container)).toHaveTextContent(`period : ${start} ~ ${end}`);
  });
});
