import { render } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';
import { Bar, BarChart, BarProps, BarShapeProps, Tooltip, XAxis, YAxis } from '../../../src';

describe('Bar custom shapes receive the index of their data entry when some bars are not rendered', () => {
  // 'b' has no value, so Bar does not draw it.
  const data = [
    { name: 'a', value: 5 },
    { name: 'b', value: null },
    { name: 'c', value: 4 },
    { name: 'd', value: 3 },
  ];

  const renderCustomShape = ({ index, payload }: BarShapeProps) => (
    <path className="custom-shape" data-index={index} data-name={payload.name} />
  );

  function renderChart(barProps: Pick<BarProps, 'shape' | 'activeBar' | 'background'>) {
    const { container } = render(
      <BarChart width={400} height={400} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip defaultIndex={3} />
        <Bar dataKey="value" isAnimationActive={false} {...barProps} />
      </BarChart>,
    );
    return Array.from(container.querySelectorAll('.custom-shape')).map(shape => [
      shape.getAttribute('data-name'),
      shape.getAttribute('data-index'),
    ]);
  }

  it('should pass the data index to custom shape when activeBar is disabled', () => {
    expect(renderChart({ shape: renderCustomShape, activeBar: false })).toEqual([
      ['a', '0'],
      ['c', '2'],
      ['d', '3'],
    ]);
  });

  it('should pass the data index to custom shape when activeBar is enabled', () => {
    expect(renderChart({ shape: renderCustomShape, activeBar: true })).toEqual([
      ['a', '0'],
      ['c', '2'],
      ['d', '3'],
    ]);
  });

  it('should pass the data index to custom activeBar', () => {
    expect(renderChart({ activeBar: renderCustomShape })).toEqual([['d', '3']]);
  });

  it('should pass the data index to custom background', () => {
    expect(renderChart({ background: renderCustomShape })).toEqual([
      ['a', '0'],
      ['c', '2'],
      ['d', '3'],
    ]);
  });
});
