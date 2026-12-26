import React, { ReactNode } from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import { Bar, BarChart, ComposedChart, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from '../../src';
import { mockGetBoundingClientRect } from '../helper/mockGetBoundingClientRect';
import { expectTooltipPayload, showTooltipOnCoordinate } from '../component/Tooltip/tooltipTestHelpers';
import { composedChartMouseHoverTooltipSelector } from '../component/Tooltip/tooltipMouseHoverSelectors';

type Row = { m: string; v: number };

const data: ReadonlyArray<Row> = [
  { m: 'Jan', v: 1 },
  { m: 'Feb', v: 50 },
  { m: 'Jan', v: 3 },
  { m: 'Mar', v: 4 },
];

const reordered: ReadonlyArray<Row> = [
  { m: 'Mar', v: 100 },
  { m: 'Apr', v: 200 },
  { m: 'Jan', v: 300 },
];

const categoryAxis = <XAxis dataKey="m" allowDuplicatedCategory={false} />;

const defaultIndexCases = [
  { defaultIndex: 0, label: 'Jan', value: 1 },
  { defaultIndex: 1, label: 'Feb', value: 50 },
  { defaultIndex: 2, label: 'Mar', value: 4 },
];

function hoverEach(container: Element, selector: string, onHover: (index: number) => void) {
  const elements = container.querySelectorAll(selector);
  expect(elements).toHaveLength(data.length);
  elements.forEach((element, index) => {
    fireEvent.mouseOver(element);
    onHover(index);
  });
}

describe('tooltip payload when several data rows share a category', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 100, height: 100 });
  });

  describe('Scatter in ComposedChart', () => {
    const renderScatter = (children: ReactNode, chartData?: ReadonlyArray<Row>) =>
      render(
        <ComposedChart width={400} height={300} data={chartData}>
          {categoryAxis}
          <YAxis />
          {children}
        </ComposedChart>,
      );

    it.each(defaultIndexCases)(
      'should show the row of the active category with defaultIndex=$defaultIndex',
      ({ defaultIndex, label, value }) => {
        const { container } = renderScatter(
          <>
            <Tooltip defaultIndex={defaultIndex} />
            <Scatter name="v" dataKey="v" isAnimationActive={false} />
          </>,
          data,
        );
        expectTooltipPayload(container, label, [`m : ${label}`, `v : ${value}`]);
      },
    );

    it('should show the row of the category under the mouse', () => {
      const { container } = renderScatter(
        <>
          <Tooltip />
          <Scatter name="v" dataKey="v" isAnimationActive={false} />
        </>,
        data,
      );
      showTooltipOnCoordinate(container, composedChartMouseHoverTooltipSelector, { clientX: 350, clientY: 100 });
      expectTooltipPayload(container, 'Mar', ['m : Mar', 'v : 4']);
    });

    it('should show the row of the active category in the vertical layout', () => {
      const { container } = render(
        <ComposedChart width={400} height={300} data={data} layout="vertical">
          <XAxis type="number" />
          <YAxis type="category" dataKey="m" allowDuplicatedCategory={false} />
          <Tooltip defaultIndex={2} />
          <Scatter name="v" dataKey="v" isAnimationActive={false} />
        </ComposedChart>,
      );
      expectTooltipPayload(container, 'Mar', ['m : Mar', 'v : 4']);
    });

    it('should find the row when the axis dataKey is a function', () => {
      const { container } = render(
        <ComposedChart width={400} height={300} data={data}>
          <XAxis dataKey={(row: Row) => row.m} name="month" allowDuplicatedCategory={false} />
          <YAxis />
          <Tooltip defaultIndex={2} />
          <Scatter name="v" dataKey="v" isAnimationActive={false} />
        </ComposedChart>,
      );
      expectTooltipPayload(container, 'Mar', ['month : Mar', 'v : 4']);
    });

    it('should include the ZAxis value of the same row', () => {
      const { container } = renderScatter(
        <>
          <ZAxis dataKey="v" name="size" />
          <Tooltip defaultIndex={2} />
          <Scatter name="v" dataKey="v" isAnimationActive={false} />
        </>,
        data,
      );
      expectTooltipPayload(container, 'Mar', ['m : Mar', 'size : 4', 'v : 4']);
    });

    it('should find the row in each Scatter when they have their own data', () => {
      const { container } = renderScatter(
        <>
          <Tooltip defaultIndex={2} />
          <Scatter data={data} name="v" dataKey="v" isAnimationActive={false} />
          <Scatter data={reordered} name="v" dataKey="v" isAnimationActive={false} />
        </>,
      );
      expectTooltipPayload(container, 'Mar', ['m : Mar', 'm : Mar', 'v : 4', 'v : 100']);
    });

    it('should show nothing for a Scatter without the active category', () => {
      const { container } = renderScatter(
        <>
          <Tooltip defaultIndex={1} />
          <Scatter data={data} name="v" dataKey="v" isAnimationActive={false} />
          <Scatter data={reordered} name="v" dataKey="v" isAnimationActive={false} />
        </>,
      );
      expectTooltipPayload(container, 'Feb', ['m : Feb', 'v : 50']);
    });

    it('should show each repeated row on its own tick with allowDuplicatedCategory', () => {
      const { container } = render(
        <ComposedChart width={400} height={300} data={data}>
          <XAxis dataKey="m" />
          <YAxis />
          <Tooltip defaultIndex={2} />
          <Scatter name="v" dataKey="v" isAnimationActive={false} />
        </ComposedChart>,
      );
      expectTooltipPayload(container, 'Jan', ['m : Jan', 'v : 3']);
    });

    it('should show the hovered symbol, also a repeated one, in ScatterChart', () => {
      const { container } = render(
        <ScatterChart width={400} height={300} data={[...data]}>
          {categoryAxis}
          <YAxis dataKey="v" />
          <Tooltip />
          <Scatter isAnimationActive={false} />
        </ScatterChart>,
      );
      const seen: Array<string | undefined> = [];
      hoverEach(container, '.recharts-scatter-symbol', () => {
        const items = container.querySelectorAll('.recharts-tooltip-item');
        seen.push(Array.from(items, item => item.textContent).join(', '));
      });
      expect(seen).toEqual(data.map(row => `m : ${row.m}, v : ${row.v}`));
    });
  });

  describe('Bar with its own data', () => {
    it.each(defaultIndexCases)(
      'should show the row of the active category with defaultIndex=$defaultIndex',
      ({ defaultIndex, label, value }) => {
        const { container } = render(
          <BarChart width={400} height={300}>
            {categoryAxis}
            <Tooltip defaultIndex={defaultIndex} />
            <Bar data={data} dataKey="v" isAnimationActive={false} />
          </BarChart>,
        );
        expectTooltipPayload(container, label, [`v : ${value}`]);
      },
    );

    it('should find the row in each Bar', () => {
      const { container } = render(
        <BarChart width={400} height={300}>
          {categoryAxis}
          <Tooltip defaultIndex={2} />
          <Bar data={data} dataKey="v" isAnimationActive={false} />
          <Bar data={reordered} dataKey="v" isAnimationActive={false} />
        </BarChart>,
      );
      expectTooltipPayload(container, 'Mar', ['v : 4', 'v : 100']);
    });

    it('should prefer the data of the Bar over the data of the chart', () => {
      const { container } = render(
        <BarChart width={400} height={300} data={data}>
          {categoryAxis}
          <Tooltip defaultIndex={0} />
          <Bar data={reordered} dataKey="v" isAnimationActive={false} />
        </BarChart>,
      );
      const label = container.querySelector('.recharts-tooltip-label')?.textContent;
      const expected = reordered.find(row => row.m === label);
      expectTooltipPayload(container, String(label), [`v : ${expected?.v}`]);
    });

    it('should show the data of the chart when the data of the Bar is empty', () => {
      const { container } = render(
        <BarChart width={400} height={300} data={data}>
          {categoryAxis}
          <Tooltip defaultIndex={2} />
          <Bar dataKey="v" isAnimationActive={false} />
          <Bar data={[]} dataKey="v" isAnimationActive={false} />
        </BarChart>,
      );
      expect(container.querySelectorAll('.recharts-bar-rectangle')).toHaveLength(2 * data.length);
      expectTooltipPayload(container, 'Mar', ['v : 4', 'v : 4']);
    });

    it('should show the hovered bar with item tooltip', () => {
      const { container } = render(
        <BarChart width={400} height={300}>
          {categoryAxis}
          <Tooltip shared={false} />
          <Bar data={data} dataKey="v" isAnimationActive={false} />
        </BarChart>,
      );
      const seen: Array<string | null | undefined> = [];
      hoverEach(container, '.recharts-bar-rectangle', () => {
        seen.push(container.querySelector('.recharts-tooltip-item')?.textContent);
      });
      expect(seen).toEqual(data.map(row => `v : ${row.v}`));
    });
  });
});
