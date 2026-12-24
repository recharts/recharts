import React, { ReactElement, useState } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Funnel,
  FunnelChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from '../../src';
import { rechartsTestRender } from '../helper/createSelectorTestCase';
import { assertNotNull } from '../helper/assertNotNull';
import { mockGetBoundingClientRect } from '../helper/mockGetBoundingClientRect';
import { expectTooltipNotVisible, getTooltip } from '../component/Tooltip/tooltipTestHelpers';

/*
 * https://github.com/recharts/recharts/issues/2726
 *
 * When onMouseEnter sets state, the chart renders again while the pointer is over the shape.
 * The shape has to keep its element: React does not call onMouseLeave for an element that is gone.
 */

type DataPoint = { name: string; value: number };

// new objects on every call, so that every graphical item computes its shapes again
const createData = (
  names: ReadonlyArray<string> = ['A', 'B', 'C'],
  firstValue: number = 10,
): ReadonlyArray<DataPoint> => names.map((name, index) => ({ name, value: index === 0 ? firstValue : 10 + index * 5 }));

type ItemProps = {
  data: ReadonlyArray<DataPoint>;
  isAnimationActive: boolean;
  fillOpacity: number;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
};

type TestCase = { name: string; selector: string; renderChart: (props: ItemProps) => ReactElement };

const testCases: ReadonlyArray<TestCase> = [
  {
    name: 'Area',
    selector: '.recharts-area-area',
    renderChart: ({ data, ...props }) => (
      <AreaChart width={400} height={400} data={data}>
        <Area dataKey="value" {...props} />
        <Tooltip />
      </AreaChart>
    ),
  },
  {
    name: 'Bar',
    selector: '.recharts-bar-rectangle',
    renderChart: ({ data, ...props }) => (
      <BarChart width={400} height={400} data={data}>
        <Bar dataKey="value" {...props} />
        <Tooltip />
      </BarChart>
    ),
  },
  {
    name: 'Funnel',
    selector: '.recharts-funnel-trapezoid',
    renderChart: props => (
      <FunnelChart width={400} height={400}>
        <Funnel dataKey="value" {...props} />
        <Tooltip />
      </FunnelChart>
    ),
  },
  {
    name: 'Line',
    selector: '.recharts-line-curve',
    renderChart: ({ data, ...props }) => (
      <LineChart width={400} height={400} data={data}>
        <Line dataKey="value" {...props} />
        <Tooltip />
      </LineChart>
    ),
  },
  {
    name: 'Pie',
    selector: '.recharts-pie-sector',
    renderChart: props => (
      <PieChart width={400} height={400}>
        <Pie dataKey="value" {...props} />
        <Tooltip />
      </PieChart>
    ),
  },
  {
    name: 'Radar',
    selector: '.recharts-polygon',
    renderChart: ({ data, ...props }) => (
      <RadarChart width={400} height={400} data={data}>
        <Radar dataKey="value" {...props} />
        <Tooltip />
      </RadarChart>
    ),
  },
  {
    name: 'RadialBar',
    selector: '.recharts-radial-bar-sector',
    renderChart: ({ data, ...props }) => (
      <RadialBarChart width={400} height={400} data={data}>
        <RadialBar dataKey="value" {...props} />
        <Tooltip />
      </RadialBarChart>
    ),
  },
  {
    name: 'Scatter',
    selector: '.recharts-scatter-symbol',
    renderChart: props => (
      <ScatterChart width={400} height={400}>
        <XAxis dataKey="name" />
        <YAxis dataKey="value" />
        <Scatter {...props} />
        <Tooltip />
      </ScatterChart>
    ),
  },
];

describe.each(testCases)('$name keeps its elements when the chart re-renders on hover', ({ selector, renderChart }) => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 100, height: 100 });
  });

  it.each([
    { change: 'the same values', firstValueOnHover: 10, isAnimationActive: true },
    { change: 'the same values', firstValueOnHover: 10, isAnimationActive: false },
    { change: 'new values', firstValueOnHover: 30, isAnimationActive: true },
    { change: 'new values', firstValueOnHover: 30, isAnimationActive: false },
  ])(
    'should call onMouseLeave after a re-render with $change, isAnimationActive=$isAnimationActive',
    async testCase => {
      const { firstValueOnHover, isAnimationActive } = testCase;
      const onMouseEnter = vi.fn();
      const onMouseLeave = vi.fn();

      function HoverableChart() {
        const [isHovered, setIsHovered] = useState(false);
        return renderChart({
          data: createData(['A', 'B', 'C'], isHovered ? firstValueOnHover : 10),
          isAnimationActive,
          fillOpacity: isHovered ? 0.5 : 1,
          onMouseEnter: () => {
            onMouseEnter();
            setIsHovered(true);
          },
          onMouseLeave: () => {
            onMouseLeave();
            setIsHovered(false);
          },
        });
      }

      const { container, animationManager } = rechartsTestRender(<HoverableChart />);
      if (isAnimationActive) {
        await animationManager.completeAnimation();
      }

      const shape = container.querySelector(selector);
      assertNotNull(shape);

      fireEvent.mouseEnter(shape, { clientX: 250, clientY: 220 });
      act(() => {
        vi.runOnlyPendingTimers();
      });
      if (isAnimationActive) {
        await animationManager.setAnimationProgress(0.5);
      }
      expect(onMouseEnter).toHaveBeenCalledTimes(1);
      expect(getTooltip(container)).toBeVisible();

      fireEvent.mouseLeave(shape);
      expect(onMouseLeave).toHaveBeenCalledTimes(1);
      expectTooltipNotVisible(container);
    },
  );

  it('should call onMouseLeave during the entrance animation', async () => {
    const onMouseLeave = vi.fn();
    const { container, animationManager } = rechartsTestRender(
      renderChart({ data: createData(), isAnimationActive: true, fillOpacity: 1, onMouseEnter: vi.fn(), onMouseLeave }),
    );
    await animationManager.setAnimationProgress(0.3);
    const shape = container.querySelector(selector);
    assertNotNull(shape);

    fireEvent.mouseEnter(shape, { clientX: 250, clientY: 220 });
    await animationManager.setAnimationProgress(0.6);
    fireEvent.mouseLeave(shape);
    expect(onMouseLeave).toHaveBeenCalledTimes(1);
  });
});

describe.each([
  {
    name: 'Area',
    renderChart: (data: ReadonlyArray<DataPoint>, dot: ReactElement) => (
      <AreaChart width={400} height={400} data={data}>
        <Area dataKey="value" isAnimationActive={false} dot={dot} />
      </AreaChart>
    ),
  },
  {
    name: 'Radar',
    renderChart: (data: ReadonlyArray<DataPoint>, dot: ReactElement) => (
      <RadarChart width={400} height={400} data={data}>
        <Radar dataKey="value" isAnimationActive={false} dot={dot} />
      </RadarChart>
    ),
  },
])('$name with custom dots', ({ renderChart }) => {
  function SelectableDot({ payload }: { payload?: DataPoint }) {
    const [selected, setSelected] = useState(false);
    return <circle data-testid={payload?.name} data-selected={selected} onClick={() => setSelected(true)} />;
  }

  it('should not transfer the state of a custom dot to another data point', () => {
    const { getByTestId, rerender } = render(renderChart(createData(['A', 'B', 'C']), <SelectableDot />));
    fireEvent.click(getByTestId('A'));
    expect(getByTestId('A')).toHaveAttribute('data-selected', 'true');

    rerender(renderChart(createData(['B', 'C', 'D']), <SelectableDot />));
    expect(getByTestId('B')).toHaveAttribute('data-selected', 'false');
  });
});
