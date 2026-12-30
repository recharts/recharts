import React, { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import {
  Area,
  Bar,
  BarChart,
  ComposedChart,
  Line,
  PolarAngleAxis,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
  Scatter,
  Tooltip,
  XAxis,
  YAxis,
} from '../../src';
import { mockGetBoundingClientRect } from '../helper/mockGetBoundingClientRect';
import { expectTooltipPayload, showTooltipOnCoordinate } from '../component/Tooltip/tooltipTestHelpers';
import { barChartMouseHoverTooltipSelector } from '../component/Tooltip/tooltipMouseHoverSelectors';

type Row = { m: string | number; v: number };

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

/**
 * Records the rows that the last render of the chart drew as active.
 */
function createShape() {
  const activeRows = new Map<string, boolean>();
  const shape = ({ payload, isActive }: { payload?: Row; isActive?: boolean }) => {
    activeRows.set(`${payload?.m} ${payload?.v}`, Boolean(isActive));
    return <g />;
  };
  const getActive = () => Array.from(activeRows).flatMap(([row, isActive]) => (isActive ? [row] : []));
  return { shape, getActive };
}

function renderAndSettle(chart: ReactNode) {
  const result = render(<>{chart}</>);
  // Bar turns `isActive` on in the next animation frame
  act(() => {
    vi.runOnlyPendingTimers();
  });
  return result;
}

describe('active item when several data rows share a category', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mockGetBoundingClientRect({ width: 100, height: 100 });
    return () => {
      vi.useRealTimers();
    };
  });

  const defaultIndexCases = [
    // two rows are Jan: the active one is the row that the tooltip describes
    { defaultIndex: 0, label: 'Jan', value: 1 },
    { defaultIndex: 1, label: 'Feb', value: 50 },
    { defaultIndex: 2, label: 'Mar', value: 4 },
  ];

  describe('Bar', () => {
    it.each(defaultIndexCases)(
      'should highlight the bar that the tooltip shows with defaultIndex=$defaultIndex',
      ({ defaultIndex, label, value }) => {
        const { shape, getActive } = createShape();
        const { container } = renderAndSettle(
          <BarChart width={400} height={300} data={data}>
            {categoryAxis}
            <Tooltip defaultIndex={defaultIndex} />
            <Bar dataKey="v" isAnimationActive={false} activeBar shape={shape} />
          </BarChart>,
        );
        expectTooltipPayload(container, label, [`v : ${value}`]);
        expect(getActive()).toEqual([`${label} ${value}`]);
      },
    );

    it('should apply activeBar to the bar that the tooltip shows', () => {
      const { container } = renderAndSettle(
        <BarChart width={400} height={300} data={data}>
          {categoryAxis}
          <Tooltip defaultIndex={2} />
          <Bar dataKey="v" isAnimationActive={false} activeBar={{ className: 'ACTIVE' }} />
        </BarChart>,
      );
      const active = container.querySelectorAll('path.ACTIVE');
      expect(active).toHaveLength(1);
      // Mar is the last of three categories
      expect(Number(active[0]?.getAttribute('x'))).toBeGreaterThan(260);
    });

    it('should pass isActive to the background of the bar that the tooltip shows', () => {
      const { shape, getActive } = createShape();
      renderAndSettle(
        <BarChart width={400} height={300} data={data}>
          {categoryAxis}
          <Tooltip defaultIndex={2} />
          <Bar dataKey="v" isAnimationActive={false} background={shape} />
        </BarChart>,
      );
      expect(getActive()).toEqual(['Mar 4']);
    });

    it('should highlight the matching category of each Bar when they have their own data', () => {
      const first = createShape();
      const second = createShape();
      renderAndSettle(
        <BarChart width={400} height={300}>
          {categoryAxis}
          <Tooltip defaultIndex={2} />
          <Bar data={data} dataKey="v" isAnimationActive={false} activeBar shape={first.shape} />
          <Bar data={reordered} dataKey="v" isAnimationActive={false} activeBar shape={second.shape} />
        </BarChart>,
      );
      expect(first.getActive()).toEqual(['Mar 4']);
      expect(second.getActive()).toEqual(['Mar 100']);
    });

    it('should prefer the row at the active index when the own data repeats the active category', () => {
      const { shape, getActive } = createShape();
      renderAndSettle(
        <BarChart width={400} height={300}>
          <XAxis dataKey="m" />
          <Tooltip defaultIndex={1} />
          <Bar
            data={[
              { m: 'Feb', v: 7 },
              { m: 'Feb', v: 8 },
              { m: 'Mar', v: 9 },
            ]}
            dataKey="v"
            isAnimationActive={false}
            activeBar
            shape={shape}
          />
        </BarChart>,
      );
      expect(getActive()).toEqual(['Feb 8']);
    });

    it('should not highlight anything in a Bar without the active category', () => {
      const first = createShape();
      const second = createShape();
      renderAndSettle(
        <BarChart width={400} height={300}>
          {categoryAxis}
          <Tooltip defaultIndex={1} />
          <Bar data={data} dataKey="v" isAnimationActive={false} activeBar shape={first.shape} />
          <Bar data={reordered} dataKey="v" isAnimationActive={false} activeBar shape={second.shape} />
        </BarChart>,
      );
      expect(first.getActive()).toEqual(['Feb 50']);
      expect(second.getActive()).toEqual([]);
    });

    it('should highlight the matching value of each Bar on a number axis', () => {
      const first = createShape();
      const second = createShape();
      renderAndSettle(
        <BarChart width={400} height={300}>
          <XAxis dataKey="m" type="number" domain={['dataMin', 'dataMax']} />
          <Tooltip defaultIndex={1} />
          <Bar
            data={[
              { m: 10, v: 1 },
              { m: 20, v: 2 },
            ]}
            dataKey="v"
            isAnimationActive={false}
            activeBar
            shape={first.shape}
          />
          <Bar
            data={[
              { m: 20, v: 3 },
              { m: 10, v: 4 },
            ]}
            dataKey="v"
            isAnimationActive={false}
            activeBar
            shape={second.shape}
          />
        </BarChart>,
      );
      expect(first.getActive()).toEqual(['20 2']);
      expect(second.getActive()).toEqual(['20 3']);
    });

    it('should highlight in the vertical layout', () => {
      const { shape, getActive } = createShape();
      renderAndSettle(
        <BarChart width={400} height={300} data={data} layout="vertical">
          <XAxis type="number" />
          <YAxis type="category" dataKey="m" allowDuplicatedCategory={false} />
          <Tooltip defaultIndex={2} />
          <Bar dataKey="v" isAnimationActive={false} activeBar shape={shape} />
        </BarChart>,
      );
      expect(getActive()).toEqual(['Mar 4']);
    });

    it('should highlight each duplicate on its own place with allowDuplicatedCategory', () => {
      const { shape, getActive } = createShape();
      renderAndSettle(
        <BarChart width={400} height={300} data={data}>
          <XAxis dataKey="m" />
          <Tooltip defaultIndex={2} />
          <Bar dataKey="v" isAnimationActive={false} activeBar shape={shape} />
        </BarChart>,
      );
      expect(getActive()).toEqual(['Jan 3']);
    });

    it('should highlight the hovered bar, also a repeated one, with item tooltip', () => {
      const { shape, getActive } = createShape();
      const { container } = renderAndSettle(
        <BarChart width={400} height={300} data={data}>
          {categoryAxis}
          <Tooltip shared={false} />
          <Bar dataKey="v" isAnimationActive={false} activeBar shape={shape} />
        </BarChart>,
      );
      const bars = container.querySelectorAll('.recharts-bar-rectangle');
      expect(bars).toHaveLength(4);
      ['Jan 1', 'Feb 50', 'Jan 3', 'Mar 4'].forEach((row, i) => {
        const bar = bars[i];
        if (bar == null) {
          throw new Error(`Bar ${i} is missing`);
        }
        fireEvent.mouseOver(bar);
        act(() => {
          vi.runOnlyPendingTimers();
        });
        expect(getActive()).toEqual([row]);
      });
    });

    it('should highlight the bar under the mouse', () => {
      const { shape, getActive } = createShape();
      const { container } = renderAndSettle(
        <BarChart width={400} height={300} data={data}>
          {categoryAxis}
          <Tooltip />
          <Bar dataKey="v" isAnimationActive={false} activeBar shape={shape} />
        </BarChart>,
      );
      expect(getActive()).toEqual([]);
      showTooltipOnCoordinate(container, barChartMouseHoverTooltipSelector, { clientX: 350, clientY: 100 });
      act(() => {
        vi.runOnlyPendingTimers();
      });
      expect(getActive()).toEqual(['Mar 4']);
    });
  });

  describe('RadialBar', () => {
    it.each(['radial', 'centric'] as const)(
      'should highlight the sector that the tooltip shows in %s layout',
      layout => {
        const { shape, getActive } = createShape();
        const { container } = renderAndSettle(
          <RadialBarChart width={400} height={400} data={[...data]} layout={layout}>
            {layout === 'radial' ? (
              <PolarRadiusAxis type="category" dataKey="m" allowDuplicatedCategory={false} />
            ) : (
              <PolarAngleAxis type="category" dataKey="m" allowDuplicatedCategory={false} />
            )}
            <Tooltip defaultIndex={2} />
            <RadialBar dataKey="v" isAnimationActive={false} activeShape={shape} shape={shape} />
          </RadialBarChart>,
        );
        expectTooltipPayload(container, 'Mar', ['v : 4']);
        expect(getActive()).toEqual(['Mar 4']);
      },
    );
  });

  describe('Scatter in ComposedChart', () => {
    it('should highlight the symbol of the active category', () => {
      const { shape, getActive } = createShape();
      renderAndSettle(
        <ComposedChart width={400} height={300} data={data}>
          {categoryAxis}
          <YAxis />
          <Tooltip defaultIndex={2} />
          <Scatter dataKey="v" isAnimationActive={false} activeShape={shape} shape={shape} />
        </ComposedChart>,
      );
      expect(getActive()).toEqual(['Mar 4']);
    });
  });

  describe.each([
    { name: 'Line', Item: Line },
    { name: 'Area', Item: Area },
  ])('active dot of $name', ({ Item }) => {
    it.each(defaultIndexCases)(
      'should render on the row that the tooltip shows with defaultIndex=$defaultIndex',
      ({ defaultIndex, label, value }) => {
        const activeDot = vi.fn(() => <g />);
        renderAndSettle(
          <ComposedChart width={400} height={300} data={data}>
            {categoryAxis}
            <Tooltip defaultIndex={defaultIndex} />
            <Item dataKey="v" isAnimationActive={false} activeDot={activeDot} />
          </ComposedChart>,
        );
        const index = data.findIndex(entry => entry.m === label && entry.v === value);
        expect(activeDot).toHaveBeenLastCalledWith(expect.objectContaining({ payload: data[index], index }));
      },
    );

    it('should render on the matching category when items have their own data', () => {
      const first = vi.fn(() => <g />);
      const second = vi.fn(() => <g />);
      renderAndSettle(
        <ComposedChart width={400} height={300}>
          {categoryAxis}
          <Tooltip defaultIndex={2} />
          <Item data={[...data]} dataKey="v" isAnimationActive={false} activeDot={first} />
          <Item data={[...reordered]} dataKey="v" isAnimationActive={false} activeDot={second} />
        </ComposedChart>,
      );
      expect(first).toHaveBeenLastCalledWith(expect.objectContaining({ payload: data[3], index: 3 }));
      expect(second).toHaveBeenLastCalledWith(expect.objectContaining({ payload: reordered[0], index: 0 }));
    });
  });
});
