import React from 'react';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Line, LineChart, YAxis } from '../../../src';
import { pageData } from '../../../storybook/stories/data';

function getAxisLineX(container: HTMLElement, className: string): string | null | undefined {
  return container.querySelector(`.${className} .recharts-cartesian-axis-line`)?.getAttribute('x1');
}

describe('YAxis hide', () => {
  it.each(['left', 'right'] as const)(
    'should draw the visible axis at the edge of the plot area when the %s axis before it is hidden',
    orientation => {
      const renderChart = (children: React.ReactNode) =>
        render(
          <LineChart width={500} height={300} data={pageData}>
            {children}
            <YAxis yAxisId="b" orientation={orientation} className="visible-axis" />
            <Line dataKey="pv" yAxisId="b" />
          </LineChart>,
        ).container;

      const withHiddenAxis = renderChart(
        <>
          <YAxis yAxisId="a" orientation={orientation} hide />
          <Line dataKey="uv" yAxisId="a" />
        </>,
      );
      const withoutHiddenAxis = renderChart(null);

      const expected = orientation === 'left' ? '65' : '435';
      expect(getAxisLineX(withoutHiddenAxis, 'visible-axis')).toBe(expected);
      expect(getAxisLineX(withHiddenAxis, 'visible-axis')).toBe(expected);
    },
  );

  it('should move the visible axis next to the plot area when the axis between them gets hidden', () => {
    const Chart = ({ hide }: { hide: boolean }) => (
      <LineChart width={500} height={300} data={pageData}>
        <YAxis yAxisId="a" hide={hide} className="first-axis" />
        <YAxis yAxisId="b" className="second-axis" />
        <Line dataKey="uv" yAxisId="a" />
        <Line dataKey="pv" yAxisId="b" />
      </LineChart>
    );
    const { container, rerender } = render(<Chart hide={false} />);
    expect(getAxisLineX(container, 'first-axis')).toBe('125');
    expect(getAxisLineX(container, 'second-axis')).toBe('65');

    rerender(<Chart hide />);
    expect(getAxisLineX(container, 'first-axis')).toBe(undefined);
    expect(getAxisLineX(container, 'second-axis')).toBe('65');
  });
});
