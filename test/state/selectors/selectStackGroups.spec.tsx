import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import React from 'react';
import { RechartsRootState } from '../../../src/state/store';
import { selectStackGroups, selectUnfilteredCartesianItems } from '../../../src/state/selectors/axisSelectors';
import { selectStackedMinPointSizeShift } from '../../../src/state/selectors/barSelectors';
import {
  shouldReturnFromInitialState,
  shouldReturnUndefinedOutOfContext,
  useAppSelectorWithStableTest,
} from '../../helper/selectorTestHelpers';
import { useIsPanorama } from '../../../src/context/PanoramaContext';
import { Area, AreaChart, Bar, BarChart, Legend, LegendPayload, Tooltip, XAxis, YAxis } from '../../../src';
import { PageData } from '../../_data';
import { createSelectorTestCase } from '../../helper/createSelectorTestCase';
import { assertNotNull } from '../../helper/assertNotNull';
import { expectLastCalledWith } from '../../helper/expectLastCalledWith';
import type { StackedGraphicalItem } from '../../../src/state/types/StackedGraphicalItem';

describe('selectStackGroups', () => {
  const selector = (state: RechartsRootState) => selectStackGroups(state, 'xAxis', 0, false);

  shouldReturnUndefinedOutOfContext(selector);
  shouldReturnFromInitialState(selector, {});

  it('should return empty object in an empty BarChart', () => {
    const stackGroupsSpy = vi.fn();
    const Comp = (): null => {
      const isPanorama = useIsPanorama();
      stackGroupsSpy(useAppSelectorWithStableTest(state => selectStackGroups(state, 'xAxis', 0, isPanorama)));
      return null;
    };
    render(
      <BarChart width={100} height={100}>
        <Comp />
      </BarChart>,
    );
    expect(stackGroupsSpy).toHaveBeenLastCalledWith({});
    expect(stackGroupsSpy).toHaveBeenCalledTimes(1);
  });

  it('should return object keyed by stack IDs, with bar settings and stacked data', () => {
    const stackGroupsSpy = vi.fn();
    const Comp = (): null => {
      const isPanorama = useIsPanorama();
      stackGroupsSpy(useAppSelectorWithStableTest(state => selectStackGroups(state, 'xAxis', 0, isPanorama)));
      return null;
    };
    render(
      <BarChart width={100} height={100} data={PageData}>
        <Bar dataKey="uv" stackId="a" />
        <Bar dataKey="pv" stackId="a" />
        <Bar dataKey="uv" stackId="b" />
        <Bar dataKey="amt" stackId="b" />
        <Comp />
      </BarChart>,
    );
    expectLastCalledWith(stackGroupsSpy, {
      a: {
        graphicalItems: [
          {
            id: expect.stringMatching('^recharts-bar-[:a-z0-9]+$'),
            barSize: undefined,
            data: undefined,
            dataKey: 'uv',
            hasCustomShape: false,
            hide: false,
            isPanorama: false,
            maxBarSize: undefined,
            minPointSize: 0,
            stackId: 'a',
            type: 'bar',
            xAxisId: 0,
            yAxisId: 0,
            zAxisId: 0,
          },
          {
            id: expect.stringMatching('^recharts-bar-[:a-z0-9]+$'),
            barSize: undefined,
            data: undefined,
            dataKey: 'pv',
            hasCustomShape: false,
            hide: false,
            isPanorama: false,
            maxBarSize: undefined,
            minPointSize: 0,
            stackId: 'a',
            type: 'bar',
            xAxisId: 0,
            yAxisId: 0,
            zAxisId: 0,
          },
        ],
        stackedData: expect.toBeRechartsStackedData([
          [
            [0, 400],
            [0, 300],
            [0, 300],
            [0, 200],
            [0, 278],
            [0, 189],
          ],
          [
            [400, 2800],
            [300, 4867],
            [300, 1698],
            [200, 10000],
            [278, 4186],
            [189, 4989],
          ],
        ]),
      },
      b: {
        graphicalItems: [
          {
            id: expect.stringMatching('^recharts-bar-[:a-z0-9]+$'),
            barSize: undefined,
            data: undefined,
            dataKey: 'uv',
            hasCustomShape: false,
            hide: false,
            isPanorama: false,
            maxBarSize: undefined,
            minPointSize: 0,
            stackId: 'b',
            type: 'bar',
            xAxisId: 0,
            yAxisId: 0,
            zAxisId: 0,
          },
          {
            id: expect.stringMatching('^recharts-bar-[:a-z0-9]+$'),
            barSize: undefined,
            data: undefined,
            dataKey: 'amt',
            hasCustomShape: false,
            hide: false,
            isPanorama: false,
            maxBarSize: undefined,
            minPointSize: 0,
            stackId: 'b',
            type: 'bar',
            xAxisId: 0,
            yAxisId: 0,
            zAxisId: 0,
          },
        ],
        stackedData: expect.toBeRechartsStackedData([
          [
            [0, 400],
            [0, 300],
            [0, 300],
            [0, 200],
            [0, 278],
            [0, 189],
          ],
          [
            [400, 2800],
            [300, 2700],
            [300, 2700],
            [200, 2600],
            [278, 2678],
            [189, 2589],
          ],
        ]),
      },
    });
    expect(stackGroupsSpy).toHaveBeenCalledTimes(2);
  });

  it('should return empty object for Bars without stackId', () => {
    const stackGroupsSpy = vi.fn();
    const Comp = (): null => {
      const isPanorama = useIsPanorama();
      stackGroupsSpy(useAppSelectorWithStableTest(state => selectStackGroups(state, 'xAxis', 0, isPanorama)));
      return null;
    };
    render(
      <BarChart width={100} height={100} data={PageData}>
        <Bar dataKey="uv" />
        <Bar dataKey="pv" />
        <Bar dataKey="amt" />
        <Comp />
      </BarChart>,
    );
    expect(stackGroupsSpy).toHaveBeenLastCalledWith({});
    expect(stackGroupsSpy).toHaveBeenCalledTimes(2);
  });

  describe('when items in chart get hidden and then displayed again', () => {
    function MyTestCase({ children }: { children: React.ReactNode }) {
      const [hiddenItems, setHiddenItems] = React.useState<ReadonlyArray<string>>([]);

      const handleClick = ({ dataKey }: LegendPayload) => {
        if (typeof dataKey !== 'string') {
          return;
        }
        setHiddenItems(prev => (prev.includes(dataKey) ? prev.filter(key => key !== dataKey) : [...prev, dataKey]));
      };

      return (
        <AreaChart width={100} height={100} data={PageData}>
          <Legend onClick={handleClick} />
          <Area dataKey="uv" stackId="a" hide={hiddenItems.includes('uv')} />
          <Area dataKey="pv" stackId="a" hide={hiddenItems.includes('pv')} />
          {children}
        </AreaChart>
      );
    }

    const renderTestCase = createSelectorTestCase(MyTestCase);

    describe('on initial render', () => {
      it('should select two graphical items in stack group in the DOM insertion order', () => {
        const { spy } = renderTestCase((state: RechartsRootState) => selectStackGroups(state, 'xAxis', 0, false));
        const expectedArea1: StackedGraphicalItem = {
          id: expect.stringMatching('^recharts-area-[:a-z0-9]+$'),
          barSize: undefined,
          baseValue: undefined,
          connectNulls: false,
          data: undefined,
          dataKey: 'uv',
          hide: false,
          isPanorama: false,
          stackId: 'a',
          type: 'area',
          xAxisId: 0,
          yAxisId: 0,
          zAxisId: 0,
        };
        const expectedArea2: StackedGraphicalItem = {
          id: expect.stringMatching('^recharts-area-[:a-z0-9]+$'),
          barSize: undefined,
          baseValue: undefined,
          connectNulls: false,
          data: undefined,
          dataKey: 'pv',
          hide: false,
          isPanorama: false,
          stackId: 'a',
          type: 'area',
          xAxisId: 0,
          yAxisId: 0,
          zAxisId: 0,
        };
        expectLastCalledWith(spy, {
          a: {
            graphicalItems: [expectedArea1, expectedArea2],
            stackedData: expect.toBeRechartsStackedData([
              [
                [0, 400],
                [0, 300],
                [0, 300],
                [0, 200],
                [0, 278],
                [0, 189],
              ],
              [
                [400, 2800],
                [300, 4867],
                [300, 1698],
                [200, 10000],
                [278, 4186],
                [189, 4989],
              ],
            ]),
          },
        });
        expect(spy).toHaveBeenCalledTimes(2);
      });
    });

    describe('after hiding one item and displaying it again', () => {
      // https://github.com/recharts/recharts/issues/5992
      it('should keep the order of graphical items in stack group', () => {
        const { container, spy } = renderTestCase((state: RechartsRootState) =>
          selectStackGroups(state, 'xAxis', 0, false),
        );

        expectLastCalledWith(spy, {
          a: expect.objectContaining({
            graphicalItems: [
              expect.objectContaining({ dataKey: 'uv', hide: false }),
              expect.objectContaining({ dataKey: 'pv', hide: false }),
            ],
          }),
        });
        expect(spy).toHaveBeenCalledTimes(2);

        const legendItems = container.querySelectorAll('.recharts-legend-item');
        assertNotNull(legendItems);
        expect(legendItems).toHaveLength(2);
        const uvItem = legendItems[1];
        expect(uvItem.textContent).toBe('uv');
        act(() => {
          fireEvent.click(uvItem);
        });

        expectLastCalledWith(spy, {
          a: expect.objectContaining({
            graphicalItems: [expect.objectContaining({ dataKey: 'pv', hide: false })],
          }),
        });
        expect(spy).toHaveBeenCalledTimes(3);

        act(() => {
          fireEvent.click(uvItem);
        });

        expectLastCalledWith(spy, {
          a: expect.objectContaining({
            graphicalItems: [
              // This should be in the same order as before hiding
              expect.objectContaining({ dataKey: 'uv', hide: false }),
              expect.objectContaining({ dataKey: 'pv', hide: false }),
            ],
          }),
        });
        expect(spy).toHaveBeenCalledTimes(4);
      });
    });
  });

  describe('reverseStackOrder', () => {
    it('should reverse the order of graphical items and stacked data when reverseStackOrder is true', () => {
      const stackGroupsSpy = vi.fn();
      const Comp = (): null => {
        const isPanorama = useIsPanorama();
        stackGroupsSpy(useAppSelectorWithStableTest(state => selectStackGroups(state, 'xAxis', 0, isPanorama)));
        return null;
      };
      render(
        <BarChart width={100} height={100} data={PageData} reverseStackOrder>
          <Bar dataKey="uv" stackId="a" />
          <Bar dataKey="pv" stackId="a" />
          <Comp />
        </BarChart>,
      );
      expectLastCalledWith(stackGroupsSpy, {
        a: {
          graphicalItems: [
            // Order should be reversed compared to JSX order
            {
              id: expect.stringMatching('^recharts-bar-[:a-z0-9]+$'),
              barSize: undefined,
              data: undefined,
              dataKey: 'pv',
              hasCustomShape: false,
              hide: false,
              isPanorama: false,
              maxBarSize: undefined,
              minPointSize: 0,
              stackId: 'a',
              type: 'bar',
              xAxisId: 0,
              yAxisId: 0,
              zAxisId: 0,
            },
            {
              id: expect.stringMatching('^recharts-bar-[:a-z0-9]+$'),
              barSize: undefined,
              data: undefined,
              dataKey: 'uv',
              hasCustomShape: false,
              hide: false,
              isPanorama: false,
              maxBarSize: undefined,
              minPointSize: 0,
              stackId: 'a',
              type: 'bar',
              xAxisId: 0,
              yAxisId: 0,
              zAxisId: 0,
            },
          ],
          stackedData: expect.toBeRechartsStackedData([
            // Stacked data order should also be reversed
            [
              [0, 2400],
              [0, 4567],
              [0, 1398],
              [0, 9800],
              [0, 3908],
              [0, 4800],
            ],
            [
              [2400, 2800],
              [4567, 4867],
              [1398, 1698],
              [9800, 10000],
              [3908, 4186],
              [4800, 4989],
            ],
          ]),
        },
      });
      expect(stackGroupsSpy).toHaveBeenCalledTimes(2);
    });

    it('should maintain original order when reverseStackOrder is false', () => {
      const stackGroupsSpy = vi.fn();
      const Comp = (): null => {
        const isPanorama = useIsPanorama();
        stackGroupsSpy(useAppSelectorWithStableTest(state => selectStackGroups(state, 'xAxis', 0, isPanorama)));
        return null;
      };
      render(
        <BarChart width={100} height={100} data={PageData} reverseStackOrder={false}>
          <Bar dataKey="uv" stackId="a" />
          <Bar dataKey="pv" stackId="a" />
          <Comp />
        </BarChart>,
      );
      expectLastCalledWith(stackGroupsSpy, {
        a: {
          graphicalItems: [
            // Order should match JSX order
            {
              id: expect.stringMatching('^recharts-bar-[:a-z0-9]+$'),
              barSize: undefined,
              data: undefined,
              dataKey: 'uv',
              hasCustomShape: false,
              hide: false,
              isPanorama: false,
              maxBarSize: undefined,
              minPointSize: 0,
              stackId: 'a',
              type: 'bar',
              xAxisId: 0,
              yAxisId: 0,
              zAxisId: 0,
            },
            {
              id: expect.stringMatching('^recharts-bar-[:a-z0-9]+$'),
              barSize: undefined,
              data: undefined,
              dataKey: 'pv',
              hasCustomShape: false,
              hide: false,
              isPanorama: false,
              maxBarSize: undefined,
              minPointSize: 0,
              stackId: 'a',
              type: 'bar',
              xAxisId: 0,
              yAxisId: 0,
              zAxisId: 0,
            },
          ],
          stackedData: expect.toBeRechartsStackedData([
            [
              [0, 400],
              [0, 300],
              [0, 300],
              [0, 200],
              [0, 278],
              [0, 189],
            ],
            [
              [400, 2800],
              [300, 4867],
              [300, 1698],
              [200, 10000],
              [278, 4186],
              [189, 4989],
            ],
          ]),
        },
      });
      expect(stackGroupsSpy).toHaveBeenCalledTimes(2);
    });
  });

  describe('when Tooltip uses a non-default axisId', () => {
    const data = [
      { name: 'A', other: 'x', uv: 10, pv: 20 },
      { name: 'B', other: 'x', uv: 30, pv: 40 },
    ];
    const renderChart = (tooltipAxisId?: number) =>
      createSelectorTestCase(({ children }) => (
        <BarChart width={100} height={100} data={data}>
          <XAxis xAxisId={0} dataKey="name" allowDuplicatedCategory={false} />
          <XAxis xAxisId={1} dataKey="other" allowDuplicatedCategory={false} />
          <YAxis />
          <Bar dataKey="uv" stackId="a" xAxisId={0} />
          <Bar dataKey="pv" stackId="a" xAxisId={0} />
          <Tooltip axisId={tooltipAxisId} />
          {children}
        </BarChart>
      ));

    it('should key stacked data by the items category axis, not by the Tooltip axis', () => {
      const renderTestCase = renderChart(1);
      const { spy } = renderTestCase((state: RechartsRootState) => selectStackGroups(state, 'yAxis', 0, false));
      expectLastCalledWith(spy, {
        a: expect.objectContaining({
          stackedData: expect.toBeRechartsStackedData([
            [
              [0, 10],
              [0, 30],
            ],
            [
              [10, 30],
              [30, 70],
            ],
          ]),
        }),
      });
    });

    it('should produce the same stacked data as the default Tooltip axis', () => {
      const expected = {
        a: expect.objectContaining({
          stackedData: expect.toBeRechartsStackedData([
            [
              [0, 10],
              [0, 30],
            ],
            [
              [10, 30],
              [30, 70],
            ],
          ]),
        }),
      };
      const defaultRender = renderChart();
      const defaultCase = defaultRender((state: RechartsRootState) => selectStackGroups(state, 'yAxis', 0, false));
      expectLastCalledWith(defaultCase.spy, expected);
      const customRender = renderChart(1);
      const customCase = customRender((state: RechartsRootState) => selectStackGroups(state, 'yAxis', 0, false));
      expectLastCalledWith(customCase.spy, expected);
    });
  });

  describe('when stacked series use different category axes with different dataKeys', () => {
    const data = [
      { name: 'A', other: 'x', uv: 10, pv: 20 },
      { name: 'B', other: 'y', uv: 30, pv: 40 },
    ];

    it('should keep each series aligned with its own data rows', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <BarChart width={400} height={300} data={data}>
          <XAxis xAxisId={0} dataKey="name" allowDuplicatedCategory={false} />
          <XAxis xAxisId={1} dataKey="other" allowDuplicatedCategory={false} />
          <YAxis />
          <Bar dataKey="uv" stackId="uv" xAxisId={0} isAnimationActive={false} />
          <Bar dataKey="pv" stackId="pv" xAxisId={1} isAnimationActive={false} />
          {children}
        </BarChart>
      ));
      const { container, spy } = renderTestCase((state: RechartsRootState) =>
        selectStackGroups(state, 'yAxis', 0, false),
      );

      expectLastCalledWith(spy, {
        uv: expect.objectContaining({
          stackedData: expect.toBeRechartsStackedData([
            [
              [0, 10],
              [0, 30],
            ],
          ]),
        }),
        pv: expect.objectContaining({
          stackedData: expect.toBeRechartsStackedData([
            [
              [0, 20],
              [0, 40],
            ],
          ]),
        }),
      });
      expect(container.querySelectorAll('.recharts-bar-rectangle')).toHaveLength(4);
    });
  });

  describe('when the shared category axis repeats labels with allowDuplicatedCategory=false', () => {
    const data = [
      { name: 'A', uv: 10, pv: 20 },
      { name: 'A', uv: 30, pv: 40 },
      { name: 'B', uv: 50, pv: 60 },
    ];

    it('should keep a stack row per data row and render the later label at its own x', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <BarChart width={400} height={300} data={data}>
          <XAxis xAxisId={0} dataKey="name" allowDuplicatedCategory={false} />
          <XAxis xAxisId={1} />
          <YAxis />
          <Tooltip axisId={1} />
          <Bar dataKey="uv" stackId="a" xAxisId={0} isAnimationActive={false} />
          <Bar dataKey="pv" stackId="a" xAxisId={0} isAnimationActive={false} />
          {children}
        </BarChart>
      ));
      const { container, spy } = renderTestCase((state: RechartsRootState) =>
        selectStackGroups(state, 'yAxis', 0, false),
      );

      expectLastCalledWith(spy, {
        a: expect.objectContaining({
          stackedData: expect.toBeRechartsStackedData([
            [
              [0, 10],
              [0, 30],
              [0, 50],
            ],
            [
              [10, 30],
              [30, 70],
              [50, 110],
            ],
          ]),
        }),
      });
      const xs = Array.from(container.querySelectorAll('.recharts-bar-rectangle path')).map(path =>
        Number(/^M\s*([-\d.]+),/.exec(path.getAttribute('d') ?? '')?.[1]),
      );
      expect(xs).toHaveLength(6);
      expect(new Set(xs).size).toBe(2);
      expect(xs.filter(x => x === xs[0])).toHaveLength(4);
    });

    it('should keep a series own rows aligned by category when the other series repeats a label', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <BarChart width={400} height={300} data={data}>
          <XAxis xAxisId={0} dataKey="name" allowDuplicatedCategory={false} />
          <XAxis xAxisId={1} />
          <YAxis />
          <Tooltip axisId={1} />
          <Bar dataKey="uv" stackId="a" xAxisId={0} isAnimationActive={false} />
          <Bar
            data={[
              { name: 'A', pv: 100 },
              { name: 'B', pv: 200 },
            ]}
            dataKey="pv"
            stackId="a"
            xAxisId={0}
            isAnimationActive={false}
          />
          {children}
        </BarChart>
      ));
      const { spy } = renderTestCase((state: RechartsRootState) => selectStackGroups(state, 'yAxis', 0, false));

      expectLastCalledWith(spy, {
        a: expect.objectContaining({
          stackedData: expect.toBeRechartsStackedData([
            [
              [0, 10],
              [0, 30],
              [0, 50],
            ],
            [
              [10, 110],
              [50, 250],
            ],
          ]),
        }),
      });
    });
  });

  describe('when stacked bars list their categories in a different order', () => {
    it('should keep each bar rows in its own order', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <BarChart
          width={400}
          height={300}
          data={[
            { name: 'A', uv: 10 },
            { name: 'B', uv: 20 },
          ]}
        >
          <XAxis xAxisId={0} dataKey="name" allowDuplicatedCategory={false} />
          <XAxis xAxisId={1} />
          <YAxis />
          <Tooltip axisId={1} />
          <Bar dataKey="uv" stackId="a" xAxisId={0} isAnimationActive={false} />
          <Bar
            data={[
              { name: 'B', pv: 30 },
              { name: 'A', pv: 40 },
            ]}
            dataKey="pv"
            stackId="a"
            xAxisId={0}
            isAnimationActive={false}
          />
          {children}
        </BarChart>
      ));
      const { spy } = renderTestCase((state: RechartsRootState) => selectStackGroups(state, 'yAxis', 0, false));

      expectLastCalledWith(spy, {
        a: expect.objectContaining({
          stackedData: expect.toBeRechartsStackedData([
            [
              [0, 10],
              [0, 20],
            ],
            [
              [20, 50],
              [10, 50],
            ],
          ]),
        }),
      });
    });

    it('should shift minPointSize inflation to the matching category row when series orders differ', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <BarChart
          width={400}
          height={300}
          data={[
            { name: 'A', uv: 0 },
            { name: 'B', uv: 20 },
          ]}
        >
          <XAxis dataKey="name" allowDuplicatedCategory={false} />
          <YAxis />
          <Bar dataKey="uv" stackId="a" minPointSize={10} isAnimationActive={false} />
          <Bar
            data={[
              { name: 'B', pv: 30 },
              { name: 'A', pv: 40 },
            ]}
            dataKey="pv"
            stackId="a"
            isAnimationActive={false}
          />
          {children}
        </BarChart>
      ));
      const { spy } = renderTestCase((state: RechartsRootState) => {
        const bar = selectUnfilteredCartesianItems(state).find(item => item.dataKey === 'pv');
        return bar == null ? undefined : selectStackedMinPointSizeShift(state, bar.id, false);
      });

      expectLastCalledWith(spy, [0, 10]);
    });
  });

  describe('when a stacked bar uses a different category axis', () => {
    it('should keep category rows for same-axis series when a third series uses another axis', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <BarChart
          width={400}
          height={300}
          data={[
            { name: 'A', other: 'x', uv: 10, cv: 100 },
            { name: 'B', other: 'y', uv: 20, cv: 200 },
          ]}
        >
          <XAxis xAxisId={0} dataKey="name" allowDuplicatedCategory={false} />
          <XAxis xAxisId={1} dataKey="other" allowDuplicatedCategory={false} />
          <YAxis />
          <Bar dataKey="uv" stackId="a" xAxisId={0} isAnimationActive={false} />
          <Bar
            data={[
              { name: 'B', pv: 30 },
              { name: 'A', pv: 40 },
            ]}
            dataKey="pv"
            stackId="a"
            xAxisId={0}
            isAnimationActive={false}
          />
          <Bar dataKey="cv" stackId="b" xAxisId={1} isAnimationActive={false} />
          {children}
        </BarChart>
      ));
      const { spy } = renderTestCase((state: RechartsRootState) => selectStackGroups(state, 'yAxis', 0, false));

      expectLastCalledWith(spy, {
        a: expect.objectContaining({
          stackedData: expect.toBeRechartsStackedData([
            [
              [0, 10],
              [0, 20],
            ],
            [
              [20, 50],
              [10, 50],
            ],
          ]),
        }),
        b: expect.objectContaining({
          stackedData: expect.toBeRechartsStackedData([
            [
              [0, 100],
              [0, 200],
            ],
          ]),
        }),
      });
    });
  });
});
