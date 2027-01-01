import { describe, it, expect, vi } from 'vitest';
import React, { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { createSelectorTestCase } from '../../helper/createSelectorTestCase';
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  Radar,
  RadarChart,
  Tooltip,
  TooltipContentProps,
  XAxis,
  YAxis,
} from '../../../src';
import { PageData } from '../../_data';
import { selectActiveIndex, selectActiveLabel, selectTooltipPayload } from '../../../src/state/selectors/selectors';
import { expectTooltipPayload, showTooltip } from './tooltipTestHelpers';
import { barChartMouseHoverTooltipSelector, pieChartMouseHoverTooltipSelector } from './tooltipMouseHoverSelectors';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { expectLastCalledWith } from '../../helper/expectLastCalledWith';

describe('defaultIndex', () => {
  describe('in BarChart', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart width={800} height={400} data={PageData}>
        <XAxis dataKey="name" />
        <YAxis dataKey="uv" />
        <Bar dataKey="uv" id="my-bar-1" />
        <Tooltip defaultIndex={3} />
        {children}
      </BarChart>
    ));

    it('should select tooltip payload', () => {
      const { spy } = renderTestCase(state => selectTooltipPayload(state, 'axis', 'hover', '3'));
      expectLastCalledWith(spy, [
        {
          color: undefined,
          dataKey: 'uv',
          fill: undefined,
          graphicalItemId: 'my-bar-1',
          hide: false,
          name: 'uv',
          nameKey: undefined,
          payload: {
            amt: 2400,
            name: 'Page D',
            pv: 9800,
            uv: 200,
          },
          stroke: undefined,
          strokeWidth: undefined,
          type: undefined,
          unit: undefined,
          value: 200,
        },
      ]);
    });

    it('should update the payload after mouse hover', () => {
      mockGetBoundingClientRect({ width: 100, height: 100 });
      const { container, spy } = renderTestCase(state => selectTooltipPayload(state, 'axis', 'hover', undefined));
      showTooltip(container, barChartMouseHoverTooltipSelector);
      expectLastCalledWith(spy, [
        {
          color: undefined,
          dataKey: 'uv',
          fill: undefined,
          graphicalItemId: 'my-bar-1',
          hide: false,
          name: 'uv',
          nameKey: undefined,
          payload: {
            amt: 2400,
            name: 'Page B',
            pv: 4567,
            uv: 300,
          },
          stroke: undefined,
          strokeWidth: undefined,
          type: undefined,
          unit: undefined,
          value: 300,
        },
      ]);
    });

    it('should render tooltip before user interaction', () => {
      const { container } = renderTestCase();
      expectTooltipPayload(container, 'Page D', ['uv : 200']);
    });
  });

  describe('in LineChart with multiple XAxes', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart width={400} height={400} data={PageData}>
        <Line dataKey="uv" isAnimationActive={false} id="my-line-1" />
        <XAxis dataKey="name" xAxisId="xaxis-name" />
        <XAxis dataKey="pv" orientation="top" xAxisId="xaxis-pv" />
        <YAxis dataKey="uv" />
        <Tooltip defaultIndex={3} axisId="xaxis-name" />
        {children}
      </LineChart>
    ));

    it('should select tooltip axis ticks', () => {
      const { spy } = renderTestCase(state => selectTooltipPayload(state, 'axis', 'hover', '3'));
      expectLastCalledWith(spy, [
        {
          color: '#3182bd',
          dataKey: 'uv',
          fill: '#fff',
          graphicalItemId: 'my-line-1',
          hide: false,
          name: 'uv',
          nameKey: undefined,
          payload: {
            amt: 2400,
            name: 'Page D',
            pv: 9800,
            uv: 200,
          },
          stroke: '#3182bd',
          strokeWidth: 1,
          type: undefined,
          unit: undefined,
          value: 200,
        },
      ]);
    });

    it('should select active label', () => {
      const { spy } = renderTestCase(state => selectActiveLabel(state, 'axis', 'hover', '3'));
      expectLastCalledWith(spy, 'Page D');
    });

    it('should render tooltip before user interaction', () => {
      const { container } = renderTestCase();
      expectTooltipPayload(container, 'Page D', ['uv : 200']);
    });
  });

  describe('in PieChart', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <PieChart width={400} height={400}>
        <Pie data={PageData} dataKey="pv" isAnimationActive={false} id="my-pie-1" />
        {children}
      </PieChart>
    ));

    it('should select active index as the default', () => {
      const { spy } = renderTestCase(state => selectActiveIndex(state, 'item', 'hover', '3'));
      expectLastCalledWith(spy, '3');
    });

    it('should render sectors', () => {
      const { container } = renderTestCase();
      expect(container.querySelectorAll(pieChartMouseHoverTooltipSelector)).toHaveLength(6);
    });

    it('should update the active index after mouse hover', () => {
      const { container, spy } = renderTestCase(state => selectActiveIndex(state, 'item', 'hover', '3'));
      showTooltip(container, pieChartMouseHoverTooltipSelector);
      expectLastCalledWith(spy, '0');
    });

    it('should select tooltip payload', () => {
      const { spy } = renderTestCase(state => selectTooltipPayload(state, 'item', 'hover', '3'));
      expectLastCalledWith(spy, [
        {
          color: '#808080',
          dataKey: 'pv',
          fill: '#808080',
          graphicalItemId: 'my-pie-1',
          hide: false,
          name: 'Page D',
          nameKey: 'name',
          payload: {
            amt: 2400,
            name: 'Page D',
            pv: 9800,
            uv: 200,
          },
          stroke: '#fff',
          strokeWidth: undefined,
          type: undefined,
          unit: undefined,
          value: 9800,
        },
      ]);
    });

    it('should update the payload after mouse hover', () => {
      const { container, spy } = renderTestCase(state => selectTooltipPayload(state, 'item', 'hover', '3'));
      showTooltip(container, pieChartMouseHoverTooltipSelector);
      expectLastCalledWith(spy, [
        {
          color: '#808080',
          dataKey: 'pv',
          fill: '#808080',
          graphicalItemId: 'my-pie-1',
          hide: false,
          name: 'Page A',
          nameKey: 'name',
          payload: {
            amt: 2400,
            name: 'Page A',
            pv: 2400,
            uv: 400,
          },
          stroke: '#fff',
          strokeWidth: undefined,
          type: undefined,
          unit: undefined,
          value: 2400,
        },
      ]);
    });
  });

  describe.each([
    {
      chartName: 'LineChart',
      renderChart: (tooltip: ReactNode) => (
        <LineChart width={400} height={400} data={PageData}>
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          {tooltip}
        </LineChart>
      ),
    },
    {
      chartName: 'RadarChart',
      renderChart: (tooltip: ReactNode) => (
        <RadarChart width={400} height={400} data={PageData}>
          <PolarAngleAxis dataKey="name" />
          <Radar dataKey="uv" isAnimationActive={false} />
          {tooltip}
        </RadarChart>
      ),
    },
  ])('in $chartName with labelFormatter or content', ({ renderChart }) => {
    it('should call labelFormatter only with the label of the axis', () => {
      const labelFormatter = vi.fn((label: ReactNode) => `label: ${label}`);
      const { container } = render(renderChart(<Tooltip defaultIndex={3} labelFormatter={labelFormatter} />));

      expect(new Set(labelFormatter.mock.calls.map(([label]) => label))).toEqual(new Set(['Page D']));
      expectTooltipPayload(container, 'label: Page D', ['uv : 200']);
    });

    it('should tell content that it is active only together with the label and the payload', () => {
      const content = vi.fn((_props: TooltipContentProps) => null);
      render(renderChart(<Tooltip defaultIndex={3} content={content} />));

      const activeCalls = content.mock.calls.map(([props]) => props).filter(({ active }) => active);
      expect(activeCalls).not.toHaveLength(0);
      activeCalls.forEach(({ label, payload }) => {
        expect(label).toBe('Page D');
        expect(payload).toHaveLength(1);
      });
    });

    it('should not call labelFormatter with the previous label when defaultIndex changes', () => {
      const labelFormatter = vi.fn((label: ReactNode) => `label: ${label}`);
      const { container, rerender } = render(renderChart(<Tooltip defaultIndex={0} labelFormatter={labelFormatter} />));
      expectTooltipPayload(container, 'label: Page A', ['uv : 400']);
      labelFormatter.mockClear();

      rerender(renderChart(<Tooltip defaultIndex={3} labelFormatter={labelFormatter} />));
      expect(new Set(labelFormatter.mock.calls.map(([label]) => label))).toEqual(new Set(['Page D']));
      expectTooltipPayload(container, 'label: Page D', ['uv : 200']);
    });
  });
});
