import React from 'react';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Area, AreaChart, LabelList, Line, LineChart, Scatter, ScatterChart, XAxis, YAxis } from '../../src';

describe('labels of points with a missing value', () => {
  const data = [
    { name: 'a', value: 10, other: 5 },
    { name: 'b', value: null, other: 6 },
    { name: 'c', value: 12, other: 7 },
  ];

  const chartProps = { width: 300, height: 200, data };
  const axes = (
    <>
      <XAxis dataKey="name" hide />
      <YAxis hide />
    </>
  );

  const getLabels = (container: Element) =>
    Array.from(container.querySelectorAll('.recharts-label')).map(label => label.textContent);

  const chartsWithLabelList: ReadonlyArray<{ name: string; renderChart: (list: React.ReactElement) => Element }> = [
    {
      name: 'Line',
      renderChart: list =>
        render(
          <LineChart {...chartProps}>
            {axes}
            <Line dataKey="value" isAnimationActive={false}>
              {list}
            </Line>
          </LineChart>,
        ).container,
    },
    {
      name: 'Area',
      renderChart: list =>
        render(
          <AreaChart {...chartProps}>
            {axes}
            <Area dataKey="value" isAnimationActive={false}>
              {list}
            </Area>
          </AreaChart>,
        ).container,
    },
    {
      name: 'Scatter',
      renderChart: list =>
        render(
          <ScatterChart {...chartProps}>
            {axes}
            <Scatter dataKey="value" isAnimationActive={false}>
              {list}
            </Scatter>
          </ScatterChart>,
        ).container,
    },
  ];

  describe.each(chartsWithLabelList)('in $name', ({ renderChart }) => {
    it('should not render a label for the missing point', () => {
      const container = renderChart(<LabelList dataKey="name" />);
      expect(getLabels(container)).toEqual(['a', 'c']);
    });

    it('should keep the data index of the labels after the missing point', () => {
      const container = renderChart(
        <LabelList dataKey="name" content={props => <text className="custom-label" data-index={props.index} />} />,
      );
      const indexes = Array.from(container.querySelectorAll('.custom-label')).map(el => el.getAttribute('data-index'));
      expect(indexes).toEqual(['0', '2']);
    });
  });

  it('should not render a label for the missing point of a stacked Area', () => {
    const { container } = render(
      <AreaChart {...chartProps}>
        {axes}
        <Area dataKey="value" stackId="1" label isAnimationActive={false} />
        <Area dataKey="other" stackId="1" isAnimationActive={false} />
      </AreaChart>,
    );
    expect(getLabels(container)).toEqual(['10', '12']);
  });
});
