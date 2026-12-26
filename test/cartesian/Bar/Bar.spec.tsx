import React from 'react';
import { beforeEach, describe, expect, it, test, vi } from 'vitest';
import { act, fireEvent } from '@testing-library/react';
import { scaleLinear } from 'victory-vendor/d3-scale';
import { renderWithStrictMode } from '../../helper/renderWithStrictMode';
import {
  Bar,
  BarChart,
  BarProps,
  Brush,
  CustomScaleDefinition,
  DefaultZIndexes,
  Legend,
  LegendType,
  Tooltip,
  XAxis,
  YAxis,
} from '../../../src';
import {
  allCartesianChartsExcept,
  AreaChartCase,
  BarChartCase,
  CartesianChartTestCase,
  ComposedChartCase,
  FunnelChartCase,
  includingCompact,
  LineChartCase,
} from '../../helper/parameterizedTestCases';
import { useAppSelector } from '../../../src/state/hooks';
import { CartesianGraphicalItemSettings } from '../../../src/state/graphicalItemsSlice';
import { expectActiveBars, expectBars, getAllBarPaths, getAllBars } from '../../helper/expectBars';
import { expectLabels } from '../../helper/expectLabel';
import { createSelectorTestCase, rechartsTestRender } from '../../helper/createSelectorTestCase';
import {
  expectTooltipCoordinate,
  expectTooltipPayload,
  showTooltipOnCoordinate,
} from '../../component/Tooltip/tooltipTestHelpers';
import { selectActiveTooltipIndex, selectTooltipAxisTicks } from '../../../src/state/selectors/tooltipSelectors';
import { selectBarRectangles } from '../../../src/state/selectors/barSelectors';
import { barChartMouseHoverTooltipSelector } from '../../component/Tooltip/tooltipMouseHoverSelectors';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { noInteraction, TooltipState } from '../../../src/state/tooltipSlice';
import { assertNotNull } from '../../helper/assertNotNull';
import { BarSettings } from '../../../src/state/types/BarSettings';
import { expectLastCalledWith } from '../../helper/expectLastCalledWith';
import { userEventSetup } from '../../helper/userEventSetup';
import { assertZIndexLayerOrder } from '../../helper/assertZIndexLayerOrder';
import { noop } from '../../../src/util/DataUtils';

type TestCase = CartesianChartTestCase;

const chartsThatSupportBar: ReadonlyArray<TestCase> = [ComposedChartCase, BarChartCase];

const chartsThatDoNotSupportBar: ReadonlyArray<TestCase> = includingCompact(
  // both AreaChart and LineChart will now render Bar but ... differently.
  // also FunnelChart renders bars now!
  allCartesianChartsExcept([...chartsThatSupportBar, LineChartCase, AreaChartCase, FunnelChartCase]),
);

const data = [
  { x: 10, y: 50, width: 20, height: 50, value: 100, label: 'test1' },
  { x: 50, y: 50, width: 20, height: 50, value: 200, label: 'test2' },
  { x: 90, y: 50, width: 20, height: 50, value: 300, label: 'test3' },
  { x: 130, y: 50, width: 20, height: 50, value: 400, label: 'test4' },
  { x: 170, y: 50, width: 20, height: 50, value: 500, label: 'test5' },
];

describe.each(chartsThatSupportBar)('<Bar /> as a child of $testName', ({ ChartElement }) => {
  it(`should render rectangles in horizontal Bar`, () => {
    const { container } = renderWithStrictMode(
      <ChartElement layout="horizontal" data={data}>
        <Bar isAnimationActive={false} dataKey="value" />
      </ChartElement>,
    );

    expectBars(container, [
      {
        d: 'M 14.8,413.3333 h 78 v 81.6667 h -78 Z',
        height: '81.6667',
        radius: '0',
        width: '78',
        x: '14.8',
        y: '413.3333',
      },
      {
        d: 'M 112.8,331.6667 h 78 v 163.3333 h -78 Z',
        height: '163.3333',
        radius: '0',
        width: '78',
        x: '112.8',
        y: '331.6667',
      },
      {
        d: 'M 210.8,250 h 78 v 245 h -78 Z',
        height: '245',
        radius: '0',
        width: '78',
        x: '210.8',
        y: '250',
      },
      {
        d: 'M 308.8,168.3333 h 78 v 326.6667 h -78 Z',
        height: '326.6667',
        radius: '0',
        width: '78',
        x: '308.8',
        y: '168.3333',
      },
      {
        d: 'M 406.8,86.6667 h 78 v 408.3333 h -78 Z',
        height: '408.3333',
        radius: '0',
        width: '78',
        x: '406.8',
        y: '86.6667',
      },
    ]);
  });

  it(`should render rectangles when wrapped in custom Component`, () => {
    const MyBar = (props: BarProps) => <Bar {...props} />;
    const { container } = renderWithStrictMode(
      <ChartElement layout="horizontal" data={data}>
        <MyBar isAnimationActive={false} dataKey="value" />
      </ChartElement>,
    );

    expectBars(container, [
      {
        d: 'M 14.8,413.3333 h 78 v 81.6667 h -78 Z',
        height: '81.6667',
        radius: '0',
        width: '78',
        x: '14.8',
        y: '413.3333',
      },
      {
        d: 'M 112.8,331.6667 h 78 v 163.3333 h -78 Z',
        height: '163.3333',
        radius: '0',
        width: '78',
        x: '112.8',
        y: '331.6667',
      },
      {
        d: 'M 210.8,250 h 78 v 245 h -78 Z',
        height: '245',
        radius: '0',
        width: '78',
        x: '210.8',
        y: '250',
      },
      {
        d: 'M 308.8,168.3333 h 78 v 326.6667 h -78 Z',
        height: '326.6667',
        radius: '0',
        width: '78',
        x: '308.8',
        y: '168.3333',
      },
      {
        d: 'M 406.8,86.6667 h 78 v 408.3333 h -78 Z',
        height: '408.3333',
        radius: '0',
        width: '78',
        x: '406.8',
        y: '86.6667',
      },
    ]);
  });

  it(`should render rectangles in vertical Bar`, () => {
    const { container } = renderWithStrictMode(
      <ChartElement layout="vertical" data={data}>
        <YAxis type="category" />
        <XAxis type="number" />
        <Bar isAnimationActive={false} dataKey="value" />
      </ChartElement>,
    );

    expectBars(container, [
      {
        x: '65',
        y: '14.2',
        width: '71.6667',
        height: '74',
        radius: '0',
        d: 'M 65,14.2 h 71.6667 v 74 h -71.6667 Z',
      },
      {
        x: '65',
        y: '106.2',
        width: '143.3333',
        height: '74',
        radius: '0',
        d: 'M 65,106.2 h 143.3333 v 74 h -143.3333 Z',
      },
      {
        x: '65',
        y: '198.2',
        width: '215',
        height: '74',
        radius: '0',
        d: 'M 65,198.2 h 215 v 74 h -215 Z',
      },
      {
        x: '65',
        y: '290.2',
        width: '286.6667',
        height: '74',
        radius: '0',
        d: 'M 65,290.2 h 286.6667 v 74 h -286.6667 Z',
      },
      {
        x: '65',
        y: '382.2',
        width: '358.3333',
        height: '74',
        radius: '0',
        d: 'M 65,382.2 h 358.3333 v 74 h -358.3333 Z',
      },
    ]);
  });

  it("Don't render any rectangle when data is empty", () => {
    const { container } = renderWithStrictMode(
      <ChartElement data={[]}>
        <Bar dataKey="value" />
      </ChartElement>,
    );

    expectBars(container, []);
  });

  describe('with explicit ID prop', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <ChartElement layout="horizontal" data={data}>
        <Bar isAnimationActive={false} dataKey="value" id="test-bar-id" />
        <XAxis allowDataOverflow />
        {children}
      </ChartElement>
    ));

    it('should pass id prop to an element in the DOM', () => {
      const { container } = renderTestCase();

      const bar = container.querySelector('#test-bar-id');
      assertNotNull(bar);
      expect(bar.tagName).toBe('g');
      expect(bar.classList.value).toBe('recharts-layer recharts-bar');
    });

    it('should set the ID on the clipPath, if it needs clipping', () => {
      const { container } = renderTestCase();

      const clipPath = container.querySelector('#clipPath-test-bar-id');
      assertNotNull(clipPath);
      expect(clipPath.tagName).toBe('clipPath');
    });
  });

  describe('barSize', () => {
    it('should make bars wider in horizontal chart', () => {
      const barSize = 79;
      const { container } = renderWithStrictMode(
        <ChartElement layout="horizontal" data={data}>
          <Bar isAnimationActive={false} dataKey="value" barSize={barSize} />
        </ChartElement>,
      );

      expectBars(container, [
        {
          x: '15',
          y: '413.3333',
          width: '79',
          height: '81.6667',
          radius: '0',
          d: 'M 15,413.3333 h 79 v 81.6667 h -79 Z',
        },
        {
          x: '113',
          y: '331.6667',
          width: '79',
          height: '163.3333',
          radius: '0',
          d: 'M 113,331.6667 h 79 v 163.3333 h -79 Z',
        },
        {
          x: '211',
          y: '250',
          width: '79',
          height: '245',
          radius: '0',
          d: 'M 211,250 h 79 v 245 h -79 Z',
        },
        {
          x: '309',
          y: '168.3333',
          width: '79',
          height: '326.6667',
          radius: '0',
          d: 'M 309,168.3333 h 79 v 326.6667 h -79 Z',
        },
        {
          x: '407',
          y: '86.6667',
          width: '79',
          height: '408.3333',
          radius: '0',
          d: 'M 407,86.6667 h 79 v 408.3333 h -79 Z',
        },
      ]);
    });

    it('should make bars narrower in horizontal chart', () => {
      const barSize = 77;
      const { container } = renderWithStrictMode(
        <ChartElement layout="horizontal" data={data}>
          <Bar isAnimationActive={false} dataKey="value" barSize={barSize} />
        </ChartElement>,
      );

      expectBars(container, [
        {
          x: '16',
          y: '413.3333',
          width: '77',
          height: '81.6667',
          radius: '0',
          d: 'M 16,413.3333 h 77 v 81.6667 h -77 Z',
        },
        {
          x: '114',
          y: '331.6667',
          width: '77',
          height: '163.3333',
          radius: '0',
          d: 'M 114,331.6667 h 77 v 163.3333 h -77 Z',
        },
        {
          x: '212',
          y: '250',
          width: '77',
          height: '245',
          radius: '0',
          d: 'M 212,250 h 77 v 245 h -77 Z',
        },
        {
          x: '310',
          y: '168.3333',
          width: '77',
          height: '326.6667',
          radius: '0',
          d: 'M 310,168.3333 h 77 v 326.6667 h -77 Z',
        },
        {
          x: '408',
          y: '86.6667',
          width: '77',
          height: '408.3333',
          radius: '0',
          d: 'M 408,86.6667 h 77 v 408.3333 h -77 Z',
        },
      ]);
    });

    it('should make bars taller in vertical chart', () => {
      const barSize = 74;
      const { container } = renderWithStrictMode(
        <ChartElement layout="vertical" data={data}>
          <YAxis type="category" />
          <XAxis type="number" />
          <Bar isAnimationActive={false} dataKey="value" barSize={barSize} />
        </ChartElement>,
      );

      expectBars(container, [
        {
          d: 'M 65,14 h 71.6667 v 74 h -71.6667 Z',
          height: '74',
          radius: '0',
          width: '71.6667',
          x: '65',
          y: '14',
        },
        {
          d: 'M 65,106 h 143.3333 v 74 h -143.3333 Z',
          height: '74',
          radius: '0',
          width: '143.3333',
          x: '65',
          y: '106',
        },
        {
          d: 'M 65,198 h 215 v 74 h -215 Z',
          height: '74',
          radius: '0',
          width: '215',
          x: '65',
          y: '198',
        },
        {
          d: 'M 65,290 h 286.6667 v 74 h -286.6667 Z',
          height: '74',
          radius: '0',
          width: '286.6667',
          x: '65',
          y: '290',
        },
        {
          d: 'M 65,382 h 358.3333 v 74 h -358.3333 Z',
          height: '74',
          radius: '0',
          width: '358.3333',
          x: '65',
          y: '382',
        },
      ]);
    });

    it('should make bars shorter in vertical chart', () => {
      const barSize = 72;
      const { container } = renderWithStrictMode(
        <ChartElement layout="vertical" data={data}>
          <YAxis type="category" />
          <XAxis type="number" />
          <Bar isAnimationActive={false} dataKey="value" barSize={barSize} />
        </ChartElement>,
      );

      expectBars(container, [
        {
          d: 'M 65,15 h 71.6667 v 72 h -71.6667 Z',
          height: '72',
          radius: '0',
          width: '71.6667',
          x: '65',
          y: '15',
        },
        {
          d: 'M 65,107 h 143.3333 v 72 h -143.3333 Z',
          height: '72',
          radius: '0',
          width: '143.3333',
          x: '65',
          y: '107',
        },
        {
          d: 'M 65,199 h 215 v 72 h -215 Z',
          height: '72',
          radius: '0',
          width: '215',
          x: '65',
          y: '199',
        },
        {
          d: 'M 65,291 h 286.6667 v 72 h -286.6667 Z',
          height: '72',
          radius: '0',
          width: '286.6667',
          x: '65',
          y: '291',
        },
        {
          d: 'M 65,383 h 358.3333 v 72 h -358.3333 Z',
          height: '72',
          radius: '0',
          width: '358.3333',
          x: '65',
          y: '383',
        },
      ]);
    });
  });

  describe('maxBarSize', () => {
    it('should do nothing if bars are already smaller than the maxBarSize', () => {
      const { container } = renderWithStrictMode(
        <ChartElement layout="horizontal" data={data}>
          <Bar isAnimationActive={false} dataKey="value" maxBarSize={79} />
        </ChartElement>,
      );

      expectBars(container, [
        {
          d: 'M 14.8,413.3333 h 78 v 81.6667 h -78 Z',
          height: '81.6667',
          radius: '0',
          width: '78',
          x: '14.8',
          y: '413.3333',
        },
        {
          d: 'M 112.8,331.6667 h 78 v 163.3333 h -78 Z',
          height: '163.3333',
          radius: '0',
          width: '78',
          x: '112.8',
          y: '331.6667',
        },
        {
          d: 'M 210.8,250 h 78 v 245 h -78 Z',
          height: '245',
          radius: '0',
          width: '78',
          x: '210.8',
          y: '250',
        },
        {
          d: 'M 308.8,168.3333 h 78 v 326.6667 h -78 Z',
          height: '326.6667',
          radius: '0',
          width: '78',
          x: '308.8',
          y: '168.3333',
        },
        {
          d: 'M 406.8,86.6667 h 78 v 408.3333 h -78 Z',
          height: '408.3333',
          radius: '0',
          width: '78',
          x: '406.8',
          y: '86.6667',
        },
      ]);
    });

    it('should change all bars width when bars are larger than the maxBarSize', () => {
      const maxBarSize = 77;
      const { container } = renderWithStrictMode(
        <ChartElement layout="horizontal" data={data}>
          <Bar isAnimationActive={false} dataKey="value" maxBarSize={maxBarSize} />
        </ChartElement>,
      );

      expectBars(container, [
        {
          d: 'M 15.3,413.3333 h 77 v 81.6667 h -77 Z',
          height: '81.6667',
          radius: '0',
          width: String(maxBarSize),
          x: '15.3',
          y: '413.3333',
        },
        {
          d: 'M 113.3,331.6667 h 77 v 163.3333 h -77 Z',
          height: '163.3333',
          radius: '0',
          width: String(maxBarSize),
          x: '113.3',
          y: '331.6667',
        },
        {
          d: 'M 211.3,250 h 77 v 245 h -77 Z',
          height: '245',
          radius: '0',
          width: String(maxBarSize),
          x: '211.3',
          y: '250',
        },
        {
          d: 'M 309.3,168.3333 h 77 v 326.6667 h -77 Z',
          height: '326.6667',
          radius: '0',
          width: String(maxBarSize),
          x: '309.3',
          y: '168.3333',
        },
        {
          d: 'M 407.3,86.6667 h 77 v 408.3333 h -77 Z',
          height: '408.3333',
          radius: '0',
          width: String(maxBarSize),
          x: '407.3',
          y: '86.6667',
        },
      ]);
    });

    it('should do nothing if barSize is set', () => {
      const maxBarSize = 77;
      const { container } = renderWithStrictMode(
        <ChartElement layout="horizontal" data={data}>
          <Bar isAnimationActive={false} dataKey="value" maxBarSize={maxBarSize} barSize={maxBarSize + 5} />
        </ChartElement>,
      );

      expectBars(container, [
        {
          d: 'M 13,413.3333 h 82 v 81.6667 h -82 Z',
          height: '81.6667',
          radius: '0',
          width: '82',
          x: '13',
          y: '413.3333',
        },
        {
          d: 'M 111,331.6667 h 82 v 163.3333 h -82 Z',
          height: '163.3333',
          radius: '0',
          width: '82',
          x: '111',
          y: '331.6667',
        },
        {
          d: 'M 209,250 h 82 v 245 h -82 Z',
          height: '245',
          radius: '0',
          width: '82',
          x: '209',
          y: '250',
        },
        {
          d: 'M 307,168.3333 h 82 v 326.6667 h -82 Z',
          height: '326.6667',
          radius: '0',
          width: '82',
          x: '307',
          y: '168.3333',
        },
        {
          d: 'M 405,86.6667 h 82 v 408.3333 h -82 Z',
          height: '408.3333',
          radius: '0',
          width: '82',
          x: '405',
          y: '86.6667',
        },
      ]);
    });

    it('should do nothing in vertical chart if all bars are smaller than the maxBarSize', () => {
      const { container } = renderWithStrictMode(
        <ChartElement layout="vertical" data={data}>
          <YAxis type="category" />
          <XAxis type="number" />
          <Bar isAnimationActive={false} dataKey="value" maxBarSize={74} />
        </ChartElement>,
      );

      expectBars(container, [
        {
          x: '65',
          y: '14.2',
          width: '71.6667',
          height: '74',
          radius: '0',
          d: 'M 65,14.2 h 71.6667 v 74 h -71.6667 Z',
        },
        {
          x: '65',
          y: '106.2',
          width: '143.3333',
          height: '74',
          radius: '0',
          d: 'M 65,106.2 h 143.3333 v 74 h -143.3333 Z',
        },
        {
          x: '65',
          y: '198.2',
          width: '215',
          height: '74',
          radius: '0',
          d: 'M 65,198.2 h 215 v 74 h -215 Z',
        },
        {
          x: '65',
          y: '290.2',
          width: '286.6667',
          height: '74',
          radius: '0',
          d: 'M 65,290.2 h 286.6667 v 74 h -286.6667 Z',
        },
        {
          x: '65',
          y: '382.2',
          width: '358.3333',
          height: '74',
          radius: '0',
          d: 'M 65,382.2 h 358.3333 v 74 h -358.3333 Z',
        },
      ]);
    });

    it('should change all bars height in vertical chart if all bars are larger than the maxBarSize', () => {
      const maxBarSize = 72;
      const { container } = renderWithStrictMode(
        <ChartElement layout="vertical" data={data}>
          <YAxis type="category" />
          <XAxis type="number" />
          <Bar isAnimationActive={false} dataKey="value" maxBarSize={maxBarSize} />
        </ChartElement>,
      );

      expectBars(container, [
        {
          x: '65',
          y: '15.2',
          width: '71.6667',
          height: '72',
          radius: '0',
          d: 'M 65,15.2 h 71.6667 v 72 h -71.6667 Z',
        },
        {
          x: '65',
          y: '107.2',
          width: '143.3333',
          height: '72',
          radius: '0',
          d: 'M 65,107.2 h 143.3333 v 72 h -143.3333 Z',
        },
        {
          x: '65',
          y: '199.2',
          width: '215',
          height: '72',
          radius: '0',
          d: 'M 65,199.2 h 215 v 72 h -215 Z',
        },
        {
          x: '65',
          y: '291.2',
          width: '286.6667',
          height: '72',
          radius: '0',
          d: 'M 65,291.2 h 286.6667 v 72 h -286.6667 Z',
        },
        {
          x: '65',
          y: '383.2',
          width: '358.3333',
          height: '72',
          radius: '0',
          d: 'M 65,383.2 h 358.3333 v 72 h -358.3333 Z',
        },
      ]);
    });

    it('should do nothing if barSize is set in vertical chart', () => {
      const maxBarSize = 72;
      const { container } = renderWithStrictMode(
        <ChartElement layout="vertical" data={data}>
          <YAxis type="category" />
          <XAxis type="number" />
          <Bar isAnimationActive={false} dataKey="value" maxBarSize={maxBarSize} barSize={maxBarSize + 7} />
        </ChartElement>,
      );

      expectBars(container, [
        {
          x: '65',
          y: '12',
          width: '71.6667',
          height: '79',
          radius: '0',
          d: 'M 65,12 h 71.6667 v 79 h -71.6667 Z',
        },
        {
          x: '65',
          y: '104',
          width: '143.3333',
          height: '79',
          radius: '0',
          d: 'M 65,104 h 143.3333 v 79 h -143.3333 Z',
        },
        {
          x: '65',
          y: '196',
          width: '215',
          height: '79',
          radius: '0',
          d: 'M 65,196 h 215 v 79 h -215 Z',
        },
        {
          x: '65',
          y: '288',
          width: '286.6667',
          height: '79',
          radius: '0',
          d: 'M 65,288 h 286.6667 v 79 h -286.6667 Z',
        },
        {
          x: '65',
          y: '380',
          width: '358.3333',
          height: '79',
          radius: '0',
          d: 'M 65,380 h 358.3333 v 79 h -358.3333 Z',
        },
      ]);
    });
  });

  describe('With background', () => {
    const composedDataWithBackground = [
      {
        x: 10,
        y: 50,
        width: 20,
        height: 20,
        value: 40,
        label: 'test',
        background: { x: 10, y: 50, width: 20, height: 50 },
      },
      {
        x: 50,
        y: 50,
        width: 20,
        height: 50,
        value: 100,
        label: 'test',
        background: { x: 50, y: 50, width: 20, height: 50 },
      },
    ];

    it('Will create a background Rectangle with the passed in props', () => {
      const { container } = renderWithStrictMode(
        <ChartElement data={composedDataWithBackground}>
          <Bar background={{ fill: '#000' }} dataKey="value" />
        </ChartElement>,
      );

      expect(container.querySelectorAll('.recharts-bar-background-rectangle')).toHaveLength(
        composedDataWithBackground.length,
      );

      expectBars(container, []);
    });

    it('Will accept a function for the background prop', () => {
      const className = 'test-custom-background';
      const backgroundComponent = () => {
        return <div className={className} />;
      };
      const { container } = renderWithStrictMode(
        <ChartElement data={composedDataWithBackground}>
          <Bar background={backgroundComponent} dataKey="value" />
        </ChartElement>,
      );

      expect(container.querySelectorAll(`.${className}`)).toHaveLength(composedDataWithBackground.length);
    });

    it('should pass props to the custom background function', () => {
      const expectedProps = {
        className: 'recharts-bar-background-rectangle',
        dataKey: 'value',
        fill: '#eee',
        height: 490,
        index: expect.any(Number),
        isActive: false,
        label: 'test',
        onMouseEnter: expect.any(Function),
        onMouseLeave: expect.any(Function),
        onClick: expect.any(Function),
        originalDataIndex: expect.any(Number),
        payload: {
          background: {
            height: 50,
            width: 20,
            x: expect.any(Number),
            y: 50,
          },
          height: expect.any(Number),
          label: 'test',
          value: expect.any(Number),
          width: 20,
          x: expect.any(Number),
          y: 50,
        },
        stackedBarStart: expect.any(Number),
        width: 196,
        x: expect.any(Number),
        y: 5,
        parentViewBox: {
          height: expect.any(Number),
          width: expect.any(Number),
          x: expect.any(Number),
          y: expect.any(Number),
        },
      };
      const backgroundComponent = (props: unknown) => {
        expect.soft(props).toEqual(expectedProps);
        return <></>;
      };
      renderWithStrictMode(
        <ChartElement data={composedDataWithBackground}>
          <Bar background={backgroundComponent} dataKey="value" />
        </ChartElement>,
      );
    });
  });

  describe('label', () => {
    describe('as boolean', () => {
      it('should draw default labels when label = true', () => {
        const { container } = renderWithStrictMode(
          <ChartElement data={data}>
            <Bar isAnimationActive={false} label dataKey="value" />
          </ChartElement>,
        );
        const labels = container.querySelectorAll('.recharts-text.recharts-label');
        expect(labels).toHaveLength(data.length);
        labels.forEach(l => {
          expect(l).toHaveAttribute('x', expect.any(String));
          expect(l).toHaveAttribute('y', expect.any(String));
          expect(l).toHaveAttribute('height', expect.any(String));
          expect(l).toHaveAttribute('offset', '5');
          expect(l).toHaveAttribute('text-anchor', 'middle');
          expect(l).toHaveAttribute('width', '78');
          expect(l).toHaveStyle({ fill: '#808080' });
        });
      });

      it('should not draw labels while animating', () => {
        const { container } = renderWithStrictMode(
          <ChartElement data={data}>
            <Bar isAnimationActive label dataKey="value" />
          </ChartElement>,
        );
        const labels = container.querySelectorAll('.recharts-text.recharts-label');
        expect(labels).toHaveLength(0);
      });

      it('should not draw labels when label = false', () => {
        const { container } = renderWithStrictMode(
          <ChartElement data={data}>
            <Bar isAnimationActive={false} label={false} dataKey="value" />
          </ChartElement>,
        );
        const labels = container.querySelectorAll('.recharts-text.recharts-label');
        expect(labels).toHaveLength(0);
      });
    });

    describe('as svg properties object', () => {
      it('should draw labels and add extra props from the object', () => {
        const { container } = renderWithStrictMode(
          <ChartElement data={data}>
            <Bar
              isAnimationActive={false}
              label={{
                fill: 'red',
                elevation: 9,
              }}
              dataKey="value"
            />
          </ChartElement>,
        );
        expectLabels(container, [
          {
            height: '81.66666666666669',
            offset: '5',
            textContent: '100',
            width: '78',
            x: '53.8',
            y: '454.16666666666663',
          },
          {
            height: '163.33333333333326',
            offset: '5',
            textContent: '200',
            width: '78',
            x: '151.8',
            y: '413.33333333333337',
          },
          {
            height: '245',
            offset: '5',
            textContent: '300',
            width: '78',
            x: '249.8',
            y: '372.5',
          },
          {
            height: '326.66666666666663',
            offset: '5',
            textContent: '400',
            width: '78',
            x: '347.8',
            y: '331.6666666666667',
          },
          {
            height: '408.33333333333337',
            offset: '5',
            textContent: '500',
            width: '78',
            x: '445.8',
            y: '290.83333333333337',
          },
        ]);
      });

      it('should overwrite the recharts-label className but keep recharts-text className', () => {
        const { container } = renderWithStrictMode(
          <ChartElement data={data}>
            <Bar
              isAnimationActive={false}
              label={{
                className: 'my-test-class',
              }}
              dataKey="value"
            />
          </ChartElement>,
        );
        const labels = container.querySelectorAll('.recharts-text.recharts-label');
        expect(labels).toHaveLength(0);
        const customLabels = container.querySelectorAll('.my-test-class');
        expect(customLabels).toHaveLength(data.length);
        customLabels.forEach(l => {
          expect(l).toHaveAttribute('class', 'recharts-text my-test-class');
        });
      });
    });

    describe('as function', () => {
      it('should pass props to the label function', () => {
        const spy = vi.fn().mockReturnValue(null);
        renderWithStrictMode(
          <ChartElement data={data}>
            <Bar isAnimationActive={false} label={spy} dataKey="value" />
          </ChartElement>,
        );
        expect(spy).toHaveBeenCalledTimes(data.length * 2);
        expect(spy).toBeCalledWith(
          {
            angle: 0,
            height: expect.any(Number),
            index: expect.any(Number),
            offset: 5,
            parentViewBox: {
              height: expect.any(Number),
              width: expect.any(Number),
              x: expect.any(Number),
              y: expect.any(Number),
            },
            textBreakAll: false,
            position: 'middle',
            value: expect.any(Number),
            viewBox: {
              height: expect.any(Number),
              width: expect.any(Number),
              lowerWidth: expect.any(Number),
              upperWidth: expect.any(Number),
              x: expect.any(Number),
              y: 413.3333333333333,
            },
            width: expect.any(Number),
            x: expect.any(Number),
            y: expect.any(Number),
            zIndex: 0,
          },
          {}, // second argument is a ref object
        );
      });

      it('should render what the label function returned', () => {
        const labelFn = () => <g className="my-mock-class" />;
        const { container } = renderWithStrictMode(
          <ChartElement data={data}>
            <Bar isAnimationActive={false} label={labelFn} dataKey="value" />
          </ChartElement>,
        );
        const labels = container.querySelectorAll('.my-mock-class');
        expect(labels).toHaveLength(data.length);
        labels.forEach(l => {
          expect.soft(l).not.toHaveAttribute('x');
          expect.soft(l).not.toHaveAttribute('y');
          expect.soft(l).not.toHaveAttribute('height');
          expect.soft(l).not.toHaveAttribute('offset');
          expect.soft(l).not.toHaveAttribute('text-anchor');
          expect.soft(l).not.toHaveAttribute('width');
          expect.soft(l).not.toHaveAttribute('fill');
        });
      });
    });

    describe('as a custom Element', () => {
      it(`should render what the function returned, and then inject extra sneaky props in it
                - but not all of them, and not the same as in the other ways of rendering labels`, () => {
        const MyLabel = <g className="my-mock-class" />;
        const { container } = renderWithStrictMode(
          <ChartElement data={data}>
            <Bar isAnimationActive={false} label={MyLabel} dataKey="value" />
          </ChartElement>,
        );

        expectLabels(
          container,
          [
            {
              height: '81.66666666666669',
              offset: '5',
              textContent: '',
              width: '78',
              x: '14.8',
              y: '413.3333333333333',
            },
            {
              height: '163.33333333333326',
              offset: '5',
              textContent: '',
              width: '78',
              x: '112.8',
              y: '331.66666666666674',
            },
            {
              height: '245',
              offset: '5',
              textContent: '',
              width: '78',
              x: '210.8',
              y: '250',
            },
            {
              height: '326.66666666666663',
              offset: '5',
              textContent: '',
              width: '78',
              x: '308.8',
              y: '168.33333333333337',
            },
            {
              height: '408.33333333333337',
              offset: '5',
              textContent: '',
              width: '78',
              x: '406.8',
              y: '86.66666666666666',
            },
          ],
          '.my-mock-class',
        );
      });
    });
  });

  describe('minPointSize', () => {
    const highLowData = [
      { name: 'test1', value: 10000 },
      { name: 'test2', value: 0 },
      { name: 'test3', value: 1 },
    ];

    it('should pass props to the minPointSize function', () => {
      const spy = vi.fn().mockImplementation(() => 5);
      renderWithStrictMode(
        <ChartElement data={highLowData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Bar isAnimationActive={false} minPointSize={spy} dataKey="value" />
        </ChartElement>,
      );
      // this is called 4*length in regular chart, but only 1*length in compact charts.
      // expect(spy).toHaveBeenCalledTimes(highLowData.length);
      // expect it to be called with the value and the value's index
      expect(spy).toBeCalledWith(expect.any(Number), expect.any(Number));
    });

    it('should ignore 0 value bars when minPointSize is undefined, and render the small bars really really small', () => {
      const { container } = renderWithStrictMode(
        <ChartElement data={highLowData}>
          <XAxis dataKey="name" />
          <Bar isAnimationActive={false} dataKey="value" />
        </ChartElement>,
      );

      expectBars(container, [
        {
          x: '21.3333',
          y: '5',
          width: '131',
          height: '460',
          radius: '0',
          d: 'M 21.3333,5 h 131 v 460 h -131 Z',
        },
        {
          x: '348',
          y: '464.954',
          width: '131',
          height: '0.046',
          radius: '0',
          d: 'M 348,464.954 h 131 v 0.046 h -131 Z',
        },
      ]);
    });

    it('should assign minimum height to low value bars if minPointSize is a number', () => {
      const { container } = renderWithStrictMode(
        <ChartElement data={highLowData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Bar isAnimationActive={false} minPointSize={5} dataKey="value" />
        </ChartElement>,
      );

      expectBars(container, [
        {
          x: '79.3333',
          y: '5',
          width: '115',
          height: '460',
          radius: '0',
          d: 'M 79.3333,5 h 115 v 460 h -115 Z',
        },
        {
          x: '222.6667',
          y: '460',
          width: '115',
          height: '5',
          radius: '0',
          d: 'M 222.6667,460 h 115 v 5 h -115 Z',
        },
        {
          x: '366',
          y: '460',
          width: '115',
          height: '5',
          radius: '0',
          d: 'M 366,460 h 115 v 5 h -115 Z',
        },
      ]);
    });

    it('should assign minimum width, in a vertical chart', () => {
      const { container } = renderWithStrictMode(
        <ChartElement data={highLowData} layout="vertical">
          <XAxis dataKey="value" type="number" />
          <YAxis dataKey="name" type="category" />
          <Bar isAnimationActive={false} minPointSize={5} dataKey="value" />
        </ChartElement>,
      );

      expectBars(container, [
        {
          x: '65',
          y: '20.3333',
          width: '430',
          height: '123',
          radius: '0',
          d: 'M 65,20.3333 h 430 v 123 h -430 Z',
        },
        {
          x: '65',
          y: '173.6667',
          width: '5',
          height: '123',
          radius: '0',
          d: 'M 65,173.6667 h 5 v 123 h -5 Z',
        },
        {
          x: '65',
          y: '327',
          width: '5',
          height: '123',
          radius: '0',
          d: 'M 65,327 h 5 v 123 h -5 Z',
        },
      ]);
    });

    it('should render with varying minPointSize as per function results', () => {
      const { container } = renderWithStrictMode(
        <ChartElement data={highLowData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Bar
            isAnimationActive={false}
            minPointSize={(value: number | undefined | null) => (value != null && value > 0 ? 2 : 0)}
            dataKey="value"
          />
        </ChartElement>,
      );
      /*
       expect only 2 rects, the one with 0 value does not render
       value of 100 should have height greater than 1
       value of 1 should have height greater than 0 due to minPointSize
      */
      expectBars(container, [
        {
          x: '79.3333',
          y: '5',
          width: '115',
          height: '460',
          radius: '0',
          d: 'M 79.3333,5 h 115 v 460 h -115 Z',
        },
        {
          x: '366',
          y: '463',
          width: '115',
          height: '2',
          radius: '0',
          d: 'M 366,463 h 115 v 2 h -115 Z',
        },
      ]);
    });
  });

  describe('state integration', () => {
    it('should report its props to redux state, and remove them when removed from DOM', () => {
      const spy = vi.fn();
      const Comp = (): null => {
        const cartesianItems = useAppSelector(state => state.graphicalItems.cartesianItems);
        spy(cartesianItems);
        return null;
      };

      const { rerender } = renderWithStrictMode(
        <ChartElement data={data}>
          <Bar dataKey="value" xAxisId={7} yAxisId={9} stackId="q" hide minPointSize={3} maxBarSize={90} barSize={13} />
          <Comp />
        </ChartElement>,
      );
      const expected: ReadonlyArray<BarSettings> = [
        {
          id: expect.stringMatching('^recharts-bar-[:a-z0-9]+$'),
          isPanorama: false,
          type: 'bar',
          data: undefined,
          dataKey: 'value',
          xAxisId: 7,
          yAxisId: 9,
          zAxisId: 0,
          stackId: 'q',
          hide: true,
          barSize: 13,
          minPointSize: 3,
          maxBarSize: 90,
          hasCustomShape: false,
          strokeWidth: undefined,
        },
      ];
      expectLastCalledWith(spy, expected);

      rerender(
        <ChartElement data={data}>
          <Comp />
        </ChartElement>,
      );
      expectLastCalledWith(spy, []);
    });

    it('should report default props to redux state', () => {
      const spy = vi.fn();
      const Comp = (): null => {
        const cartesianItems = useAppSelector(state => state.graphicalItems.cartesianItems);
        spy(cartesianItems);
        return null;
      };

      renderWithStrictMode(
        <ChartElement data={data}>
          <Bar dataKey="value" />
          <Comp />
        </ChartElement>,
      );
      const expected: ReadonlyArray<CartesianGraphicalItemSettings> = [
        {
          id: expect.stringMatching('^recharts-bar-[:a-z0-9]+$'),
          isPanorama: false,
          type: 'bar',
          data: undefined,
          dataKey: 'value',
          xAxisId: 0,
          yAxisId: 0,
          zAxisId: 0,
          stackId: undefined,
          hide: false,
          barSize: undefined,
          minPointSize: 0,
          maxBarSize: undefined,
          hasCustomShape: false,
          strokeWidth: undefined,
        },
      ];
      expectLastCalledWith(spy, expected);
    });

    it('should report data defined directly on the Bar to redux state, https://github.com/recharts/recharts/issues/3985', () => {
      const spy = vi.fn();
      const Comp = (): null => {
        const cartesianItems = useAppSelector(state => state.graphicalItems.cartesianItems);
        spy(cartesianItems);
        return null;
      };
      const ownData = [{ value: 1 }, { value: 2 }];

      renderWithStrictMode(
        <ChartElement>
          <Bar dataKey="value" data={ownData} />
          <Comp />
        </ChartElement>,
      );
      const expected: ReadonlyArray<BarSettings> = [
        {
          id: expect.stringMatching('^recharts-bar-[:a-z0-9]+$'),
          isPanorama: false,
          type: 'bar',
          data: ownData,
          dataKey: 'value',
          xAxisId: 0,
          yAxisId: 0,
          zAxisId: 0,
          stackId: undefined,
          hide: false,
          barSize: undefined,
          minPointSize: 0,
          maxBarSize: undefined,
          hasCustomShape: false,
          strokeWidth: undefined,
        },
      ];
      expectLastCalledWith(spy, expected);
    });
  });

  describe('own data, https://github.com/recharts/recharts/issues/3985', () => {
    it('renders Bar using its own data prop even when the chart root has no data', () => {
      const ownData = [
        { name: 'A', value: 10 },
        { name: 'B', value: 20 },
      ];

      const { container } = renderWithStrictMode(
        <ChartElement>
          <XAxis dataKey="name" />
          <YAxis />
          <Bar dataKey="value" data={ownData} isAnimationActive={false} />
        </ChartElement>,
      );

      expect(getAllBars(container)).toHaveLength(2);
    });
  });
});

describe('minPointSize in a stacked bar chart, https://github.com/recharts/recharts/issues/2460', () => {
  it('shifts a stack segment outward instead of overlapping the segment inflated by minPointSize below it (horizontal layout)', () => {
    const stackData = [{ name: 'a', small: 1, big: 100 }];

    const { container } = renderWithStrictMode(
      <BarChart width={200} height={400} data={stackData}>
        <XAxis dataKey="name" />
        <YAxis />
        <Bar dataKey="small" stackId="s" minPointSize={20} isAnimationActive={false} />
        <Bar dataKey="big" stackId="s" minPointSize={20} isAnimationActive={false} />
      </BarChart>,
    );

    const [smallSegment, bigSegment] = getAllBarPaths(container);
    const smallY = Number(smallSegment.getAttribute('y'));
    const smallHeight = Number(smallSegment.getAttribute('height'));
    const bigY = Number(bigSegment.getAttribute('y'));
    const bigHeight = Number(bigSegment.getAttribute('height'));

    // the inflated "small" segment keeps its own base edge fixed...
    expect(smallHeight).toBe(20);
    // ...and the "big" segment on top of it is pushed up by exactly the same amount it was inflated by,
    // so its bottom edge lands exactly where the small segment's top edge is - no overlap, no gap.
    expect(bigY + bigHeight).toBeCloseTo(smallY, 5);
  });

  it('shifts a stack segment outward instead of overlapping the segment inflated by minPointSize before it (vertical layout)', () => {
    const stackData = [{ name: 'a', small: 1, big: 100 }];

    const { container } = renderWithStrictMode(
      <BarChart layout="vertical" width={400} height={200} data={stackData}>
        <XAxis type="number" />
        <YAxis dataKey="name" type="category" />
        <Bar dataKey="small" stackId="s" minPointSize={20} isAnimationActive={false} />
        <Bar dataKey="big" stackId="s" minPointSize={20} isAnimationActive={false} />
      </BarChart>,
    );

    const [smallSegment, bigSegment] = getAllBarPaths(container);
    const smallX = Number(smallSegment.getAttribute('x'));
    const smallWidth = Number(smallSegment.getAttribute('width'));
    const bigX = Number(bigSegment.getAttribute('x'));

    expect(smallWidth).toBe(20);
    // the "big" segment starts exactly where the inflated "small" segment ends - no overlap, no gap.
    expect(bigX).toBeCloseTo(smallX + smallWidth, 5);
  });

  it('cascades the shift across more than two segments in the same stack', () => {
    const stackData = [{ name: 'a', s1: 50, s2: 1, s3: 50 }];

    const { container } = renderWithStrictMode(
      <BarChart width={200} height={400} data={stackData}>
        <XAxis dataKey="name" />
        <YAxis domain={[0, 101]} />
        <Bar dataKey="s1" stackId="s" minPointSize={20} isAnimationActive={false} />
        <Bar dataKey="s2" stackId="s" minPointSize={20} isAnimationActive={false} />
        <Bar dataKey="s3" stackId="s" minPointSize={20} isAnimationActive={false} />
      </BarChart>,
    );

    const [seg1, seg2, seg3] = Array.from(getAllBarPaths(container)).map(path => ({
      y: Number(path.getAttribute('y')),
      height: Number(path.getAttribute('height')),
    }));

    expect(seg2.y + seg2.height).toBeCloseTo(seg1.y, 5);
    expect(seg3.y + seg3.height).toBeCloseTo(seg2.y, 5);
  });

  it.each([
    { name: 'negative', row: { name: 'a', small: -1, opposite: 50, same: -50 } },
    { name: 'positive', row: { name: 'a', small: 1, opposite: -50, same: 50 } },
  ])(
    'shifts only the segments on the same side of zero when stackOffset="sign" and the $name segment is inflated',
    ({ row }) => {
      const renderSegments = (minPointSize: number): ReadonlyArray<{ top: number; bottom: number }> => {
        const { container } = renderWithStrictMode(
          <BarChart width={200} height={400} data={[row]} stackOffset="sign">
            <XAxis dataKey="name" />
            <YAxis domain={[-100, 100]} />
            <Bar dataKey="small" stackId="s" minPointSize={minPointSize} isAnimationActive={false} />
            <Bar dataKey="opposite" stackId="s" isAnimationActive={false} />
            <Bar dataKey="same" stackId="s" isAnimationActive={false} />
          </BarChart>,
        );
        return Array.from(getAllBarPaths(container)).map(path => {
          const y = Number(path.getAttribute('y'));
          const height = Number(path.getAttribute('height'));
          return { top: Math.min(y, y + height), bottom: Math.max(y, y + height) };
        });
      };

      const [, naturalOpposite] = renderSegments(0);
      const [small, opposite, same] = renderSegments(20);

      expect(small.bottom - small.top).toBeCloseTo(20, 5);
      // the segment on the other side still starts from zero
      expect(opposite).toEqual(naturalOpposite);
      // the segment on the same side stays attached to the inflated one
      if (row.small < 0) {
        expect(same.top).toBeCloseTo(small.bottom, 5);
      } else {
        expect(same.bottom).toBeCloseTo(small.top, 5);
      }
    },
  );

  it('still avoids overlap when a Brush selects data after the first row', () => {
    const stackData = [
      { name: 'skipped', small: 50, big: 50 },
      { name: 'a', small: 1, big: 100 },
    ];

    const { container } = renderWithStrictMode(
      <BarChart width={200} height={400} data={stackData}>
        <XAxis dataKey="name" />
        <YAxis />
        <Bar dataKey="small" stackId="s" minPointSize={20} isAnimationActive={false} />
        <Bar dataKey="big" stackId="s" minPointSize={20} isAnimationActive={false} />
        <Brush dataKey="name" startIndex={1} endIndex={1} x={0} y={370} width={200} height={20} />
      </BarChart>,
    );

    // The Brush zooms the chart, so it draws the bars of both rows: each series has the skipped row first.
    const [, smallSegment, , bigSegment] = getAllBarPaths(container);
    const smallY = Number(smallSegment.getAttribute('y'));
    const smallHeight = Number(smallSegment.getAttribute('height'));
    const bigY = Number(bigSegment.getAttribute('y'));
    const bigHeight = Number(bigSegment.getAttribute('height'));

    expect(smallHeight).toBe(20);
    expect(bigY + bigHeight).toBeCloseTo(smallY, 5);
  });
});

describe.each(chartsThatSupportBar)('<Bar /> as a child of $testName', ({ ChartElement }) => {
  /**
   * legend does not render in the compact chart so that's why this excludes the compact cases
   */
  describe('legendType', () => {
    const allLegendTypesExceptNone: ReadonlyArray<LegendType> = [
      'circle',
      'cross',
      'diamond',
      'line',
      'plainline',
      'rect',
      'square',
      'star',
      'triangle',
      'wye',
    ];

    test.each(allLegendTypesExceptNone)('should render legendType %s', legendType => {
      const { container } = renderWithStrictMode(
        <ChartElement data={data}>
          <Bar dataKey="value" legendType={legendType} />
          <Legend />
        </ChartElement>,
      );
      const legendIcon = container.querySelectorAll('.recharts-legend-item-text');
      expect(legendIcon).toHaveLength(1);
    });

    it('should not render any legend if legendType = none', () => {
      const { container } = renderWithStrictMode(
        <ChartElement data={data}>
          <Bar dataKey="value" legendType="none" />
          <Legend />
        </ChartElement>,
      );
      const legendIcon = container.querySelectorAll('.recharts-legend-item-text');
      expect(legendIcon).toHaveLength(0);
    });
  });
});

describe.each(chartsThatDoNotSupportBar)('<Bar /> as a child of $testName', ({ ChartElement }) => {
  it('should not render anything', () => {
    const { container } = renderWithStrictMode(
      <ChartElement data={data}>
        <Bar isAnimationActive={false} dataKey="value" data-testid="customized-bar" />
      </ChartElement>,
    );

    expect(container.querySelectorAll('.recharts-bar-rectangle')).toHaveLength(0);
  });
});

describe('mouse interactions in stacked bar: https://github.com/recharts/recharts/issues/5124', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 100, height: 100 });
  });

  const stackedData = [{ x: 1, y: 2 }];

  describe('with Tooltip shared=true', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => {
      return (
        <BarChart data={stackedData} width={100} height={100}>
          <Bar activeBar dataKey="x" stackId="1" isAnimationActive={false} />
          <Bar activeBar dataKey="y" stackId="1" isAnimationActive={false} />
          <Tooltip shared isAnimationActive={false} />
          {children}
        </BarChart>
      );
    });

    it('should render two bars on the same index', () => {
      const { container } = renderTestCase();
      expectBars(container, [
        {
          d: 'M 14,65 h 72 v 30 h -72 Z',
          height: '30',
          radius: '0',
          width: '72',
          x: '14',
          y: '65',
        },
        {
          d: 'M 14,5 h 72 v 60 h -72 Z',
          height: '60',
          radius: '0',
          width: '72',
          x: '14',
          y: '5',
        },
      ]);
    });

    it('should render all bars inactive before user interaction', () => {
      const { container } = renderTestCase();
      const bars = getAllBars(container);
      expectActiveBars(container, []);
      expect(bars).toHaveLength(2);
    });

    it('should show tooltip when hovering over a chart', () => {
      const { container, spy } = renderTestCase(selectActiveTooltipIndex);
      expectLastCalledWith(spy, null);

      showTooltipOnCoordinate(container, barChartMouseHoverTooltipSelector, { clientX: 10, clientY: 10 });
      expectLastCalledWith(spy, '0');
      expectTooltipPayload(container, '0', ['x : 1', 'y : 2']);
    });

    it('should show tooltip somewhere close to the mouse cursor', () => {
      mockGetBoundingClientRect({
        width: 10,
        height: 10,
      });
      const { container } = renderTestCase();

      showTooltipOnCoordinate(container, barChartMouseHoverTooltipSelector, { clientX: 10, clientY: 10 });
      expectTooltipCoordinate(container, { x: 60, y: 20 });

      showTooltipOnCoordinate(container, barChartMouseHoverTooltipSelector, { clientX: 20, clientY: 20 });
      expectTooltipCoordinate(container, { x: 60, y: 30 });
    });

    it('should make both bars active when hovering over the chart', () => {
      const { container } = renderTestCase();

      expectActiveBars(container, []);

      showTooltipOnCoordinate(container, barChartMouseHoverTooltipSelector, { clientX: 10, clientY: 10 });

      act(() => {
        // Second timer is to show the active bar after it had the first inactive render so that it could start its CSS transition
        vi.runOnlyPendingTimers();
      });

      expectActiveBars(container, [
        {
          d: 'M 14,65 h 72 v 30 h -72 Z',
          height: '30',
          radius: '0',
          width: '72',
          x: '14',
          y: '65',
        },
        {
          d: 'M 14,5 h 72 v 60 h -72 Z',
          height: '60',
          radius: '0',
          width: '72',
          x: '14',
          y: '5',
        },
      ]);
    });
  });

  describe('with Tooltip shared=false', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => {
      return (
        <BarChart data={stackedData} width={100} height={100}>
          <Bar activeBar dataKey="x" stackId="1" isAnimationActive={false} />
          <Bar activeBar dataKey="y" stackId="1" isAnimationActive={false} />
          <Tooltip shared={false} isAnimationActive={false} />
          {children}
        </BarChart>
      );
    });

    it('should render two bars on the same index', () => {
      const { container } = renderTestCase();
      expectBars(container, [
        {
          d: 'M 14,65 h 72 v 30 h -72 Z',
          height: '30',
          radius: '0',
          width: '72',
          x: '14',
          y: '65',
        },
        {
          d: 'M 14,5 h 72 v 60 h -72 Z',
          height: '60',
          radius: '0',
          width: '72',
          x: '14',
          y: '5',
        },
      ]);
    });

    it('should render all bars inactive before user interaction', () => {
      const { container } = renderTestCase();
      const bars = getAllBars(container);

      expectActiveBars(container, []);
      expect(bars).toHaveLength(2);
    });

    it('should show tooltip when hovering over a bar', () => {
      const { container, spy } = renderTestCase(selectActiveTooltipIndex);
      expectLastCalledWith(spy, null);

      const bars = getAllBars(container);
      showTooltipOnCoordinate(bars[0], undefined, { clientX: 10, clientY: 10 });
      expectLastCalledWith(spy, '0');
      expectTooltipPayload(container, '', ['x : 1']);
    });

    it('should select tooltip axis ticks', () => {
      const { spy } = renderTestCase(selectTooltipAxisTicks);
      expectLastCalledWith(spy, [
        {
          coordinate: 50,
          index: 0,
          offset: 45,
          value: 0,
        },
      ]);
    });

    it('should update tooltip interaction state after mouse hover', () => {
      const { container, spy } = renderTestCase(state => state.tooltip);
      const expectedStateBeforeHover: TooltipState = {
        axisInteraction: {
          click: noInteraction,
          hover: noInteraction,
        },
        itemInteraction: {
          click: noInteraction,
          hover: noInteraction,
        },
        keyboardInteraction: noInteraction,
        settings: {
          active: undefined,
          axisId: 0,
          defaultIndex: undefined,
          shared: false,
          trigger: 'hover',
        },
        syncInteraction: {
          ...noInteraction,
          label: undefined,
          sourceViewBox: undefined,
        },
        tooltipItemPayloads: [
          {
            dataDefinedOnItem: undefined,
            getPosition: noop,
            getEntryColor: expect.any(Function),
            settings: {
              color: undefined,
              dataKey: 'x',
              fill: undefined,
              graphicalItemId: expect.stringMatching(/^recharts-bar-.+/),
              hide: false,
              name: 'x',
              nameKey: undefined,
              stroke: undefined,
              strokeWidth: undefined,
              type: undefined,
              unit: undefined,
            },
          },
          {
            dataDefinedOnItem: undefined,
            getPosition: noop,
            getEntryColor: expect.any(Function),
            settings: {
              color: undefined,
              dataKey: 'y',
              fill: undefined,
              graphicalItemId: expect.stringMatching(/^recharts-bar-.+/),
              hide: false,
              name: 'y',
              nameKey: undefined,
              stroke: undefined,
              strokeWidth: undefined,
              type: undefined,
              unit: undefined,
            },
          },
        ],
      };
      expectLastCalledWith(spy, expectedStateBeforeHover);

      const bars = getAllBars(container);
      showTooltipOnCoordinate(bars[0], undefined, { clientX: 10, clientY: 10 });

      const expectedStateAfterHover: TooltipState = {
        axisInteraction: {
          click: noInteraction,
          hover: noInteraction,
        },
        itemInteraction: {
          click: noInteraction,
          hover: {
            active: true,
            coordinate: {
              x: 50,
              y: 80,
            },
            dataKey: 'x',
            index: '0',
            graphicalItemId: expect.stringMatching(/^recharts-bar-.+/),
          },
        },
        keyboardInteraction: noInteraction,
        settings: {
          active: undefined,
          axisId: 0,
          defaultIndex: undefined,
          shared: false,
          trigger: 'hover',
        },
        syncInteraction: {
          ...noInteraction,
          label: undefined,
          sourceViewBox: undefined,
        },
        tooltipItemPayloads: [
          {
            dataDefinedOnItem: undefined,
            getPosition: noop,
            getEntryColor: expect.any(Function),
            settings: {
              color: undefined,
              dataKey: 'x',
              fill: undefined,
              graphicalItemId: expect.stringMatching(/^recharts-bar-.+/),
              hide: false,
              name: 'x',
              nameKey: undefined,
              stroke: undefined,
              strokeWidth: undefined,
              type: undefined,
              unit: undefined,
            },
          },
          {
            dataDefinedOnItem: undefined,
            getPosition: noop,
            getEntryColor: expect.any(Function),
            settings: {
              color: undefined,
              dataKey: 'y',
              fill: undefined,
              graphicalItemId: expect.stringMatching(/^recharts-bar-.+/),
              hide: false,
              name: 'y',
              nameKey: undefined,
              stroke: undefined,
              strokeWidth: undefined,
              type: undefined,
              unit: undefined,
            },
          },
        ],
      };
      expectLastCalledWith(spy, expectedStateAfterHover);
    });

    it('should show tooltip somewhere close to the mouse cursor', () => {
      mockGetBoundingClientRect({
        width: 10,
        height: 10,
      });
      const { container } = renderTestCase();

      const bars = getAllBars(container);
      showTooltipOnCoordinate(bars[0], undefined, { clientX: 10, clientY: 10 });
      expectTooltipCoordinate(container, { x: 60, y: 60 });

      showTooltipOnCoordinate(bars[0], undefined, { clientX: 20, clientY: 20 });
      /*
       * okay so it shows the tooltip at the same place as the last time, not the new mouse position
       * - fine, it's sticking to the item, not the mouse.
       */
      expectTooltipCoordinate(container, { x: 60, y: 60 });

      // let's hover over the second bar and check the coordinate again
      showTooltipOnCoordinate(bars[1], undefined, { clientX: 20, clientY: 20 });
      expectTooltipCoordinate(container, { x: 60, y: 45.00000000000001 });
    });

    it('should make the first bar active - but not the second one - when hovering over it', () => {
      const { container } = renderTestCase();
      const bars = getAllBars(container);
      expectActiveBars(container, []);

      showTooltipOnCoordinate(bars[0], undefined, { clientX: 10, clientY: 10 });
      expectActiveBars(container, [
        {
          d: 'M 14,65 h 72 v 30 h -72 Z',
          height: '30',
          radius: '0',
          width: '72',
          x: '14',
          y: '65',
        },
      ]);
    });
  });

  describe('events', () => {
    it('should fire onClick event when clicking on a bar', async () => {
      const user = userEventSetup();
      const handleClick = vi.fn();
      const { container } = renderWithStrictMode(
        <BarChart width={200} height={200} layout="horizontal" data={data}>
          <Bar isAnimationActive={false} dataKey="value" onClick={handleClick} />
        </BarChart>,
      );

      const bars = getAllBars(container);
      const index = 1;
      await user.click(bars[index]);
      expect(handleClick).toHaveBeenCalledTimes(1);
      expectLastCalledWith(
        handleClick,
        {
          background: {
            height: 190,
            width: 30,
            x: 46.8,
            y: 5,
          },
          height: 63.333333333333314,
          label: 'test2',
          originalDataIndex: 1,
          parentViewBox: {
            height: 200,
            width: 200,
            x: 0,
            y: 0,
          },
          payload: {
            height: 50,
            label: 'test2',
            value: 200,
            width: 20,
            x: 50,
            y: 50,
          },
          stackedBarStart: 195,
          tooltipPosition: {
            x: 61.8,
            y: 163.33333333333334,
          },
          value: 200,
          width: 30,
          x: 46.8,
          y: 131.66666666666669,
        },
        index,
        expect.any(Object),
      );
    });

    it('should fire onMouseOver and onMouseOut events when hovering over a bar', async () => {
      const user = userEventSetup();
      const handleMouseOver = vi.fn();
      const handleMouseOut = vi.fn();

      const { container } = renderWithStrictMode(
        <BarChart width={200} height={200} layout="horizontal" data={data}>
          <Bar isAnimationActive={false} dataKey="value" onMouseOver={handleMouseOver} onMouseOut={handleMouseOut} />
        </BarChart>,
      );

      const bars = getAllBars(container);
      await user.hover(bars[1]);
      expect(handleMouseOver).toHaveBeenCalledTimes(1);
      expectLastCalledWith(
        handleMouseOver,
        {
          background: {
            height: 190,
            width: 30,
            x: 46.8,
            y: 5,
          },
          height: 63.333333333333314,
          label: 'test2',
          originalDataIndex: 1,
          parentViewBox: {
            height: 200,
            width: 200,
            x: 0,
            y: 0,
          },
          payload: {
            height: 50,
            label: 'test2',
            value: 200,
            width: 20,
            x: 50,
            y: 50,
          },
          stackedBarStart: 195,
          tooltipPosition: {
            x: 61.8,
            y: 163.33333333333334,
          },
          value: 200,
          width: 30,
          x: 46.8,
          y: 131.66666666666669,
        },
        1,
        expect.any(Object),
      );

      await user.unhover(bars[1]);
      expect(handleMouseOut).toHaveBeenCalledTimes(1);
      expectLastCalledWith(
        handleMouseOut,
        {
          background: {
            height: 190,
            width: 30,
            x: 46.8,
            y: 5,
          },
          height: 63.333333333333314,
          label: 'test2',
          originalDataIndex: 1,
          parentViewBox: {
            height: 200,
            width: 200,
            x: 0,
            y: 0,
          },
          payload: {
            height: 50,
            label: 'test2',
            value: 200,
            width: 20,
            x: 50,
            y: 50,
          },
          stackedBarStart: 195,
          tooltipPosition: {
            x: 61.8,
            y: 163.33333333333334,
          },
          value: 200,
          width: 30,
          x: 46.8,
          y: 131.66666666666669,
        },
        1,
        expect.any(Object),
      );
    });

    it('should fire onTouchMove and onTouchEnd events when touching a bar', async () => {
      const handleTouchMove = vi.fn();
      const handleTouchEnd = vi.fn();

      const { container } = renderWithStrictMode(
        <BarChart width={200} height={200} layout="horizontal" data={data} throttledEvents={[]}>
          <Bar isAnimationActive={false} dataKey="value" onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd} />
        </BarChart>,
      );

      const bars = getAllBars(container);
      fireEvent.touchMove(bars[0], { touches: [{ clientX: 200, clientY: 200 }] });
      expect(handleTouchMove).toHaveBeenCalledTimes(1);
      expectLastCalledWith(
        handleTouchMove,
        {
          background: {
            height: 190,
            width: 30,
            x: 8.8,
            y: 5,
          },
          height: 31.666666666666657,
          label: 'test1',
          originalDataIndex: 0,
          parentViewBox: {
            height: 200,
            width: 200,
            x: 0,
            y: 0,
          },
          payload: {
            height: 50,
            label: 'test1',
            value: 100,
            width: 20,
            x: 10,
            y: 50,
          },
          stackedBarStart: 195,
          tooltipPosition: {
            x: 23.8,
            y: 179.16666666666669,
          },
          value: 100,
          width: 30,
          x: 8.8,
          y: 163.33333333333334,
        },
        0,
        expect.any(Object),
      );
    });
  });
});

describe('Bar background zIndex', () => {
  const composedDataWithBackground = [
    {
      x: 10,
      y: 50,
      width: 20,
      height: 20,
      value: 40,
      label: 'test',
      background: { x: 10, y: 50, width: 20, height: 50 },
    },
    {
      x: 50,
      y: 50,
      width: 20,
      height: 50,
      value: 100,
      label: 'test',
      background: { x: 50, y: 50, width: 20, height: 50 },
    },
  ];

  it('should use default barBackground zIndex when background prop is true', () => {
    const { container } = rechartsTestRender(
      <BarChart width={500} height={300} data={composedDataWithBackground}>
        <Bar background isAnimationActive={false} dataKey="value" />
      </BarChart>,
    );

    // Background rectangles should be rendered
    const backgroundRects = container.querySelectorAll('.recharts-bar-background-rectangle');
    expect(backgroundRects).toHaveLength(composedDataWithBackground.length);
    const bars = container.querySelectorAll('.recharts-bar-rectangle');
    assertZIndexLayerOrder({ front: bars[0], back: backgroundRects[0] });
  });

  it('should use default barBackground zIndex when background prop is an object without zIndex', () => {
    const { container } = rechartsTestRender(
      <BarChart width={500} height={300} data={composedDataWithBackground}>
        <Bar background={{ fill: '#eee' }} isAnimationActive={false} dataKey="value" />
      </BarChart>,
    );

    const backgroundRects = container.querySelectorAll('.recharts-bar-background-rectangle');
    expect(backgroundRects).toHaveLength(composedDataWithBackground.length);
    const bars = container.querySelectorAll('.recharts-bar-rectangle');
    assertZIndexLayerOrder({ front: bars[0], back: backgroundRects[0] });
  });

  it('should use custom zIndex when background prop is an object with zIndex', () => {
    const customZIndex = DefaultZIndexes.bar + 1;
    const { container } = rechartsTestRender(
      <BarChart width={500} height={300} data={composedDataWithBackground}>
        <Bar background={{ fill: '#eee', zIndex: customZIndex }} isAnimationActive={false} dataKey="value" />
      </BarChart>,
    );
    // because we use custom zIndex, we need to run timers to ensure layers are updated
    act(() => vi.runOnlyPendingTimers());

    const bars = container.querySelectorAll('.recharts-bar-rectangle');
    const backgroundRects = container.querySelectorAll('.recharts-bar-background-rectangle');
    // now with custom zIndex, background should be in front of bars
    assertZIndexLayerOrder({ back: bars[0], front: backgroundRects[0] });
  });

  it('should handle background prop with zIndex as 0', () => {
    const { container } = renderWithStrictMode(
      <BarChart width={500} height={300} data={composedDataWithBackground}>
        <Bar background={{ fill: '#eee', zIndex: 0 }} isAnimationActive={false} dataKey="value" />
      </BarChart>,
    );

    const bars = container.querySelectorAll('.recharts-bar-rectangle');
    const backgroundRects = container.querySelectorAll('.recharts-bar-background-rectangle');
    assertZIndexLayerOrder({ front: bars[0], back: backgroundRects[0] });
  });

  it('should handle negative zIndex values in background prop', () => {
    const { container } = renderWithStrictMode(
      <BarChart width={500} height={300} data={composedDataWithBackground}>
        <Bar background={{ fill: '#eee', zIndex: -200 }} isAnimationActive={false} dataKey="value" />
      </BarChart>,
    );
    act(() => vi.runOnlyPendingTimers());

    const backgroundRects = container.querySelectorAll('.recharts-bar-background-rectangle');
    const bars = container.querySelectorAll('.recharts-bar-rectangle');
    assertZIndexLayerOrder({ front: bars[0], back: backgroundRects[0] });
  });

  it('should ignore non-number zIndex values in background prop', () => {
    const { container } = renderWithStrictMode(
      <BarChart width={500} height={300} data={composedDataWithBackground}>
        {/* @ts-expect-error testing runtime behavior with invalid zIndex */}
        <Bar background={{ fill: '#eee', zIndex: '1100' }} isAnimationActive={false} dataKey="value" />
      </BarChart>,
    );

    const backgroundRects = container.querySelectorAll('.recharts-bar-background-rectangle');
    const bars = container.querySelectorAll('.recharts-bar-rectangle');
    assertZIndexLayerOrder({ front: bars[0], back: backgroundRects[0] });
  });

  it('should handle background prop when it is a function', () => {
    const backgroundComponent = () => <rect className="custom-background" />;
    const { container } = renderWithStrictMode(
      <BarChart width={500} height={300} data={composedDataWithBackground}>
        <Bar background={backgroundComponent} isAnimationActive={false} dataKey="value" />
      </BarChart>,
    );

    const customBackgrounds = container.querySelectorAll('.custom-background');
    expect(customBackgrounds).toHaveLength(composedDataWithBackground.length);
    const bars = container.querySelectorAll('.recharts-bar-rectangle');
    assertZIndexLayerOrder({ front: bars[0], back: customBackgrounds[0] });
  });

  it.each([null, false, undefined] as const)(
    'should not render any background elements when background=%s',
    background => {
      const { container } = renderWithStrictMode(
        <BarChart width={500} height={300} data={composedDataWithBackground}>
          {/* @ts-expect-error testing runtime behavior */}
          <Bar background={background} isAnimationActive={false} dataKey="value" />
        </BarChart>,
      );

      // No background rectangles should be rendered
      const backgroundRects = container.querySelectorAll('.recharts-bar-background-rectangle');
      expect(backgroundRects).toHaveLength(0);
    },
  );
});

describe('activeBar with missing data', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 500, height: 300 });
  });

  it('should highlight the correct bar when data has null values', () => {
    // Data with missing values (null) in the middle
    const dataWithMissingValues = [
      { name: 'Page A', uv: 2400, pv: 4000 },
      { name: 'Page B', uv: null, pv: null }, // missing data
      { name: 'Page C', uv: 9800, pv: 2000 },
      { name: 'Page D', uv: null, pv: null }, // missing data
      { name: 'Page E', uv: 4800, pv: 1890 },
    ];

    const renderTestCase = createSelectorTestCase(({ children }) => {
      return (
        <BarChart data={dataWithMissingValues} width={500} height={300}>
          <XAxis dataKey="name" />
          <YAxis />
          <Bar activeBar dataKey="uv" isAnimationActive={false} />
          <Tooltip isAnimationActive={false} />
          {children}
        </BarChart>
      );
    });

    const { container, spy } = renderTestCase(selectActiveTooltipIndex);

    // Before interaction, no bar should be active
    expectActiveBars(container, []);
    expectLastCalledWith(spy, null);

    // There should be 3 bars rendered (indices 0, 2, 4 in original data)
    const allBars = getAllBars(container);
    expect(allBars).toHaveLength(3);

    // Hover over the area where the last bar should be (Page E at rightmost position)
    // We need to hover at the rightmost bar position
    // Let's hover closer to the right edge of the chart
    showTooltipOnCoordinate(container, barChartMouseHoverTooltipSelector, { clientX: 450, clientY: 150 });

    // The activeIndex should match Page E's original position
    // It should be the index in the original data where Page E is located
    expectLastCalledWith(spy, '4');

    // Wait for the active bar to mount
    act(() => {
      vi.runOnlyPendingTimers();
    });

    // The third bar (Page E) should be highlighted, not a different bar
    const activeBars = container.querySelectorAll('.recharts-active-bar');
    expect(activeBars).toHaveLength(1);

    // Verify the tooltip shows the correct data
    expectTooltipPayload(container, 'Page E', ['uv : 4800']);
  });

  it('should highlight the correct bar when hovering over middle bar with surrounding nulls', () => {
    const dataWithMissingValues = [
      { name: 'Page A', uv: 2400 },
      { name: 'Page B', uv: null },
      { name: 'Page C', uv: 9800 },
      { name: 'Page D', uv: null },
      { name: 'Page E', uv: 4800 },
    ];

    const renderTestCase = createSelectorTestCase(({ children }) => {
      return (
        <BarChart data={dataWithMissingValues} width={500} height={300}>
          <XAxis dataKey="name" />
          <YAxis />
          <Bar activeBar dataKey="uv" isAnimationActive={false} />
          <Tooltip isAnimationActive={false} />
          {children}
        </BarChart>
      );
    });

    const { container, spy } = renderTestCase(selectActiveTooltipIndex);

    // Hover over the middle bar (Page C, which is at original index 2)
    showTooltipOnCoordinate(container, barChartMouseHoverTooltipSelector, { clientX: 250, clientY: 150 });

    // The activeIndex should be "2" (the original data index for Page C)
    expectLastCalledWith(spy, '2');

    act(() => {
      vi.runOnlyPendingTimers();
    });

    // The second rendered bar (Page C) should be highlighted
    const activeBars = container.querySelectorAll('.recharts-active-bar');
    expect(activeBars).toHaveLength(1);

    expectTooltipPayload(container, 'Page C', ['uv : 9800']);
  });
});

describe('stacked Bar overflowing axis domain: https://github.com/recharts/recharts/issues/2934', () => {
  it('should not truncate stacked bars above the YAxis domain when allowDataOverflow is true', () => {
    const overflowData = [{ name: 'A', uv: 80, pv: 60, amt: 30 }];

    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart width={300} height={300} data={overflowData}>
        <XAxis dataKey="name" />
        <YAxis domain={[0, 100]} allowDataOverflow />
        <Bar id="bar-uv" dataKey="uv" stackId="a" isAnimationActive={false} />
        <Bar id="bar-pv" dataKey="pv" stackId="a" isAnimationActive={false} />
        <Bar id="bar-amt" dataKey="amt" stackId="a" isAnimationActive={false} />
        {children}
      </BarChart>
    ));

    const { spy: pvSpy } = renderTestCase(state => selectBarRectangles(state, 'bar-pv', false, undefined));
    const pvRects = pvSpy.mock.lastCall?.[0];
    assertNotNull(pvRects);
    expect(pvRects).toHaveLength(1);
    expect(pvRects[0].value).toEqual([80, 140]);

    const { container, spy: amtSpy } = renderTestCase(state => selectBarRectangles(state, 'bar-amt', false, undefined));
    const amtRects = amtSpy.mock.lastCall?.[0];
    assertNotNull(amtRects);
    expect(amtRects).toHaveLength(1);
    expect(amtRects[0].value).toEqual([140, 170]);

    // All three stacked bars are rendered in the DOM (not dropped due to truncation to [100, 100]),
    // while each bar-rectangles layer keeps its clipPath to visually clip at the plot area.
    const paths = getAllBarPaths(container);
    expect(paths).toHaveLength(3);
    const [uvPath, pvPath, amtPath] = Array.from(paths);
    expect(Number(pvPath.getAttribute('y'))).toBeLessThan(Number(uvPath.getAttribute('y')));
    expect(Number(amtPath.getAttribute('y'))).toBeLessThan(Number(pvPath.getAttribute('y')));
    expect(Number(amtPath.getAttribute('height'))).toBeGreaterThan(0);

    const clippedLayers = container.querySelectorAll('.recharts-bar-rectangles[clip-path]');
    expect(clippedLayers).toHaveLength(3);
  });

  it('should not truncate stacked bars above the XAxis domain in vertical layout when allowDataOverflow is true', () => {
    const overflowData = [{ name: 'A', uv: 80, pv: 60, amt: 30 }];

    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart layout="vertical" width={300} height={300} data={overflowData}>
        <XAxis type="number" domain={[0, 100]} allowDataOverflow />
        <YAxis type="category" dataKey="name" />
        <Bar id="bar-uv" dataKey="uv" stackId="a" isAnimationActive={false} />
        <Bar id="bar-pv" dataKey="pv" stackId="a" isAnimationActive={false} />
        <Bar id="bar-amt" dataKey="amt" stackId="a" isAnimationActive={false} />
        {children}
      </BarChart>
    ));

    const { spy: pvSpy } = renderTestCase(state => selectBarRectangles(state, 'bar-pv', false, undefined));
    const pvRects = pvSpy.mock.lastCall?.[0];
    assertNotNull(pvRects);
    expect(pvRects).toHaveLength(1);
    expect(pvRects[0].value).toEqual([80, 140]);

    const { container, spy: amtSpy } = renderTestCase(state => selectBarRectangles(state, 'bar-amt', false, undefined));
    const amtRects = amtSpy.mock.lastCall?.[0];
    assertNotNull(amtRects);
    expect(amtRects).toHaveLength(1);
    expect(amtRects[0].value).toEqual([140, 170]);

    const paths = getAllBarPaths(container);
    expect(paths).toHaveLength(3);
    const [, pvPath, amtPath] = Array.from(paths);
    expect(Number(amtPath.getAttribute('x'))).toBeGreaterThan(Number(pvPath.getAttribute('x')));
    expect(Number(amtPath.getAttribute('width'))).toBeGreaterThan(0);
  });

  it('should keep log-axis baseline valid when preserving raw stacked values in horizontal and vertical layouts', () => {
    const logData = [{ name: 'A', uv: 10, pv: 20 }];

    const renderHorizontal = createSelectorTestCase(({ children }) => (
      <BarChart width={300} height={300} data={logData}>
        <XAxis dataKey="name" />
        <YAxis scale="log" domain={[1, 100]} allowDataOverflow />
        <Bar id="bar-uv" dataKey="uv" stackId="a" isAnimationActive={false} />
        <Bar id="bar-pv" dataKey="pv" stackId="a" isAnimationActive={false} />
        {children}
      </BarChart>
    ));

    const { spy: hUvSpy } = renderHorizontal(state => selectBarRectangles(state, 'bar-uv', false, undefined));
    const hUvRects = hUvSpy.mock.lastCall?.[0];
    assertNotNull(hUvRects);
    expect(hUvRects).toHaveLength(1);
    expect(hUvRects[0].value).toEqual([0, 10]);

    const { container: hContainer, spy: hPvSpy } = renderHorizontal(state =>
      selectBarRectangles(state, 'bar-pv', false, undefined),
    );
    const hPvRects = hPvSpy.mock.lastCall?.[0];
    assertNotNull(hPvRects);
    expect(hPvRects).toHaveLength(1);
    expect(hPvRects[0].value).toEqual([10, 30]);

    const hPaths = getAllBarPaths(hContainer);
    expect(hPaths).toHaveLength(2);
    expect(Number(hPaths[0].getAttribute('height'))).toBeGreaterThan(0);

    const renderVertical = createSelectorTestCase(({ children }) => (
      <BarChart layout="vertical" width={300} height={300} data={logData}>
        <XAxis type="number" scale="log" domain={[1, 100]} allowDataOverflow />
        <YAxis type="category" dataKey="name" />
        <Bar id="bar-uv" dataKey="uv" stackId="a" isAnimationActive={false} />
        <Bar id="bar-pv" dataKey="pv" stackId="a" isAnimationActive={false} />
        {children}
      </BarChart>
    ));

    const { container: vContainer, spy: vUvSpy } = renderVertical(state =>
      selectBarRectangles(state, 'bar-uv', false, undefined),
    );
    const vUvRects = vUvSpy.mock.lastCall?.[0];
    assertNotNull(vUvRects);
    expect(vUvRects).toHaveLength(1);
    expect(vUvRects[0].value).toEqual([0, 10]);
    expect(Number.isFinite(vUvRects[0].width)).toBe(true);
    expect(vUvRects[0].width).toBeGreaterThan(0);

    const vPaths = getAllBarPaths(vContainer);
    expect(vPaths).toHaveLength(2);
    expect(Number(vPaths[0].getAttribute('width'))).toBeGreaterThan(0);
  });

  it('should preserve the visible log-axis segment when its end cannot map to a log scale', () => {
    const logNegativeEndData = [{ name: 'A', uv: 10, pv: -20 }];

    const renderHorizontal = createSelectorTestCase(({ children }) => (
      <BarChart width={300} height={300} data={logNegativeEndData}>
        <XAxis dataKey="name" />
        <YAxis scale="log" domain={[1, 100]} allowDataOverflow />
        <Bar id="bar-uv" dataKey="uv" stackId="a" isAnimationActive={false} />
        <Bar id="bar-pv" dataKey="pv" stackId="a" isAnimationActive={false} />
        {children}
      </BarChart>
    ));

    const { container: hContainer, spy: hPvSpy } = renderHorizontal(state =>
      selectBarRectangles(state, 'bar-pv', false, undefined),
    );
    const hPvRects = hPvSpy.mock.lastCall?.[0];
    assertNotNull(hPvRects);
    expect(hPvRects).toHaveLength(1);
    expect(hPvRects[0].value).toEqual([10, -10]);
    expect(Number.isFinite(hPvRects[0].height)).toBe(true);
    expect(Math.abs(hPvRects[0].height)).toBeGreaterThan(0);

    const hPaths = getAllBarPaths(hContainer);
    expect(hPaths).toHaveLength(2);

    const renderVertical = createSelectorTestCase(({ children }) => (
      <BarChart layout="vertical" width={300} height={300} data={logNegativeEndData}>
        <XAxis type="number" scale="log" domain={[1, 100]} allowDataOverflow />
        <YAxis type="category" dataKey="name" />
        <Bar id="bar-uv" dataKey="uv" stackId="a" isAnimationActive={false} />
        <Bar id="bar-pv" dataKey="pv" stackId="a" isAnimationActive={false} />
        {children}
      </BarChart>
    ));

    const { container: vContainer, spy: vPvSpy } = renderVertical(state =>
      selectBarRectangles(state, 'bar-pv', false, undefined),
    );
    const vPvRects = vPvSpy.mock.lastCall?.[0];
    assertNotNull(vPvRects);
    expect(vPvRects).toHaveLength(1);
    expect(vPvRects[0].value).toEqual([10, -10]);
    expect(Number.isFinite(vPvRects[0].width)).toBe(true);
    expect(Math.abs(vPvRects[0].width)).toBeGreaterThan(0);

    const vPaths = getAllBarPaths(vContainer);
    expect(vPaths).toHaveLength(2);
  });

  it('should preserve the plot clip when an overflowing bar becomes active', () => {
    mockGetBoundingClientRect({ width: 300, height: 300 });
    const overflowData = [{ name: 'A', uv: 80, pv: 60 }];

    const { container } = renderWithStrictMode(
      <BarChart width={300} height={300} margin={{ top: 80 }} data={overflowData}>
        <XAxis dataKey="name" />
        <YAxis domain={[0, 100]} allowDataOverflow />
        <Tooltip isAnimationActive={false} />
        <Bar id="bar-uv" dataKey="uv" stackId="a" activeBar={{ fill: 'red' }} isAnimationActive={false} />
        <Bar id="bar-pv" dataKey="pv" stackId="a" activeBar={{ fill: 'blue' }} isAnimationActive={false} />
      </BarChart>,
    );

    showTooltipOnCoordinate(container, barChartMouseHoverTooltipSelector, { clientX: 150, clientY: 150 });

    act(() => {
      vi.runOnlyPendingTimers();
    });

    const activeBars = container.querySelectorAll('.recharts-active-bar');
    expect(activeBars).toHaveLength(2);

    const uvActiveClipped = activeBars[0].closest('[clip-path="url(#clipPath-bar-uv)"]');
    const pvActiveClipped = activeBars[1].closest('[clip-path="url(#clipPath-bar-pv)"]');
    expect(uvActiveClipped).not.toBeNull();
    expect(pvActiveClipped).not.toBeNull();
  });

  it('should resolve unmappable endpoints against the appropriate domain boundary for bounded custom scales', () => {
    const createBoundedScale = (
      domainTuple: ReadonlyArray<number> = [0, 100],
      rangeTuple: ReadonlyArray<number> = [0, 100],
    ): CustomScaleDefinition<number> => {
      const inner = scaleLinear().domain(domainTuple).range(rangeTuple);
      function bounded(input: number): number | undefined {
        const [min, max] = inner.domain();
        const lo = Math.min(min, max);
        const hi = Math.max(min, max);
        if (input < lo || input > hi) {
          return undefined;
        }
        return inner(input);
      }
      function domain(): ReadonlyArray<number>;
      function domain(newDomain: ReadonlyArray<number>): CustomScaleDefinition<number>;
      function domain(newDomain?: ReadonlyArray<number>): ReadonlyArray<number> | CustomScaleDefinition<number> {
        if (newDomain == null) {
          return inner.domain();
        }
        return createBoundedScale(newDomain, inner.range());
      }
      function range(): ReadonlyArray<number>;
      function range(newRange: ReadonlyArray<number>): CustomScaleDefinition<number>;
      function range(newRange?: ReadonlyArray<number>): ReadonlyArray<number> | CustomScaleDefinition<number> {
        if (newRange == null) {
          return inner.range();
        }
        return createBoundedScale(inner.domain(), newRange);
      }
      return Object.assign(bounded, {
        domain,
        range,
        copy: () => createBoundedScale(inner.domain(), inner.range()),
        ticks: (count: number | undefined) => inner.ticks(count),
      });
    };

    const boundedData = [{ name: 'A', uv: 50, pv: 150 }];

    const renderHorizontal = createSelectorTestCase(({ children }) => (
      <BarChart width={300} height={300} data={boundedData}>
        <XAxis dataKey="name" />
        <YAxis scale={createBoundedScale()} domain={[0, 100]} allowDataOverflow />
        <Bar id="bar-uv" dataKey="uv" stackId="a" isAnimationActive={false} />
        <Bar id="bar-pv" dataKey="pv" stackId="a" isAnimationActive={false} />
        {children}
      </BarChart>
    ));

    const { spy: hUvSpy } = renderHorizontal(state => selectBarRectangles(state, 'bar-uv', false, undefined));
    const hUv = hUvSpy.mock.lastCall?.[0];
    assertNotNull(hUv);

    const { spy: hPvSpy } = renderHorizontal(state => selectBarRectangles(state, 'bar-pv', false, undefined));
    const hPv = hPvSpy.mock.lastCall?.[0];
    assertNotNull(hPv);
    expect(hPv[0].value).toEqual([50, 200]);
    // pv spans [50, 100] above uv [0, 50], not [50, 0] overlapping uv
    expect(hPv[0].y + hPv[0].height).toBeCloseTo(hUv[0].y, 5);
    expect(hPv[0].y).toBeLessThan(hUv[0].y);

    const renderVertical = createSelectorTestCase(({ children }) => (
      <BarChart layout="vertical" width={300} height={300} data={boundedData}>
        <XAxis type="number" scale={createBoundedScale()} domain={[0, 100]} allowDataOverflow />
        <YAxis type="category" dataKey="name" />
        <Bar id="bar-uv" dataKey="uv" stackId="a" isAnimationActive={false} />
        <Bar id="bar-pv" dataKey="pv" stackId="a" isAnimationActive={false} />
        {children}
      </BarChart>
    ));

    const { spy: vUvSpy } = renderVertical(state => selectBarRectangles(state, 'bar-uv', false, undefined));
    const vUv = vUvSpy.mock.lastCall?.[0];
    assertNotNull(vUv);

    const { spy: vPvSpy } = renderVertical(state => selectBarRectangles(state, 'bar-pv', false, undefined));
    const vPv = vPvSpy.mock.lastCall?.[0];
    assertNotNull(vPv);
    expect(vPv[0].value).toEqual([50, 200]);
    // pv spans [50, 100] to the right of uv [0, 50], not [50, 0] overlapping uv
    expect(vPv[0].x).toBeCloseTo(vUv[0].x + vUv[0].width, 5);
    expect(vPv[0].width).toBeGreaterThan(0);
  });
});
