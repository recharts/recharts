import React from 'react';
import { describe, expect, test, it } from 'vitest';
import { scaleLog } from 'victory-vendor/d3-scale';
import { Bar, BarChart, Brush, ErrorBar, Line, LineChart, Scatter, ScatterChart, XAxis, YAxis } from '../../src';
import { expectXAxisTicks, expectYAxisTicks } from '../helper/expectAxisTicks';
import {
  getErrorDomainByDataKey,
  selectAxisDomainIncludingNiceTicks,
  selectNumericalDomain,
} from '../../src/state/selectors/axisSelectors';
import { expectBars, getAllBarPaths } from '../helper/expectBars';
import { expectScatterPoints } from '../helper/expectScatterPoints';
import { usePanoramaId } from '../../src/context/PanoramaContext';
import { createSelectorTestCase, rechartsTestRender } from '../helper/createSelectorTestCase';
import { expectLastCalledWith } from '../helper/expectLastCalledWith';
import { assertNotNull } from '../helper/assertNotNull';

type ExpectedErrorBarLine = {
  x1: string;
  x2: string;
  y1: string;
  y2: string;
};

const expectErrorBars = (container: HTMLElement, linesExpected: ReadonlyArray<ExpectedErrorBarLine>) => {
  const errorBarLines = container.querySelectorAll('.recharts-errorBar line');

  const linesActual = Array.from(errorBarLines).map(line => {
    return {
      x1: line.getAttribute('x1'),
      x2: line.getAttribute('x2'),
      y1: line.getAttribute('y1'),
      y2: line.getAttribute('y2'),
    };
  });

  expect(linesActual).toEqual(linesExpected);
};

function assertAnimationStyles(container: HTMLElement, animation: boolean, expectedStyles: { [key: string]: string }) {
  const errorBars = container.querySelectorAll('.recharts-errorBar');
  errorBars.forEach(bar => {
    const lineElements = bar.querySelectorAll('line');
    lineElements.forEach(line => {
      const style = line.getAttribute('style');
      Object.entries(expectedStyles).forEach(([key, value]) => {
        expect(style).toContain(`${key}: ${value}`);
      });
      if (animation === true) {
        expect(line.getAttribute('style')).toContain('transition');
      } else {
        expect(line.getAttribute('style')).not.toContain('transition');
      }
    });
  });
}

describe('<ErrorBar />', () => {
  const dataWithError = [
    { name: 'food', uv: 2000, pv: 2013, time: 1, uvError: [100, 50], pvError: [110, 20] },
    { name: 'cosmetic', uv: 3300, pv: 2000, time: 2, uvError: [120, 140], pvError: 50 },
    { name: 'storage', uv: 3200, pv: 1398, time: 3, uvError: [120, 80], pvError: [200, 100] },
    { name: 'digital', uv: 2800, pv: 2800, time: 4, uvError: [100, 200], pvError: 30 },
  ];

  const expectedErrorBars = [
    {
      x1: '61.25',
      x2: '71.25',
      y1: '215.97222222222223',
      y2: '215.97222222222223',
    },
    {
      x1: '66.25',
      x2: '66.25',
      y1: '236.38888888888889',
      y2: '215.97222222222223',
    },
    {
      x1: '61.25',
      x2: '71.25',
      y1: '236.38888888888889',
      y2: '236.38888888888889',
    },
    {
      x1: '183.75',
      x2: '193.75',
      y1: '26.777777777777754',
      y2: '26.777777777777754',
    },
    {
      x1: '188.75',
      x2: '188.75',
      y1: '62.16666666666668',
      y2: '26.777777777777754',
    },
    {
      x1: '183.75',
      x2: '193.75',
      y1: '62.16666666666668',
      y2: '62.16666666666668',
    },
    {
      x1: '306.25',
      x2: '316.25',
      y1: '48.555555555555564',
      y2: '48.555555555555564',
    },
    {
      x1: '311.25',
      x2: '311.25',
      y1: '75.77777777777779',
      y2: '48.555555555555564',
    },
    {
      x1: '306.25',
      x2: '316.25',
      y1: '75.77777777777779',
      y2: '75.77777777777779',
    },
    {
      x1: '428.75',
      x2: '438.75',
      y1: '86.66666666666666',
      y2: '86.66666666666666',
    },
    {
      x1: '433.75',
      x2: '433.75',
      y1: '127.5',
      y2: '86.66666666666666',
    },
    {
      x1: '428.75',
      x2: '438.75',
      y1: '127.5',
      y2: '127.5',
    },
  ];
  it('Renders Error Bars in Bar', () => {
    const renderTestCase = createSelectorTestCase(() => (
      <BarChart data={dataWithError} width={500} height={500}>
        <Bar isAnimationActive={false} dataKey="uv">
          <ErrorBar dataKey="uvError" />
        </Bar>
      </BarChart>
    ));

    const { container } = renderTestCase();

    expectErrorBars(container, expectedErrorBars);
  });

  it('Renders Multiple Error Bars in Bar', () => {
    const renderTestCase = createSelectorTestCase(() => (
      <BarChart data={dataWithError} width={500} height={500} layout="vertical">
        <Bar isAnimationActive={false} dataKey="uv">
          <ErrorBar dataKey="uvError" direction="x" />
          <ErrorBar dataKey="pvError" direction="x" />
        </Bar>
        {/* Axes are needed in order to actually render anything useful in a vertical chart */}
        <XAxis dataKey="uv" type="number" />
        <YAxis dataKey="name" type="category" />
      </BarChart>
    ));

    const { container } = renderTestCase();

    expectErrorBars(container, [
      {
        x1: '309.8611111111111',
        x2: '309.8611111111111',
        y1: '67.5',
        y2: '57.5',
      },
      {
        x1: '291.94444444444446',
        x2: '309.8611111111111',
        y1: '62.5',
        y2: '62.5',
      },
      {
        x1: '291.94444444444446',
        x2: '291.94444444444446',
        y1: '67.5',
        y2: '57.5',
      },
      {
        x1: '475.8888888888889',
        x2: '475.8888888888889',
        y1: '182.5',
        y2: '172.5',
      },
      {
        x1: '444.8333333333333',
        x2: '475.8888888888889',
        y1: '177.5',
        y2: '177.5',
      },
      {
        x1: '444.8333333333333',
        x2: '444.8333333333333',
        y1: '182.5',
        y2: '172.5',
      },
      {
        x1: '456.77777777777777',
        x2: '456.77777777777777',
        y1: '297.5',
        y2: '287.5',
      },
      {
        x1: '432.8888888888889',
        x2: '456.77777777777777',
        y1: '292.5',
        y2: '292.5',
      },
      {
        x1: '432.8888888888889',
        x2: '432.8888888888889',
        y1: '297.5',
        y2: '287.5',
      },
      {
        x1: '423.3333333333333',
        x2: '423.3333333333333',
        y1: '412.5',
        y2: '402.5',
      },
      {
        x1: '387.5',
        x2: '423.3333333333333',
        y1: '407.5',
        y2: '407.5',
      },
      {
        x1: '387.5',
        x2: '387.5',
        y1: '412.5',
        y2: '402.5',
      },
      {
        x1: '306.27777777777777',
        x2: '306.27777777777777',
        y1: '67.5',
        y2: '57.5',
      },
      {
        x1: '290.75',
        x2: '306.27777777777777',
        y1: '62.5',
        y2: '62.5',
      },
      {
        x1: '290.75',
        x2: '290.75',
        y1: '67.5',
        y2: '57.5',
      },
      {
        x1: '465.1388888888889',
        x2: '465.1388888888889',
        y1: '182.5',
        y2: '172.5',
      },
      {
        x1: '453.19444444444446',
        x2: '465.1388888888889',
        y1: '177.5',
        y2: '177.5',
      },
      {
        x1: '453.19444444444446',
        x2: '453.19444444444446',
        y1: '182.5',
        y2: '172.5',
      },
      {
        x1: '459.1666666666667',
        x2: '459.1666666666667',
        y1: '297.5',
        y2: '287.5',
      },
      {
        x1: '423.3333333333333',
        x2: '459.1666666666667',
        y1: '292.5',
        y2: '292.5',
      },
      {
        x1: '423.3333333333333',
        x2: '423.3333333333333',
        y1: '297.5',
        y2: '287.5',
      },
      {
        x1: '403.02777777777777',
        x2: '403.02777777777777',
        y1: '412.5',
        y2: '402.5',
      },
      {
        x1: '395.8611111111111',
        x2: '403.02777777777777',
        y1: '407.5',
        y2: '407.5',
      },
      {
        x1: '395.8611111111111',
        x2: '395.8611111111111',
        y1: '412.5',
        y2: '402.5',
      },
    ]);
  });

  it('Renders Error Bars in stacked Bar', () => {
    const renderTestCase = createSelectorTestCase(() => (
      <BarChart data={dataWithError} width={500} height={500}>
        <Bar isAnimationActive={false} dataKey="uv" stackId="1">
          <ErrorBar dataKey="uvError" />
        </Bar>
        <Bar isAnimationActive={false} dataKey="pv" stackId="1">
          <ErrorBar dataKey="uvError" />
        </Bar>
      </BarChart>
    ));

    const { container } = renderTestCase();

    expectErrorBars(container, [
      {
        x1: '61.25',
        x2: '71.25',
        y1: '327.5833333333333',
        y2: '327.5833333333333',
      },
      {
        x1: '66.25',
        x2: '66.25',
        y1: '339.8333333333333',
        y2: '327.5833333333333',
      },
      {
        x1: '61.25',
        x2: '71.25',
        y1: '339.8333333333333',
        y2: '339.8333333333333',
      },
      {
        x1: '183.75',
        x2: '193.75',
        y1: '214.06666666666666',
        y2: '214.06666666666666',
      },
      {
        x1: '188.75',
        x2: '188.75',
        y1: '235.29999999999998',
        y2: '214.06666666666666',
      },
      {
        x1: '183.75',
        x2: '193.75',
        y1: '235.29999999999998',
        y2: '235.29999999999998',
      },
      {
        x1: '306.25',
        x2: '316.25',
        y1: '227.13333333333333',
        y2: '227.13333333333333',
      },
      {
        x1: '311.25',
        x2: '311.25',
        y1: '243.46666666666667',
        y2: '227.13333333333333',
      },
      {
        x1: '306.25',
        x2: '316.25',
        y1: '243.46666666666667',
        y2: '243.46666666666667',
      },
      {
        x1: '428.75',
        x2: '438.75',
        y1: '250',
        y2: '250',
      },
      {
        x1: '433.75',
        x2: '433.75',
        y1: '274.5',
        y2: '250',
      },
      {
        x1: '428.75',
        x2: '438.75',
        y1: '274.5',
        y2: '274.5',
      },
      {
        x1: '61.25',
        x2: '71.25',
        y1: '163.1883333333333',
        y2: '163.1883333333333',
      },
      {
        x1: '66.25',
        x2: '66.25',
        y1: '175.43833333333333',
        y2: '163.1883333333333',
      },
      {
        x1: '61.25',
        x2: '71.25',
        y1: '175.43833333333333',
        y2: '175.43833333333333',
      },
      {
        x1: '183.75',
        x2: '193.75',
        y1: '50.733333333333356',
        y2: '50.733333333333356',
      },
      {
        x1: '188.75',
        x2: '188.75',
        y1: '71.96666666666668',
        y2: '50.733333333333356',
      },
      {
        x1: '183.75',
        x2: '193.75',
        y1: '71.96666666666668',
        y2: '71.96666666666668',
      },
      {
        x1: '306.25',
        x2: '316.25',
        y1: '112.96333333333335',
        y2: '112.96333333333335',
      },
      {
        x1: '311.25',
        x2: '311.25',
        y1: '129.29666666666668',
        y2: '112.96333333333335',
      },
      {
        x1: '306.25',
        x2: '316.25',
        y1: '129.29666666666668',
        y2: '129.29666666666668',
      },
      {
        x1: '428.75',
        x2: '438.75',
        y1: '21.33333333333333',
        y2: '21.33333333333333',
      },
      {
        x1: '433.75',
        x2: '433.75',
        y1: '45.83333333333336',
        y2: '21.33333333333333',
      },
      {
        x1: '428.75',
        x2: '438.75',
        y1: '45.83333333333336',
        y2: '45.83333333333336',
      },
    ]);
  });

  const lineData = [
    { name: 'Page A', uv: 1000, pv: 2400, amt: 2400, uvError: [75, 20], pvError: [90, 40] },
    { name: 'Page B', uv: 300, pv: 4567, amt: 2400, uvError: [90, 40], pvError: [75, 20] },
    { name: 'Page C', uv: 280, pv: 1398, amt: 2400, uvError: 40, pvError: 20 },
    { name: 'Page D', uv: 200, pv: 9800, amt: 2400, uvError: 20, pvError: 28 },
    { name: 'Page I', uv: 189, pv: 4800, amt: 2400, uvError: 28, pvError: 40 },
  ];

  it('Renders Error Bars in Line', () => {
    const renderTestCase = createSelectorTestCase(() => (
      <LineChart data={lineData} width={500} height={500}>
        <Line isAnimationActive={false} dataKey="uv">
          <ErrorBar dataKey="uvError" />
        </Line>
      </LineChart>
    ));

    const { container } = renderTestCase();

    expectErrorBars(container, [
      {
        x1: '0',
        x2: '10',
        y1: '78.50000000000001',
        y2: '78.50000000000001',
      },
      {
        x1: '5',
        x2: '5',
        y1: '117.29166666666666',
        y2: '78.50000000000001',
      },
      {
        x1: '0',
        x2: '10',
        y1: '117.29166666666666',
        y2: '117.29166666666666',
      },
      {
        x1: '122.5',
        x2: '132.5',
        y1: '356.1666666666667',
        y2: '356.1666666666667',
      },
      {
        x1: '127.5',
        x2: '127.5',
        y1: '409.25',
        y2: '356.1666666666667',
      },
      {
        x1: '122.5',
        x2: '132.5',
        y1: '409.25',
        y2: '409.25',
      },
      {
        x1: '245',
        x2: '255',
        y1: '364.33333333333337',
        y2: '364.33333333333337',
      },
      {
        x1: '250',
        x2: '250',
        y1: '397',
        y2: '364.33333333333337',
      },
      {
        x1: '245',
        x2: '255',
        y1: '397',
        y2: '397',
      },
      {
        x1: '367.5',
        x2: '377.5',
        y1: '405.1666666666667',
        y2: '405.1666666666667',
      },
      {
        x1: '372.5',
        x2: '372.5',
        y1: '421.5',
        y2: '405.1666666666667',
      },
      {
        x1: '367.5',
        x2: '377.5',
        y1: '421.5',
        y2: '421.5',
      },
      {
        x1: '490',
        x2: '500',
        y1: '406.3916666666666',
        y2: '406.3916666666666',
      },
      {
        x1: '495',
        x2: '495',
        y1: '429.2583333333333',
        y2: '406.3916666666666',
      },
      {
        x1: '490',
        x2: '500',
        y1: '429.2583333333333',
        y2: '429.2583333333333',
      },
    ]);
  });

  it('Renders Multiple Error Bars in Line', () => {
    const renderTestCase = createSelectorTestCase(() => (
      <LineChart data={lineData} width={500} height={500}>
        <Line isAnimationActive={false} dataKey="uv">
          <ErrorBar dataKey="uvError" />
          <ErrorBar dataKey="pvError" />
        </Line>
      </LineChart>
    ));

    const { container } = renderTestCase();

    expectErrorBars(container, [
      {
        x1: '0',
        x2: '10',
        y1: '78.50000000000001',
        y2: '78.50000000000001',
      },
      {
        x1: '5',
        x2: '5',
        y1: '117.29166666666666',
        y2: '78.50000000000001',
      },
      {
        x1: '0',
        x2: '10',
        y1: '117.29166666666666',
        y2: '117.29166666666666',
      },
      {
        x1: '122.5',
        x2: '132.5',
        y1: '356.1666666666667',
        y2: '356.1666666666667',
      },
      {
        x1: '127.5',
        x2: '127.5',
        y1: '409.25',
        y2: '356.1666666666667',
      },
      {
        x1: '122.5',
        x2: '132.5',
        y1: '409.25',
        y2: '409.25',
      },
      {
        x1: '245',
        x2: '255',
        y1: '364.33333333333337',
        y2: '364.33333333333337',
      },
      {
        x1: '250',
        x2: '250',
        y1: '397',
        y2: '364.33333333333337',
      },
      {
        x1: '245',
        x2: '255',
        y1: '397',
        y2: '397',
      },
      {
        x1: '367.5',
        x2: '377.5',
        y1: '405.1666666666667',
        y2: '405.1666666666667',
      },
      {
        x1: '372.5',
        x2: '372.5',
        y1: '421.5',
        y2: '405.1666666666667',
      },
      {
        x1: '367.5',
        x2: '377.5',
        y1: '421.5',
        y2: '421.5',
      },
      {
        x1: '490',
        x2: '500',
        y1: '406.3916666666666',
        y2: '406.3916666666666',
      },
      {
        x1: '495',
        x2: '495',
        y1: '429.2583333333333',
        y2: '406.3916666666666',
      },
      {
        x1: '490',
        x2: '500',
        y1: '429.2583333333333',
        y2: '429.2583333333333',
      },
      {
        x1: '0',
        x2: '10',
        y1: '70.33333333333331',
        y2: '70.33333333333331',
      },
      {
        x1: '5',
        x2: '5',
        y1: '123.41666666666669',
        y2: '70.33333333333331',
      },
      {
        x1: '0',
        x2: '10',
        y1: '123.41666666666669',
        y2: '123.41666666666669',
      },
      {
        x1: '122.5',
        x2: '132.5',
        y1: '364.33333333333337',
        y2: '364.33333333333337',
      },
      {
        x1: '127.5',
        x2: '127.5',
        y1: '403.125',
        y2: '364.33333333333337',
      },
      {
        x1: '122.5',
        x2: '132.5',
        y1: '403.125',
        y2: '403.125',
      },
      {
        x1: '245',
        x2: '255',
        y1: '372.5',
        y2: '372.5',
      },
      {
        x1: '250',
        x2: '250',
        y1: '388.8333333333333',
        y2: '372.5',
      },
      {
        x1: '245',
        x2: '255',
        y1: '388.8333333333333',
        y2: '388.8333333333333',
      },
      {
        x1: '367.5',
        x2: '377.5',
        y1: '401.90000000000003',
        y2: '401.90000000000003',
      },
      {
        x1: '372.5',
        x2: '372.5',
        y1: '424.76666666666665',
        y2: '401.90000000000003',
      },
      {
        x1: '367.5',
        x2: '377.5',
        y1: '424.76666666666665',
        y2: '424.76666666666665',
      },
      {
        x1: '490',
        x2: '500',
        y1: '401.4916666666667',
        y2: '401.4916666666667',
      },
      {
        x1: '495',
        x2: '495',
        y1: '434.15833333333336',
        y2: '401.4916666666667',
      },
      {
        x1: '490',
        x2: '500',
        y1: '434.15833333333336',
        y2: '434.15833333333336',
      },
    ]);
  });

  it('Renders Error Bars with animation', async () => {
    const renderTestCase = createSelectorTestCase(() => (
      <BarChart data={dataWithError} width={500} height={500}>
        <Bar isAnimationActive={false} dataKey="uv">
          <ErrorBar isAnimationActive dataKey="uvError" />
        </Bar>
      </BarChart>
    ));

    const { container, animationManager } = renderTestCase();

    await animationManager.completeAnimation();

    expectErrorBars(container, expectedErrorBars);
    assertAnimationStyles(container, true, {
      transition: 'transform 400ms ease-in-out',
      transform: 'scaleY(1)',
    });
  });

  it('Renders Error Bars without animation', () => {
    const renderTestCase = createSelectorTestCase(() => (
      <BarChart data={dataWithError} width={500} height={500}>
        <Bar isAnimationActive={false} dataKey="uv">
          <ErrorBar isAnimationActive={false} dataKey="uvError" />
        </Bar>
      </BarChart>
    ));

    const { container } = renderTestCase();

    expectErrorBars(container, expectedErrorBars);
    assertAnimationStyles(container, false, {
      transform: 'scaleY(1)',
    });
  });

  it('Renders Error Bars with animation delay', async () => {
    const renderTestCase = createSelectorTestCase(() => (
      <BarChart data={dataWithError} width={500} height={500}>
        <Bar isAnimationActive={false} dataKey="uv">
          <ErrorBar isAnimationActive begin={200} dataKey="uvError" />
        </Bar>
      </BarChart>
    ));

    const { container, animationManager } = renderTestCase();

    await animationManager.completeAnimation();

    expectErrorBars(container, expectedErrorBars);
    assertAnimationStyles(container, true, {
      transition: 'transform 400ms ease-in-out',
      transform: 'scaleY(1)',
    });

    const errorBars = container.querySelectorAll('.recharts-errorBar');
    errorBars.forEach(bar => {
      expect(bar.getAttribute('begin')).toBe('200');
    });
  });

  it('Renders Error Bars with animation duration', async () => {
    const renderTestCase = createSelectorTestCase(() => (
      <BarChart data={dataWithError} width={500} height={500}>
        <Bar isAnimationActive={false} dataKey="uv">
          <ErrorBar isAnimationActive animationDuration={400} dataKey="uvError" />
        </Bar>
      </BarChart>
    ));

    const { container, animationManager } = renderTestCase();

    await animationManager.completeAnimation();

    expectErrorBars(container, expectedErrorBars);
    assertAnimationStyles(container, true, {
      transition: 'transform 400ms ease-in-out',
      transform: 'scaleY(1)',
    });
  });

  it('Renders Error Bars with animation easing', async () => {
    const renderTestCase = createSelectorTestCase(() => (
      <BarChart data={dataWithError} width={500} height={500}>
        <Bar isAnimationActive={false} dataKey="uv">
          <ErrorBar isAnimationActive animationEasing="linear" dataKey="uvError" />
        </Bar>
      </BarChart>
    ));

    const { container, animationManager } = renderTestCase();

    await animationManager.completeAnimation();

    expectErrorBars(container, expectedErrorBars);
    assertAnimationStyles(container, true, {
      transition: 'transform 400ms linear',
      transform: 'scaleY(1)',
    });
  });

  it('renders two ErrorBars in ScatterChart, one for XAxis another for YAxis', () => {
    const renderTestCase = createSelectorTestCase(() => (
      <ScatterChart width={500} height={500}>
        <Scatter isAnimationActive={false} data={dataWithError} dataKey="uv">
          <ErrorBar dataKey="uvError" direction="y" />
          <ErrorBar dataKey="pvError" direction="x" />
        </Scatter>
        <XAxis type="number" />
      </ScatterChart>
    ));

    const { container } = renderTestCase();
    expect(container.querySelectorAll('.recharts-errorBars')).toHaveLength(2);

    expectScatterPoints(container, [
      {
        cx: '326671.6666666667',
        cy: '209.44444444444443',
        d: 'M4.514,0A4.514,4.514,0,1,1,-4.514,0A4.514,4.514,0,1,1,4.514,0',
        height: '9.0270333367641',
        transform: 'translate(326671.6666666667, 209.44444444444443)',
        width: '9.0270333367641',
      },
      {
        cx: '539005',
        cy: '43.33333333333335',
        d: 'M4.514,0A4.514,4.514,0,1,1,-4.514,0A4.514,4.514,0,1,1,4.514,0',
        height: '9.0270333367641',
        transform: 'translate(539005, 43.33333333333335)',
        width: '9.0270333367641',
      },
      {
        cx: '522671.6666666667',
        cy: '56.111111111111136',
        d: 'M4.514,0A4.514,4.514,0,1,1,-4.514,0A4.514,4.514,0,1,1,4.514,0',
        height: '9.0270333367641',
        transform: 'translate(522671.6666666667, 56.111111111111136)',
        width: '9.0270333367641',
      },
      {
        cx: '457338.3333333333',
        cy: '107.22222222222221',
        d: 'M4.514,0A4.514,4.514,0,1,1,-4.514,0A4.514,4.514,0,1,1,4.514,0',
        height: '9.0270333367641',
        transform: 'translate(457338.3333333333, 107.22222222222221)',
        width: '9.0270333367641',
      },
    ]);

    expectErrorBars(container, [
      {
        x1: '326666.6666666667',
        x2: '326676.6666666667',
        y1: '203.05555555555557',
        y2: '203.05555555555557',
      },
      {
        x1: '326671.6666666667',
        x2: '326671.6666666667',
        y1: '222.2222222222222',
        y2: '203.05555555555557',
      },
      {
        x1: '326666.6666666667',
        x2: '326676.6666666667',
        y1: '222.2222222222222',
        y2: '222.2222222222222',
      },
      {
        x1: '539000',
        x2: '539010',
        y1: '25.444444444444425',
        y2: '25.444444444444425',
      },
      {
        x1: '539005',
        x2: '539005',
        y1: '58.66666666666668',
        y2: '25.444444444444425',
      },
      {
        x1: '539000',
        x2: '539010',
        y1: '58.66666666666668',
        y2: '58.66666666666668',
      },
      {
        x1: '522666.6666666667',
        x2: '522676.6666666667',
        y1: '45.8888888888889',
        y2: '45.8888888888889',
      },
      {
        x1: '522671.6666666667',
        x2: '522671.6666666667',
        y1: '71.44444444444446',
        y2: '45.8888888888889',
      },
      {
        x1: '522666.6666666667',
        x2: '522676.6666666667',
        y1: '71.44444444444446',
        y2: '71.44444444444446',
      },
      {
        x1: '457333.3333333333',
        x2: '457343.3333333333',
        y1: '81.66666666666666',
        y2: '81.66666666666666',
      },
      {
        x1: '457338.3333333333',
        x2: '457338.3333333333',
        y1: '120',
        y2: '81.66666666666666',
      },
      {
        x1: '457333.3333333333',
        x2: '457343.3333333333',
        y1: '120',
        y2: '120',
      },
      {
        x1: '329938.3333333333',
        x2: '329938.3333333333',
        y1: '214.44444444444443',
        y2: '204.44444444444443',
      },
      {
        x1: '308705',
        x2: '329938.3333333333',
        y1: '209.44444444444443',
        y2: '209.44444444444443',
      },
      {
        x1: '308705',
        x2: '308705',
        y1: '214.44444444444443',
        y2: '204.44444444444443',
      },
      {
        x1: '547171.6666666666',
        x2: '547171.6666666666',
        y1: '48.33333333333335',
        y2: '38.33333333333335',
      },
      {
        x1: '530838.3333333334',
        x2: '547171.6666666666',
        y1: '43.33333333333335',
        y2: '43.33333333333335',
      },
      {
        x1: '530838.3333333334',
        x2: '530838.3333333334',
        y1: '48.33333333333335',
        y2: '38.33333333333335',
      },
      {
        x1: '539005',
        x2: '539005',
        y1: '61.111111111111136',
        y2: '51.111111111111136',
      },
      {
        x1: '490005',
        x2: '539005',
        y1: '56.111111111111136',
        y2: '56.111111111111136',
      },
      {
        x1: '490005',
        x2: '490005',
        y1: '61.111111111111136',
        y2: '51.111111111111136',
      },
      {
        x1: '462238.3333333333',
        x2: '462238.3333333333',
        y1: '112.22222222222221',
        y2: '102.22222222222221',
      },
      {
        x1: '452438.3333333333',
        x2: '462238.3333333333',
        y1: '107.22222222222221',
        y2: '107.22222222222221',
      },
      {
        x1: '452438.3333333333',
        x2: '452438.3333333333',
        y1: '112.22222222222221',
        y2: '102.22222222222221',
      },
    ]);
  });

  it('renders two ErrorBars in vertical ScatterChart, one for XAxis another for YAxis', () => {
    const renderTestCase = createSelectorTestCase(() => (
      <ScatterChart width={500} height={500} layout="vertical">
        <Scatter isAnimationActive={false} data={dataWithError} dataKey="uv">
          <ErrorBar dataKey="uvError" direction="y" />
          <ErrorBar dataKey="pvError" direction="x" />
        </Scatter>
        <XAxis type="number" />
      </ScatterChart>
    ));

    const { container } = renderTestCase();

    expect(container.querySelectorAll('.recharts-errorBars')).toHaveLength(2);

    const errorBars = container.querySelectorAll('.recharts-errorBar');
    errorBars.forEach(bar => {
      expect(bar.tagName).toEqual('g');
      expect(bar.getAttributeNames()).toEqual(['class', 'stroke', 'stroke-width', 'offset']);
      expect(bar.childElementCount).toEqual(3);
    });

    expectScatterPoints(container, [
      {
        cx: '293.2352941176471',
        cy: '306671.6666666667',
        d: 'M4.514,0A4.514,4.514,0,1,1,-4.514,0A4.514,4.514,0,1,1,4.514,0',
        height: '9.0270333367641',
        transform: 'translate(293.2352941176471, 306671.6666666667)',
        width: '9.0270333367641',
      },
      {
        cx: '480.5882352941176',
        cy: '506005',
        d: 'M4.514,0A4.514,4.514,0,1,1,-4.514,0A4.514,4.514,0,1,1,4.514,0',
        height: '9.0270333367641',
        transform: 'translate(480.5882352941176, 506005)',
        width: '9.0270333367641',
      },
      {
        cx: '466.1764705882353',
        cy: '490671.66666666674',
        d: 'M4.514,0A4.514,4.514,0,1,1,-4.514,0A4.514,4.514,0,1,1,4.514,0',
        height: '9.0270333367641',
        transform: 'translate(466.1764705882353, 490671.66666666674)',
        width: '9.0270333367641',
      },
      {
        cx: '408.52941176470586',
        cy: '429338.3333333333',
        d: 'M4.514,0A4.514,4.514,0,1,1,-4.514,0A4.514,4.514,0,1,1,4.514,0',
        height: '9.0270333367641',
        transform: 'translate(408.52941176470586, 429338.3333333333)',
        width: '9.0270333367641',
      },
    ]);

    expectErrorBars(container, [
      {
        x1: '288.2352941176471',
        x2: '298.2352941176471',
        y1: '314338.3333333333',
        y2: '314338.3333333333',
      },
      {
        x1: '293.2352941176471',
        x2: '293.2352941176471',
        y1: '291338.3333333333',
        y2: '314338.3333333333',
      },
      {
        x1: '288.2352941176471',
        x2: '298.2352941176471',
        y1: '291338.3333333333',
        y2: '291338.3333333333',
      },
      {
        x1: '475.5882352941176',
        x2: '485.5882352941176',
        y1: '527471.6666666666',
        y2: '527471.6666666666',
      },
      {
        x1: '480.5882352941176',
        x2: '480.5882352941176',
        y1: '487605',
        y2: '527471.6666666666',
      },
      {
        x1: '475.5882352941176',
        x2: '485.5882352941176',
        y1: '487605',
        y2: '487605',
      },
      {
        x1: '461.1764705882353',
        x2: '471.1764705882353',
        y1: '502938.33333333326',
        y2: '502938.33333333326',
      },
      {
        x1: '466.1764705882353',
        x2: '466.1764705882353',
        y1: '472271.66666666674',
        y2: '502938.33333333326',
      },
      {
        x1: '461.1764705882353',
        x2: '471.1764705882353',
        y1: '472271.66666666674',
        y2: '472271.66666666674',
      },
      {
        x1: '403.52941176470586',
        x2: '413.52941176470586',
        y1: '460005',
        y2: '460005',
      },
      {
        x1: '408.52941176470586',
        x2: '408.52941176470586',
        y1: '414005',
        y2: '460005',
      },
      {
        x1: '403.52941176470586',
        x2: '413.52941176470586',
        y1: '414005',
        y2: '414005',
      },
      {
        x1: '296.1176470588235',
        x2: '296.1176470588235',
        y1: '306676.6666666667',
        y2: '306666.6666666667',
      },
      {
        x1: '277.3823529411765',
        x2: '296.1176470588235',
        y1: '306671.6666666667',
        y2: '306671.6666666667',
      },
      {
        x1: '277.3823529411765',
        x2: '277.3823529411765',
        y1: '306676.6666666667',
        y2: '306666.6666666667',
      },
      {
        x1: '487.79411764705884',
        x2: '487.79411764705884',
        y1: '506010',
        y2: '506000',
      },
      {
        x1: '473.3823529411765',
        x2: '487.79411764705884',
        y1: '506005',
        y2: '506005',
      },
      {
        x1: '473.3823529411765',
        x2: '473.3823529411765',
        y1: '506010',
        y2: '506000',
      },
      {
        x1: '480.5882352941176',
        x2: '480.5882352941176',
        y1: '490676.66666666674',
        y2: '490666.66666666674',
      },
      {
        x1: '437.35294117647055',
        x2: '480.5882352941176',
        y1: '490671.66666666674',
        y2: '490671.66666666674',
      },
      {
        x1: '437.35294117647055',
        x2: '437.35294117647055',
        y1: '490676.66666666674',
        y2: '490666.66666666674',
      },
      {
        x1: '412.8529411764706',
        x2: '412.8529411764706',
        y1: '429343.3333333333',
        y2: '429333.3333333333',
      },
      {
        x1: '404.20588235294116',
        x2: '412.8529411764706',
        y1: '429338.3333333333',
        y2: '429338.3333333333',
      },
      {
        x1: '404.20588235294116',
        x2: '404.20588235294116',
        y1: '429343.3333333333',
        y2: '429333.3333333333',
      },
    ]);
  });

  it.each(['category', undefined] as const)(
    'does not render anything when direction=x and XAxis id type=%s',
    domainType => {
      const renderTestCase = createSelectorTestCase(() => (
        <BarChart data={dataWithError} width={500} height={500}>
          <XAxis dataKey="name" type={domainType} />
          <Bar isAnimationActive={false} dataKey="uv">
            <ErrorBar isAnimationActive animationEasing="linear" dataKey="uvError" direction="x" />
          </Bar>
        </BarChart>
      ));

      const { container } = renderTestCase();
      expectErrorBars(container, []);
    },
  );

  describe('ErrorBar and axis domain interaction', () => {
    describe('extending domain when data is declared on chart container', () => {
      // First render is without ErrorBar, then we add ErrorBar in the rerender to test if the axis domain is extended to include error bars.
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <BarChart data={dataWithError} width={500} height={500}>
          <YAxis dataKey="uv" />
          <Bar isAnimationActive={false} dataKey="uv" />
          {children}
        </BarChart>
      ));

      const secondRender = ({ children }: { children: React.ReactNode }) => (
        <BarChart data={dataWithError} width={500} height={500}>
          <YAxis dataKey="uv" />
          <Bar isAnimationActive={false} dataKey="uv">
            <ErrorBar dataKey="uvError" />
          </Bar>
          {children}
        </BarChart>
      );

      test('selectAxisDomainIncludingNiceTicks', () => {
        const { spy, rerender } = renderTestCase(state =>
          selectAxisDomainIncludingNiceTicks(state, 'yAxis', 0, usePanoramaId()),
        );
        expect(spy).toHaveBeenCalledWith([0, 3400]);
        expect(spy).toHaveBeenCalledTimes(3);

        rerender(secondRender);
        expect(spy).toHaveBeenLastCalledWith([0, 3600]);
        expect(spy).toHaveBeenCalledTimes(7);
      });

      test('YAxis ticks', () => {
        const { container, rerender } = renderTestCase();
        expectYAxisTicks(container, [
          {
            textContent: '0',
            x: '57',
            y: '495',
          },
          {
            textContent: '850',
            x: '57',
            y: '372.5',
          },
          {
            textContent: '1700',
            x: '57',
            y: '250',
          },
          {
            textContent: '2550',
            x: '57',
            y: '127.5',
          },
          {
            textContent: '3400',
            x: '57',
            y: '5',
          },
        ]);

        rerender(secondRender);

        // these ticks are in the same position but going higher because the ErrorBar pushed YAxis domain
        expectYAxisTicks(container, [
          {
            textContent: '0',
            x: '57',
            y: '495',
          },
          {
            textContent: '900',
            x: '57',
            y: '372.5',
          },
          {
            textContent: '1800',
            x: '57',
            y: '250',
          },
          {
            textContent: '2700',
            x: '57',
            y: '127.5',
          },
          {
            textContent: '3600',
            x: '57',
            y: '5',
          },
        ]);
      });

      it('should render ErrorBars', () => {
        const { container, rerender } = renderTestCase();
        expectErrorBars(container, []);
        rerender(secondRender);
        expectErrorBars(container, [
          {
            x1: '113.75',
            x2: '123.75',
            y1: '215.97222222222223',
            y2: '215.97222222222223',
          },
          {
            x1: '118.75',
            x2: '118.75',
            y1: '236.38888888888889',
            y2: '215.97222222222223',
          },
          {
            x1: '113.75',
            x2: '123.75',
            y1: '236.38888888888889',
            y2: '236.38888888888889',
          },
          {
            x1: '221.25',
            x2: '231.25',
            y1: '26.777777777777754',
            y2: '26.777777777777754',
          },
          {
            x1: '226.25',
            x2: '226.25',
            y1: '62.16666666666668',
            y2: '26.777777777777754',
          },
          {
            x1: '221.25',
            x2: '231.25',
            y1: '62.16666666666668',
            y2: '62.16666666666668',
          },
          {
            x1: '328.75',
            x2: '338.75',
            y1: '48.555555555555564',
            y2: '48.555555555555564',
          },
          {
            x1: '333.75',
            x2: '333.75',
            y1: '75.77777777777779',
            y2: '48.555555555555564',
          },
          {
            x1: '328.75',
            x2: '338.75',
            y1: '75.77777777777779',
            y2: '75.77777777777779',
          },
          {
            x1: '436.25',
            x2: '446.25',
            y1: '86.66666666666666',
            y2: '86.66666666666666',
          },
          {
            x1: '441.25',
            x2: '441.25',
            y1: '127.5',
            y2: '86.66666666666666',
          },
          {
            x1: '436.25',
            x2: '446.25',
            y1: '127.5',
            y2: '127.5',
          },
        ]);
      });
    });

    describe('extending YAxis domain when data is defined on the graphical item', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <LineChart width={500} height={500}>
          <YAxis dataKey="uv" />
          <Line isAnimationActive={false} dataKey="uv" data={dataWithError} />
          {children}
        </LineChart>
      ));

      const secondRender = ({ children }: { children: React.ReactNode }) => (
        <LineChart width={500} height={500}>
          <YAxis dataKey="uv" />
          <Line isAnimationActive={false} dataKey="uv" data={dataWithError}>
            <ErrorBar dataKey="uvError" />
          </Line>
          {children}
        </LineChart>
      );

      test('selectAxisDomainIncludingNiceTicks', () => {
        const { spy, rerender } = renderTestCase(state =>
          selectAxisDomainIncludingNiceTicks(state, 'yAxis', 0, usePanoramaId()),
        );
        expect(spy).toHaveBeenCalledWith([0, 3400]);
        expect(spy).toHaveBeenCalledTimes(3);

        rerender(secondRender);

        expect(spy).toHaveBeenLastCalledWith([0, 3600]);
        expect(spy).toHaveBeenCalledTimes(7);
      });

      test('YAxis ticks', () => {
        const { container, rerender } = renderTestCase();

        expectYAxisTicks(container, [
          {
            textContent: '0',
            x: '57',
            y: '495',
          },
          {
            textContent: '850',
            x: '57',
            y: '372.5',
          },
          {
            textContent: '1700',
            x: '57',
            y: '250',
          },
          {
            textContent: '2550',
            x: '57',
            y: '127.5',
          },
          {
            textContent: '3400',
            x: '57',
            y: '5',
          },
        ]);

        rerender(secondRender);

        expectYAxisTicks(container, [
          {
            textContent: '0',
            x: '57',
            y: '495',
          },
          {
            textContent: '900',
            x: '57',
            y: '372.5',
          },
          {
            textContent: '1800',
            x: '57',
            y: '250',
          },
          {
            textContent: '2700',
            x: '57',
            y: '127.5',
          },
          {
            textContent: '3600',
            x: '57',
            y: '5',
          },
        ]);
      });

      test('should render ErrorBars', () => {
        const { container, rerender } = renderTestCase();

        expectErrorBars(container, []);

        rerender(secondRender);

        expectErrorBars(container, [
          {
            x1: '60',
            x2: '70',
            y1: '215.97222222222223',
            y2: '215.97222222222223',
          },
          {
            x1: '65',
            x2: '65',
            y1: '236.38888888888889',
            y2: '215.97222222222223',
          },
          {
            x1: '60',
            x2: '70',
            y1: '236.38888888888889',
            y2: '236.38888888888889',
          },
          {
            x1: '203.33333333333334',
            x2: '213.33333333333334',
            y1: '26.777777777777754',
            y2: '26.777777777777754',
          },
          {
            x1: '208.33333333333334',
            x2: '208.33333333333334',
            y1: '62.16666666666668',
            y2: '26.777777777777754',
          },
          {
            x1: '203.33333333333334',
            x2: '213.33333333333334',
            y1: '62.16666666666668',
            y2: '62.16666666666668',
          },
          {
            x1: '346.6666666666667',
            x2: '356.6666666666667',
            y1: '48.555555555555564',
            y2: '48.555555555555564',
          },
          {
            x1: '351.6666666666667',
            x2: '351.6666666666667',
            y1: '75.77777777777779',
            y2: '48.555555555555564',
          },
          {
            x1: '346.6666666666667',
            x2: '356.6666666666667',
            y1: '75.77777777777779',
            y2: '75.77777777777779',
          },
          {
            x1: '490',
            x2: '500',
            y1: '86.66666666666666',
            y2: '86.66666666666666',
          },
          {
            x1: '495',
            x2: '495',
            y1: '127.5',
            y2: '86.66666666666666',
          },
          {
            x1: '490',
            x2: '500',
            y1: '127.5',
            y2: '127.5',
          },
        ]);
      });
    });

    describe('extending YAxis domain for ranged Bar values', () => {
      type BoxPlotDatum = {
        category: string;
        min: number;
        q1: number;
        q3: number;
        max: number;
      };

      const boxPlotData: ReadonlyArray<BoxPlotDatum> = [
        { category: 'A', min: 16, q1: 20, q3: 29, max: 35 },
        { category: 'B', min: 12, q1: 15, q3: 21, max: 27 },
        { category: 'C', min: 22, q1: 26, q3: 34, max: 39 },
        { category: 'D', min: 9, q1: 13, q3: 20, max: 26 },
      ];

      const boxDataKey = (entry: BoxPlotDatum): [number, number] => [entry.q1, entry.q3];
      const whiskerDataKey = (entry: BoxPlotDatum): [number, number] => [entry.q3 - entry.min, entry.max - entry.q3];

      const renderTestCase = createSelectorTestCase(({ children }) => (
        <BarChart data={boxPlotData} width={500} height={500}>
          <YAxis />
          <Bar isAnimationActive={false} dataKey={boxDataKey} />
          {children}
        </BarChart>
      ));

      const secondRender = ({ children }: { children: React.ReactNode }) => (
        <BarChart data={boxPlotData} width={500} height={500}>
          <YAxis />
          <Bar isAnimationActive={false} dataKey={boxDataKey}>
            <ErrorBar dataKey={whiskerDataKey} />
          </Bar>
          {children}
        </BarChart>
      );

      test('getErrorDomainByDataKey should support ranged bar values', () => {
        const errorDomain = getErrorDomainByDataKey(boxPlotData[0], boxDataKey(boxPlotData[0]), [
          { direction: 'y', dataKey: whiskerDataKey },
        ]);
        expect(errorDomain).toEqual([16, 35]);
      });

      test('selectNumericalDomain should include error bars for ranged bars', () => {
        const { spy, rerender } = renderTestCase(state => selectNumericalDomain(state, 'yAxis', 0, false));

        expectLastCalledWith(spy, [0, 34]);

        rerender(secondRender);

        expectLastCalledWith(spy, [0, 39]);
      });
    });

    describe('extending YAxis domain when Scatter has its own data (boxplot example)', () => {
      type BoxPlotDatum = {
        category: string;
        min: number;
        q1: number;
        q3: number;
        max: number;
      };

      const boxPlotData: ReadonlyArray<BoxPlotDatum> = [
        { category: 'A', min: 16, q1: 20, q3: 29, max: 35 },
        { category: 'B', min: 12, q1: 15, q3: 21, max: 27 },
        { category: 'C', min: 22, q1: 26, q3: 34, max: 39 },
        { category: 'D', min: 9, q1: 13, q3: 20, max: 26 },
      ];

      type OutlierDatum = {
        category: string;
        value: number;
      };

      // All outlier values are within the box plot + ErrorBar range (max=39),
      // so the YAxis domain should remain [0, 39] driven by the Bar+ErrorBar.
      // The bug: when Scatter has its own data, selectDisplayedData returns ONLY the
      // Scatter outliers, ignoring Bar chart data entirely. The domain then becomes
      // [0, 25] (max of outliers) instead of the correct [0, 39].
      const outliers: ReadonlyArray<OutlierDatum> = [
        { category: 'A', value: 10 },
        { category: 'B', value: 5 },
        { category: 'D', value: 25 },
      ];

      const boxDataKey = (entry: BoxPlotDatum): [number, number] => [entry.q1, entry.q3];
      const whiskerDataKey = (entry: BoxPlotDatum): [number, number] => [entry.q3 - entry.min, entry.max - entry.q3];

      const renderWithScatter = createSelectorTestCase(({ children }) => (
        <BarChart data={boxPlotData} width={500} height={500}>
          <YAxis />
          <Bar isAnimationActive={false} dataKey={boxDataKey}>
            <ErrorBar dataKey={whiskerDataKey} />
          </Bar>
          <Scatter data={outliers} dataKey="value" />
          {children}
        </BarChart>
      ));

      test('selectNumericalDomain should cover Bar+ErrorBar range even when Scatter has its own data', () => {
        const { spy } = renderWithScatter(state => selectNumericalDomain(state, 'yAxis', 0, false));

        // Bar q1/q3 range + ErrorBar extending to min/max: C.max=39 is the highest value.
        // Scatter outliers are all within that range (max=25 < 39).
        // Therefore the domain should be [0, 39], not [0, 25].
        expectLastCalledWith(spy, [0, 39]);
      });
    });

    describe('extending XAxis domain', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <BarChart data={dataWithError} width={500} height={500} layout="vertical">
          <XAxis dataKey="uv" type="number" />
          <Bar isAnimationActive={false} dataKey="uv" />
          <YAxis type="category" />
          {children}
        </BarChart>
      ));

      const secondRender = ({ children }: { children: React.ReactNode }) => (
        <BarChart data={dataWithError} width={500} height={500} layout="vertical">
          <XAxis dataKey="uv" type="number" />
          <Bar isAnimationActive={false} dataKey="uv">
            <ErrorBar isAnimationActive animationEasing="linear" dataKey="uvError" />
          </Bar>
          <YAxis type="category" />
          {children}
        </BarChart>
      );

      test('selectAxisDomainIncludingNiceTicks', () => {
        const { spy, rerender } = renderTestCase(state =>
          selectAxisDomainIncludingNiceTicks(state, 'xAxis', 0, usePanoramaId()),
        );
        expect(spy).toHaveBeenCalledWith([0, 3400]);
        expect(spy).toHaveBeenCalledTimes(3);

        rerender(secondRender);

        expect(spy).toHaveBeenLastCalledWith([0, 3600]);
        expect(spy).toHaveBeenCalledTimes(7);
      });

      test('XAxis ticks', () => {
        const { container, rerender } = renderTestCase();

        expectXAxisTicks(container, [
          {
            textContent: '0',
            x: '65',
            y: '473',
          },
          {
            textContent: '850',
            x: '172.5',
            y: '473',
          },
          {
            textContent: '1700',
            x: '280',
            y: '473',
          },
          {
            textContent: '2550',
            x: '387.5',
            y: '473',
          },
          {
            textContent: '3400',
            x: '495',
            y: '473',
          },
        ]);

        rerender(secondRender);

        expectXAxisTicks(container, [
          {
            textContent: '0',
            x: '65',
            y: '473',
          },
          {
            textContent: '900',
            x: '172.5',
            y: '473',
          },
          {
            textContent: '1800',
            x: '280',
            y: '473',
          },
          {
            textContent: '2700',
            x: '387.5',
            y: '473',
          },
          {
            textContent: '3600',
            x: '495',
            y: '473',
          },
        ]);
      });

      test('should render bars', () => {
        const { container, rerender } = renderTestCase();

        expectBars(container, [
          {
            d: 'M 65,16.5 h 252.9412 v 92 h -252.9412 Z',
            height: '92',
            radius: '0',
            width: '252.9412',
            x: '65',
            y: '16.5',
          },
          {
            d: 'M 65,131.5 h 417.3529 v 92 h -417.3529 Z',
            height: '92',
            radius: '0',
            width: '417.3529',
            x: '65',
            y: '131.5',
          },
          {
            d: 'M 65,246.5 h 404.7059 v 92 h -404.7059 Z',
            height: '92',
            radius: '0',
            width: '404.7059',
            x: '65',
            y: '246.5',
          },
          {
            d: 'M 65,361.5 h 354.1176 v 92 h -354.1176 Z',
            height: '92',
            radius: '0',
            width: '354.1176',
            x: '65',
            y: '361.5',
          },
        ]);

        rerender(secondRender);

        expectBars(container, [
          {
            d: 'M 65,16.5 h 238.8889 v 92 h -238.8889 Z',
            height: '92',
            radius: '0',
            width: '238.8889',
            x: '65',
            y: '16.5',
          },
          {
            d: 'M 65,131.5 h 394.1667 v 92 h -394.1667 Z',
            height: '92',
            radius: '0',
            width: '394.1667',
            x: '65',
            y: '131.5',
          },
          {
            d: 'M 65,246.5 h 382.2222 v 92 h -382.2222 Z',
            height: '92',
            radius: '0',
            width: '382.2222',
            x: '65',
            y: '246.5',
          },
          {
            d: 'M 65,361.5 h 334.4444 v 92 h -334.4444 Z',
            height: '92',
            radius: '0',
            width: '334.4444',
            x: '65',
            y: '361.5',
          },
        ]);
      });

      test('should render ErrorBars', () => {
        const { container, rerender } = renderTestCase();

        expectErrorBars(container, []);

        rerender(secondRender);

        expectErrorBars(container, [
          {
            x1: '309.8611111111111',
            x2: '309.8611111111111',
            y1: '67.5',
            y2: '57.5',
          },
          {
            x1: '291.94444444444446',
            x2: '309.8611111111111',
            y1: '62.5',
            y2: '62.5',
          },
          {
            x1: '291.94444444444446',
            x2: '291.94444444444446',
            y1: '67.5',
            y2: '57.5',
          },
          {
            x1: '475.8888888888889',
            x2: '475.8888888888889',
            y1: '182.5',
            y2: '172.5',
          },
          {
            x1: '444.8333333333333',
            x2: '475.8888888888889',
            y1: '177.5',
            y2: '177.5',
          },
          {
            x1: '444.8333333333333',
            x2: '444.8333333333333',
            y1: '182.5',
            y2: '172.5',
          },
          {
            x1: '456.77777777777777',
            x2: '456.77777777777777',
            y1: '297.5',
            y2: '287.5',
          },
          {
            x1: '432.8888888888889',
            x2: '456.77777777777777',
            y1: '292.5',
            y2: '292.5',
          },
          {
            x1: '432.8888888888889',
            x2: '432.8888888888889',
            y1: '297.5',
            y2: '287.5',
          },
          {
            x1: '423.3333333333333',
            x2: '423.3333333333333',
            y1: '412.5',
            y2: '402.5',
          },
          {
            x1: '387.5',
            x2: '423.3333333333333',
            y1: '407.5',
            y2: '407.5',
          },
          {
            x1: '387.5',
            x2: '387.5',
            y1: '412.5',
            y2: '402.5',
          },
        ]);
      });
    });

    describe('extending XAxis domain when data is defined on the graphical item', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <LineChart width={500} height={500}>
          <XAxis dataKey="uv" type="number" />
          <Line isAnimationActive={false} dataKey="uv" data={dataWithError} />
          {children}
        </LineChart>
      ));

      const secondRender = ({ children }: { children: React.ReactNode }) => (
        <LineChart width={500} height={500}>
          <XAxis dataKey="uv" type="number" />
          <Line isAnimationActive={false} dataKey="uv" data={dataWithError}>
            <ErrorBar dataKey="uvError" direction="x" />
          </Line>
          {children}
        </LineChart>
      );

      test('selectAxisDomainIncludingNiceTicks', () => {
        const { spy, rerender } = renderTestCase(state =>
          selectAxisDomainIncludingNiceTicks(state, 'xAxis', 0, usePanoramaId()),
        );
        expect(spy).toHaveBeenCalledWith([0, 3400]);
        expect(spy).toHaveBeenCalledTimes(3);

        rerender(secondRender);

        expect(spy).toHaveBeenLastCalledWith([0, 3600]);
      });

      test('XAxis ticks', () => {
        const { container, rerender } = renderTestCase();

        expectXAxisTicks(container, [
          {
            textContent: '0',
            x: '5',
            y: '473',
          },
          {
            textContent: '850',
            x: '127.5',
            y: '473',
          },
          {
            textContent: '1700',
            x: '250',
            y: '473',
          },
          {
            textContent: '2550',
            x: '372.5',
            y: '473',
          },
          {
            textContent: '3400',
            x: '495',
            y: '473',
          },
        ]);

        rerender(secondRender);

        expectXAxisTicks(container, [
          {
            textContent: '0',
            x: '5',
            y: '473',
          },
          {
            textContent: '900',
            x: '127.5',
            y: '473',
          },
          {
            textContent: '1800',
            x: '250',
            y: '473',
          },
          {
            textContent: '2700',
            x: '372.5',
            y: '473',
          },
          {
            textContent: '3600',
            x: '495',
            y: '473',
          },
        ]);
      });

      test('should render ErrorBars', () => {
        const { container, rerender } = renderTestCase();

        expectErrorBars(container, []);

        rerender(secondRender);

        expectErrorBars(container, [
          {
            x1: '284.02777777777777',
            x2: '284.02777777777777',
            y1: '199.41176470588235',
            y2: '189.41176470588235',
          },
          {
            x1: '263.6111111111111',
            x2: '284.02777777777777',
            y1: '194.41176470588235',
            y2: '194.41176470588235',
          },
          {
            x1: '263.6111111111111',
            x2: '263.6111111111111',
            y1: '199.41176470588235',
            y2: '189.41176470588235',
          },
          {
            x1: '473.22222222222223',
            x2: '473.22222222222223',
            y1: '23.529411764705884',
            y2: '13.529411764705884',
          },
          {
            x1: '437.8333333333333',
            x2: '473.22222222222223',
            y1: '18.529411764705884',
            y2: '18.529411764705884',
          },
          {
            x1: '437.8333333333333',
            x2: '437.8333333333333',
            y1: '23.529411764705884',
            y2: '13.529411764705884',
          },
          {
            x1: '451.44444444444446',
            x2: '451.44444444444446',
            y1: '37.05882352941177',
            y2: '27.058823529411768',
          },
          {
            x1: '424.22222222222223',
            x2: '451.44444444444446',
            y1: '32.05882352941177',
            y2: '32.05882352941177',
          },
          {
            x1: '424.22222222222223',
            x2: '424.22222222222223',
            y1: '37.05882352941177',
            y2: '27.058823529411768',
          },
          {
            x1: '413.3333333333333',
            x2: '413.3333333333333',
            y1: '91.1764705882353',
            y2: '81.1764705882353',
          },
          {
            x1: '372.5',
            x2: '413.3333333333333',
            y1: '86.1764705882353',
            y2: '86.1764705882353',
          },
          {
            x1: '372.5',
            x2: '372.5',
            y1: '91.1764705882353',
            y2: '81.1764705882353',
          },
        ]);
      });
    });

    describe('should extend domains to negative values', () => {
      const data = [
        { x: 100, y: 200, errorY: 30, errorX: 30 },
        { x: 120, y: 100, errorY: [500, 30], errorX: [200, 30] },
        { x: 170, y: 300, errorY: [10, 20], errorX: 20 },
        { x: 140, y: 250, errorY: 30, errorX: 20 },
        { x: 150, y: 400, errorY: [20, 300], errorX: 30 },
        { x: 110, y: 280, errorY: 40, errorX: 40 },
      ];
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <ScatterChart
          width={400}
          height={400}
          margin={{
            top: 20,
            right: 20,
            bottom: 20,
            left: 20,
          }}
        >
          <XAxis type="number" dataKey="x" />
          <YAxis type="number" dataKey="y" />
          <Scatter data={data}>
            <ErrorBar dataKey="errorX" direction="x" />
            <ErrorBar dataKey="errorY" direction="y" />
          </Scatter>
          {children}
        </ScatterChart>
      ));

      it('should select XAxis domain', () => {
        const { spy } = renderTestCase(state => selectNumericalDomain(state, 'xAxis', 0, false));
        // lowest X is 120, with 200 error on the left, so -80
        // highest X is 170, with 20 error on the right, so 190
        expectLastCalledWith(spy, [-80, 190]);
      });

      it('should select YAxis domain', () => {
        const { spy } = renderTestCase(state => selectNumericalDomain(state, 'yAxis', 0, false));
        // lowest Y is 100, with 500 error on the bottom, so -400
        // highest Y is 400, with 300 error on the top, so 700
        expectLastCalledWith(spy, [-400, 700]);
      });

      it('should render XAxis ticks', () => {
        const { container } = renderTestCase();
        expectXAxisTicks(container, [
          {
            textContent: '-80',
            x: '80',
            y: '358',
          },
          {
            textContent: '0',
            x: '155',
            y: '358',
          },
          {
            textContent: '80',
            x: '230',
            y: '358',
          },
          {
            textContent: '160',
            x: '305',
            y: '358',
          },
          {
            textContent: '240',
            x: '380',
            y: '358',
          },
        ]);
      });

      it('should render YAxis ticks', () => {
        const { container } = renderTestCase();
        expectYAxisTicks(container, [
          {
            textContent: '-700',
            x: '72',
            y: '350',
          },
          {
            textContent: '-350',
            x: '72',
            y: '267.5',
          },
          {
            textContent: '0',
            x: '72',
            y: '185',
          },
          {
            textContent: '350',
            x: '72',
            y: '102.5',
          },
          {
            textContent: '700',
            x: '72',
            y: '20',
          },
        ]);
      });
    });

    describe('extending the value axis domain for stacked Bars', () => {
      type StackDatum = { name: string; bottom: number; top: number; err: [number, number] };

      // The stack of 'a' ends at 20 and its error reaches 50 above the end of a segment. The stack of 'b' ends at 30.
      const stackData: ReadonlyArray<StackDatum> = [
        { name: 'a', bottom: 10, top: 10, err: [5, 50] },
        { name: 'b', bottom: 10, top: 20, err: [5, 5] },
      ];

      const renderStackedBars = (
        bottomErrorBar: React.ReactNode,
        topErrorBar: React.ReactNode,
        brush?: React.ReactNode,
      ) =>
        createSelectorTestCase(({ children }) => (
          <BarChart data={stackData} width={400} height={300}>
            <XAxis dataKey="name" />
            <YAxis />
            <Bar isAnimationActive={false} dataKey="bottom" stackId="s">
              {bottomErrorBar}
            </Bar>
            <Bar isAnimationActive={false} dataKey="top" stackId="s">
              {topErrorBar}
            </Bar>
            {brush}
            {children}
          </BarChart>
        ))(state => selectNumericalDomain(state, 'yAxis', 0, false));

      test('should extend the YAxis domain to an ErrorBar on the top segment of a stack', () => {
        const { spy } = renderStackedBars(null, <ErrorBar dataKey="err" />);
        expectLastCalledWith(spy, [0, 70]);
      });

      test('should measure an ErrorBar on the bottom segment from the end of that segment', () => {
        const { spy } = renderStackedBars(<ErrorBar dataKey="err" />, null);
        expectLastCalledWith(spy, [0, 60]);
      });

      test('should not extend the YAxis domain to an ErrorBar in the x direction', () => {
        const { spy } = renderStackedBars(null, <ErrorBar dataKey="err" direction="x" />);
        expectLastCalledWith(spy, [0, 30]);
      });

      test('should only count the ErrorBars inside the Brush range', () => {
        const { spy } = renderStackedBars(null, <ErrorBar dataKey="err" />, <Brush startIndex={1} />);
        expectLastCalledWith(spy, [0, 35]);
      });

      test('should extend the YAxis domain when the stacked Bars have their own data', () => {
        const { spy } = createSelectorTestCase(({ children }) => (
          <BarChart width={400} height={300}>
            <XAxis dataKey="name" allowDuplicatedCategory={false} />
            <YAxis />
            <Bar isAnimationActive={false} data={stackData} dataKey="bottom" stackId="s" />
            <Bar isAnimationActive={false} data={stackData} dataKey="top" stackId="s">
              <ErrorBar dataKey="err" />
            </Bar>
            {children}
          </BarChart>
        ))(state => selectNumericalDomain(state, 'yAxis', 0, false));
        expectLastCalledWith(spy, [0, 70]);
      });

      test('should extend the XAxis domain in a vertical chart', () => {
        const { spy } = createSelectorTestCase(({ children }) => (
          <BarChart data={stackData} width={400} height={300} layout="vertical">
            <XAxis type="number" />
            <YAxis type="category" dataKey="name" />
            <Bar isAnimationActive={false} dataKey="bottom" stackId="s" />
            <Bar isAnimationActive={false} dataKey="top" stackId="s">
              <ErrorBar dataKey="err" />
            </Bar>
            {children}
          </BarChart>
        ))(state => selectNumericalDomain(state, 'xAxis', 0, false));
        expectLastCalledWith(spy, [0, 70]);
      });
    });
  });

  describe('with numeric strings in the data', () => {
    type Row = { name: string; uv: number | string; err: number | string | ReadonlyArray<number | string> };
    const numbers: ReadonlyArray<Row> = [
      { name: 'a', uv: 10, err: 2 },
      { name: 'b', uv: 20, err: [4, 1] },
    ];
    const numericStrings: ReadonlyArray<Row> = [
      { name: 'a', uv: '10', err: '2' },
      { name: 'b', uv: '20', err: ['4', '1'] },
    ];

    it.each([
      ['numbers', numbers],
      ['numeric strings', numericStrings],
    ])('should draw the same whiskers on a Line for %s', (_name, data) => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <LineChart width={400} height={300} data={data}>
          <XAxis dataKey="name" />
          <YAxis domain={[0, 30]} />
          <Line dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Line>
          {children}
        </LineChart>
      ));
      const { container } = renderTestCase();
      // a: 10 - 2 to 10 + 2, b: 20 - 4 to 20 + 1
      expectErrorBars(container, [
        { x1: '60', x2: '70', y1: '161', y2: '161' },
        { x1: '65', x2: '65', y1: '195.66666666666669', y2: '161' },
        { x1: '60', x2: '70', y1: '195.66666666666669', y2: '195.66666666666669' },
        { x1: '390', x2: '400', y1: '83.00000000000001', y2: '83.00000000000001' },
        { x1: '395', x2: '395', y1: '126.33333333333334', y2: '83.00000000000001' },
        { x1: '390', x2: '400', y1: '126.33333333333334', y2: '126.33333333333334' },
      ]);
    });

    it.each([
      ['numbers', numbers],
      ['numeric strings', numericStrings],
    ])('should draw the same whiskers on a vertical Bar for %s', (_name, data) => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <BarChart width={400} height={300} data={data} layout="vertical">
          <XAxis type="number" domain={[0, 30]} />
          <YAxis type="category" dataKey="name" />
          <Bar dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Bar>
          {children}
        </BarChart>
      ));
      const { container } = renderTestCase();
      expectErrorBars(container, [
        { x1: '197', x2: '197', y1: '75', y2: '65' },
        { x1: '153', x2: '197', y1: '70', y2: '70' },
        { x1: '153', x2: '153', y1: '75', y2: '65' },
        { x1: '296', x2: '296', y1: '205', y2: '195' },
        { x1: '241', x2: '296', y1: '200', y2: '200' },
        { x1: '241', x2: '241', y1: '205', y2: '195' },
      ]);
    });

    const oneNumber: ReadonlyArray<Row> = [{ name: 'a', uv: 10, err: 50 }];
    const oneNumericString: ReadonlyArray<Row> = [{ name: 'a', uv: '10', err: '50' }];

    it.each([
      ['numbers', oneNumber],
      ['numeric strings', oneNumericString],
    ])('should extend the YAxis domain by the error values for %s', (_name, data) => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <LineChart width={400} height={300} data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Line dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Line>
          {children}
        </LineChart>
      ));
      const { spy } = renderTestCase(state => selectNumericalDomain(state, 'yAxis', 0, false));
      // 10 - 50 and 10 + 50
      expectLastCalledWith(spy, [-40, 60]);
    });

    it.each([
      ['a number', 0],
      ['a numeric string', '0'],
    ])('should draw no whisker for a zero error given as %s', (_name, zero) => {
      const data: ReadonlyArray<Row> = [
        { name: 'a', uv: 10, err: zero },
        { name: 'b', uv: 20, err: 2 },
      ];
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <LineChart width={400} height={300} data={data}>
          <XAxis dataKey="name" />
          <YAxis domain={[0, 30]} />
          <Line dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Line>
          {children}
        </LineChart>
      ));
      const { container } = renderTestCase();
      // only b: 20 - 2 to 20 + 2
      expectErrorBars(container, [
        { x1: '390', x2: '400', y1: '74.33333333333336', y2: '74.33333333333336' },
        { x1: '395', x2: '395', y1: '109', y2: '74.33333333333336' },
        { x1: '390', x2: '400', y1: '109', y2: '109' },
      ]);
    });
  });

  describe('clipping', () => {
    // the first and the last whisker reach outside of the YAxis domain [0, 100]
    const data = [
      { x: 1, uv: 90, err: 30 },
      { x: 2, uv: 50, err: 10 },
      { x: 3, uv: 10, err: 30 },
    ];

    function getItemClipPathUrl(container: HTMLElement, itemSelector: string): string {
      const item = container.querySelector(itemSelector);
      assertNotNull(item);
      const clipPath = item.querySelector('clipPath');
      assertNotNull(clipPath);
      return `url(#${clipPath.getAttribute('id')})`;
    }

    function getErrorBarClipPaths(container: HTMLElement): ReadonlyArray<string | null | undefined> {
      const errorBars = container.querySelectorAll('.recharts-errorBar');
      expect(errorBars).toHaveLength(data.length);
      return Array.from(errorBars).map(errorBar => errorBar.closest('[clip-path]')?.getAttribute('clip-path'));
    }

    it('should not clip ErrorBars when the axes do not allow data overflow', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <LineChart width={400} height={300} data={data}>
          <XAxis dataKey="x" />
          <YAxis domain={[0, 100]} />
          <Line dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Line>
          {children}
        </LineChart>
      ));
      const { container } = renderTestCase();
      expect(getErrorBarClipPaths(container)).toEqual([undefined, undefined, undefined]);
    });

    it('should clip ErrorBars in Line with the clip path of the Line', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <LineChart width={400} height={300} data={data}>
          <XAxis dataKey="x" />
          <YAxis domain={[0, 100]} allowDataOverflow />
          <Line dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Line>
          {children}
        </LineChart>
      ));
      const { container } = renderTestCase();
      const clipPathUrl = getItemClipPathUrl(container, '.recharts-line');
      expect(getErrorBarClipPaths(container)).toEqual([clipPathUrl, clipPathUrl, clipPathUrl]);
    });

    it('should clip ErrorBars in Bar with the clip path of the Bar', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <BarChart width={400} height={300} data={data}>
          <XAxis dataKey="x" />
          <YAxis domain={[0, 100]} allowDataOverflow />
          <Bar dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Bar>
          {children}
        </BarChart>
      ));
      const { container } = renderTestCase();
      const clipPathUrl = getItemClipPathUrl(container, '.recharts-bar');
      expect(getErrorBarClipPaths(container)).toEqual([clipPathUrl, clipPathUrl, clipPathUrl]);
    });

    it('should clip ErrorBars in Scatter with the clip path of the Scatter', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <ScatterChart width={400} height={300}>
          <XAxis dataKey="x" type="number" />
          <YAxis dataKey="uv" domain={[0, 100]} allowDataOverflow />
          <Scatter data={data} isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Scatter>
          {children}
        </ScatterChart>
      ));
      const { container } = renderTestCase();
      const clipPathUrl = getItemClipPathUrl(container, '.recharts-scatter');
      expect(getErrorBarClipPaths(container)).toEqual([clipPathUrl, clipPathUrl, clipPathUrl]);
    });
  });

  describe('non-finite and unmappable coordinates', () => {
    it('should skip whiskers whose bounds map to NaN on a log YAxis', () => {
      const data = [
        { name: 'a', uv: 10, err: 15 },
        { name: 'b', uv: 10, err: 10 },
        { name: 'c', uv: 100, err: 20 },
      ];
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <LineChart width={400} height={300} data={data}>
          <XAxis dataKey="name" />
          <YAxis scale="log" domain={[1, 1000]} allowDataOverflow />
          <Line dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Line>
          {children}
        </LineChart>
      ));

      const { container } = renderTestCase();
      const errorBars = container.querySelectorAll('.recharts-errorBar');
      expect(errorBars).toHaveLength(1);
      const lines = container.querySelectorAll('.recharts-errorBar line');
      expect(lines).toHaveLength(3);
      lines.forEach(line => {
        expect(Number.isFinite(Number(line.getAttribute('x1')))).toBe(true);
        expect(Number.isFinite(Number(line.getAttribute('x2')))).toBe(true);
        expect(Number.isFinite(Number(line.getAttribute('y1')))).toBe(true);
        expect(Number.isFinite(Number(line.getAttribute('y2')))).toBe(true);
      });
    });

    it('should skip whiskers whose bounds map to NaN on a log XAxis in vertical layout', () => {
      const data = [
        { name: 'a', uv: 10, err: 15 },
        { name: 'b', uv: 100, err: 20 },
      ];
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <BarChart width={400} height={300} data={data} layout="vertical">
          <XAxis type="number" scale="log" domain={[1, 1000]} allowDataOverflow />
          <YAxis type="category" dataKey="name" />
          <Bar dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Bar>
          {children}
        </BarChart>
      ));

      const { container } = renderTestCase();
      const errorBars = container.querySelectorAll('.recharts-errorBar');
      expect(errorBars).toHaveLength(1);
      const lines = container.querySelectorAll('.recharts-errorBar line');
      expect(lines).toHaveLength(3);
      lines.forEach(line => {
        expect(Number.isFinite(Number(line.getAttribute('x1')))).toBe(true);
        expect(Number.isFinite(Number(line.getAttribute('x2')))).toBe(true);
        expect(Number.isFinite(Number(line.getAttribute('y1')))).toBe(true);
        expect(Number.isFinite(Number(line.getAttribute('y2')))).toBe(true);
      });
    });

    it('should skip whiskers when Scatter data points or error bounds map to NaN on a log scale', () => {
      const data = [
        { x: 0, y: 100, errX: 2, errY: 20 },
        { x: 100, y: 0, errX: 20, errY: 2 },
        { x: 10, y: 10, errX: 15, errY: 15 },
        { x: 100, y: 100, errX: 20, errY: 20 },
      ];
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <ScatterChart width={400} height={300}>
          <XAxis type="number" dataKey="x" scale="log" domain={[1, 1000]} allowDataOverflow />
          <YAxis type="number" dataKey="y" scale="log" domain={[1, 1000]} allowDataOverflow />
          <Scatter data={data} isAnimationActive={false}>
            <ErrorBar dataKey="errX" direction="x" isAnimationActive={false} />
            <ErrorBar dataKey="errY" direction="y" isAnimationActive={false} />
          </Scatter>
          {children}
        </ScatterChart>
      ));

      const { container } = renderTestCase();
      // Only the last point (x=100, y=100) has finite coordinates and finite error bounds on both axes
      expect(container.querySelectorAll('.recharts-errorBar')).toHaveLength(2);
      const lines = container.querySelectorAll('.recharts-errorBar line');
      expect(lines).toHaveLength(6);
      lines.forEach(line => {
        expect(Number.isFinite(Number(line.getAttribute('x1')))).toBe(true);
        expect(Number.isFinite(Number(line.getAttribute('x2')))).toBe(true);
        expect(Number.isFinite(Number(line.getAttribute('y1')))).toBe(true);
        expect(Number.isFinite(Number(line.getAttribute('y2')))).toBe(true);
      });
    });

    it('should not render empty errorBar layers when direction=y is used on a category YAxis', () => {
      const data = [
        { name: 'a', uv: 10, err: 2 },
        { name: 'b', uv: 20, err: 4 },
      ];
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <BarChart width={400} height={300} data={data} layout="vertical">
          <XAxis type="number" />
          <YAxis type="category" dataKey="name" />
          <Bar dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" direction="y" isAnimationActive={false} />
          </Bar>
          {children}
        </BarChart>
      ));

      const { container } = renderTestCase();
      expect(container.querySelectorAll('.recharts-errorBar')).toHaveLength(0);
      expectErrorBars(container, []);
    });
  });

  describe('log scale axis', () => {
    // 10 - 12 is below zero, which a log axis cannot show; 100 - 5 fits
    const data = [
      { x: 10, y: 1, uv: 10, err: 12 },
      { x: 100, y: 2, uv: 100, err: 5 },
    ];

    it('should render a Line and draw only the error bar that fits', () => {
      const { container } = rechartsTestRender(
        <LineChart width={400} height={300} data={data}>
          <YAxis scale="log" domain={['auto', 'auto']} />
          <Line dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Line>
        </LineChart>,
      );

      expect(container.querySelector('.recharts-line-curve')?.getAttribute('d')).toBeTruthy();
      expect(container.querySelectorAll('.recharts-errorBar')).toHaveLength(1);
    });

    it('should render a Scatter and draw only the error bar that fits', () => {
      const { container } = rechartsTestRender(
        <ScatterChart width={400} height={300}>
          <XAxis type="number" dataKey="x" />
          <YAxis type="number" dataKey="uv" scale="log" domain={['auto', 'auto']} />
          <Scatter data={data} isAnimationActive={false}>
            <ErrorBar dataKey="err" direction="y" isAnimationActive={false} />
          </Scatter>
        </ScatterChart>,
      );

      expect(container.querySelectorAll('.recharts-scatter-symbol')).toHaveLength(2);
      expect(container.querySelectorAll('.recharts-errorBar')).toHaveLength(1);
    });

    it('should render a Scatter with horizontal error bars on a log XAxis', () => {
      const { container } = rechartsTestRender(
        <ScatterChart width={400} height={300}>
          <XAxis type="number" dataKey="uv" scale="log" domain={['auto', 'auto']} />
          <YAxis type="number" dataKey="y" />
          <Scatter data={data} isAnimationActive={false}>
            <ErrorBar dataKey="err" direction="x" isAnimationActive={false} />
          </Scatter>
        </ScatterChart>,
      );

      expect(container.querySelectorAll('.recharts-scatter-symbol')).toHaveLength(2);
      expect(container.querySelectorAll('.recharts-errorBar')).toHaveLength(1);
    });

    it('should render a Bar and draw only the error bar that fits', () => {
      const { container } = rechartsTestRender(
        <BarChart width={400} height={300} data={data}>
          <YAxis scale="log" domain={['auto', 'auto']} />
          <Bar dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Bar>
        </BarChart>,
      );

      expect(getAllBarPaths(container).length).toBeGreaterThan(0);
      expect(container.querySelectorAll('.recharts-errorBar')).toHaveLength(1);
    });

    it('should render when the low end of an error bar is exactly zero', () => {
      const { container } = rechartsTestRender(
        <LineChart
          width={400}
          height={300}
          data={[
            { uv: 10, err: 10 },
            { uv: 100, err: 5 },
          ]}
        >
          <YAxis scale="log" domain={['auto', 'auto']} />
          <Line dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Line>
        </LineChart>,
      );

      expect(container.querySelector('.recharts-line-curve')?.getAttribute('d')).toBeTruthy();
      expect(container.querySelectorAll('.recharts-errorBar')).toHaveLength(1);
    });

    it('should render when the log scale is passed as a d3 function', () => {
      const { container } = rechartsTestRender(
        <LineChart width={400} height={300} data={data}>
          <YAxis scale={scaleLog()} domain={['auto', 'auto']} />
          <Line dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Line>
        </LineChart>,
      );

      expect(container.querySelector('.recharts-line-curve')?.getAttribute('d')).toBeTruthy();
      expect(container.querySelectorAll('.recharts-errorBar')).toHaveLength(1);
    });

    describe.each<{ name: string; errors: [number, number]; domain: [number, number] }>([
      { name: 'the low end of one error bar is below zero', errors: [12, 5], domain: [10, 105] },
      { name: 'the low end is below zero and the high end is the largest', errors: [5, 120], domain: [5, 220] },
    ])('when $name', ({ errors, domain }) => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <LineChart
          width={400}
          height={300}
          data={[
            { uv: 10, err: errors[0] },
            { uv: 100, err: errors[1] },
          ]}
        >
          <YAxis scale="log" domain={['auto', 'auto']} />
          <Line dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Line>
          {children}
        </LineChart>
      ));

      it('should extend the domain only by the ends a log axis can show', () => {
        const { spy } = renderTestCase(state => selectNumericalDomain(state, 'yAxis', 0, false));

        expectLastCalledWith(spy, domain);
      });
    });

    describe('when both ends of every error bar are positive', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <LineChart
          width={400}
          height={300}
          data={[
            { uv: 10, err: 5 },
            { uv: 100, err: 50 },
          ]}
        >
          <YAxis scale="log" domain={['auto', 'auto']} />
          <Line dataKey="uv" isAnimationActive={false}>
            <ErrorBar dataKey="err" isAnimationActive={false} />
          </Line>
          {children}
        </LineChart>
      ));

      it('should still extend the domain to include them', () => {
        const { spy } = renderTestCase(state => selectNumericalDomain(state, 'yAxis', 0, false));

        expectLastCalledWith(spy, [5, 150]);
      });
    });
  });
});
