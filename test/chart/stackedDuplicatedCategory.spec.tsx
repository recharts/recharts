import React, { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  BarRectangleItem,
  Brush,
  ErrorBar,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  PolarRadiusAxis,
  XAxis,
  YAxis,
} from '../../src';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { assertNotNull } from '../helper/assertNotNull';
import { RechartsRootState } from '../../src/state/store';
import { selectBarRectangles } from '../../src/state/selectors/barSelectors';
import { selectArea } from '../../src/state/selectors/areaSelectors';
import { NumberDomain } from '../../src/util/types';
import { selectNumericalDomain } from '../../src/state/selectors/axisSelectors';

type Row = { m: string; v: number; w?: number; err?: number };

const data: ReadonlyArray<Row> = [
  { m: 'Jan', v: 1, w: 10 },
  { m: 'Feb', v: 50, w: 20 },
  { m: 'Jan', v: 3, w: 30 },
  { m: 'Mar', v: 4, w: 40 },
];

const categoryAxis = <XAxis dataKey="m" allowDuplicatedCategory={false} />;

const selectBars = (id: string) => (state: RechartsRootState) => selectBarRectangles(state, id, false, undefined);
const selectAreaById = (id: string) => (state: RechartsRootState) => selectArea(state, id, false);
const selectYDomain = (state: RechartsRootState) => selectNumericalDomain(state, 'yAxis', 0, false);

function barsOf(chart: (children: ReactNode) => ReactNode, id: string): ReadonlyArray<BarRectangleItem> {
  const { spy } = createSelectorTestCase(({ children }) => <>{chart(children)}</>)(selectBars(id));
  const bars = spy.mock.lastCall?.[0];
  assertNotNull(bars);
  return bars;
}

const indexesAndValues = (bars: ReadonlyArray<BarRectangleItem>) =>
  bars.map(({ originalDataIndex, value }) => [originalDataIndex, value]);

describe('stacked items when several data rows share a category and allowDuplicatedCategory={false}', () => {
  describe('Bar', () => {
    it('should draw each row with its own value', () => {
      const bars = barsOf(
        children => (
          <BarChart width={400} height={300} data={data}>
            {categoryAxis}
            <Bar id="v" dataKey="v" stackId="a" isAnimationActive={false} />
            {children}
          </BarChart>
        ),
        'v',
      );
      expect(indexesAndValues(bars)).toEqual([
        [0, [0, 1]],
        [1, [0, 50]],
        [2, [0, 3]],
        [3, [0, 4]],
      ]);
    });

    it('should draw a single series in the same place as without stackId', () => {
      const chart = (stackId: string | undefined) => (children: ReactNode) => (
        <BarChart width={400} height={300} data={data}>
          {categoryAxis}
          <Bar id="v" dataKey="v" stackId={stackId} isAnimationActive={false} />
          {children}
        </BarChart>
      );
      const places = (stackId: string | undefined) =>
        barsOf(chart(stackId), 'v').map(({ x, y, width, height }) => ({ x, y, width, height }));
      expect(places('a')).toEqual(places(undefined));
    });

    it('should stack the series of one row on each other', () => {
      const bars = barsOf(
        children => (
          <BarChart width={400} height={300} data={data}>
            {categoryAxis}
            <Bar id="v" dataKey="v" stackId="a" isAnimationActive={false} />
            <Bar id="w" dataKey="w" stackId="a" isAnimationActive={false} />
            {children}
          </BarChart>
        ),
        'w',
      );
      expect(indexesAndValues(bars)).toEqual([
        [0, [1, 11]],
        [1, [50, 70]],
        [2, [3, 33]],
        [3, [4, 44]],
      ]);
    });

    it('should stack by category when items have their own data in a different order', () => {
      const top: ReadonlyArray<Row> = [
        { m: 'Mar', v: 100 },
        { m: 'Jan', v: 200 },
        { m: 'Apr', v: 300 },
        { m: 'Jan', v: 400 },
        { m: 'Jan', v: 500 },
      ];
      const bars = barsOf(
        children => (
          <BarChart width={400} height={300}>
            {categoryAxis}
            <Bar id="bottom" data={data} dataKey="v" stackId="a" isAnimationActive={false} />
            <Bar id="top" data={top} dataKey="v" stackId="a" isAnimationActive={false} />
            {children}
          </BarChart>
        ),
        'top',
      );
      expect(indexesAndValues(bars)).toEqual([
        [0, [4, 104]],
        [1, [1, 201]],
        [2, [0, 300]],
        [3, [3, 403]],
        // There is no third Jan below
        [4, [0, 500]],
      ]);
    });

    it('should shift a segment by the minPointSize of the segment below it in the same category', () => {
      const bottom: ReadonlyArray<Row> = [
        { m: 'Jan', v: 100 },
        { m: 'Feb', v: 0.001 },
      ];
      const top: ReadonlyArray<Row> = [
        { m: 'Feb', v: 100 },
        { m: 'Jan', v: 50 },
      ];
      const topBars = (minPointSize: number) =>
        barsOf(
          children => (
            <BarChart width={400} height={300}>
              {categoryAxis}
              <Bar
                id="bottom"
                data={bottom}
                dataKey="v"
                stackId="a"
                minPointSize={minPointSize}
                isAnimationActive={false}
              />
              <Bar id="top" data={top} dataKey="v" stackId="a" isAnimationActive={false} />
              {children}
            </BarChart>
          ),
          'top',
        );
      const natural = topBars(0);
      const shifted = topBars(20);
      const shifts = natural.map((bar, index) => bar.y - (shifted[index]?.y ?? NaN));
      expect(shifts[0]).toBeCloseTo(20, 1);
      expect(shifts[1]).toBe(0);
    });

    it('should keep the values of the rows after a hole in the data', () => {
      const sparse: Array<Row> = [];
      sparse[0] = { m: 'Jan', v: 1 };
      sparse[2] = { m: 'Jan', v: 3 };
      sparse[3] = { m: 'Mar', v: 4 };
      const bars = barsOf(
        children => (
          <BarChart width={400} height={300} data={sparse}>
            {categoryAxis}
            <Bar id="v" dataKey="v" stackId="a" isAnimationActive={false} />
            {children}
          </BarChart>
        ),
        'v',
      );
      expect(indexesAndValues(bars)).toEqual([
        [0, [0, 1]],
        [2, [0, 3]],
        [3, [0, 4]],
      ]);
    });
  });

  describe('Area', () => {
    it('should put each point at the value of its own row', () => {
      const { spy } = createSelectorTestCase(({ children }) => (
        <AreaChart width={400} height={300} data={data}>
          {categoryAxis}
          <Area dataKey="v" stackId="a" isAnimationActive={false} />
          <Area id="w" dataKey="w" stackId="a" isAnimationActive={false} />
          {children}
        </AreaChart>
      ))(selectAreaById('w'));
      expect(spy.mock.lastCall?.[0]?.points.map(point => point.value)).toEqual([
        [1, 11],
        [50, 70],
        [3, 33],
        [4, 44],
      ]);
    });
  });

  describe('RadialBar', () => {
    it.each(['radial', 'centric'] as const)('should draw each row with its own value in %s layout', layout => {
      const values = new Map<string, unknown>();
      const recordValue = ({ payload, value }: { payload?: Row; value?: unknown }) => {
        values.set(JSON.stringify(payload), value);
        return <g />;
      };
      const isRadial = layout === 'radial';
      createSelectorTestCase(({ children }) => (
        <RadialBarChart width={400} height={400} data={[...data]} layout={layout}>
          {isRadial ? (
            <PolarRadiusAxis type="category" dataKey="m" allowDuplicatedCategory={false} />
          ) : (
            <PolarAngleAxis type="category" dataKey="m" allowDuplicatedCategory={false} />
          )}
          <RadialBar dataKey="v" stackId="a" isAnimationActive={false} shape={recordValue} />
          {children}
        </RadialBarChart>
      ))();
      expect(data.map(row => values.get(JSON.stringify(row)))).toEqual([
        [0, 1],
        [0, 50],
        [0, 3],
        [0, 4],
      ]);
    });
  });

  describe('value axis domain', () => {
    // The second Jan is the highest row of its category, but it is not the last one
    const rows: ReadonlyArray<Row> = [
      { m: 'Jan', v: 1, err: 0 },
      { m: 'Jan', v: 30, err: 5 },
      { m: 'Jan', v: 2, err: 0 },
      { m: 'Feb', v: 70, err: 7 },
      { m: 'Mar', v: 4, err: 0 },
    ];

    const domainOf = (extra: ReactNode, errorBar: ReactNode = null): NumberDomain | undefined => {
      const { spy } = createSelectorTestCase(({ children }) => (
        <BarChart width={400} height={300} data={rows}>
          {categoryAxis}
          <YAxis />
          <Bar dataKey="v" stackId="a" isAnimationActive={false}>
            {errorBar}
          </Bar>
          {extra}
          {children}
        </BarChart>
      ))(selectYDomain);
      return spy.mock.lastCall?.[0];
    };

    it('should cover every row that is drawn', () => {
      const { spy } = createSelectorTestCase(({ children }) => (
        <BarChart width={400} height={300} data={rows.slice(0, 3)}>
          {categoryAxis}
          <YAxis />
          <Bar dataKey="v" stackId="a" isAnimationActive={false} />
          {children}
        </BarChart>
      ))(selectYDomain);
      expect(spy.mock.lastCall?.[0]).toEqual([0, 30]);
    });

    it('should cover the rows inside of the Brush', () => {
      expect(domainOf(<Brush startIndex={0} endIndex={2} />)).toEqual([0, 30]);
      expect(domainOf(<Brush startIndex={4} endIndex={4} />)).toEqual([0, 4]);
    });

    it('should cover the ErrorBars of the rows inside of the Brush', () => {
      const errorBar = <ErrorBar dataKey="err" />;
      expect(domainOf(null, errorBar)).toEqual([0, 77]);
      expect(domainOf(<Brush startIndex={0} endIndex={2} />, errorBar)).toEqual([0, 35]);
    });
  });
});
