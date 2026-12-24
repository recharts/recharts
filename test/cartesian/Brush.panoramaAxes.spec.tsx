import React from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Brush, Line, LineChart, PolarAngleAxis, PolarRadiusAxis, RadarChart, XAxis, YAxis, ZAxis } from '../../src';
import { useAppSelector } from '../../src/state/hooks';
import { assertNotNull } from '../helper/assertNotNull';

const data = [
  { name: 'a', value: 10 },
  { name: 'b', value: 20 },
  { name: 'c', value: 30 },
];

function Chart({ preview }: { preview: React.ReactNode }) {
  return (
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line dataKey="value" isAnimationActive={false} />
      <Brush height={40}>
        <LineChart>
          {preview}
          <Line dataKey="value" isAnimationActive={false} />
        </LineChart>
      </Brush>
    </LineChart>
  );
}

const axesWithConflictingProps = (
  <>
    <XAxis hide reversed orientation="top" height={100} />
    <YAxis hide domain={[0, 1000]} width={100} />
  </>
);

describe('axes inside the Brush panorama', () => {
  it('do not change anything in the chart', () => {
    const expected = render(<Chart preview={null} />).container.innerHTML;
    const actual = render(<Chart preview={axesWithConflictingProps} />).container.innerHTML;

    // Unique IDs differ between the two renders.
    const withoutIds = (html: string) => html.replace(/:r\w+:|recharts\d+-clip/g, '');
    expect(withoutIds(actual)).toBe(withoutIds(expected));
  });

  it('do not reserve space in the main chart when it has no axis with the same ID', () => {
    const { container } = render(<Chart preview={<YAxis yAxisId="preview" width={100} />} />);

    expect(container.querySelectorAll('.recharts-brush .recharts-cartesian-axis')).toHaveLength(0);
    const panorama = container.querySelector('.recharts-brush svg');
    assertNotNull(panorama);
    expect(panorama.getAttribute('x')).toBe('65');
  });

  it('keep the main axes when the panorama is removed', () => {
    const { container, rerender } = render(<Chart preview={axesWithConflictingProps} />);
    const countTicks = () => container.querySelectorAll('.recharts-cartesian-axis-tick').length;
    const ticksWithPanorama = countTicks();
    expect(ticksWithPanorama).toBeGreaterThan(0);

    rerender(
      <LineChart width={400} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Line dataKey="value" isAnimationActive={false} />
        <Brush height={40} />
      </LineChart>,
    );

    expect(countTicks()).toBe(ticksWithPanorama);
  });

  it('do not register any axis settings', () => {
    let axes: unknown;
    function SpyOnAxes() {
      axes = useAppSelector(state => [state.cartesianAxis, state.polarAxis]);
      return null;
    }
    render(
      <LineChart width={400} height={300} data={data}>
        <Brush height={40}>
          <LineChart>
            <XAxis />
            <YAxis />
            <ZAxis />
          </LineChart>
        </Brush>
        <Brush height={40}>
          <RadarChart>
            <PolarAngleAxis />
            <PolarRadiusAxis />
          </RadarChart>
        </Brush>
        <SpyOnAxes />
      </LineChart>,
    );

    expect(axes).toEqual([
      { xAxis: {}, yAxis: {}, zAxis: {}, tickAligners: [] },
      { angleAxis: {}, radiusAxis: {} },
    ]);
  });
});
