import React, { ReactNode, CSSProperties, useState } from 'react';
import { fireEvent } from '@testing-library/react';
import { describe, expect, it, Mock, test, vi } from 'vitest';
import {
  Area,
  AreaChart,
  AreaRevealShape,
  Bar,
  BarChart,
  ComposedChart,
  LineDrawShape,
  DefaultZIndexes,
  Legend,
  LegendProps,
  LegendType,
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
  Surface,
  LegendPayload,
  XAxis,
  YAxis,
} from '../../../src';
import { testChartLayoutContext } from '../../util/context';
import { mockGetBoundingClientRect, mockSequenceOfGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { assertNotNull } from '../../helper/assertNotNull';
import { expectBars } from '../../helper/expectBars';
import { useAppSelector } from '../../../src/state/hooks';
import { selectAxisRangeWithReverse } from '../../../src/state/selectors/axisSelectors';
import { selectAllLegends, selectLegendPayload } from '../../../src/state/selectors/legendSelectors';
import { selectChartOffsetInternal } from '../../../src/state/selectors/selectChartOffsetInternal';
import { dataWithSpecialNameAndFillProperties, numericalData } from '../../_data';
import { createSelectorTestCase, rechartsTestRender } from '../../helper/createSelectorTestCase';
import { CartesianLayout, Size } from '../../../src/util/types';
import { assertHasLegend, expectLegendLabels } from '../../helper/expectLegendLabels';
import { expectLastCalledWith } from '../../helper/expectLastCalledWith';
import { HorizontalAlignmentType, VerticalAlignmentType } from '../../../src/component/DefaultLegendContent';

type LegendTypeTestCases = ReadonlyArray<{
  legendType: LegendType;
  selector: string;
  expectedAttributes: Record<string, string>;
}>;

/**
 * Bar legend for some reason has no default color at all.
 * I think that's because Bar has no default fill nor stroke.
 */
const expectedLegendTypeSymbolsWithoutColor: LegendTypeTestCases = [
  {
    legendType: 'circle',
    selector: 'path.recharts-symbols',
    expectedAttributes: {
      d: 'M16,0A16,16,0,1,1,-16,0A16,16,0,1,1,16,0',
      class: 'recharts-symbols',
      cx: '16',
      cy: '16',
      transform: 'translate(16, 16)',
    },
  },
  {
    legendType: 'cross',
    selector: 'path.recharts-symbols',
    expectedAttributes: {
      d: 'M-16,-5.333L-5.333,-5.333L-5.333,-16L5.333,-16L5.333,-5.333L16,-5.333L16,5.333L5.333,5.333L5.333,16L-5.333,16L-5.333,5.333L-16,5.333Z',
      class: 'recharts-symbols',
      cx: '16',
      cy: '16',
      transform: 'translate(16, 16)',
    },
  },
  {
    legendType: 'diamond',
    selector: 'path.recharts-symbols',
    expectedAttributes: {
      d: 'M0,-16L9.238,0L0,16L-9.238,0Z',
      class: 'recharts-symbols',
      cx: '16',
      cy: '16',
      transform: 'translate(16, 16)',
    },
  },
  {
    legendType: 'line',
    selector: 'path.recharts-legend-icon',
    expectedAttributes: {
      // d attribute path is sensitive to whitespace!
      d: `M0,16h10.666666666666666
            A5.333333333333333,5.333333333333333,0,1,1,21.333333333333332,16
            H32M21.333333333333332,16
            A5.333333333333333,5.333333333333333,0,1,1,10.666666666666666,16`,
      fill: 'none',
      'stroke-width': '4',
      class: 'recharts-legend-icon',
    },
  },
  {
    legendType: 'plainline',
    selector: 'line.recharts-legend-icon',
    expectedAttributes: {
      class: 'recharts-legend-icon',
      x1: '0',
      x2: '32',
      y1: '16',
      y2: '16',
      fill: 'none',
      'stroke-width': '4',
    },
  },
  {
    legendType: 'rect',
    selector: 'path.recharts-legend-icon',
    expectedAttributes: {
      d: 'M0,4h32v24h-32z',
      class: 'recharts-legend-icon',
      stroke: 'none',
    },
  },
  {
    legendType: 'square',
    selector: 'path.recharts-symbols',
    expectedAttributes: {
      d: 'M-16,-16h32v32h-32Z',
      class: 'recharts-symbols',
      cx: '16',
      cy: '16',
      transform: 'translate(16, 16)',
    },
  },
  {
    legendType: 'star',
    selector: 'path.recharts-symbols',
    expectedAttributes: {
      d: 'M0,-16.823L3.777,-5.199L16,-5.199L6.111,1.986L9.889,13.61L0,6.426L-9.889,13.61L-6.111,1.986L-16,-5.199L-3.777,-5.199Z',
      class: 'recharts-symbols',
      cx: '16',
      cy: '16',
      transform: 'translate(16, 16)',
    },
  },
  {
    legendType: 'triangle',
    selector: 'path.recharts-symbols',
    expectedAttributes: {
      d: 'M0,-18.475L16,9.238L-16,9.238Z',
      class: 'recharts-symbols',
      cx: '16',
      cy: '16',
      transform: 'translate(16, 16)',
    },
  },
  {
    legendType: 'wye',
    selector: 'path.recharts-symbols',
    expectedAttributes: {
      d: 'M5.856,3.381L5.856,15.094L-5.856,15.094L-5.856,3.381L-16,-2.475L-10.144,-12.619L0,-6.762L10.144,-12.619L16,-2.475Z',
      class: 'recharts-symbols',
      cx: '16',
      cy: '16',
      transform: 'translate(16, 16)',
    },
  },
];

/**
 * Different chart elements have different default colors (don't ask me why)
 * so this accepts the color as an argument.
 *
 * @param color expected color of individual elements
 * @returns test cases ready for `test.each`
 */
const expectedLegendTypeSymbolsWithColor = (color: string): LegendTypeTestCases => [
  {
    legendType: 'circle',
    selector: 'path.recharts-symbols',
    expectedAttributes: {
      d: 'M16,0A16,16,0,1,1,-16,0A16,16,0,1,1,16,0',
      class: 'recharts-symbols',
      cx: '16',
      cy: '16',
      transform: 'translate(16, 16)',
      fill: color,
    },
  },
  {
    legendType: 'cross',
    selector: 'path.recharts-symbols',
    expectedAttributes: {
      d: 'M-16,-5.333L-5.333,-5.333L-5.333,-16L5.333,-16L5.333,-5.333L16,-5.333L16,5.333L5.333,5.333L5.333,16L-5.333,16L-5.333,5.333L-16,5.333Z',
      class: 'recharts-symbols',
      cx: '16',
      cy: '16',
      transform: 'translate(16, 16)',
      fill: color,
    },
  },
  {
    legendType: 'diamond',
    selector: 'path.recharts-symbols',
    expectedAttributes: {
      d: 'M0,-16L9.238,0L0,16L-9.238,0Z',
      class: 'recharts-symbols',
      cx: '16',
      cy: '16',
      transform: 'translate(16, 16)',
      fill: color,
    },
  },
  {
    legendType: 'line',
    selector: 'path.recharts-legend-icon',
    expectedAttributes: {
      // d attribute path is sensitive to whitespace!
      d: `M0,16h10.666666666666666
            A5.333333333333333,5.333333333333333,0,1,1,21.333333333333332,16
            H32M21.333333333333332,16
            A5.333333333333333,5.333333333333333,0,1,1,10.666666666666666,16`,
      fill: 'none',
      'stroke-width': '4',
      class: 'recharts-legend-icon',
      stroke: color,
    },
  },
  {
    legendType: 'plainline',
    selector: 'line.recharts-legend-icon',
    expectedAttributes: {
      class: 'recharts-legend-icon',
      x1: '0',
      x2: '32',
      y1: '16',
      y2: '16',
      fill: 'none',
      stroke: color,
      'stroke-width': '4',
    },
  },
  {
    legendType: 'rect',
    selector: 'path.recharts-legend-icon',
    expectedAttributes: {
      d: 'M0,4h32v24h-32z',
      class: 'recharts-legend-icon',
      stroke: 'none',
      fill: color,
    },
  },
  {
    legendType: 'square',
    selector: 'path.recharts-symbols',
    expectedAttributes: {
      d: 'M-16,-16h32v32h-32Z',
      class: 'recharts-symbols',
      cx: '16',
      cy: '16',
      transform: 'translate(16, 16)',
      fill: color,
    },
  },
  {
    legendType: 'star',
    selector: 'path.recharts-symbols',
    expectedAttributes: {
      d: 'M0,-16.823L3.777,-5.199L16,-5.199L6.111,1.986L9.889,13.61L0,6.426L-9.889,13.61L-6.111,1.986L-16,-5.199L-3.777,-5.199Z',
      class: 'recharts-symbols',
      cx: '16',
      cy: '16',
      transform: 'translate(16, 16)',
      fill: color,
    },
  },
  {
    legendType: 'triangle',
    selector: 'path.recharts-symbols',
    expectedAttributes: {
      d: 'M0,-18.475L16,9.238L-16,9.238Z',
      class: 'recharts-symbols',
      cx: '16',
      cy: '16',
      transform: 'translate(16, 16)',
      fill: color,
    },
  },
  {
    legendType: 'wye',
    selector: 'path.recharts-symbols',
    expectedAttributes: {
      d: 'M5.856,3.381L5.856,15.094L-5.856,15.094L-5.856,3.381L-16,-2.475L-10.144,-12.619L0,-6.762L10.144,-12.619L16,-2.475Z',
      class: 'recharts-symbols',
      cx: '16',
      cy: '16',
      transform: 'translate(16, 16)',
      fill: color,
    },
  },
];

function assertExpectedAttributes(
  container: HTMLElement,
  selector: string,
  expectedAttributes: Record<string, string>,
) {
  const [legendItem] = assertHasLegend(container);
  const symbol = legendItem.querySelector(selector);
  expect(symbol).not.toBeNull();
  expect(symbol).toBeInTheDocument();
  const expectedAttributeNames = Object.keys(expectedAttributes);
  expect.soft(symbol?.getAttributeNames().sort()).toEqual(expectedAttributeNames.sort());
  expectedAttributeNames.forEach(attributeName => {
    expect.soft(symbol).toHaveAttribute(attributeName, expectedAttributes[attributeName]);
  });
}

describe('<Legend />', () => {
  const categoricalData = [
    { value: 'Apple', color: '#ff7300' },
    { value: 'Samsung', color: '#bb7300' },
    { value: 'Huawei', color: '#887300' },
    { value: 'Sony', color: '#667300' },
  ];

  const numericalData2 = [
    { title: 'Luftbaloons', value: 99 },
    { title: 'Miles I would walk', value: 500 },
    { title: 'Days a week', value: 8 },
    { title: 'Mambo number', value: 5 },
    { title: 'Seas of Rhye', value: 7 },
  ];

  describe('outside of chart context', () => {
    it('should ignore payload prop', () => {
      // @ts-expect-error payload is now omitted from Legend types
      const { container } = rechartsTestRender(<Legend width={500} height={30} payload={categoricalData} />);

      expect(container.querySelectorAll('.recharts-default-legend')).toHaveLength(0);
      expect(container.querySelectorAll('.recharts-default-legend .recharts-legend-item')).toHaveLength(0);
    });
  });

  describe('custom content as a react element', () => {
    it('should render result in a portal', () => {
      const CustomizedLegend = () => <div className="customized-legend">customized legend item</div>;

      function Example() {
        const [portalRef, setPortalRef] = useState<HTMLElement | null>(null);

        return (
          <>
            <AreaChart width={600} height={300} data={categoricalData}>
              <Legend width={500} height={30} content={<CustomizedLegend />} portal={portalRef} />
            </AreaChart>
            <div
              data-testid="my-custom-portal-target"
              ref={node => {
                if (portalRef == null && node != null) {
                  setPortalRef(node);
                }
              }}
            />
          </>
        );
      }

      const { container } = rechartsTestRender(<Example />);

      expect(container.querySelectorAll('.recharts-default-legend')).toHaveLength(0);
      expect(container.querySelectorAll('[data-testid="my-custom-portal-target"] .customized-legend')).toHaveLength(1);
    });

    it('should render a custom component wrapped legend', () => {
      const CustomLegend = (props: LegendProps) => <Legend {...props} />;
      const { container } = rechartsTestRender(
        <LineChart width={600} height={300} data={categoricalData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CustomLegend />
          <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{ r: 8 }} strokeDasharray="5 5" />
          <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        </LineChart>,
      );

      expect(container.querySelectorAll('.recharts-default-legend')).toHaveLength(1);
    });

    it('should inject extra sneaky props - but none of them are actual HTML props so they get ignored by React', () => {
      const CustomizedLegend = () => <div className="customized-legend">customized legend item</div>;
      const { container } = rechartsTestRender(
        <LineChart width={600} height={300} data={categoricalData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <Legend content={<CustomizedLegend />} />
          <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{ r: 8 }} strokeDasharray="5 5" />
          <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        </LineChart>,
      );

      expect(container.querySelectorAll('.recharts-default-legend')).toHaveLength(0);
      const legendItem = container.querySelectorAll('.customized-legend')[0];
      expect(legendItem.getAttributeNames().sort()).toEqual(['class'].sort());
    });
  });

  describe('content as a function', () => {
    it('should render result', () => {
      const customizedLegend = () => {
        return 'custom return value';
      };
      const { container, getByText } = rechartsTestRender(
        <LineChart width={600} height={300} data={categoricalData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <Legend content={customizedLegend} />
          <Line dataKey="pv" stroke="#8884d8" activeDot={{ r: 8 }} strokeDasharray="5 5" />
          <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        </LineChart>,
      );

      expect(container.querySelectorAll('.recharts-default-legend')).toHaveLength(0);
      expect(getByText('custom return value')).toBeInTheDocument();
      expect(getByText('custom return value')).toBeVisible();
    });

    it('should pass parameters to the function', () => {
      mockGetBoundingClientRect({ width: 70, height: 20 });
      const spy = vi.fn();
      const customContent = (params: unknown): null => {
        spy(params);
        return null;
      };
      rechartsTestRender(
        <LineChart width={600} height={300} data={categoricalData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <Legend content={customContent} />
          <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{ r: 8 }} strokeDasharray="5 5" />
          <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        </LineChart>,
      );
      expect(spy).toHaveBeenCalledTimes(2);
      expectLastCalledWith(spy, {
        align: 'center',
        chartHeight: 300,
        chartWidth: 600,
        content: customContent,
        iconSize: 14,
        inactiveColor: '#ccc',
        itemSorter: 'value',
        labelStyle: {},
        layout: 'horizontal',
        margin: {
          bottom: 5,
          left: 20,
          right: 30,
          top: 5,
        },
        offset: 0,
        payload: [
          {
            color: '#8884d8',
            dataKey: 'pv',
            inactive: false,
            payload: {
              activeDot: {
                r: 8,
              },
              animateNewValues: true,
              animationBegin: 0,
              animationDuration: 1500,
              animationEasing: 'ease',
              animationInterpolateFn: expect.any(Function),
              animationMatchBy: 'index',
              connectNulls: false,
              dataKey: 'pv',
              dot: true,
              fill: '#fff',
              hide: false,
              isAnimationActive: 'auto',
              label: false,
              legendType: 'line',
              shape: LineDrawShape,
              stroke: '#8884d8',
              strokeDasharray: '5 5',
              strokeWidth: 1,
              type: 'monotone',
              xAxisId: 0,
              yAxisId: 0,
              zIndex: DefaultZIndexes.line,
            },
            type: 'line',
            value: 'pv',
          },
          {
            color: '#82ca9d',
            dataKey: 'uv',
            inactive: false,
            payload: {
              activeDot: true,
              animateNewValues: true,
              animationBegin: 0,
              animationDuration: 1500,
              animationEasing: 'ease',
              animationInterpolateFn: expect.any(Function),
              animationMatchBy: 'index',
              connectNulls: false,
              dataKey: 'uv',
              dot: true,
              fill: '#fff',
              hide: false,
              isAnimationActive: 'auto',
              label: false,
              legendType: 'line',
              shape: LineDrawShape,
              stroke: '#82ca9d',
              strokeWidth: 1,
              type: 'monotone',
              xAxisId: 0,
              yAxisId: 0,
              zIndex: DefaultZIndexes.line,
            },
            type: 'line',
            value: 'uv',
          },
        ],
        verticalAlign: 'bottom',
        width: 550,
      });
    });
  });

  describe('position prop', () => {
    it('should set absolute position based on position="top"', () => {
      const { container } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend position="top" />
          <Line dataKey="value" />
        </LineChart>,
      );

      const legendWrapper = container.getElementsByClassName('recharts-legend-wrapper')[0];
      // top center of 500x500
      // x: 250, y: 0
      // anchor middle/start (cartesian hook logic for top) -> horizontal: middle, vertical: end
      // For Label "top", verticalAnchor is 'end' (above the point y).
      // useCartesianPosition(top) -> y is y - offset. If input y is 0 (from chart dimensions?), wait.
      // In Legend.tsx we pass viewBox { x: 0, y: 0, width: chartWidth, height: chartHeight }.
      // useCartesianPosition logic:
      // x = 0 + 500/2 = 250
      // y = 0
      // position="top" -> y = y - offset = 0.
      // Logic from hook:
      // if position === 'top':
      // x = center
      // y = y - offset
      // vAnchor = 'end'
      // CSS translate for vAnchor='end' is -100%.
      // So top: 0, left: 250, transform: translate(-50%, -100%)
      // This places it *above* the chart. Which might be clipped.
      // But we just verify the styles here.
      expect(legendWrapper).toHaveStyle({
        position: 'absolute',
        // 5px is the default margin
        top: '5px',
        left: '250px',
        transform: 'translate(-50%, -100%)',
      });
    });

    it('should set absolute position offset by margin', () => {
      const { container } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData} margin={{ top: 3, right: 0, bottom: 11, left: 30 }}>
          <Legend position="top" />
          <Line dataKey="value" />
        </LineChart>,
      );

      const legendWrapper = container.getElementsByClassName('recharts-legend-wrapper')[0];
      expect(legendWrapper).toHaveStyle({
        position: 'absolute',
        // 3px is the top custom margin
        top: '3px',
        // now because position is `top`, means the legend is centered horizontally, we expect it to be positioned to 250 + (30/2) = 265
        left: '265px',
        transform: 'translate(-50%, -100%)',
      });
    });

    it('should set absolute position based on position="insideBottomRight"', () => {
      const { container } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend position="insideBottomRight" />
          <Line dataKey="value" />
        </LineChart>,
      );

      const legendWrapper = container.getElementsByClassName('recharts-legend-wrapper')[0];
      // insideBottomRight
      // x = width = 500
      // y = height = 500
      // hAnchor = end, vAnchor = end
      // translate(-100%, -100%)
      // default margins are 5px
      expect(legendWrapper).toHaveStyle({
        position: 'absolute',
        top: '495px',
        left: '495px',
        transform: 'translate(-100%, -100%)',
      });
    });

    it('should keep insideBottomRight within the plot area after margins and axes', () => {
      const { container } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData} margin={{ top: 3, right: 7, bottom: 11, left: 30 }}>
          <XAxis />
          <YAxis />
          <Legend position="insideBottomRight" />
          <Line dataKey="value" />
        </LineChart>,
      );

      const legendWrapper = container.getElementsByClassName('recharts-legend-wrapper')[0];
      expect(legendWrapper).toHaveStyle({
        top: '459px',
        left: '493px',
        transform: 'translate(-100%, -100%)',
      });
    });

    it('should apply offset', () => {
      const { container } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend position="left" offset={10} />
          <Line dataKey="value" />
        </LineChart>,
      );

      const legendWrapper = container.getElementsByClassName('recharts-legend-wrapper')[0];
      // Left
      // The left offset reserves space between the legend and the plot, so the
      // legend itself remains aligned with the chart margin.
      // y = 250
      // hAnchor = end (-100%), vAnchor = middle (-50%)
      expect(legendWrapper).toHaveStyle({
        position: 'absolute',
        top: '250px',
        left: '5px',
        transform: 'translate(-100%, -50%)',
      });
    });

    it('should position outside legends beyond the axes', () => {
      mockGetBoundingClientRect({ width: 100, height: 20 });
      const { container } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData} margin={{ top: 3, right: 0, bottom: 11, left: 30 }}>
          <XAxis />
          <YAxis />
          <Legend position="bottom" />
          <Line dataKey="value" />
        </LineChart>,
      );

      const legendWrapper = container.getElementsByClassName('recharts-legend-wrapper')[0];
      expect(legendWrapper).toHaveStyle({
        top: '469px',
        left: '265px',
        transform: 'translate(-50%, 0)',
      });
    });

    it('should default left and top positions to vertical and horizontal layouts', () => {
      const { container } = rechartsTestRender(
        <>
          <LineChart width={500} height={500} data={numericalData}>
            <Legend position="left" />
            <Line dataKey="value" />
            <Line dataKey="title" />
          </LineChart>
          <LineChart width={500} height={500} data={numericalData}>
            <Legend position="insideTop" />
            <Line dataKey="value" />
            <Line dataKey="title" />
          </LineChart>
        </>,
      );

      const items = container.getElementsByClassName('recharts-legend-item');
      expect(items[0]).toHaveStyle({ display: 'block', whiteSpace: 'nowrap' });
      expect(items[2]).toHaveStyle({ display: 'inline-block', whiteSpace: 'nowrap' });
      expect(items[0].querySelector('.recharts-legend-item-text')).toHaveStyle({
        whiteSpace: 'normal',
        overflowWrap: 'break-word',
      });
    });

    it('should allow coordinate object position', () => {
      const { container } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend position={{ x: 100, y: 100 }} />
          <Line dataKey="value" />
        </LineChart>,
      );

      const legendWrapper = container.getElementsByClassName('recharts-legend-wrapper')[0];
      // x: 100, y: 100
      // default anchors are end/end for object position in useCartesianPosition
      expect(legendWrapper).toHaveStyle({
        position: 'absolute',
        // the coordinates appear to be calculated from the inner viewbox, and apply margins too
        top: '105px',
        left: '105px',
        transform: 'translate(-100%, -100%)',
      });
    });
  });

  describe('content as a React Component', () => {
    it('should render result', () => {
      const CustomizedLegend = () => {
        return <>custom return value</>;
      };
      const { container, getByText } = rechartsTestRender(
        <LineChart width={600} height={300} data={categoricalData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <Legend content={CustomizedLegend} />
          <Line dataKey="pv" stroke="#8884d8" activeDot={{ r: 8 }} strokeDasharray="5 5" />
          <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        </LineChart>,
      );

      expect(container.querySelectorAll('.recharts-default-legend')).toHaveLength(0);
      expect(getByText('custom return value')).toBeInTheDocument();
      expect(getByText('custom return value')).toBeVisible();
    });
  });

  describe('as a child of LineChart', () => {
    test('Renders `strokeDasharray` (if present) in Legend when iconType is set to `plainline`', () => {
      const { container } = rechartsTestRender(
        <LineChart width={600} height={300} data={categoricalData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <Legend iconType="plainline" />
          <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{ r: 8 }} strokeDasharray="5 5" />
          <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        </LineChart>,
      );

      expect(container.querySelectorAll('.recharts-default-legend')).toHaveLength(1);
      expect(container.querySelectorAll('.recharts-default-legend .recharts-legend-item')).toHaveLength(2);
      expect(container.querySelectorAll('.recharts-default-legend .recharts-legend-item path')).toHaveLength(0);
      expect(container.querySelectorAll('.recharts-default-legend .recharts-legend-item line')).toHaveLength(2);
    });

    test('Does not render `strokeDasharray` (if not present) when iconType is not set to `plainline`', () => {
      const { container } = rechartsTestRender(
        <LineChart width={600} height={300} data={categoricalData}>
          <Legend iconType="line" />
          <Line dataKey="pv" />
          <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        </LineChart>,
      );

      expect(container.querySelectorAll('.recharts-default-legend')).toHaveLength(1);
      expect(container.querySelectorAll('.recharts-default-legend .recharts-legend-item')).toHaveLength(2);
      expect(container.querySelectorAll('.recharts-default-legend .recharts-legend-item path')).toHaveLength(2);
      expect(container.querySelectorAll('.recharts-default-legend .recharts-legend-item line')).toHaveLength(0);
    });

    test('Renders name value of siblings when dataKey is a function', () => {
      const { container } = rechartsTestRender(
        <LineChart width={500} height={500} data={categoricalData}>
          <Legend />
          <Line dataKey={row => row.value} name="My Line Data" />
          <Line dataKey={row => row.color} name="My Other Line Data" />
        </LineChart>,
      );

      expectLegendLabels(container, [
        { textContent: 'My Line Data', fill: 'none' },
        { textContent: 'My Other Line Data', fill: 'none' },
      ]);
    });

    test('Legend defaults are read correctly', () => {
      const { container } = rechartsTestRender(
        <LineChart width={500} height={500} data={categoricalData}>
          <Legend />
          <Line dataKey={row => row.value} name="My Line Data" />
          <Line dataKey={row => row.color} name="My Other Line Data" />
        </LineChart>,
      );

      const legendWrapper = container.getElementsByClassName('recharts-legend-wrapper')[0];
      expect(legendWrapper).not.toHaveStyle({ width: 'auto' });
      expect(legendWrapper).toHaveStyle({ height: 'auto' });
      const legendItem = container.getElementsByClassName('legend-item-0')[0];
      const surface = legendItem.getElementsByClassName('recharts-surface')[0];
      expect(surface.getAttribute('height')).toBe('14');
      expect(surface.getAttribute('width')).toBe('14');
      expect(surface.getAttribute('aria-label')).toBe('My Line Data legend icon');
    });

    test('aria-label uses the raw entry value even when formatter returns a React element', () => {
      const { container } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend formatter={value => <strong>{value}</strong>} />
          <Line dataKey="value" name="UV" />
        </LineChart>,
      );

      const legendItem = container.getElementsByClassName('legend-item-0')[0];
      const surface = legendItem.getElementsByClassName('recharts-surface')[0];
      expect(surface.getAttribute('aria-label')).toBe('UV legend icon');
    });

    test('applies formatter when Legend is mounted conditionally', () => {
      const formatter = vi.fn((value: unknown) => `Formatted ${String(value)}`);
      const chart = (showLegend: boolean) => (
        <LineChart width={500} height={500} data={numericalData}>
          {showLegend && <Legend formatter={formatter} />}
          <Line dataKey="value" name="UV" />
        </LineChart>
      );
      const { queryByText, getByText, rerender } = rechartsTestRender(chart(false));

      expect(queryByText('Formatted UV')).not.toBeInTheDocument();

      rerender(chart(true));

      expect(getByText('Formatted UV')).toBeInTheDocument();
      expect(formatter).toHaveBeenCalled();
    });

    test('aria-label drops the value when the legend entry has no name or string dataKey', () => {
      const { container } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend />
          <Line dataKey={row => row.value} />
        </LineChart>,
      );

      const legendItem = container.getElementsByClassName('legend-item-0')[0];
      const surface = legendItem.getElementsByClassName('recharts-surface')[0];
      expect(surface.getAttribute('aria-label')).toBe('legend icon');
    });

    it('should render one line legend item for each Line, with default class and style attributes', () => {
      const { container, getByText } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend />
          <Line dataKey="percent" />
          <Line dataKey="value" />
        </LineChart>,
      );
      expect(getByText('value')).toBeInTheDocument();
      expect(getByText('percent')).toBeInTheDocument();

      const legendItems = assertHasLegend(container);
      expect(legendItems).toHaveLength(2);

      expect.soft(legendItems[0].getAttributeNames()).toEqual(['class', 'style']);
      expect.soft(legendItems[0].getAttribute('class')).toBe('recharts-legend-item legend-item-0');
      expect
        .soft(legendItems[0].getAttribute('style'))
        .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');
      expect.soft(legendItems[1].getAttributeNames()).toEqual(['class', 'style']);
      expect.soft(legendItems[1].getAttribute('class')).toBe('recharts-legend-item legend-item-1');
      expect
        .soft(legendItems[1].getAttribute('style'))
        .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');

      // in absence of explicit `legendType`, Line should default to line
      const find = expectedLegendTypeSymbolsWithColor('#3182bd').find(tc => tc.legendType === 'line');
      assertNotNull(find);
      const { selector, expectedAttributes } = find;
      assertExpectedAttributes(container, selector, expectedAttributes);
    });

    it('should render a legend item even if the dataKey does not match anything from the data', () => {
      const { container, getByText } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend />
          <Line dataKey="unknown" />
        </LineChart>,
      );
      expect(getByText('unknown')).toBeInTheDocument();
      const legendItems = assertHasLegend(container);
      expect(legendItems).toHaveLength(1);
      expect(legendItems[0].textContent).toBe('unknown');
    });

    it('should change color and className of hidden Line', () => {
      const { container, getByText } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend inactiveColor="yellow" />
          {/* this will ignore the stroke and use inactive color on legend */}
          <Line dataKey="percent" stroke="red" hide />
        </LineChart>,
      );
      expect(getByText('percent')).toBeInTheDocument();
      const legendItems = assertHasLegend(container);

      expect.soft(legendItems[0].getAttributeNames()).toEqual(['class', 'style']);
      expect.soft(legendItems[0].getAttribute('class')).toBe('recharts-legend-item legend-item-0 inactive');
      expect
        .soft(legendItems[0].getAttribute('style'))
        .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');

      // in absence of explicit `legendType`, Line should default to line
      const findResult = expectedLegendTypeSymbolsWithColor('yellow').find(tc => tc.legendType === 'line');
      assertNotNull(findResult);
      const { selector, expectedAttributes } = findResult;
      assertExpectedAttributes(container, selector, expectedAttributes);
    });

    it('should have a default inactive Line legend color', () => {
      const { container, getByText } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend />
          {/* this will ignore the stroke and use inactive color on legend */}
          <Line dataKey="percent" stroke="red" hide />
        </LineChart>,
      );
      expect(getByText('percent')).toBeInTheDocument();
      const legendItems = assertHasLegend(container);

      expect.soft(legendItems[0].getAttributeNames()).toEqual(['class', 'style']);
      expect.soft(legendItems[0].getAttribute('class')).toBe('recharts-legend-item legend-item-0 inactive');
      expect
        .soft(legendItems[0].getAttribute('style'))
        .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');

      // in absence of explicit `legendType`, Line should default to rect
      const findResult = expectedLegendTypeSymbolsWithColor('#ccc').find(tc => tc.legendType === 'line');
      assertNotNull(findResult);
      const { selector, expectedAttributes } = findResult;
      assertExpectedAttributes(container, selector, expectedAttributes);
    });

    it('should render one empty legend item if Line has no dataKey', () => {
      const { container } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend />
          {/* I wonder if dataKey should be required here, like it is in Radar? */}
          <Line />
        </LineChart>,
      );
      expectLegendLabels(container, [{ fill: 'none', textContent: '' }]);
    });

    it('should set legend item from `name` prop on Line, and update it after rerender', () => {
      const { container, rerender } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend />
          <Line dataKey="percent" name="%" />
        </LineChart>,
      );
      expectLegendLabels(container, [{ fill: 'none', textContent: '%' }]);

      rerender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend />
          <Line dataKey="percent" name="Percent" />
        </LineChart>,
      );
      expectLegendLabels(container, [{ fill: 'none', textContent: 'Percent' }]);
    });

    it('should not implicitly read `name` and `fill` properties from the data array', () => {
      const { container } = rechartsTestRender(
        <LineChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <Line dataKey="value" />
        </LineChart>,
      );

      expectLegendLabels(container, [{ fill: 'none', textContent: 'value' }]);
    });

    it('should disappear after Line element is removed', () => {
      const { container, rerender } = rechartsTestRender(
        <LineChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <Line dataKey="name" />
          <Line dataKey="value" />
        </LineChart>,
      );
      expectLegendLabels(container, [
        { fill: 'none', textContent: 'name' },
        { fill: 'none', textContent: 'value' },
      ]);

      rerender(
        <LineChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <Line dataKey="value" />
        </LineChart>,
      );
      expectLegendLabels(container, [{ fill: 'none', textContent: 'value' }]);
    });

    it('should update legend if Line data changes', () => {
      const { container, rerender } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend />
          <Line dataKey="value" />
        </LineChart>,
      );
      expectLegendLabels(container, [{ fill: 'none', textContent: 'value' }]);

      rerender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend />
          <Line dataKey="percent" />
        </LineChart>,
      );
      expectLegendLabels(container, [{ fill: 'none', textContent: 'percent' }]);
    });

    it('should pass parameters to the Component', () => {
      mockGetBoundingClientRect({ width: 80, height: 30 });
      const spy = vi.fn();
      const CustomContent = (props: unknown): null => {
        spy(props);
        return null;
      };
      rechartsTestRender(
        <LineChart width={600} height={300} data={categoricalData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <Legend content={CustomContent} />
          <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{ r: 8 }} strokeDasharray="5 5" />
          <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        </LineChart>,
      );
      expect.soft(spy).toHaveBeenCalledTimes(2);
      expectLastCalledWith(spy, {
        align: 'center',
        chartHeight: 300,
        chartWidth: 600,
        content: expect.any(Function),
        iconSize: 14,
        inactiveColor: '#ccc',
        itemSorter: 'value',
        labelStyle: {},
        layout: 'horizontal',
        margin: {
          bottom: 5,
          left: 20,
          right: 30,
          top: 5,
        },
        offset: 0,
        payload: [
          {
            color: '#8884d8',
            dataKey: 'pv',
            inactive: false,
            payload: {
              activeDot: {
                r: 8,
              },
              animateNewValues: true,
              animationBegin: 0,
              animationDuration: 1500,
              animationEasing: 'ease',
              animationInterpolateFn: expect.any(Function),
              animationMatchBy: 'index',
              connectNulls: false,
              dataKey: 'pv',
              dot: true,
              fill: '#fff',
              hide: false,
              isAnimationActive: 'auto',
              label: false,
              legendType: 'line',
              shape: LineDrawShape,
              stroke: '#8884d8',
              strokeDasharray: '5 5',
              strokeWidth: 1,
              type: 'monotone',
              xAxisId: 0,
              yAxisId: 0,
              zIndex: DefaultZIndexes.line,
            },
            type: 'line',
            value: 'pv',
          },
          {
            color: '#82ca9d',
            dataKey: 'uv',
            inactive: false,
            payload: {
              activeDot: true,
              animateNewValues: true,
              animationBegin: 0,
              animationDuration: 1500,
              animationEasing: 'ease',
              animationInterpolateFn: expect.any(Function),
              animationMatchBy: 'index',
              connectNulls: false,
              dataKey: 'uv',
              dot: true,
              fill: '#fff',
              hide: false,
              isAnimationActive: 'auto',
              label: false,
              legendType: 'line',
              shape: LineDrawShape,
              stroke: '#82ca9d',
              strokeWidth: 1,
              type: 'monotone',
              xAxisId: 0,
              yAxisId: 0,
              zIndex: DefaultZIndexes.line,
            },
            type: 'line',
            value: 'uv',
          },
        ],
        verticalAlign: 'bottom',
        width: 550,
      });
    });

    it('should render legend labels', () => {
      const { container } = rechartsTestRender(
        <LineChart width={600} height={300} data={categoricalData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <Legend iconType="plainline" />
          <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{ r: 8 }} strokeDasharray="5 5" />
          <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        </LineChart>,
      );

      expectLegendLabels(container, [
        { fill: 'none', textContent: 'pv', textColor: 'rgb(136, 132, 216)' },
        { fill: 'none', textContent: 'uv', textColor: 'rgb(130, 202, 157)' },
      ]);
    });

    it('should render legend labels with same text color', () => {
      const { container } = rechartsTestRender(
        <LineChart width={600} height={300} data={categoricalData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <Legend iconType="plainline" labelStyle={{ color: '#666' }} />
          <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{ r: 8 }} strokeDasharray="5 5" />
          <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        </LineChart>,
      );

      expectLegendLabels(container, [
        { fill: 'none', textContent: 'pv', textColor: 'rgb(102, 102, 102)' },
        { fill: 'none', textContent: 'uv', textColor: 'rgb(102, 102, 102)' },
      ]);
    });

    it('should not forward ID and className to the DOM', () => {
      // This is arguably a bug - so this test is just documenting the current behavior
      const { container } = rechartsTestRender(
        <LineChart width={600} height={300} data={categoricalData}>
          {/* @ts-expect-error TypeScript is correct here since these props don't do anything */}
          <Legend id="foo" className="bar" />
          <Line dataKey="uv" />
        </LineChart>,
      );

      expect(container.querySelector('#foo')).toBeNull();
      expect(container.querySelector('.bar')).toBeNull();
    });

    test('label style should not change color of hidden Line', () => {
      const { container } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend inactiveColor="yellow" labelStyle={{ color: '#666' }} />
          <Line dataKey="percent" stroke="red" hide />
        </LineChart>,
      );
      const findResult = expectedLegendTypeSymbolsWithColor('yellow').find(tc => tc.legendType === 'line');
      assertNotNull(findResult);
      const { selector, expectedAttributes } = findResult;
      assertExpectedAttributes(container, selector, expectedAttributes);
      expectLegendLabels(container, [{ fill: 'none', textContent: 'percent', textColor: 'yellow' }]);
    });

    describe('legendType symbols', () => {
      test.each(expectedLegendTypeSymbolsWithColor('#3182bd'))(
        'should render element $selector for legendType $legendType',
        ({ legendType, selector, expectedAttributes }) => {
          const { container } = rechartsTestRender(
            <LineChart width={500} height={500} data={categoricalData}>
              <Legend />
              <Line dataKey="value" legendType={legendType} />
            </LineChart>,
          );
          assertExpectedAttributes(container, selector, expectedAttributes);
        },
      );
    });

    it('should prefer Legend.iconType over Line.legendType', () => {
      const { container } = rechartsTestRender(
        <LineChart width={500} height={500} data={numericalData}>
          <Legend iconType="circle" />
          <Line dataKey="value" legendType="square" />
        </LineChart>,
      );
      const findResult = expectedLegendTypeSymbolsWithColor('#3182bd').find(li => li.legendType === 'circle');
      assertNotNull(findResult);
      const { selector, expectedAttributes } = findResult;
      assertExpectedAttributes(container, selector, expectedAttributes);
    });
  });

  describe('as a child of LineChart when data is passed to Line child instead of the root', () => {
    it('should render labels', () => {
      const { container } = rechartsTestRender(
        <LineChart width={600} height={300} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <Legend iconType="plainline" />
          <Line
            type="monotone"
            data={categoricalData}
            dataKey="pv"
            stroke="#8884d8"
            activeDot={{ r: 8 }}
            strokeDasharray="5 5"
          />
          <Line data={categoricalData} type="monotone" dataKey="uv" stroke="#82ca9d" />
        </LineChart>,
      );

      expectLegendLabels(container, [
        { fill: 'none', textContent: 'pv' },
        { fill: 'none', textContent: 'uv' },
      ]);
    });
  });

  describe('as a child of BarChart', () => {
    it('should render one rect legend item for each Bar, with default class and style attributes', () => {
      const { container } = rechartsTestRender(
        <BarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Bar dataKey="percent" />
          <Bar dataKey="value" />
        </BarChart>,
      );
      expectLegendLabels(container, [
        { fill: null, textContent: 'percent' },
        { fill: null, textContent: 'value' },
      ]);

      const legendItems = assertHasLegend(container);

      expect.soft(legendItems[0].getAttributeNames()).toEqual(['class', 'style']);
      expect.soft(legendItems[0].getAttribute('class')).toBe('recharts-legend-item legend-item-0');
      expect
        .soft(legendItems[0].getAttribute('style'))
        .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');
      expect.soft(legendItems[1].getAttributeNames()).toEqual(['class', 'style']);
      expect.soft(legendItems[1].getAttribute('class')).toBe('recharts-legend-item legend-item-1');
      expect
        .soft(legendItems[1].getAttribute('style'))
        .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');

      // in absence of explicit `legendType`, Bar should default to rect
      const findResult = expectedLegendTypeSymbolsWithoutColor.find(tc => tc.legendType === 'rect');
      assertNotNull(findResult);
      const { selector, expectedAttributes } = findResult;
      assertExpectedAttributes(container, selector, expectedAttributes);
    });

    it('should not render items with a type of `none`', () => {
      const { container } = rechartsTestRender(
        <BarChart width={500} height={500} data={categoricalData}>
          <Legend />
          <Bar dataKey="value" legendType="star" />
          <Bar dataKey="color" legendType="none" />
        </BarChart>,
      );

      expectLegendLabels(container, [{ fill: undefined, textContent: 'value' }]);
    });

    it('should push away Bars to make space', () => {
      mockGetBoundingClientRect({ width: 0, height: 10 });
      const yAxisRangeSpy = vi.fn();
      const Comp = (): null => {
        yAxisRangeSpy(useAppSelector(state => selectAxisRangeWithReverse(state, 'yAxis', 0, false)));
        return null;
      };

      const { container, rerender } = rechartsTestRender(
        <BarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Bar isAnimationActive={false} dataKey="percent" />
          <Comp />
        </BarChart>,
      );
      expect(container.querySelectorAll('.recharts-default-legend')).toHaveLength(1);

      expect(yAxisRangeSpy).toHaveBeenLastCalledWith([485, 5]);
      expect(yAxisRangeSpy).toHaveBeenCalledTimes(2);

      expectBars(container, [
        {
          d: 'M 13.1667,437 h 65 v 48 h -65 Z',
          height: '48',
          radius: '0',
          width: '65',
          x: '13.1667',
          y: '437',
        },
        {
          d: 'M 94.8333,389 h 65 v 96 h -65 Z',
          height: '96',
          radius: '0',
          width: '65',
          x: '94.8333',
          y: '389',
        },
        {
          d: 'M 176.5,413 h 65 v 72 h -65 Z',
          height: '72',
          radius: '0',
          width: '65',
          x: '176.5',
          y: '413',
        },
        {
          d: 'M 258.1667,245 h 65 v 240 h -65 Z',
          height: '240',
          radius: '0',
          width: '65',
          x: '258.1667',
          y: '245',
        },
        {
          d: 'M 339.8333,245 h 65 v 240 h -65 Z',
          height: '240',
          radius: '0',
          width: '65',
          x: '339.8333',
          y: '245',
        },
        {
          d: 'M 421.5,5 h 65 v 480 h -65 Z',
          height: '480',
          radius: '0',
          width: '65',
          x: '421.5',
          y: '5',
        },
      ]);

      rerender(
        <BarChart width={500} height={500} data={numericalData}>
          <Bar isAnimationActive={false} dataKey="percent" />
          <Comp />
        </BarChart>,
      );

      expect(container.querySelectorAll('.recharts-default-legend')).toHaveLength(0);

      // The rerender first renders with the previous range, then again once the Legend size is removed from the store.
      expect(yAxisRangeSpy).toHaveBeenNthCalledWith(3, [485, 5]);
      expect(yAxisRangeSpy).toHaveBeenLastCalledWith([495, 5]);
      expect(yAxisRangeSpy).toHaveBeenCalledTimes(4);

      expectBars(container, [
        {
          d: 'M 13.1667,446 h 65 v 49 h -65 Z',
          height: '49',
          radius: '0',
          width: '65',
          x: '13.1667',
          y: '446',
        },
        {
          d: 'M 94.8333,397 h 65 v 98 h -65 Z',
          height: '98',
          radius: '0',
          width: '65',
          x: '94.8333',
          y: '397',
        },
        {
          d: 'M 176.5,421.5 h 65 v 73.5 h -65 Z',
          height: '73.5',
          radius: '0',
          width: '65',
          x: '176.5',
          y: '421.5',
        },
        {
          d: 'M 258.1667,250 h 65 v 245 h -65 Z',
          height: '245',
          radius: '0',
          width: '65',
          x: '258.1667',
          y: '250',
        },
        {
          d: 'M 339.8333,250 h 65 v 245 h -65 Z',
          height: '245',
          radius: '0',
          width: '65',
          x: '339.8333',
          y: '250',
        },
        {
          d: 'M 421.5,5 h 65 v 490 h -65 Z',
          height: '490',
          radius: '0',
          width: '65',
          x: '421.5',
          y: '5',
        },
      ]);
    });

    it('should render a legend item even if the dataKey does not match anything from the data', () => {
      const { container } = rechartsTestRender(
        <BarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Bar dataKey="unknown" />
        </BarChart>,
      );
      expectLegendLabels(container, [{ fill: null, textContent: 'unknown' }]);
    });

    it('should change color and className of hidden Bar', () => {
      const { container } = rechartsTestRender(
        <BarChart width={500} height={500} data={numericalData}>
          <Legend inactiveColor="yellow" />
          {/* this will ignore the stroke and use inactive color on legend */}
          <Bar dataKey="percent" stroke="red" hide />
        </BarChart>,
      );
      expectLegendLabels(container, [{ fill: 'yellow', textContent: 'percent' }]);
      const legendItems = assertHasLegend(container);

      expect.soft(legendItems[0].getAttributeNames()).toEqual(['class', 'style']);
      expect.soft(legendItems[0].getAttribute('class')).toBe('recharts-legend-item legend-item-0 inactive');
      expect
        .soft(legendItems[0].getAttribute('style'))
        .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');

      // in absence of explicit `legendType`, Bar should default to rect
      const findResult = expectedLegendTypeSymbolsWithColor('yellow').find(tc => tc.legendType === 'rect');
      assertNotNull(findResult);
      const { selector, expectedAttributes } = findResult;
      assertExpectedAttributes(container, selector, expectedAttributes);
    });

    it('should have a default inactive Bar legend color', () => {
      const { container } = rechartsTestRender(
        <BarChart width={500} height={500} data={numericalData}>
          <Legend />
          {/* this will ignore the stroke and use inactive color on legend */}
          <Bar dataKey="percent" stroke="red" hide />
        </BarChart>,
      );
      expectLegendLabels(container, [{ fill: '#ccc', textContent: 'percent' }]);
      const legendItems = assertHasLegend(container);

      expect.soft(legendItems[0].getAttributeNames()).toEqual(['class', 'style']);
      expect.soft(legendItems[0].getAttribute('class')).toBe('recharts-legend-item legend-item-0 inactive');
      expect
        .soft(legendItems[0].getAttribute('style'))
        .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');

      // in absence of explicit `legendType`, Bar should default to rect
      const findResult = expectedLegendTypeSymbolsWithColor('#ccc').find(tc => tc.legendType === 'rect');
      assertNotNull(findResult);
      const { selector, expectedAttributes } = findResult;
      assertExpectedAttributes(container, selector, expectedAttributes);
    });

    it('should render one empty legend item if Bar has no dataKey', () => {
      const { container } = rechartsTestRender(
        <BarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Bar />
        </BarChart>,
      );
      expectLegendLabels(container, [{ fill: null, textContent: '' }]);
    });

    it('should set legend item from `name` prop on Bar, and update it after rerender', () => {
      const { rerender, container } = rechartsTestRender(
        <BarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Bar dataKey="percent" name="%" />
        </BarChart>,
      );
      expectLegendLabels(container, [{ fill: null, textContent: '%' }]);

      rerender(
        <BarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Bar dataKey="percent" name="Percent" />
        </BarChart>,
      );
      expectLegendLabels(container, [{ fill: null, textContent: 'Percent' }]);
    });

    it('should not implicitly read `name` and `fill` properties from the data array', () => {
      const { container, queryByText } = rechartsTestRender(
        <BarChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <Bar dataKey="color" />
        </BarChart>,
      );
      expectLegendLabels(container, [{ fill: null, textContent: 'color' }]);
      expect.soft(queryByText('name1')).not.toBeInTheDocument();
      expect.soft(queryByText('name2')).not.toBeInTheDocument();
      expect.soft(queryByText('name3')).not.toBeInTheDocument();
      expect.soft(queryByText('name4')).not.toBeInTheDocument();
      expect.soft(container.querySelector('[fill="fill1"]')).not.toBeInTheDocument();
      expect.soft(container.querySelector('[fill="fill2"]')).not.toBeInTheDocument();
      expect.soft(container.querySelector('[fill="fill3"]')).not.toBeInTheDocument();
      expect.soft(container.querySelector('[fill="fill4"]')).not.toBeInTheDocument();
    });

    it('should disappear after Bar element is removed', () => {
      const { container, rerender } = rechartsTestRender(
        <BarChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <Bar dataKey="name" />
          <Bar dataKey="value" />
        </BarChart>,
      );
      expectLegendLabels(container, [
        { fill: null, textContent: 'name' },
        { fill: null, textContent: 'value' },
      ]);

      rerender(
        <BarChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <Bar dataKey="value" />
        </BarChart>,
      );
      expectLegendLabels(container, [{ fill: null, textContent: 'value' }]);
    });

    it('should update legend if Bar data changes', () => {
      const { container, rerender } = rechartsTestRender(
        <BarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Bar dataKey="value" />
        </BarChart>,
      );
      expectLegendLabels(container, [{ fill: null, textContent: 'value' }]);

      rerender(
        <BarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Bar dataKey="percent" />
        </BarChart>,
      );
      expectLegendLabels(container, [{ fill: null, textContent: 'percent' }]);
    });

    describe('wrapper props', () => {
      it('should provide default props', () => {
        const { container } = rechartsTestRender(
          <BarChart width={500} height={500} data={numericalData}>
            <Legend />
            <Bar dataKey="value" />
          </BarChart>,
        );
        const wrapper = container.querySelector('.recharts-legend-wrapper');
        assertNotNull(wrapper);
        expect(wrapper).toBeInTheDocument();
        expect.soft(wrapper.getAttributeNames()).toEqual(['class', 'style']);
        expect.soft(wrapper.getAttribute('class')).toBe('recharts-legend-wrapper');
        expect
          .soft(wrapper.getAttribute('style'))
          .toBe('position: absolute; width: 490px; height: auto; left: 5px; bottom: 5px;');
      });

      it('should change width and height based on chart width and height and margin and bounding box size', () => {
        mockGetBoundingClientRect({
          width: 3,
          height: 5,
        });
        const { container } = rechartsTestRender(
          <BarChart width={300} height={200} margin={{ top: 11, right: 13, left: 17, bottom: 19 }} data={numericalData}>
            <Legend />
            <Bar dataKey="value" />
          </BarChart>,
        );
        const wrapper = container.querySelector('.recharts-legend-wrapper');
        assertNotNull(wrapper);
        expect(wrapper).toBeInTheDocument();
        expect.soft(wrapper.getAttributeNames()).toEqual(['class', 'style']);
        expect.soft(wrapper.getAttribute('class')).toBe('recharts-legend-wrapper');
        expect
          .soft(wrapper.getAttribute('style'))
          .toBe('position: absolute; width: 270px; height: auto; left: 17px; bottom: 19px;');
      });

      it('should change width and height based on explicit Legend props', () => {
        const { container } = rechartsTestRender(
          <BarChart width={500} height={500} margin={{ top: 11, right: 13, left: 17, bottom: 19 }} data={numericalData}>
            <Legend width={90} height={20} />
            <Bar dataKey="value" />
          </BarChart>,
        );
        const wrapper = container.querySelector('.recharts-legend-wrapper');
        assertNotNull(wrapper);
        expect(wrapper).toBeInTheDocument();
        expect.soft(wrapper.getAttributeNames()).toEqual(['class', 'style']);
        expect.soft(wrapper.getAttribute('class')).toBe('recharts-legend-wrapper');
        expect
          .soft(wrapper.getAttribute('style'))
          .toBe('position: absolute; width: 90px; height: 20px; left: 17px; bottom: 19px;');
      });

      it('should append wrapperStyle', () => {
        const { container } = rechartsTestRender(
          <BarChart width={500} height={500} data={numericalData}>
            <Legend wrapperStyle={{ backgroundColor: 'red' }} />
            <Bar dataKey="value" />
          </BarChart>,
        );
        const wrapper = container.querySelector('.recharts-legend-wrapper');
        assertNotNull(wrapper);
        expect(wrapper).toBeInTheDocument();
        expect.soft(wrapper.getAttributeNames()).toEqual(['class', 'style']);
        expect.soft(wrapper.getAttribute('class')).toBe('recharts-legend-wrapper');
        expect
          .soft(wrapper.getAttribute('style'))
          .toBe('position: absolute; width: 490px; height: auto; left: 5px; bottom: 5px; background-color: red;');
      });

      const wrapperStyleTestCases: ReadonlyArray<{
        wrapperStyle: CSSProperties;
        align?: LegendProps['align'];
        name: string;
        expectedStyle: string;
      }> = [
        {
          wrapperStyle: { left: '31px', right: '33px', bottom: '37px', top: '41px' },
          name: 'all provided',
          expectedStyle: 'position: absolute; width: 470px; height: auto; inset: 41px 33px 37px 31px;',
        },
        {
          wrapperStyle: { left: '31px', right: '33px', bottom: '37px' },
          name: 'missing top',
          expectedStyle: 'position: absolute; width: 470px; height: auto; left: 31px; right: 33px; bottom: 37px;',
        },
        {
          wrapperStyle: { left: '31px', right: '33px', top: '41px' },
          name: 'missing bottom',
          expectedStyle: 'position: absolute; width: 470px; height: auto; left: 31px; right: 33px; top: 41px;',
        },
        {
          wrapperStyle: { left: '31px', right: '33px' },
          name: 'missing top and bottom',
          expectedStyle: 'position: absolute; width: 470px; height: auto; bottom: 19px; left: 31px; right: 33px;',
        },
        {
          wrapperStyle: { left: '31px', bottom: '37px', top: '41px' },
          name: 'missing right',
          expectedStyle: 'position: absolute; width: 470px; height: auto; left: 31px; bottom: 37px; top: 41px;',
        },
        {
          wrapperStyle: { right: '33px', bottom: '37px', top: '41px' },
          name: 'missing left',
          expectedStyle: 'position: absolute; width: 470px; height: auto; right: 33px; bottom: 37px; top: 41px;',
        },
        {
          wrapperStyle: { left: '31px', bottom: '37px', top: '41px' },
          align: 'right',
          name: 'missing right, align right',
          expectedStyle: 'position: absolute; width: 470px; height: auto; left: 31px; bottom: 37px; top: 41px;',
        },
        {
          wrapperStyle: { bottom: '37px', top: '41px' },
          name: 'missing left and right',
          expectedStyle: 'position: absolute; width: 470px; height: auto; left: 17px; bottom: 37px; top: 41px;',
        },
      ];
      test.each(wrapperStyleTestCases)(
        'should calculate position if wrapperStyle is $name',
        ({ wrapperStyle, align, expectedStyle }) => {
          const { container } = rechartsTestRender(
            <BarChart
              width={500}
              height={500}
              margin={{ top: 11, right: 13, left: 17, bottom: 19 }}
              data={numericalData}
            >
              <Legend wrapperStyle={wrapperStyle} align={align} />
              <Bar dataKey="value" />
            </BarChart>,
          );
          const wrapper = container.querySelector('.recharts-legend-wrapper');
          assertNotNull(wrapper);
          expect(wrapper).toBeInTheDocument();
          expect.soft(wrapper.getAttributeNames()).toEqual(['class', 'style']);
          expect.soft(wrapper.getAttribute('class')).toBe('recharts-legend-wrapper');
          expect.soft(wrapper.getAttribute('style')).toBe(expectedStyle);
        },
      );

      type LegendPositionTextCase = {
        align: HorizontalAlignmentType;
        verticalAlign: VerticalAlignmentType;
        layout: CartesianLayout;
        expectedStyleOnSecondRender: string;
      };

      const layoutPositionCartesianTests: ReadonlyArray<LegendPositionTextCase> = [
        {
          align: 'center',
          verticalAlign: 'top',
          layout: 'horizontal',
          expectedStyleOnSecondRender: 'position: absolute; width: 470px; height: auto; left: 17px; top: 11px;',
        },
        {
          align: 'left',
          verticalAlign: 'top',
          layout: 'horizontal',
          expectedStyleOnSecondRender: 'position: absolute; width: 470px; height: auto; left: 17px; top: 11px;',
        },
        {
          align: 'right',
          verticalAlign: 'top',
          layout: 'horizontal',
          expectedStyleOnSecondRender: 'position: absolute; width: 470px; height: auto; right: 13px; top: 11px;',
        },
        {
          align: 'center',
          verticalAlign: 'bottom',
          layout: 'horizontal',
          expectedStyleOnSecondRender: 'position: absolute; width: 470px; height: auto; left: 17px; bottom: 19px;',
        },
        {
          align: 'left',
          verticalAlign: 'bottom',
          layout: 'horizontal',
          expectedStyleOnSecondRender: 'position: absolute; width: 470px; height: auto; left: 17px; bottom: 19px;',
        },
        {
          align: 'right',
          verticalAlign: 'bottom',
          layout: 'horizontal',
          expectedStyleOnSecondRender: 'position: absolute; width: 470px; height: auto; right: 13px; bottom: 19px;',
        },
        {
          align: 'center',
          verticalAlign: 'middle',
          layout: 'horizontal',
          expectedStyleOnSecondRender: 'position: absolute; width: 470px; height: auto; left: 17px; top: 335.5px;',
        },
        {
          align: 'left',
          verticalAlign: 'middle',
          layout: 'horizontal',
          expectedStyleOnSecondRender: 'position: absolute; width: 470px; height: auto; left: 17px; top: 335.5px;',
        },
        {
          align: 'right',
          verticalAlign: 'middle',
          layout: 'horizontal',
          expectedStyleOnSecondRender: 'position: absolute; width: 470px; height: auto; right: 13px; top: 335.5px;',
        },
        {
          align: 'center',
          verticalAlign: 'top',
          layout: 'vertical',
          expectedStyleOnSecondRender: 'position: absolute; width: auto; height: auto; left: 238.5px; top: 11px;',
        },
        {
          align: 'left',
          verticalAlign: 'top',
          layout: 'vertical',
          expectedStyleOnSecondRender: 'position: absolute; width: auto; height: auto; left: 17px; top: 11px;',
        },
        {
          align: 'right',
          verticalAlign: 'top',
          layout: 'vertical',
          expectedStyleOnSecondRender: 'position: absolute; width: auto; height: auto; right: 13px; top: 11px;',
        },
        {
          align: 'center',
          verticalAlign: 'bottom',
          layout: 'vertical',
          expectedStyleOnSecondRender: 'position: absolute; width: auto; height: auto; left: 238.5px; bottom: 19px;',
        },
        {
          align: 'left',
          verticalAlign: 'bottom',
          layout: 'vertical',
          expectedStyleOnSecondRender: 'position: absolute; width: auto; height: auto; left: 17px; bottom: 19px;',
        },
        {
          align: 'right',
          verticalAlign: 'bottom',
          layout: 'vertical',
          expectedStyleOnSecondRender: 'position: absolute; width: auto; height: auto; right: 13px; bottom: 19px;',
        },
        {
          align: 'center',
          verticalAlign: 'middle',
          layout: 'vertical',
          expectedStyleOnSecondRender: 'position: absolute; width: auto; height: auto; left: 238.5px; top: 335.5px;',
        },
        {
          align: 'left',
          verticalAlign: 'middle',
          layout: 'vertical',
          expectedStyleOnSecondRender: 'position: absolute; width: auto; height: auto; left: 17px; top: 335.5px;',
        },
        {
          align: 'right',
          verticalAlign: 'middle',
          layout: 'vertical',
          expectedStyleOnSecondRender: 'position: absolute; width: auto; height: auto; right: 13px; top: 335.5px;',
        },
      ];
      test('test cases should be complete and unique', () => {
        const horizontalAlignmentVariants = 3;
        const verticalAlignmentVariants = 3;
        const layoutVariants = 2; // polar variants do not make sense for cartesian chart
        expect
          .soft(layoutPositionCartesianTests)
          .toHaveLength(horizontalAlignmentVariants * verticalAlignmentVariants * layoutVariants);
        const set = new Set(
          layoutPositionCartesianTests.map(({ align, verticalAlign, layout }) => align + verticalAlign + layout),
        );
        expect(set.size).toEqual(layoutPositionCartesianTests.length);
      });

      test.each(layoutPositionCartesianTests)(
        'should calculate position for align=$align, verticalAlign=$verticalAlign, layout=$layout',
        ({ align, verticalAlign, layout, expectedStyleOnSecondRender }) => {
          mockGetBoundingClientRect({
            width: 23,
            height: 29,
          });
          const { container, rerender } = rechartsTestRender(
            <BarChart
              width={500}
              height={700}
              margin={{ top: 11, right: 13, left: 17, bottom: 19 }}
              data={numericalData}
            >
              <Legend align={align} verticalAlign={verticalAlign} layout={layout} />
              <Bar dataKey="value" />
            </BarChart>,
          );
          const wrapper = container.querySelector('.recharts-legend-wrapper');
          assertNotNull(wrapper);
          expect(wrapper).toBeInTheDocument();
          expect.soft(wrapper.getAttributeNames()).toEqual(['class', 'style']);
          expect.soft(wrapper.getAttribute('class')).toBe('recharts-legend-wrapper');
          expect.soft(wrapper.getAttribute('style')).toBe(expectedStyleOnSecondRender);
          /*
           * Because the bounding box is set as a class property instead of a state,
           * reading the legend width and height does not trigger re-render!
           * Instead we have to trigger manually here.
           */
          rerender(
            <BarChart
              width={500}
              height={700}
              margin={{ top: 11, right: 13, left: 17, bottom: 19 }}
              data={numericalData}
            >
              <Legend align={align} verticalAlign={verticalAlign} layout={layout} />
              <Bar dataKey="value" />
            </BarChart>,
          );
          const wrapper2 = container.querySelector('.recharts-legend-wrapper');
          assertNotNull(wrapper2);
          expect(wrapper2).toBeInTheDocument();
          expect.soft(wrapper2.getAttributeNames()).toEqual(['class', 'style']);
          expect.soft(wrapper2.getAttribute('class')).toBe('recharts-legend-wrapper');
          expect.soft(wrapper2.getAttribute('style')).toBe(expectedStyleOnSecondRender);
        },
      );
    });

    describe('offset calculation', () => {
      it('should reduce vertical offset by the height of legend', () => {
        mockGetBoundingClientRect({
          height: 13,
          width: 17,
        });
        const spy = vi.fn();
        testChartLayoutContext(
          props => (
            <BarChart width={500} height={500} data={categoricalData}>
              {props.children}
              <Legend layout="horizontal" width={200} />
              <Bar dataKey="value" />
            </BarChart>
          ),
          ({ offset }) => {
            spy(offset);
          },
        )();
        expect(spy).toHaveBeenCalledTimes(2);
        expectLastCalledWith(spy, {
          brushBottom: 5,
          top: 5,
          bottom: 5 + 13,
          left: 5,
          right: 5,
          width: 490,
          height: 490 - 13,
        });
      });
      it('should ignore height of legend if it has verticalAlign == middle', () => {
        mockGetBoundingClientRect({
          height: 13,
          width: 17,
        });
        const spy = vi.fn();
        testChartLayoutContext(
          props => (
            <BarChart width={500} height={500} data={categoricalData}>
              {props.children}
              <Legend layout="horizontal" verticalAlign="middle" width={200} />
              <Bar dataKey="value" />
            </BarChart>
          ),
          ({ offset }) => {
            spy(offset);
          },
        )();
        expect(spy).toHaveBeenCalledTimes(1);
        expectLastCalledWith(spy, {
          brushBottom: 5,
          top: 5,
          bottom: 5,
          left: 5,
          right: 5,
          width: 490,
          height: 490,
        });
      });
      it('should reduce vertical offset by the width of vertical legend', () => {
        mockGetBoundingClientRect({
          height: 13,
          width: 17,
        });
        const spy = vi.fn();
        testChartLayoutContext(
          props => (
            <BarChart width={500} height={500} data={categoricalData}>
              {props.children}
              <Legend layout="vertical" align="left" width={200} />
              <Bar dataKey="value" />
            </BarChart>
          ),
          ({ offset }) => {
            spy(offset);
          },
        )();
        expect(spy).toHaveBeenCalledTimes(2);
        expectLastCalledWith(spy, {
          brushBottom: 5,
          top: 5,
          bottom: 5,
          left: 5 + 17,
          right: 5,
          width: 490 - 17,
          height: 490,
        });
      });
      it('should ignore width of vertical legend if it has align == center', () => {
        mockGetBoundingClientRect({
          height: 13,
          width: 17,
        });
        const spy = vi.fn();
        testChartLayoutContext(
          props => (
            <BarChart width={500} height={500} data={categoricalData}>
              {props.children}
              <Legend layout="vertical" align="center" width={200} />
              <Bar dataKey="value" />
            </BarChart>
          ),
          ({ offset }) => {
            spy(offset);
          },
        )();
        expect(spy).toHaveBeenCalledTimes(2);
        expectLastCalledWith(spy, {
          brushBottom: 5,
          top: 5,
          bottom: 5 + 13,
          left: 5,
          right: 5,
          width: 490,
          height: 490 - 13,
        });
      });

      it('should update bottom offset when legend height increases after resize (regression #7200)', () => {
        // Simulate legend wrapping: first render has small height, then height increases
        mockSequenceOfGetBoundingClientRect([
          { height: 20, width: 200 },
          { height: 60, width: 200 },
        ]);
        const spy = vi.fn();
        testChartLayoutContext(
          props => (
            <BarChart width={500} height={500} data={categoricalData}>
              {props.children}
              <Legend layout="horizontal" />
              <Bar dataKey="value" />
            </BarChart>
          ),
          ({ offset }) => {
            spy(offset);
          },
        )();
        // The final offset should reflect the larger legend height (60px)
        expectLastCalledWith(spy, {
          brushBottom: 5,
          top: 5,
          bottom: 5 + 60,
          left: 5,
          right: 5,
          width: 490,
          height: 490 - 60,
        });
      });
    });

    describe('legendType symbols', () => {
      test.each(expectedLegendTypeSymbolsWithoutColor)(
        'should render element $selector for legendType $legendType',
        ({ legendType, selector, expectedAttributes }) => {
          const { container } = rechartsTestRender(
            <BarChart width={500} height={500} data={categoricalData}>
              <Legend />
              <Bar dataKey="value" legendType={legendType} />
            </BarChart>,
          );
          assertExpectedAttributes(container, selector, expectedAttributes);
        },
      );

      it('should prefer Legend.iconType over Bar.legendType', () => {
        const { container } = rechartsTestRender(
          <BarChart width={500} height={500} data={numericalData}>
            <Legend iconType="circle" />
            <Bar dataKey="value" legendType="square" />
          </BarChart>,
        );
        const findResult = expectedLegendTypeSymbolsWithoutColor.find(li => li.legendType === 'circle');
        assertNotNull(findResult);
        const { selector, expectedAttributes } = findResult;
        assertExpectedAttributes(container, selector, expectedAttributes);
      });
    });
  });

  describe('as a child of AreaChart', () => {
    describe('with two Areas', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <AreaChart width={500} height={500} data={numericalData}>
          <Legend />
          <Area dataKey="percent" />
          <Area dataKey="value" />
          {children}
        </AreaChart>
      ));

      it('should render one legend item for each Area', () => {
        const { container } = renderTestCase();
        expectLegendLabels(container, [
          {
            fill: 'none',
            textContent: 'percent',
          },
          {
            fill: 'none',
            textContent: 'value',
          },
        ]);
      });

      it('should add class and style attributes to each element', () => {
        const { container } = renderTestCase();

        const legendItems = assertHasLegend(container);
        expect(legendItems).toHaveLength(2);

        expect.soft(legendItems[0].getAttributeNames()).toEqual(['class', 'style']);
        expect.soft(legendItems[0].getAttribute('class')).toBe('recharts-legend-item legend-item-0');
        expect
          .soft(legendItems[0].getAttribute('style'))
          .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');
        expect.soft(legendItems[1].getAttributeNames()).toEqual(['class', 'style']);
        expect.soft(legendItems[1].getAttribute('class')).toBe('recharts-legend-item legend-item-1');
        expect
          .soft(legendItems[1].getAttribute('style'))
          .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');
      });

      it('should render Line symbols and colors in absence of explicit legendType', () => {
        const { container } = renderTestCase();
        const findResult = expectedLegendTypeSymbolsWithColor('#3182bd').find(tc => tc.legendType === 'line');
        assertNotNull(findResult);
        const { selector, expectedAttributes } = findResult;
        assertExpectedAttributes(container, selector, expectedAttributes);
      });
    });

    it('should render a legend item even if the dataKey does not match anything from the data', () => {
      const { container } = rechartsTestRender(
        <AreaChart width={500} height={500} data={numericalData}>
          <Legend />
          <Area dataKey="unknown" />
        </AreaChart>,
      );
      expectLegendLabels(container, [{ fill: 'none', textContent: 'unknown' }]);
    });

    it('should change color and className of hidden Area', () => {
      const { container, getByText } = rechartsTestRender(
        <AreaChart width={500} height={500} data={numericalData}>
          <Legend inactiveColor="yellow" />
          {/* this will ignore the stroke and use inactive color on legend */}
          <Area dataKey="percent" stroke="red" hide />
        </AreaChart>,
      );
      expect(getByText('percent')).toBeInTheDocument();
      const legendItems = assertHasLegend(container);

      expect.soft(legendItems[0].getAttributeNames()).toEqual(['class', 'style']);
      expect.soft(legendItems[0].getAttribute('class')).toBe('recharts-legend-item legend-item-0 inactive');
      expect
        .soft(legendItems[0].getAttribute('style'))
        .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');

      // in absence of explicit `legendType`, Area should default to line
      const findResult = expectedLegendTypeSymbolsWithColor('yellow').find(tc => tc.legendType === 'line');
      assertNotNull(findResult);
      const { selector, expectedAttributes } = findResult;
      assertExpectedAttributes(container, selector, expectedAttributes);
    });

    it('should have a default inactive Area legend color', () => {
      const { container, getByText } = rechartsTestRender(
        <AreaChart width={500} height={500} data={numericalData}>
          <Legend />
          {/* this will ignore the stroke and use inactive color on legend */}
          <Area dataKey="percent" stroke="red" hide />
        </AreaChart>,
      );
      expect(getByText('percent')).toBeInTheDocument();
      const legendItems = assertHasLegend(container);

      expect.soft(legendItems[0].getAttributeNames()).toEqual(['class', 'style']);
      expect.soft(legendItems[0].getAttribute('class')).toBe('recharts-legend-item legend-item-0 inactive');
      expect
        .soft(legendItems[0].getAttribute('style'))
        .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');

      // in absence of explicit `legendType`, Area should default to line
      const findResult = expectedLegendTypeSymbolsWithColor('#ccc').find(tc => tc.legendType === 'line');
      assertNotNull(findResult);
      const { selector, expectedAttributes } = findResult;
      assertExpectedAttributes(container, selector, expectedAttributes);
    });

    it('should render one empty legend item if Area has no dataKey', () => {
      const { container } = rechartsTestRender(
        <AreaChart width={500} height={500} data={numericalData}>
          <Legend />
          <Area />
        </AreaChart>,
      );
      expectLegendLabels(container, [{ fill: 'none', textContent: '' }]);
    });

    describe('with `name` prop on Area', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <AreaChart width={500} height={500} data={numericalData}>
          <Legend />
          <Area dataKey="percent" name="%" />
          {children}
        </AreaChart>
      ));

      it('should set legend item from `name` prop on Area, and update it after rerender', () => {
        const { container, rerender } = renderTestCase();
        expectLegendLabels(container, [{ fill: 'none', textContent: '%' }]);
        rerender(({ children }) => (
          <AreaChart width={500} height={500} data={numericalData}>
            <Legend />
            <Area dataKey="percent" name="Percent" />
            {children}
          </AreaChart>
        ));
        expectLegendLabels(container, [{ fill: 'none', textContent: 'Percent' }]);
      });

      it('should select legend payload', () => {
        const { spy } = renderTestCase(selectLegendPayload);
        expectLastCalledWith(spy, [
          {
            inactive: false,
            dataKey: 'percent',
            type: 'line',
            color: '#3182bd',
            value: '%',
            payload: {
              dataKey: 'percent',
              name: '%',
              shape: AreaRevealShape,
              activeDot: true,
              animationBegin: 0,
              animationDuration: 1500,
              animationEasing: 'ease',
              animationInterpolateFn: expect.any(Function),
              animationMatchBy: 'index',
              connectNulls: false,
              dot: false,
              fill: '#3182bd',
              fillOpacity: 0.6,
              hide: false,
              isAnimationActive: 'auto',
              label: false,
              legendType: 'line',
              stroke: '#3182bd',
              strokeWidth: 1,
              type: 'linear',
              xAxisId: 0,
              yAxisId: 0,
              zIndex: DefaultZIndexes.area,
            },
          },
        ]);
      });
    });

    it('should not implicitly read `name` and `fill` properties from the data array', () => {
      const { container, queryByText } = rechartsTestRender(
        <AreaChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <Area dataKey="value" />
        </AreaChart>,
      );
      expectLegendLabels(container, [{ fill: 'none', textContent: 'value' }]);
      expect.soft(queryByText('name1')).not.toBeInTheDocument();
      expect.soft(queryByText('name2')).not.toBeInTheDocument();
      expect.soft(queryByText('name3')).not.toBeInTheDocument();
      expect.soft(queryByText('name4')).not.toBeInTheDocument();
      expect.soft(container.querySelector('[fill="fill1"]')).not.toBeInTheDocument();
      expect.soft(container.querySelector('[fill="fill2"]')).not.toBeInTheDocument();
      expect.soft(container.querySelector('[fill="fill3"]')).not.toBeInTheDocument();
      expect.soft(container.querySelector('[fill="fill4"]')).not.toBeInTheDocument();
    });

    it('should disappear after Area element is removed', () => {
      const { container, rerender } = rechartsTestRender(
        <AreaChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <Area dataKey="name" />
          <Area dataKey="value" />
        </AreaChart>,
      );
      expectLegendLabels(container, [
        { fill: 'none', textContent: 'name' },
        { fill: 'none', textContent: 'value' },
      ]);

      rerender(
        <AreaChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <Area dataKey="value" />
        </AreaChart>,
      );
      expectLegendLabels(container, [{ fill: 'none', textContent: 'value' }]);
    });

    it('should update legend if Area data changes', () => {
      const { container, rerender } = rechartsTestRender(
        <AreaChart width={500} height={500} data={numericalData}>
          <Legend />
          <Area dataKey="value" />
        </AreaChart>,
      );
      expectLegendLabels(container, [{ fill: 'none', textContent: 'value' }]);

      rerender(
        <AreaChart width={500} height={500} data={numericalData}>
          <Legend />
          <Area dataKey="percent" />
        </AreaChart>,
      );
      expectLegendLabels(container, [{ fill: 'none', textContent: 'percent' }]);
    });

    describe('legendType symbols', () => {
      describe('with default color', () => {
        test.each(expectedLegendTypeSymbolsWithColor('#3182bd'))(
          'should render element $selector for legendType $legendType',
          ({ legendType, selector, expectedAttributes }) => {
            const { container } = rechartsTestRender(
              <AreaChart width={500} height={500} data={categoricalData}>
                <Legend />
                <Area dataKey="value" legendType={legendType} />
              </AreaChart>,
            );
            assertExpectedAttributes(container, selector, expectedAttributes);
          },
        );
      });

      describe('with explicit fill and undefined stroke, should still use default stroke', () => {
        test.each(expectedLegendTypeSymbolsWithColor('#3182bd'))(
          'should render legend colors for $selector for legendType $legendType',
          ({ legendType, selector, expectedAttributes }) => {
            const { container } = rechartsTestRender(
              <AreaChart width={500} height={500} data={numericalData}>
                <Legend />
                <Area dataKey="percent" legendType={legendType} fill="red" />
              </AreaChart>,
            );
            assertExpectedAttributes(container, selector, expectedAttributes);
          },
        );
      });

      describe('with explicit stroke', () => {
        test.each(expectedLegendTypeSymbolsWithColor('yellow'))(
          'should render legend colors for $selector for legendType $legendType',
          ({ legendType, selector, expectedAttributes }) => {
            const { container } = rechartsTestRender(
              <AreaChart width={500} height={500} data={numericalData}>
                <Legend />
                <Area dataKey="percent" legendType={legendType} stroke="yellow" />
              </AreaChart>,
            );
            assertExpectedAttributes(container, selector, expectedAttributes);
          },
        );
      });

      describe('with both fill and stroke', () => {
        test.each(expectedLegendTypeSymbolsWithColor('gold'))(
          'should render legend colors for $selector for legendType $legendType',
          ({ legendType, selector, expectedAttributes }) => {
            const { container } = rechartsTestRender(
              <AreaChart width={500} height={500} data={numericalData}>
                <Legend />
                <Area dataKey="percent" legendType={legendType} stroke="gold" fill="green" />
              </AreaChart>,
            );
            assertExpectedAttributes(container, selector, expectedAttributes);
          },
        );
      });

      describe('with stroke = none', () => {
        test.each(expectedLegendTypeSymbolsWithColor('green'))(
          'should render legend colors for $selector for legendType $legendType',
          ({ legendType, selector, expectedAttributes }) => {
            const { container } = rechartsTestRender(
              <AreaChart width={500} height={500} data={numericalData}>
                <Legend />
                <Area dataKey="percent" legendType={legendType} stroke="none" fill="green" />
              </AreaChart>,
            );
            assertExpectedAttributes(container, selector, expectedAttributes);
          },
        );
      });

      it('should prefer Legend.iconType over Area.legendType', () => {
        const { container } = rechartsTestRender(
          <AreaChart width={500} height={500} data={numericalData}>
            <Legend iconType="circle" />
            <Area dataKey="value" legendType="square" />
          </AreaChart>,
        );
        const findResult = expectedLegendTypeSymbolsWithColor('#3182bd').find(li => li.legendType === 'circle');
        assertNotNull(findResult);
        const { selector, expectedAttributes } = findResult;
        assertExpectedAttributes(container, selector, expectedAttributes);
      });
    });

    it('should render legend', () => {
      const { container } = rechartsTestRender(
        <AreaChart width={500} height={500} data={numericalData}>
          <Legend />
          <Area dataKey="value" />
        </AreaChart>,
      );

      expectLegendLabels(container, [{ fill: 'none', textContent: 'value' }]);
    });
  });

  describe('as a child of AreaChart when data is defined on graphical item', () => {
    it('should render legend', () => {
      const { container } = rechartsTestRender(
        <AreaChart width={500} height={500}>
          <Legend />
          <Area dataKey="value" data={numericalData} />
        </AreaChart>,
      );

      expectLegendLabels(container, [{ fill: 'none', textContent: 'value' }]);
    });
  });

  describe('as a child of ComposedChart', () => {
    it('should render one legend item for each allowed graphical element, even if their dataKey does not match the data or is undefined', () => {
      const { container, queryByText } = rechartsTestRender(
        <ComposedChart width={500} height={500} data={categoricalData}>
          <Legend />
          <Area dataKey="value" />
          <Area dataKey="wrong" />
          <Area dataKey="wrong but invisible" name="Wrong 1" />
          <Bar dataKey="color" />
          <Bar dataKey="unknown" />
          <Bar dataKey="unknown but invisible" name="Wrong 2" />
          <Line dataKey="bad" />
          <Line dataKey="bad but invisible" name="Wrong 3" />
        </ComposedChart>,
      );
      expectLegendLabels(container, [
        { fill: 'none', textContent: 'Wrong 1' },
        { fill: null, textContent: 'Wrong 2' },
        { fill: 'none', textContent: 'Wrong 3' },
        { fill: 'none', textContent: 'bad' },
        { fill: null, textContent: 'color' },
        { fill: null, textContent: 'unknown' },
        { fill: 'none', textContent: 'value' },
        { fill: 'none', textContent: 'wrong' },
      ]);
      expect.soft(queryByText('wrong but invisible')).not.toBeInTheDocument();
      expect.soft(queryByText('unknown but invisible')).not.toBeInTheDocument();
      expect.soft(queryByText('bad but invisible')).not.toBeInTheDocument();
    });

    it('should not render legend of unsupported graphical element', () => {
      const { container } = rechartsTestRender(
        <ComposedChart width={500} height={500} data={categoricalData}>
          <Legend />
          <Pie dataKey="pie datakey" />
          <Radar dataKey="radar datakey" />
          <RadialBar dataKey="radialbar datakey" />
        </ComposedChart>,
      );
      expectLegendLabels(container, null);
    });

    it('should render legend of Scatter even though it is not a supported graphical element inside ComposedChart', () => {
      const { container } = rechartsTestRender(
        <ComposedChart width={500} height={500} data={categoricalData}>
          <Legend />
          <Scatter dataKey="scatter datakey" />
        </ComposedChart>,
      );
      expectLegendLabels(container, [{ textContent: 'scatter datakey', fill: undefined }]);
    });

    it('should not implicitly read `name` and `fill` properties from the data array', () => {
      const { container, queryByText } = rechartsTestRender(
        <ComposedChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <Area dataKey="value" />
          <Bar dataKey="color" />
          <Line dataKey="color" />
        </ComposedChart>,
      );
      expectLegendLabels(container, [
        { fill: null, textContent: 'color' },
        { fill: 'none', textContent: 'color' },
        { fill: 'none', textContent: 'value' },
      ]);
      expect.soft(queryByText('name1')).not.toBeInTheDocument();
      expect.soft(queryByText('name2')).not.toBeInTheDocument();
      expect.soft(queryByText('name3')).not.toBeInTheDocument();
      expect.soft(queryByText('name4')).not.toBeInTheDocument();
      expect.soft(container.querySelector('[fill="fill1"]')).not.toBeInTheDocument();
      expect.soft(container.querySelector('[fill="fill2"]')).not.toBeInTheDocument();
      expect.soft(container.querySelector('[fill="fill3"]')).not.toBeInTheDocument();
      expect.soft(container.querySelector('[fill="fill4"]')).not.toBeInTheDocument();
    });

    describe('legendType symbols for Area', () => {
      test.each(expectedLegendTypeSymbolsWithColor('#3182bd'))(
        'should render element $selector for legendType $legendType',
        ({ legendType, selector, expectedAttributes }) => {
          const { container } = rechartsTestRender(
            <ComposedChart width={500} height={500} data={categoricalData}>
              <Legend />
              <Area dataKey="value" legendType={legendType} />
            </ComposedChart>,
          );
          assertExpectedAttributes(container, selector, expectedAttributes);
        },
      );

      it('should prefer Legend.iconType over Area.legendType', () => {
        const { container } = rechartsTestRender(
          <ComposedChart width={500} height={500} data={numericalData}>
            <Legend iconType="circle" />
            <Area dataKey="value" legendType="square" />
          </ComposedChart>,
        );
        const findResult = expectedLegendTypeSymbolsWithColor('#3182bd').find(li => li.legendType === 'circle');
        assertNotNull(findResult);
        const { selector, expectedAttributes } = findResult;
        assertExpectedAttributes(container, selector, expectedAttributes);
      });
    });

    describe('legendType symbols for Bar', () => {
      test.each(expectedLegendTypeSymbolsWithoutColor)(
        'should render element $selector for legendType $legendType',
        ({ legendType, selector, expectedAttributes }) => {
          const { container } = rechartsTestRender(
            <ComposedChart width={500} height={500} data={categoricalData}>
              <Legend />
              <Bar dataKey="value" legendType={legendType} />
            </ComposedChart>,
          );
          assertExpectedAttributes(container, selector, expectedAttributes);
        },
      );

      it('should prefer Legend.iconType over Bar.legendType', () => {
        const { container } = rechartsTestRender(
          <ComposedChart width={500} height={500} data={numericalData}>
            <Legend iconType="circle" />
            <Bar dataKey="value" legendType="square" />
          </ComposedChart>,
        );
        const findResult = expectedLegendTypeSymbolsWithoutColor.find(li => li.legendType === 'circle');
        assertNotNull(findResult);
        const { selector, expectedAttributes } = findResult;
        assertExpectedAttributes(container, selector, expectedAttributes);
      });
    });

    describe('legendType symbols for Line', () => {
      test.each(expectedLegendTypeSymbolsWithColor('#3182bd'))(
        'should render element $selector for legendType $legendType',
        ({ legendType, selector, expectedAttributes }) => {
          const { container } = rechartsTestRender(
            <ComposedChart width={500} height={500} data={categoricalData}>
              <Legend />
              <Line dataKey="value" legendType={legendType} />
            </ComposedChart>,
          );
          assertExpectedAttributes(container, selector, expectedAttributes);
        },
      );

      it('should prefer Legend.iconType over Line.legendType', () => {
        const { container } = rechartsTestRender(
          <ComposedChart width={500} height={500} data={numericalData}>
            <Legend iconType="circle" />
            <Line dataKey="value" legendType="square" />
          </ComposedChart>,
        );
        const findResult = expectedLegendTypeSymbolsWithColor('#3182bd').find(li => li.legendType === 'circle');
        assertNotNull(findResult);
        const { selector, expectedAttributes } = findResult;
        assertExpectedAttributes(container, selector, expectedAttributes);
      });
    });
  });

  describe('as a child of PieChart', () => {
    it('should mark every legend item of a hidden Pie as inactive', () => {
      const { container } = rechartsTestRender(
        <PieChart width={500} height={500}>
          <Legend inactiveColor="yellow" />
          <Pie data={numericalData} dataKey="percent" nameKey="value" hide />
        </PieChart>,
      );
      const legendItems = assertHasLegend(container);
      expect(legendItems).toHaveLength(numericalData.length);
      legendItems.forEach((legendItem, i) => {
        expect.soft(legendItem.getAttribute('class')).toBe(`recharts-legend-item legend-item-${i} inactive`);
        expect.soft(legendItem.querySelector('.recharts-legend-icon')?.getAttribute('fill')).toBe('yellow');
      });
    });

    it('should render one legend item for each segment, and it should use nameKey as its label', () => {
      const { container } = rechartsTestRender(
        <PieChart width={500} height={500}>
          <Legend />
          <Pie data={numericalData} dataKey="percent" nameKey="value" />
        </PieChart>,
      );

      expectLegendLabels(container, [
        { fill: '#808080', textContent: 'Concentrated power of will' },
        { fill: '#808080', textContent: 'Luck' },
        { fill: '#808080', textContent: 'Pain' },
        { fill: '#808080', textContent: 'Pleasure' },
        { fill: '#808080', textContent: 'Reason to remember the name' },
        { fill: '#808080', textContent: 'Skill' },
      ]);
    });

    it('should render a legend item even if the dataKey does not match anything from the data', () => {
      const { container } = rechartsTestRender(
        <PieChart width={500} height={500}>
          <Legend />
          <Pie data={numericalData} dataKey="unknown" />
        </PieChart>,
      );

      // showing the dataKey is better than empty string I imagine - but without the user providing a nameKey, it's the best we can do
      expectLegendLabels(container, [
        { fill: '#808080', textContent: 'unknown' },
        { fill: '#808080', textContent: 'unknown' },
        { fill: '#808080', textContent: 'unknown' },
        { fill: '#808080', textContent: 'unknown' },
        { fill: '#808080', textContent: 'unknown' },
        { fill: '#808080', textContent: 'unknown' },
      ]);
    });

    it('should implicitly use special `name` and `fill` properties from data as legend labels and colors', () => {
      const { container } = rechartsTestRender(
        <PieChart width={500} height={500}>
          <Legend />
          <Pie data={dataWithSpecialNameAndFillProperties} dataKey="value" />
        </PieChart>,
      );

      expectLegendLabels(container, [
        { fill: 'fill1', textContent: 'name1' },
        { fill: 'fill2', textContent: 'name2' },
        { fill: 'fill3', textContent: 'name3' },
        { fill: 'fill4', textContent: 'name4' },
      ]);
    });

    describe('itemSorter', () => {
      it('should sort items by the special name property by default', () => {
        const dataWithSpecialNameAndFillPropertiesInDifferentOrder = [
          { name: 'name2', fill: 'fill2', value: 34 },
          { name: 'name1', fill: 'fill1', value: 12 },
          { name: 'name4', fill: 'fill4', value: 78 },
          { name: 'name3', fill: 'fill3', value: 56 },
        ];

        const { container } = rechartsTestRender(
          <PieChart width={500} height={500}>
            <Legend />
            <Pie data={dataWithSpecialNameAndFillPropertiesInDifferentOrder} dataKey="value" />
          </PieChart>,
        );

        expectLegendLabels(container, [
          { fill: 'fill1', textContent: 'name1' },
          { fill: 'fill2', textContent: 'name2' },
          { fill: 'fill3', textContent: 'name3' },
          { fill: 'fill4', textContent: 'name4' },
        ]);
      });

      it.each(['dataKey', null] as const)(
        'should leave items in the original data order when itemSorter=%s',
        itemSorter => {
          const { container } = rechartsTestRender(
            <PieChart width={500} height={500}>
              <Legend itemSorter={itemSorter} />
              <Pie data={numericalData} dataKey="percent" nameKey="value" />
            </PieChart>,
          );

          expectLegendLabels(container, [
            { fill: '#808080', textContent: 'Luck' },
            { fill: '#808080', textContent: 'Skill' },
            { fill: '#808080', textContent: 'Concentrated power of will' },
            { fill: '#808080', textContent: 'Pleasure' },
            { fill: '#808080', textContent: 'Pain' },
            { fill: '#808080', textContent: 'Reason to remember the name' },
          ]);
        },
      );
    });

    it('should disappear after Pie data is removed', () => {
      const { container, rerender } = rechartsTestRender(
        <PieChart width={500} height={500}>
          <Legend />
          <Pie data={numericalData} dataKey="percent" />
          <Pie data={numericalData2} dataKey="value" nameKey="title" />
        </PieChart>,
      );
      expectLegendLabels(container, [
        { fill: '#808080', textContent: 'Days a week' },
        { fill: '#808080', textContent: 'Luftbaloons' },
        { fill: '#808080', textContent: 'Mambo number' },
        { fill: '#808080', textContent: 'Miles I would walk' },
        { fill: '#808080', textContent: 'Seas of Rhye' },
        { fill: '#808080', textContent: 'percent' },
        { fill: '#808080', textContent: 'percent' },
        { fill: '#808080', textContent: 'percent' },
        { fill: '#808080', textContent: 'percent' },
        { fill: '#808080', textContent: 'percent' },
        { fill: '#808080', textContent: 'percent' },
      ]);

      rerender(
        <PieChart width={500} height={500}>
          <Legend />
          <Pie data={[]} dataKey="percent" />
          <Pie data={numericalData2} dataKey="value" nameKey="title" />
        </PieChart>,
      );
      expectLegendLabels(container, [
        { fill: '#808080', textContent: 'Days a week' },
        { fill: '#808080', textContent: 'Luftbaloons' },
        { fill: '#808080', textContent: 'Mambo number' },
        { fill: '#808080', textContent: 'Miles I would walk' },
        { fill: '#808080', textContent: 'Seas of Rhye' },
      ]);
    });

    it('should disappear after Pie itself is removed', () => {
      const { container, rerender } = rechartsTestRender(
        <PieChart width={500} height={500}>
          <Legend />
          <Pie data={numericalData} dataKey="percent" />
          <Pie data={numericalData2} dataKey="value" nameKey="title" />
        </PieChart>,
      );
      expectLegendLabels(container, [
        { fill: '#808080', textContent: 'Days a week' },
        { fill: '#808080', textContent: 'Luftbaloons' },
        { fill: '#808080', textContent: 'Mambo number' },
        { fill: '#808080', textContent: 'Miles I would walk' },
        { fill: '#808080', textContent: 'Seas of Rhye' },
        { fill: '#808080', textContent: 'percent' },
        { fill: '#808080', textContent: 'percent' },
        { fill: '#808080', textContent: 'percent' },
        { fill: '#808080', textContent: 'percent' },
        { fill: '#808080', textContent: 'percent' },
        { fill: '#808080', textContent: 'percent' },
      ]);

      rerender(
        <PieChart width={500} height={500}>
          <Legend />
          <Pie data={numericalData2} dataKey="value" nameKey="title" />
        </PieChart>,
      );
      expectLegendLabels(container, [
        { fill: '#808080', textContent: 'Days a week' },
        { fill: '#808080', textContent: 'Luftbaloons' },
        { fill: '#808080', textContent: 'Mambo number' },
        { fill: '#808080', textContent: 'Miles I would walk' },
        { fill: '#808080', textContent: 'Seas of Rhye' },
      ]);
    });

    it('should update legend if Pie data changes', () => {
      const { container, rerender } = rechartsTestRender(
        <PieChart width={500} height={500}>
          <Legend />
          <Pie data={numericalData} dataKey="percent" nameKey="value" />
        </PieChart>,
      );
      expectLegendLabels(container, [
        { fill: '#808080', textContent: 'Concentrated power of will' },
        { fill: '#808080', textContent: 'Luck' },
        { fill: '#808080', textContent: 'Pain' },
        { fill: '#808080', textContent: 'Pleasure' },
        { fill: '#808080', textContent: 'Reason to remember the name' },
        { fill: '#808080', textContent: 'Skill' },
      ]);

      rerender(
        <PieChart width={500} height={500}>
          <Legend />
          <Pie data={numericalData2} dataKey="value" nameKey="title" />
        </PieChart>,
      );
      expectLegendLabels(container, [
        { fill: '#808080', textContent: 'Days a week' },
        { fill: '#808080', textContent: 'Luftbaloons' },
        { fill: '#808080', textContent: 'Mambo number' },
        { fill: '#808080', textContent: 'Miles I would walk' },
        { fill: '#808080', textContent: 'Seas of Rhye' },
      ]);
    });

    it('should update legend if nameKey changes', () => {
      const { container, rerender } = rechartsTestRender(
        <PieChart width={500} height={500}>
          <Legend />
          <Pie data={numericalData} dataKey="percent" nameKey="value" />
        </PieChart>,
      );
      expectLegendLabels(container, [
        { fill: '#808080', textContent: 'Concentrated power of will' },
        { fill: '#808080', textContent: 'Luck' },
        { fill: '#808080', textContent: 'Pain' },
        { fill: '#808080', textContent: 'Pleasure' },
        { fill: '#808080', textContent: 'Reason to remember the name' },
        { fill: '#808080', textContent: 'Skill' },
      ]);

      rerender(
        <PieChart width={500} height={500}>
          <Legend />
          <Pie data={numericalData} dataKey="percent" nameKey="percent" />
        </PieChart>,
      );
      expectLegendLabels(container, [
        { fill: '#808080', textContent: '10' },
        { fill: '#808080', textContent: '100' },
        { fill: '#808080', textContent: '15' },
        { fill: '#808080', textContent: '20' },
        { fill: '#808080', textContent: '50' },
        { fill: '#808080', textContent: '50' },
      ]);
    });

    describe('legendType symbols', () => {
      test.each(expectedLegendTypeSymbolsWithColor('#808080'))(
        'should render element $selector for legendType $legendType',
        ({ legendType, selector, expectedAttributes }) => {
          const { container } = rechartsTestRender(
            <PieChart width={500} height={500}>
              <Legend />
              <Pie data={numericalData} dataKey="percent" legendType={legendType} />
            </PieChart>,
          );
          assertExpectedAttributes(container, selector, expectedAttributes);
        },
      );

      it('should prefer Legend.iconType over Pie.legendType', () => {
        const { container } = rechartsTestRender(
          <PieChart width={500} height={500}>
            <Legend iconType="circle" />
            <Pie data={numericalData} dataKey="percent" legendType="square" />
          </PieChart>,
        );
        const findResult = expectedLegendTypeSymbolsWithColor('#808080').find(li => li.legendType === 'circle');
        assertNotNull(findResult);
        const { selector, expectedAttributes } = findResult;
        assertExpectedAttributes(container, selector, expectedAttributes);
      });
    });
  });

  describe('as a child of RadarChart', () => {
    it('should render one rect legend item for each Radar, with default class and style attributes', () => {
      const { container, getByText } = rechartsTestRender(
        <RadarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Radar dataKey="percent" />
          <Radar dataKey="value" />
        </RadarChart>,
      );
      expect(getByText('value')).toBeInTheDocument();
      expect(getByText('percent')).toBeInTheDocument();

      const legendItems = assertHasLegend(container);
      expect(legendItems).toHaveLength(2);

      expect.soft(legendItems[0].getAttributeNames()).toEqual(['class', 'style']);
      expect.soft(legendItems[0].getAttribute('class')).toBe('recharts-legend-item legend-item-0');
      expect
        .soft(legendItems[0].getAttribute('style'))
        .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');
      expect.soft(legendItems[1].getAttributeNames()).toEqual(['class', 'style']);
      expect.soft(legendItems[1].getAttribute('class')).toBe('recharts-legend-item legend-item-1');
      expect
        .soft(legendItems[1].getAttribute('style'))
        .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');

      // in absence of explicit `legendType`, Radar should default to rect
      const findResult = expectedLegendTypeSymbolsWithoutColor.find(tc => tc.legendType === 'rect');
      assertNotNull(findResult);
      const { selector, expectedAttributes } = findResult;
      assertExpectedAttributes(container, selector, expectedAttributes);
    });

    it('should render a legend item even if the dataKey does not match anything from the data', () => {
      const { container } = rechartsTestRender(
        <RadarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Radar dataKey="unknown" />
        </RadarChart>,
      );
      expectLegendLabels(container, [{ fill: null, textContent: 'unknown' }]);
    });

    it('should change color and className of hidden Radar', () => {
      const { container, getByText } = rechartsTestRender(
        <RadarChart width={500} height={500} data={numericalData}>
          <Legend inactiveColor="yellow" />
          {/* this will ignore the stroke and use inactive color on legend */}
          <Radar dataKey="percent" stroke="red" hide />
        </RadarChart>,
      );
      expect(getByText('percent')).toBeInTheDocument();
      const legendItems = assertHasLegend(container);

      expect.soft(legendItems[0].getAttributeNames()).toEqual(['class', 'style']);
      expect.soft(legendItems[0].getAttribute('class')).toBe('recharts-legend-item legend-item-0 inactive');
      expect
        .soft(legendItems[0].getAttribute('style'))
        .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');

      // in absence of explicit `legendType`, Radar should default to rect
      const findResult = expectedLegendTypeSymbolsWithColor('yellow').find(tc => tc.legendType === 'rect');
      assertNotNull(findResult);
      const { selector, expectedAttributes } = findResult;
      assertExpectedAttributes(container, selector, expectedAttributes);
    });

    it('should have a default inactive Radar legend color', () => {
      const { container, getByText } = rechartsTestRender(
        <RadarChart width={500} height={500} data={numericalData}>
          <Legend />
          {/* this will ignore the stroke and use inactive color on legend */}
          <Radar dataKey="percent" stroke="red" hide />
        </RadarChart>,
      );
      expect(getByText('percent')).toBeInTheDocument();
      const legendItems = assertHasLegend(container);

      expect.soft(legendItems[0].getAttributeNames()).toEqual(['class', 'style']);
      expect.soft(legendItems[0].getAttribute('class')).toBe('recharts-legend-item legend-item-0 inactive');
      expect
        .soft(legendItems[0].getAttribute('style'))
        .toBe('display: inline-block; margin-right: 10px; white-space: nowrap;');

      // in absence of explicit `legendType`, Radar should default to rect
      const findResult = expectedLegendTypeSymbolsWithColor('#ccc').find(tc => tc.legendType === 'rect');
      assertNotNull(findResult);
      const { selector, expectedAttributes } = findResult;
      assertExpectedAttributes(container, selector, expectedAttributes);
    });

    it('should render one empty legend item if Radar has no dataKey', () => {
      const { container } = rechartsTestRender(
        <RadarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Radar />
        </RadarChart>,
      );

      expectLegendLabels(container, [{ fill: null, textContent: '' }]);
    });

    it('should set legend item from `name` prop on Radar, and update it after rerender', () => {
      const { rerender, container } = rechartsTestRender(
        <RadarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Radar dataKey="percent" name="%" />
        </RadarChart>,
      );
      expectLegendLabels(container, [{ fill: null, textContent: '%' }]);

      rerender(
        <RadarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Radar dataKey="percent" name="Percent" />
        </RadarChart>,
      );
      expectLegendLabels(container, [{ fill: null, textContent: 'Percent' }]);
    });

    it('should not implicitly read `name` and `fill` properties from the data array', () => {
      const { container } = rechartsTestRender(
        <RadarChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <Radar dataKey="value" />
        </RadarChart>,
      );
      expectLegendLabels(container, [{ fill: null, textContent: 'value' }]);
    });

    it('should disappear after Radar element is removed', () => {
      const { container, rerender } = rechartsTestRender(
        <RadarChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <Radar dataKey="name" />
          <Radar dataKey="value" />
        </RadarChart>,
      );
      expectLegendLabels(container, [
        { fill: null, textContent: 'name' },
        { fill: null, textContent: 'value' },
      ]);

      rerender(
        <RadarChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <Radar dataKey="value" />
        </RadarChart>,
      );
      expectLegendLabels(container, [{ fill: null, textContent: 'value' }]);
    });

    it('should update legend if Radar data changes', () => {
      const { container, rerender } = rechartsTestRender(
        <RadarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Radar dataKey="value" />
        </RadarChart>,
      );
      expectLegendLabels(container, [{ fill: null, textContent: 'value' }]);

      rerender(
        <RadarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Radar dataKey="percent" />
        </RadarChart>,
      );
      expectLegendLabels(container, [{ fill: null, textContent: 'percent' }]);
    });

    describe('legendType symbols without color', () => {
      test.each(expectedLegendTypeSymbolsWithoutColor)(
        'should render element $selector for legendType $legendType',
        ({ legendType, selector, expectedAttributes }) => {
          const { container } = rechartsTestRender(
            <RadarChart width={500} height={500} data={numericalData}>
              <Legend />
              <Radar dataKey="percent" legendType={legendType} />
            </RadarChart>,
          );
          assertExpectedAttributes(container, selector, expectedAttributes);
        },
      );

      it('should prefer Legend.iconType over Radar.legendType', () => {
        const { container } = rechartsTestRender(
          <RadarChart width={500} height={500} data={numericalData}>
            <Legend iconType="circle" />
            <Radar dataKey="value" legendType="square" />
          </RadarChart>,
        );
        const findResult = expectedLegendTypeSymbolsWithoutColor.find(li => li.legendType === 'circle');
        assertNotNull(findResult);
        const { selector, expectedAttributes } = findResult;
        assertExpectedAttributes(container, selector, expectedAttributes);
      });
    });

    describe('legendType symbols with explicit fill', () => {
      test.each(expectedLegendTypeSymbolsWithColor('red'))(
        'should render legend colors for $selector for legendType $legendType',
        ({ legendType, selector, expectedAttributes }) => {
          const { container } = rechartsTestRender(
            <RadarChart width={500} height={500} data={numericalData}>
              <Legend />
              <Radar dataKey="percent" legendType={legendType} fill="red" />
            </RadarChart>,
          );
          assertExpectedAttributes(container, selector, expectedAttributes);
        },
      );
    });

    describe('legendType symbols with explicit stroke', () => {
      test.each(expectedLegendTypeSymbolsWithColor('yellow'))(
        'should render legend colors for $selector for legendType $legendType',
        ({ legendType, selector, expectedAttributes }) => {
          const { container } = rechartsTestRender(
            <RadarChart width={500} height={500} data={numericalData}>
              <Legend />
              <Radar dataKey="percent" legendType={legendType} stroke="yellow" />
            </RadarChart>,
          );
          assertExpectedAttributes(container, selector, expectedAttributes);
        },
      );
    });

    describe('legendType symbols with both fill and stroke', () => {
      test.each(expectedLegendTypeSymbolsWithColor('gold'))(
        'should render legend colors for $selector for legendType $legendType',
        ({ legendType, selector, expectedAttributes }) => {
          const { container } = rechartsTestRender(
            <RadarChart width={500} height={500} data={numericalData}>
              <Legend />
              <Radar dataKey="percent" legendType={legendType} stroke="gold" fill="green" />
            </RadarChart>,
          );
          assertExpectedAttributes(container, selector, expectedAttributes);
        },
      );
    });

    describe('legendType symbols with stroke = none', () => {
      test.each(expectedLegendTypeSymbolsWithColor('green'))(
        'should render legend colors for $selector for legendType $legendType',
        ({ legendType, selector, expectedAttributes }) => {
          const { container } = rechartsTestRender(
            <RadarChart width={500} height={500} data={numericalData}>
              <Legend />
              <Radar dataKey="percent" legendType={legendType} stroke="none" fill="green" />
            </RadarChart>,
          );
          assertExpectedAttributes(container, selector, expectedAttributes);
        },
      );
    });
  });

  describe('as a child of RadialBarChart', () => {
    it('should mark every legend item of a hidden RadialBar as inactive', () => {
      const { container } = rechartsTestRender(
        <RadialBarChart width={500} height={500} data={numericalData}>
          <Legend inactiveColor="yellow" />
          <RadialBar dataKey="percent" hide />
        </RadialBarChart>,
      );
      const legendItems = assertHasLegend(container);
      expect(legendItems).toHaveLength(numericalData.length);
      legendItems.forEach((legendItem, i) => {
        expect.soft(legendItem.getAttribute('class')).toBe(`recharts-legend-item legend-item-${i} inactive`);
        expect.soft(legendItem.querySelector('.recharts-legend-icon')?.getAttribute('fill')).toBe('yellow');
      });
    });

    it('should render one legend item for each segment, with no label text, and rect icon with no color, by default', () => {
      const { container } = rechartsTestRender(
        <RadialBarChart width={500} height={500} data={numericalData}>
          <Legend />
          <RadialBar dataKey="percent" label />
        </RadialBarChart>,
      );
      const legendItems = assertHasLegend(container);
      expect(legendItems).toHaveLength(numericalData.length);
      legendItems.forEach(legendItem => {
        const legendItemText = legendItem.querySelector('.recharts-legend-item-text');
        expect(legendItemText).toBeInTheDocument();
        expect(legendItemText).toBeEmptyDOMElement();
      });
      const findResult = expectedLegendTypeSymbolsWithoutColor.find(i => i.legendType === 'rect');
      assertNotNull(findResult);
      const { selector, expectedAttributes } = findResult;
      assertExpectedAttributes(container, selector, expectedAttributes);
    });

    it('should render a legend item even if the dataKey does not match anything from the data', () => {
      const { container } = rechartsTestRender(
        <RadialBarChart width={500} height={500} data={numericalData}>
          <Legend />
          <RadialBar dataKey="unknown" />
        </RadialBarChart>,
      );
      expectLegendLabels(container, [
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
      ]);
    });

    it('should use special `name` and `fill` properties from data as legend labels and colors', () => {
      // I think this is the only way to set legend labels for RadialBarChart?
      const { container } = rechartsTestRender(
        <RadialBarChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <RadialBar dataKey="percent" />
        </RadialBarChart>,
      );

      expectLegendLabels(container, [
        { fill: 'fill1', textContent: 'name1' },
        { fill: 'fill2', textContent: 'name2' },
        { fill: 'fill3', textContent: 'name3' },
        { fill: 'fill4', textContent: 'name4' },
      ]);
    });

    it('should use special `name` and `fill` properties from data as legend labels and colors, even if the dataKey does not match', () => {
      const { container } = rechartsTestRender(
        <RadialBarChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <RadialBar dataKey="unknown" />
        </RadialBarChart>,
      );
      expectLegendLabels(container, [
        { fill: 'fill1', textContent: 'name1' },
        { fill: 'fill2', textContent: 'name2' },
        { fill: 'fill3', textContent: 'name3' },
        { fill: 'fill4', textContent: 'name4' },
      ]);
    });

    it('should disappear after RadialBar itself is removed', () => {
      const { container, rerender } = rechartsTestRender(
        <RadialBarChart width={500} height={500} data={numericalData}>
          <Legend />
          <RadialBar dataKey="percent" />
          <RadialBar dataKey="value" />
        </RadialBarChart>,
      );
      expectLegendLabels(container, [
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
      ]);

      rerender(
        <RadialBarChart width={500} height={500} data={numericalData}>
          <Legend />
          <RadialBar dataKey="value" />
        </RadialBarChart>,
      );
      expectLegendLabels(container, [
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
      ]);

      rerender(
        <RadialBarChart width={500} height={500}>
          <Legend />
        </RadialBarChart>,
      );
      expectLegendLabels(container, null);
    });

    it('should update legend if RadialBarChart data changes', () => {
      const { container, rerender } = rechartsTestRender(
        <RadialBarChart width={500} height={500} data={numericalData}>
          <Legend />
          <RadialBar dataKey="percent" />
        </RadialBarChart>,
      );
      // all these are empty because numericalData does not have .name property
      expectLegendLabels(container, [
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
        { fill: null, textContent: '' },
      ]);

      rerender(
        <RadialBarChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <RadialBar dataKey="value" />
        </RadialBarChart>,
      );
      expectLegendLabels(container, [
        { fill: 'fill1', textContent: 'name1' },
        { fill: 'fill2', textContent: 'name2' },
        { fill: 'fill3', textContent: 'name3' },
        { fill: 'fill4', textContent: 'name4' },
      ]);
    });

    describe('legendType symbols', () => {
      test.each(expectedLegendTypeSymbolsWithoutColor)(
        'should render element $selector for legendType $legendType',
        ({ legendType, selector, expectedAttributes }) => {
          const { container } = rechartsTestRender(
            <RadialBarChart width={500} height={500} data={numericalData}>
              <Legend />
              <RadialBar dataKey="percent" legendType={legendType} />
            </RadialBarChart>,
          );
          assertExpectedAttributes(container, selector, expectedAttributes);
        },
      );
    });

    it('should prefer Legend.iconType over RadialBar.legendType', () => {
      const { container } = rechartsTestRender(
        <RadialBarChart width={500} height={500} data={numericalData}>
          <Legend iconType="circle" />
          <RadialBar dataKey="value" legendType="square" />
        </RadialBarChart>,
      );
      const findResult = expectedLegendTypeSymbolsWithoutColor.find(li => li.legendType === 'circle');
      assertNotNull(findResult);
      const { selector, expectedAttributes } = findResult;
      assertExpectedAttributes(container, selector, expectedAttributes);
    });
  });

  describe('as a child of ScatterChart', () => {
    it('should render one legend item for each Scatter', () => {
      const { container } = rechartsTestRender(
        <ScatterChart width={500} height={500} data={numericalData}>
          <Legend />
          <Scatter dataKey="percent" />
          <Scatter dataKey="value" />
        </ScatterChart>,
      );
      expectLegendLabels(container, [
        { fill: undefined, textContent: 'percent' },
        { fill: undefined, textContent: 'value' },
      ]);
    });

    it('should not use `fill` from data for the legend fill', () => {
      const { container } = rechartsTestRender(
        <ScatterChart width={500} height={500} data={dataWithSpecialNameAndFillProperties}>
          <Legend />
          <Scatter dataKey="value" />
        </ScatterChart>,
      );
      expectLegendLabels(container, [{ fill: undefined, textContent: 'value' }]);
    });

    describe('legendType symbols', () => {
      test.each(expectedLegendTypeSymbolsWithoutColor)(
        'should render element $selector for legendType $legendType',
        ({ legendType, selector, expectedAttributes }) => {
          const { container } = rechartsTestRender(
            <ScatterChart width={500} height={500} data={numericalData}>
              <Legend />
              <Scatter dataKey="percent" legendType={legendType} />
            </ScatterChart>,
          );
          assertExpectedAttributes(container, selector, expectedAttributes);
        },
      );

      it('should prefer Legend.iconType over Scatter.legendType', () => {
        const { container } = rechartsTestRender(
          <ScatterChart width={500} height={500} data={numericalData}>
            <Legend iconType="circle" />
            <Scatter dataKey="value" legendType="square" />
          </ScatterChart>,
        );
        const findResult = expectedLegendTypeSymbolsWithoutColor.find(li => li.legendType === 'circle');
        assertNotNull(findResult);
        const { selector, expectedAttributes } = findResult;
        assertExpectedAttributes(container, selector, expectedAttributes);
      });
    });

    describe('legendType symbols with explicit fill', () => {
      test.each(expectedLegendTypeSymbolsWithColor('red'))(
        'should render legend colors for $selector for legendType $legendType',
        ({ legendType, selector, expectedAttributes }) => {
          const { container } = rechartsTestRender(
            <ScatterChart width={500} height={500} data={numericalData}>
              <Legend />
              <Scatter dataKey="percent" legendType={legendType} fill="red" />
            </ScatterChart>,
          );
          assertExpectedAttributes(container, selector, expectedAttributes);
        },
      );
    });
  });

  describe('as a child of ScatterChart with data defined on graphical item', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <ScatterChart width={500} height={500}>
        <Legend />
        <Scatter dataKey="value" data={dataWithSpecialNameAndFillProperties} />
        {children}
      </ScatterChart>
    ));

    it('should render legend', () => {
      const { container } = renderTestCase();
      expectLegendLabels(container, [{ fill: undefined, textContent: 'value' }]);
    });
  });

  describe('click events', () => {
    it('should call onClick when clicked', () => {
      const onClick: Mock<
        (payload: LegendPayload, index: number, ev: React.MouseEvent<HTMLElement, MouseEvent>) => void
      > = vi.fn();
      const { container } = rechartsTestRender(
        <ScatterChart width={500} height={500} data={numericalData}>
          <Legend onClick={onClick} />
          <Scatter dataKey="percent" />
        </ScatterChart>,
      );
      expect(onClick).toHaveBeenCalledTimes(0);
      const legend = container.querySelector('.recharts-legend-item');
      assertNotNull(legend);
      fireEvent.click(legend);
      expect(onClick).toHaveBeenCalledTimes(1);
      const expectedPayload: LegendPayload = {
        color: undefined,
        dataKey: 'percent',
        inactive: false,
        payload: {
          animationBegin: 0,
          animationDuration: 400,
          animationEasing: 'linear',
          animationInterpolateFn: expect.any(Function),
          animationMatchBy: 'append',
          dataKey: 'percent',
          hide: false,
          isAnimationActive: 'auto',
          label: false,
          legendType: 'circle',
          line: false,
          lineJointType: 'linear',
          lineType: 'joint',
          shape: 'circle',
          xAxisId: 0,
          yAxisId: 0,
          zAxisId: 0,
          zIndex: 600,
        },
        type: 'circle',
        value: 'percent',
      };
      expect(onClick).toHaveBeenLastCalledWith(expectedPayload, 0, expect.objectContaining({ type: 'click' }));
    });
  });

  describe('legend portal', () => {
    it('nothing is rendered if legend portal is undefined and there is no chart context', () => {
      const { container } = rechartsTestRender(
        <Surface height={100} width={100}>
          <Legend portal={undefined} />
          <Scatter data={numericalData} dataKey="percent" />
        </Surface>,
      );

      expect(container.querySelectorAll('.recharts-legend-wrapper')).toHaveLength(0);
    });

    it('should render outside of SVG, as a direct child of recharts-wrapper by default', () => {
      const { container } = rechartsTestRender(
        <ScatterChart width={500} height={500} data={numericalData}>
          <Legend />
          <Scatter dataKey="percent" />
        </ScatterChart>,
      );

      expect(container.querySelectorAll('.recharts-wrapper svg .recharts-legend-wrapper')).toHaveLength(0);
      expect(container.querySelector('.recharts-wrapper > .recharts-legend-wrapper')).toBeVisible();
    });

    it('should render in a custom portal if "portal" prop is set', () => {
      function Example() {
        const [portalRef, setPortalRef] = useState<HTMLElement | null>(null);

        return (
          <>
            <ScatterChart width={500} height={500} data={numericalData}>
              <Legend portal={portalRef} wrapperStyle={{ margin: '20px' }} />
              <Scatter dataKey="percent" />
            </ScatterChart>
            <div
              data-testid="my-custom-portal-target"
              ref={node => {
                if (portalRef == null && node != null) {
                  setPortalRef(node);
                }
              }}
            />
          </>
        );
      }
      const { container } = rechartsTestRender(<Example />);

      const legendWrapper = container.querySelector('.recharts-legend-wrapper');

      expect(container.querySelector('.recharts-wrapper .recharts-legend-wrapper')).not.toBeInTheDocument();
      // assert we've removed internal recharts legend wrapper styles and those that the user adds are included
      expect(legendWrapper).not.toHaveStyle({ position: 'absolute' });
      expect(legendWrapper).toHaveStyle({ margin: '20px' });
      expect(
        container.querySelector('[data-testid="my-custom-portal-target"] > .recharts-legend-wrapper'),
      ).toBeVisible();
    });
  });

  describe('state integration', () => {
    it('should publish its size, and then update it when removed from DOM', () => {
      mockGetBoundingClientRect({ width: 3, height: 11 });
      const legendSpy = vi.fn();
      const Comp = (): null => {
        const legends = useAppSelector(selectAllLegends);
        legendSpy(Object.values(legends ?? {}).map(legend => legend.size));
        return null;
      };

      const { rerender } = rechartsTestRender(
        <BarChart width={500} height={500} data={numericalData}>
          <Legend />
          <Comp />
        </BarChart>,
      );

      const expectedAfterFirstRender: Size = {
        height: 11,
        width: 3,
      };
      expect(legendSpy).toHaveBeenLastCalledWith([expectedAfterFirstRender]);
      expect(legendSpy).toHaveBeenCalledTimes(3);

      rerender(
        <BarChart width={500} height={500} data={numericalData}>
          <Comp />
        </BarChart>,
      );

      expect(legendSpy).toHaveBeenLastCalledWith([]);
      expect(legendSpy).toHaveBeenCalledTimes(5);
    });
  });

  describe('multiple Legends in one chart', () => {
    const size: Size = { width: 30, height: 20 };

    beforeEach(() => {
      mockGetBoundingClientRect(size);
    });

    const renderOffset = (legends: ReactNode) => {
      const spy = vi.fn();
      const Comp = (): null => {
        spy(useAppSelector(selectChartOffsetInternal));
        return null;
      };
      const getChart = (children: ReactNode) => (
        <LineChart width={500} height={400} data={numericalData}>
          {children}
          <Line dataKey="percent" isAnimationActive={false} />
          <Comp />
        </LineChart>
      );
      const { rerender } = rechartsTestRender(getChart(legends));
      return { spy, rerender: (nextLegends: ReactNode) => rerender(getChart(nextLegends)) };
    };

    it('should make space for each Legend, on the side where it renders', () => {
      const { spy } = renderOffset(
        <>
          <Legend verticalAlign="top" />
          <Legend verticalAlign="bottom" />
          <Legend layout="vertical" align="right" verticalAlign="middle" />
        </>,
      );
      expectLastCalledWith(spy, {
        brushBottom: 5,
        top: 5 + size.height,
        right: 5 + size.width,
        bottom: 5 + size.height,
        left: 5,
        width: 490 - size.width,
        height: 390 - 2 * size.height,
      });
    });

    it('should make space for a Legend regardless of what other Legends are doing', () => {
      const { spy } = renderOffset(
        <>
          <Legend position="top" offset={7} />
          <Legend position="insideTopLeft" />
        </>,
      );
      expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ top: 5 + size.height + 7, bottom: 5 }));
    });

    it('should only release the space of the Legend that was removed', () => {
      const { spy, rerender } = renderOffset(
        <>
          <Legend key="top" verticalAlign="top" />
          <Legend key="bottom" verticalAlign="bottom" />
        </>,
      );
      expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ top: 5 + size.height, bottom: 5 + size.height }));
      // Same Fragment, so that the top Legend stays mounted and does not register again.
      rerender(
        <>
          <Legend key="top" verticalAlign="top" />
        </>,
      );
      expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ top: 5 + size.height, bottom: 5 }));
    });

    it('should make space for each Legend in a polar chart', () => {
      const spy = vi.fn();
      const Comp = (): null => {
        spy(useAppSelector(selectChartOffsetInternal));
        return null;
      };
      rechartsTestRender(
        <PieChart width={500} height={400}>
          <Legend verticalAlign="top" />
          <Legend verticalAlign="bottom" />
          <Pie data={numericalData} dataKey="percent" isAnimationActive={false} />
          <Comp />
        </PieChart>,
      );
      expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ top: 5 + size.height, bottom: 5 + size.height }));
    });

    it('should sort items in each Legend by its own itemSorter', () => {
      const { container } = rechartsTestRender(
        <LineChart width={500} height={400} data={numericalData}>
          <Legend verticalAlign="top" itemSorter="dataKey" />
          <Legend verticalAlign="bottom" itemSorter="value" />
          <Line dataKey="percent" name="B" />
          <Line dataKey="value" name="A" />
        </LineChart>,
      );
      const labels = Array.from(container.querySelectorAll('.recharts-default-legend')).map(legend =>
        Array.from(legend.querySelectorAll('.recharts-legend-item')).map(item => item.textContent),
      );
      expect(labels).toEqual([
        ['B', 'A'],
        ['A', 'B'],
      ]);
    });
  });
});
