import React, { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { PolarAngleAxis, PolarRadiusAxis, Radar, RadarChart, RadialBar, RadialBarChart } from '../../src';

const data = [
  { name: 'a', year: 2024, uv: 1 },
  { name: 'b', year: 2025, uv: 2 },
  { name: 'c', year: 2026, uv: 3 },
];

const formatName = (name: string) => name.toUpperCase();
const formatYear = (year: number) => year.toFixed(1);

describe.each([
  {
    Axis: PolarAngleAxis,
    idProp: 'angleAxisId',
    className: 'recharts-polar-angle-axis',
    renderChart: (axis: ReactNode) => (
      <RadarChart width={500} height={500} data={data}>
        <Radar dataKey="uv" isAnimationActive={false} />
        {axis}
      </RadarChart>
    ),
  },
  {
    Axis: PolarRadiusAxis,
    idProp: 'radiusAxisId',
    className: 'recharts-polar-radius-axis',
    renderChart: (axis: ReactNode) => (
      <RadialBarChart width={500} height={500} data={data}>
        <RadialBar dataKey="uv" isAnimationActive={false} />
        {axis}
      </RadialBarChart>
    ),
  },
])('<$Axis.displayName /> in a chart that renders again', ({ Axis, idProp, className, renderChart }) => {
  const getTicks = (container: Element) => Array.from(container.querySelectorAll(`.${className}-tick`));
  const getTickLabels = (container: Element) => getTicks(container).map(tick => tick.textContent);

  it('should keep its elements when its settings change', () => {
    const renderAxis = () => <Axis dataKey="name" tick={({ payload }) => <text>{payload.value}</text>} />;
    const { container, rerender } = render(renderChart(renderAxis()));
    const ticks = getTicks(container);
    expect(ticks).toHaveLength(3);

    rerender(renderChart(renderAxis()));
    const ticksAfterRerender = getTicks(container);
    expect(ticksAfterRerender).toHaveLength(3);
    ticksAfterRerender.forEach((tick, i) => expect(tick).toBe(ticks[i]));
  });

  it('should format only its own ticks when it is added later', () => {
    const { container, rerender } = render(renderChart(null));

    rerender(renderChart(<Axis dataKey="name" tickFormatter={formatName} />));
    expect(getTickLabels(container)).toEqual(['A', 'B', 'C']);
  });

  it('should format only the ticks of the new dataKey when tickFormatter changes together with dataKey', () => {
    const { container, rerender } = render(renderChart(<Axis dataKey="year" tickFormatter={formatYear} />));
    expect(getTickLabels(container)).toEqual(['2024.0', '2025.0', '2026.0']);

    rerender(renderChart(<Axis dataKey="name" tickFormatter={formatName} />));
    expect(getTickLabels(container)).toEqual(['A', 'B', 'C']);
  });

  it('should render only the ticks of the new dataKey when tick changes together with dataKey', () => {
    const { container, rerender } = render(
      renderChart(<Axis dataKey="year" tick={({ payload }) => <text>{formatYear(payload.value)}</text>} />),
    );
    expect(getTickLabels(container)).toEqual(['2024.0', '2025.0', '2026.0']);

    rerender(renderChart(<Axis dataKey="name" tick={({ payload }) => <text>{formatName(payload.value)}</text>} />));
    expect(getTickLabels(container)).toEqual(['A', 'B', 'C']);
  });

  it('should keep its own tick and tickFormatter when another axis has the same ID', () => {
    const renderAxes = (suffix: string) => (
      <>
        <Axis dataKey="name" tickFormatter={name => `${name}${suffix}`} />
        <Axis dataKey="name" tick={() => <text>second</text>} />
      </>
    );
    const { container, rerender } = render(renderChart(renderAxes('1')));
    expect(getTickLabels(container)).toEqual(['a1', 'b1', 'c1', 'second', 'second', 'second']);

    rerender(renderChart(renderAxes('2')));
    expect(getTickLabels(container)).toEqual(['a2', 'b2', 'c2', 'second', 'second', 'second']);
  });

  it('should not call tickFormatter with the default ticks after another axis with the same ID unmounts', () => {
    const tickFormatter = vi.fn(name => String(name));
    const axis = <Axis dataKey="name" tickFormatter={tickFormatter} />;
    const { rerender } = render(
      renderChart(
        <>
          {axis}
          <Axis dataKey="name" />
        </>,
      ),
    );
    tickFormatter.mockClear();

    rerender(renderChart(<>{axis}</>));
    expect(tickFormatter.mock.calls.filter(([name]) => !data.some(entry => entry.name === name))).toEqual([]);
  });

  it('should render both axes when they swap their IDs', () => {
    const renderAxes = (firstId: string, secondId: string) => (
      <>
        <Axis {...{ [idProp]: firstId }} dataKey="name" />
        <Axis {...{ [idProp]: secondId }} dataKey="year" />
      </>
    );
    const { container, rerender } = render(renderChart(renderAxes('first', 'second')));
    expect(getTickLabels(container)).toEqual(['a', 'b', 'c', '2024', '2025', '2026']);

    rerender(renderChart(renderAxes('second', 'first')));
    expect(getTickLabels(container)).toEqual(['a', 'b', 'c', '2024', '2025', '2026']);
  });
});
