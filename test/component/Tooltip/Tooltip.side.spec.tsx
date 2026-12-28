import React from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Line, LineChart, Tooltip } from '../../../src';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { getTooltip, showTooltipOnCoordinate } from './tooltipTestHelpers';
import { lineChartMouseHoverTooltipSelector } from './tooltipMouseHoverSelectors';

const data = [
  { name: 'A', value: 1 },
  { name: 'B', value: 1 },
  { name: 'C', value: 1 },
];

describe('Side of the tooltip while the mouse moves', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 10, height: 10 });
  });

  it('should stay above the mouse until there is clearly room below it again', () => {
    const { container } = render(
      <LineChart width={400} height={100} data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
        <Line dataKey="value" isAnimationActive={false} />
        <Tooltip isAnimationActive={false} />
      </LineChart>,
    );

    showTooltipOnCoordinate(container, lineChartMouseHoverTooltipSelector, { clientX: 200, clientY: 85 });
    expect(getTooltip(container).style.transform).toBe('translate(210px, 65px)');

    showTooltipOnCoordinate(container, lineChartMouseHoverTooltipSelector, { clientX: 200, clientY: 75 });
    expect(getTooltip(container).style.transform).toBe('translate(210px, 55px)');

    showTooltipOnCoordinate(container, lineChartMouseHoverTooltipSelector, { clientX: 200, clientY: 50 });
    expect(getTooltip(container).style.transform).toBe('translate(210px, 60px)');
  });
});
