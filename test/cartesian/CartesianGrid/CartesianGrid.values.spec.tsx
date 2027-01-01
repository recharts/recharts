import React from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from '../../../src';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';

const data = [
  { x: 0, y: 0 },
  { x: 100, y: 200 },
];

function getGridLines(container: Element, direction: 'horizontal' | 'vertical'): ReadonlyArray<number> {
  const attribute = direction === 'vertical' ? 'x1' : 'y1';
  return Array.from(container.querySelectorAll(`.recharts-cartesian-grid-${direction} line`), line =>
    Number(line.getAttribute(attribute)),
  );
}

describe('CartesianGrid horizontalValues and verticalValues', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 40, height: 15 });
  });

  it.each([
    { name: 'the labels of the axes would overlap', axisProps: {} },
    { name: 'the axes have tick={false}', axisProps: { tick: false } },
    { name: 'the axes have interval={1}', axisProps: { interval: 1 } },
  ])('should draw a line at every value when $name', ({ axisProps }) => {
    const { container } = render(
      <LineChart width={470} height={240} data={data}>
        <CartesianGrid verticalValues={[20, 23, 26, 60]} horizontalValues={[40, 44, 48, 100]} />
        <XAxis dataKey="x" type="number" domain={[0, 100]} {...axisProps} />
        <YAxis domain={[0, 200]} {...axisProps} />
        <Line dataKey="y" isAnimationActive={false} />
      </LineChart>,
    );

    // the plot area starts at 65, and is 400 pixels wide and 200 pixels high
    expect(getGridLines(container, 'vertical')).toEqual([145, 157, 169, 305]);
    expect(getGridLines(container, 'horizontal')).toEqual([165, 161, 157, 105]);
  });

  it('should draw a line at every value when the axes are hidden', () => {
    const { container } = render(
      <LineChart width={410} height={210} data={data}>
        <CartesianGrid verticalValues={[20, 23, 26, 60]} horizontalValues={[40, 44, 48, 100]} />
        <XAxis dataKey="x" type="number" domain={[0, 100]} hide />
        <YAxis domain={[0, 200]} hide />
        <Line dataKey="y" isAnimationActive={false} />
      </LineChart>,
    );

    expect(getGridLines(container, 'vertical')).toEqual([85, 97, 109, 245]);
    expect(getGridLines(container, 'horizontal')).toEqual([165, 161, 157, 105]);
  });

  it('should not draw lines outside of the chart', () => {
    const { container } = render(
      <LineChart width={410} height={210} data={data}>
        <CartesianGrid verticalValues={[-50, 50, 150]} horizontalValues={[-100, 100, 300]} />
        <XAxis dataKey="x" type="number" domain={[0, 100]} hide />
        <YAxis domain={[0, 200]} hide />
        <Line dataKey="y" isAnimationActive={false} />
      </LineChart>,
    );

    expect(getGridLines(container, 'vertical')).toEqual([205]);
    expect(getGridLines(container, 'horizontal')).toEqual([105]);
  });
});
