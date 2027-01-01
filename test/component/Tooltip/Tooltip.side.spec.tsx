import React from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Line, LineChart, Tooltip } from '../../../src';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { getTooltip, showTooltipOnCoordinate } from './tooltipTestHelpers';
import { lineChartMouseHoverTooltipSelector } from './tooltipMouseHoverSelectors';

const data = Array.from({ length: 11 }, (_, i) => ({ name: `Point ${i}`, value: 1 }));

function TestChart({ defaultIndex, syncId }: { defaultIndex?: number; syncId?: string }) {
  return (
    <LineChart width={100} height={100} data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }} syncId={syncId}>
      <Line dataKey="value" isAnimationActive={false} />
      <Tooltip defaultIndex={defaultIndex} isAnimationActive={false} />
    </LineChart>
  );
}

describe('Side of the tooltip', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 10, height: 10 });
  });

  it('should stay above the mouse until there is clearly room below it again', () => {
    const { container } = render(<TestChart />);

    showTooltipOnCoordinate(container, lineChartMouseHoverTooltipSelector, { clientX: 50, clientY: 85 });
    expect(getTooltip(container).style.transform).toBe('translate(60px, 65px)');

    showTooltipOnCoordinate(container, lineChartMouseHoverTooltipSelector, { clientX: 50, clientY: 75 });
    expect(getTooltip(container).style.transform).toBe('translate(60px, 55px)');

    showTooltipOnCoordinate(container, lineChartMouseHoverTooltipSelector, { clientX: 50, clientY: 50 });
    expect(getTooltip(container).style.transform).toBe('translate(60px, 60px)');
  });

  it('should also stay above in a synchronized chart', () => {
    const { getByTestId } = render(
      <>
        <div data-testid="under-the-mouse">
          <TestChart syncId="sync" />
        </div>
        <div data-testid="synchronized">
          <TestChart syncId="sync" />
        </div>
      </>,
    );
    const chart = getByTestId('under-the-mouse');
    const synchronizedChart = getByTestId('synchronized');

    showTooltipOnCoordinate(chart, lineChartMouseHoverTooltipSelector, { clientX: 50, clientY: 85 });
    expect(getTooltip(synchronizedChart).style.transform).toBe('translate(60px, 65px)');

    showTooltipOnCoordinate(chart, lineChartMouseHoverTooltipSelector, { clientX: 50, clientY: 75 });
    expect(getTooltip(synchronizedChart).style.transform).toBe('translate(60px, 55px)');
  });

  it('should choose the side again when defaultIndex changes', () => {
    const { container, rerender } = render(<TestChart defaultIndex={9} />);
    expect(getTooltip(container).style.transform).toBe('translate(70px, 60px)');

    rerender(<TestChart defaultIndex={8} />);
    expect(getTooltip(container).style.transform).toBe('translate(90px, 60px)');
  });
});
