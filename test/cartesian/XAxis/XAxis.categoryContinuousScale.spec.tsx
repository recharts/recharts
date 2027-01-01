import React from 'react';
import { describe, it } from 'vitest';
import { render } from '@testing-library/react';
import { scaleLog } from 'victory-vendor/d3-scale';
import { Line, LineChart, Tooltip, XAxis, YAxis } from '../../../src';
import { expectXAxisTicks, expectYAxisTicks } from '../../helper/expectAxisTicks';
import { expectTooltipPayload, showTooltipOnCoordinate } from '../../component/Tooltip/tooltipTestHelpers';
import { lineChartMouseHoverTooltipSelector } from '../../component/Tooltip/tooltipMouseHoverSelectors';

/*
 * `type` is "category" by default on the XAxis, so these are the axes that people get
 * when they set `scale` and nothing else.
 */
describe('category axis with a continuous scale', () => {
  const data = [
    { x: 1, y: 4 },
    { x: 10, y: 3 },
    { x: 100, y: 1 },
    { x: 1000, y: 7 },
  ];

  it.each([
    { name: 'log', scale: 'log', expected: ['5', '168.33333333333337', '331.66666666666674', '495'] },
    { name: 'custom log', scale: scaleLog(), expected: ['5', '168.33333333333337', '331.66666666666674', '495'] },
    { name: 'time', scale: 'time', expected: ['5', '9.414414414414415', '53.55855855855856', '495'] },
  ] as const)('should keep all ticks inside of the chart with $name scale', ({ scale, expected }) => {
    const { container } = render(
      <LineChart width={500} height={300} data={data}>
        <XAxis dataKey="x" scale={scale} interval={0} />
        <Line dataKey="y" />
      </LineChart>,
    );

    expectXAxisTicks(
      container,
      data.map(({ x }, i) => ({ textContent: String(x), x: expected[i] ?? '', y: '273' })),
    );
  });

  it.each(['log', 'linear'] as const)(
    'should show the Tooltip of the category under the mouse with %s scale',
    scale => {
      const { container } = render(
        <LineChart width={500} height={300} data={data}>
          <XAxis dataKey="x" scale={scale} />
          <Line dataKey="y" />
          <Tooltip />
        </LineChart>,
      );

      showTooltipOnCoordinate(container, lineChartMouseHoverTooltipSelector, { clientX: 490, clientY: 100 });
      expectTooltipPayload(container, '1000', ['y : 7']);
    },
  );

  it('should keep all ticks inside of the chart on a vertical category axis', () => {
    const { container } = render(
      <LineChart layout="vertical" width={500} height={300} data={data}>
        <XAxis type="number" />
        <YAxis type="category" dataKey="x" scale="log" interval={0} />
        <Line dataKey="y" />
      </LineChart>,
    );

    expectYAxisTicks(container, [
      { textContent: '1', x: '57', y: '5' },
      { textContent: '10', x: '57', y: '91.66666666666667' },
      { textContent: '100', x: '57', y: '178.33333333333334' },
      { textContent: '1000', x: '57', y: '265' },
    ]);
  });
});
