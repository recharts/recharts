import React, { ReactNode } from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
  Tooltip,
  XAxis,
  YAxis,
} from '../../../src';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import {
  expectTooltipNotVisible,
  expectTooltipPayload,
  showTooltipOnCoordinate,
  showTooltipOnCoordinateTouch,
} from './tooltipTestHelpers';

type Row = { x: number; uv: number };

const chartSelector = '.recharts-wrapper';
const margin = { top: 0, right: 0, bottom: 0, left: 0 };

const leftEdge = { clientX: 5, clientY: 50 };
const rightEdge = { clientX: 395, clientY: 50 };

/**
 * The plot area is 400px wide and starts at 0, so with the domain [20, 40] one unit is 20px.
 */
const HorizontalChart = ({ data, xAxis }: { data: ReadonlyArray<Row>; xAxis: ReactNode }) => (
  <LineChart width={400} height={100} data={data} margin={margin}>
    {xAxis}
    <Line dataKey="uv" isAnimationActive={false} />
    <Tooltip isAnimationActive={false} />
  </LineChart>
);

const overflowingAxis = <XAxis dataKey="x" type="number" domain={[20, 40]} allowDataOverflow hide />;

describe('Tooltip on an axis with data outside of its domain', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 10, height: 10 });
  });

  it('should show the nearest point inside the domain when the nearest point is outside of it', () => {
    const data = [
      { x: 19, uv: 1 },
      { x: 30, uv: 2 },
      { x: 35, uv: 3 },
      { x: 41, uv: 4 },
    ];
    const { container } = render(<HorizontalChart data={data} xAxis={overflowingAxis} />);

    showTooltipOnCoordinate(container, chartSelector, leftEdge);
    expectTooltipPayload(container, '30', ['uv : 2']);

    showTooltipOnCoordinate(container, chartSelector, rightEdge);
    expectTooltipPayload(container, '35', ['uv : 3']);
  });

  it('should show the only point inside the domain everywhere in the plot area', () => {
    const data = [
      { x: 19, uv: 1 },
      { x: 39, uv: 2 },
    ];
    const { container } = render(<HorizontalChart data={data} xAxis={overflowingAxis} />);

    showTooltipOnCoordinate(container, chartSelector, leftEdge);
    expectTooltipPayload(container, '39', ['uv : 2']);

    showTooltipOnCoordinate(container, chartSelector, rightEdge);
    expectTooltipPayload(container, '39', ['uv : 2']);
  });

  it('should not show the tooltip when all points are outside of the domain', () => {
    const data = [
      { x: 10, uv: 1 },
      { x: 19, uv: 2 },
      { x: 41, uv: 3 },
    ];
    const { container } = render(<HorizontalChart data={data} xAxis={overflowingAxis} />);

    showTooltipOnCoordinate(container, chartSelector, leftEdge);
    expectTooltipNotVisible(container);

    showTooltipOnCoordinate(container, chartSelector, rightEdge);
    expectTooltipNotVisible(container);
  });

  it.each([
    {
      name: 'reversed axis',
      axis: <XAxis dataKey="x" type="number" domain={[20, 40]} allowDataOverflow reversed hide />,
    },
    { name: 'descending domain', axis: <XAxis dataKey="x" type="number" domain={[40, 20]} allowDataOverflow hide /> },
  ])('should show the nearest point inside the domain on a $name', ({ axis }) => {
    const data = [
      { x: 19, uv: 1 },
      { x: 30, uv: 2 },
      { x: 35, uv: 3 },
      { x: 41, uv: 4 },
    ];
    const { container } = render(<HorizontalChart data={data} xAxis={axis} />);

    showTooltipOnCoordinate(container, chartSelector, leftEdge);
    expectTooltipPayload(container, '35', ['uv : 3']);

    showTooltipOnCoordinate(container, chartSelector, rightEdge);
    expectTooltipPayload(container, '30', ['uv : 2']);
  });

  it('should show the nearest point inside the domain on touch', () => {
    const data = [
      { x: 19, uv: 1 },
      { x: 30, uv: 2 },
    ];
    const { container } = render(<HorizontalChart data={data} xAxis={overflowingAxis} />);

    showTooltipOnCoordinateTouch(container, chartSelector, leftEdge);
    expectTooltipPayload(container, '30', ['uv : 2']);
  });

  it('should show the nearest point inside the domain in a vertical layout', () => {
    const data = [
      { x: 19, uv: 1 },
      { x: 30, uv: 2 },
    ];
    const { container } = render(
      <BarChart layout="vertical" width={100} height={400} data={data} margin={margin}>
        <XAxis type="number" hide />
        <YAxis dataKey="x" type="number" domain={[20, 40]} allowDataOverflow hide />
        <Bar dataKey="uv" isAnimationActive={false} />
        <Tooltip isAnimationActive={false} />
      </BarChart>,
    );

    // in a vertical layout, the domain starts at the top
    showTooltipOnCoordinate(container, chartSelector, { clientX: 50, clientY: 5 });
    expectTooltipPayload(container, '30', ['uv : 2']);
  });

  it('should show the nearest point inside the domain on a radius axis', () => {
    const data = [
      { x: 19, uv: 1 },
      { x: 30, uv: 2 },
    ];
    const { container } = render(
      <RadialBarChart width={400} height={400} innerRadius={0} outerRadius={200} data={data} margin={margin}>
        <PolarRadiusAxis dataKey="x" type="number" domain={[20, 40]} allowDataOverflow />
        <PolarAngleAxis type="number" />
        <RadialBar dataKey="uv" isAnimationActive={false} />
        <Tooltip isAnimationActive={false} />
      </RadialBarChart>,
    );

    showTooltipOnCoordinate(container, chartSelector, { clientX: 210, clientY: 200 });
    expectTooltipPayload(container, '30', ['uv : 2']);
  });

  it('should show the same point in a synchronised chart', () => {
    const data = [
      { x: 19, uv: 1 },
      { x: 30, uv: 2 },
    ];
    const { container } = render(
      <>
        {['source', 'target'].map(id => (
          <LineChart key={id} className={id} syncId="domain" width={400} height={100} data={data} margin={margin}>
            {overflowingAxis}
            <Line dataKey="uv" isAnimationActive={false} />
            <Tooltip isAnimationActive={false} />
          </LineChart>
        ))}
      </>,
    );

    showTooltipOnCoordinate(container, '.source', leftEdge);

    const labels = Array.from(container.querySelectorAll('.recharts-tooltip-label')).map(label => label.textContent);
    expect(labels).toEqual(['30', '30']);
  });

  it('should show every point when the domain extends to the data because allowDataOverflow is false', () => {
    const data = [
      { x: 19, uv: 1 },
      { x: 30, uv: 2 },
      { x: 41, uv: 3 },
    ];
    const { container } = render(
      <HorizontalChart data={data} xAxis={<XAxis dataKey="x" type="number" domain={[20, 40]} hide />} />,
    );

    showTooltipOnCoordinate(container, chartSelector, leftEdge);
    expectTooltipPayload(container, '19', ['uv : 1']);

    showTooltipOnCoordinate(container, chartSelector, rightEdge);
    expectTooltipPayload(container, '41', ['uv : 3']);
  });

  it('should show every point of a category axis with numeric categories', () => {
    const data = [
      { x: 30, uv: 1 },
      { x: 10, uv: 2 },
      { x: 20, uv: 3 },
    ];
    const { container } = render(<HorizontalChart data={data} xAxis={<XAxis dataKey="x" hide />} />);

    showTooltipOnCoordinate(container, chartSelector, leftEdge);
    expectTooltipPayload(container, '30', ['uv : 1']);

    showTooltipOnCoordinate(container, chartSelector, rightEdge);
    expectTooltipPayload(container, '20', ['uv : 3']);
  });
});
