import { describe, expect, it } from 'vitest';
import React, { ReactElement, ReactNode, useState } from 'react';
import { act } from '@testing-library/react';
import { shouldReturnFromInitialState, shouldReturnUndefinedOutOfContext } from '../../helper/selectorTestHelpers';
import { selectPieSectors } from '../../../src/state/selectors/pieSelectors';
import { pageData } from '../../../storybook/stories/data';
import { Pie, PieChart, PieSectorDataItem } from '../../../src';
import { assertNotNull } from '../../helper/assertNotNull';
import { createSelectorTestCase } from '../../helper/createSelectorTestCase';
import { RechartsRootState } from '../../../src/state/store';
import { expectLastCalledWith } from '../../helper/expectLastCalledWith';

const cells: ReadonlyArray<ReactElement> = [];

describe('selectPieSectors', () => {
  const selector = (state: RechartsRootState) => selectPieSectors(state, 'pie-id', cells);

  shouldReturnUndefinedOutOfContext(selector);
  shouldReturnFromInitialState(selector, undefined);

  describe('after interaction', () => {
    const TestCase = ({ children }: { children: ReactNode }) => {
      const [dataKey, setDataKey] = useState('uv');
      return (
        <>
          {dataKey === 'uv' ? (
            <button type="button" onClick={() => setDataKey('pv')}>
              Change DataKey to pv
            </button>
          ) : (
            <button type="button" onClick={() => setDataKey('uv')}>
              Change DataKey to uv
            </button>
          )}
          <PieChart width={400} height={400}>
            <Pie data={pageData} dataKey={dataKey} id="pie-id" />
            {children}
          </PieChart>
        </>
      );
    };

    const renderTestCase = createSelectorTestCase(({ children }) => <TestCase>{children}</TestCase>);

    it('should return new data', () => {
      const { container, spy } = renderTestCase(selector);
      const expectedResultBefore: ReadonlyArray<PieSectorDataItem> = [
        {
          // @ts-expect-error we spread the data array into a soup of everything
          amt: 1400,
          cornerRadius: undefined,
          cx: 200,
          cy: 200,
          dataKey: 'uv',
          endAngle: 27.074569789674953,
          fill: '#808080',
          innerRadius: 0,
          maxRadius: 275.77164466275354,
          midAngle: 13.537284894837477,
          middleRadius: 78,
          name: 'Page A',
          outerRadius: 156,
          paddingAngle: 0,
          payload: {
            amt: 1400,
            name: 'Page A',
            pv: 800,
            uv: 590,
          },
          percent: 0.07520713830465264,
          pv: 800,
          startAngle: 0,
          stroke: '#fff',
          tooltipPayload: [
            {
              color: '#808080',
              fill: '#808080',
              dataKey: 'uv',
              name: 'Page A',
              payload: {
                amt: 1400,
                name: 'Page A',
                pv: 800,
                uv: 590,
              },
              type: undefined,
              value: 590,
              graphicalItemId: 'pie-id',
            },
          ],
          tooltipPosition: {
            x: 275.83298850246524,
            y: 181.74190988123425,
          },
          uv: 590,
          value: 590,
        },
        {
          // @ts-expect-error we spread the data array into a soup of everything
          amt: 1400,
          cornerRadius: undefined,
          cx: 200,
          dataKey: 'uv',
          cy: 200,
          endAngle: 54.14913957934991,
          fill: '#808080',
          innerRadius: 0,
          maxRadius: 275.77164466275354,
          midAngle: 40.61185468451243,
          middleRadius: 78,
          name: 'Page B',
          outerRadius: 156,
          paddingAngle: 0,
          payload: {
            amt: 1400,
            name: 'Page B',
            pv: 800,
            uv: 590,
          },
          percent: 0.07520713830465264,
          pv: 800,
          startAngle: 27.074569789674953,
          stroke: '#fff',
          tooltipPayload: [
            {
              color: '#808080',
              fill: '#808080',
              dataKey: 'uv',
              name: 'Page B',
              payload: {
                amt: 1400,
                name: 'Page B',
                pv: 800,
                uv: 590,
              },
              type: undefined,
              value: 590,
              graphicalItemId: 'pie-id',
            },
          ],
          tooltipPosition: {
            x: 259.21265821376363,
            y: 149.22735867359262,
          },
          uv: 590,
          value: 590,
        },
        {
          // @ts-expect-error we spread the data array into a soup of everything
          amt: 1506,
          cornerRadius: undefined,
          cx: 200,
          cy: 200,
          dataKey: 'uv',
          endAngle: 93.98087954110899,
          fill: '#808080',
          innerRadius: 0,
          maxRadius: 275.77164466275354,
          midAngle: 74.06500956022944,
          middleRadius: 78,
          name: 'Page C',
          outerRadius: 156,
          paddingAngle: 0,
          payload: {
            amt: 1506,
            name: 'Page C',
            pv: 967,
            uv: 868,
          },
          percent: 0.11064372211599745,
          pv: 967,
          startAngle: 54.14913957934991,
          stroke: '#fff',
          tooltipPayload: [
            {
              color: '#808080',
              fill: '#808080',
              dataKey: 'uv',
              name: 'Page C',
              payload: {
                amt: 1506,
                name: 'Page C',
                pv: 967,
                uv: 868,
              },
              type: undefined,
              value: 868,
              graphicalItemId: 'pie-id',
            },
          ],
          tooltipPosition: {
            x: 221.41462711149688,
            y: 124.99724174621615,
          },
          uv: 868,
          value: 868,
        },
        {
          // @ts-expect-error we spread the data array into a soup of everything
          amt: 989,
          cornerRadius: undefined,
          cx: 200,
          cy: 200,
          dataKey: 'uv',
          endAngle: 158.08795411089866,
          fill: '#808080',
          innerRadius: 0,
          maxRadius: 275.77164466275354,
          midAngle: 126.03441682600382,
          middleRadius: 78,
          name: 'Page D',
          outerRadius: 156,
          paddingAngle: 0,
          payload: {
            amt: 989,
            name: 'Page D',
            pv: 1098,
            uv: 1397,
          },
          percent: 0.17807520713830466,
          pv: 1098,
          startAngle: 93.98087954110899,
          stroke: '#fff',
          tooltipPayload: [
            {
              color: '#808080',
              fill: '#808080',
              dataKey: 'uv',
              name: 'Page D',
              payload: {
                amt: 989,
                name: 'Page D',
                pv: 1098,
                uv: 1397,
              },
              type: undefined,
              value: 1397,
              graphicalItemId: 'pie-id',
            },
          ],
          tooltipPosition: {
            x: 154.11485325185743,
            y: 136.92422566546313,
          },
          uv: 1397,
          value: 1397,
        },
        {
          // @ts-expect-error we spread the data array into a soup of everything
          amt: 1228,
          cornerRadius: undefined,
          cx: 200,
          cy: 200,
          dataKey: 'uv',
          endAngle: 226.0038240917782,
          fill: '#808080',
          innerRadius: 0,
          maxRadius: 275.77164466275354,
          midAngle: 192.04588910133845,
          middleRadius: 78,
          name: 'Page E',
          outerRadius: 156,
          paddingAngle: 0,
          payload: {
            amt: 1228,
            name: 'Page E',
            pv: 1200,
            uv: 1480,
          },
          percent: 0.18865519439133205,
          pv: 1200,
          startAngle: 158.08795411089866,
          stroke: '#fff',
          tooltipPayload: [
            {
              color: '#808080',
              fill: '#808080',
              dataKey: 'uv',
              name: 'Page E',
              payload: {
                amt: 1228,
                name: 'Page E',
                pv: 1200,
                uv: 1480,
              },
              type: undefined,
              value: 1480,
              graphicalItemId: 'pie-id',
            },
          ],
          tooltipPosition: {
            x: 123.71750015478113,
            y: 216.27821296593038,
          },
          uv: 1480,
          value: 1480,
        },
        {
          // @ts-expect-error we spread the data array into a soup of everything
          amt: 1100,
          cornerRadius: undefined,
          cx: 200,
          cy: 200,
          dataKey: 'uv',
          endAngle: 295.75525812619503,
          fill: '#808080',
          innerRadius: 0,
          maxRadius: 275.77164466275354,
          midAngle: 260.8795411089866,
          middleRadius: 78,
          name: 'Page F',
          outerRadius: 156,
          paddingAngle: 0,
          payload: {
            amt: 1100,
            name: 'Page F',
            pv: 1108,
            uv: 1520,
          },
          percent: 0.19375398342893563,
          pv: 1108,
          startAngle: 226.0038240917782,
          stroke: '#fff',
          tooltipPayload: [
            {
              color: '#808080',
              fill: '#808080',
              dataKey: 'uv',
              name: 'Page F',
              payload: {
                amt: 1100,
                name: 'Page F',
                pv: 1108,
                uv: 1520,
              },
              type: undefined,
              value: 1520,
              graphicalItemId: 'pie-id',
            },
          ],
          tooltipPosition: {
            x: 187.636170239227,
            y: 277.01386702176836,
          },
          uv: 1520,
          value: 1520,
        },
        {
          // @ts-expect-error we spread the data array into a soup of everything
          amt: 1700,
          cornerRadius: undefined,
          cx: 200,
          cy: 200,
          dataKey: 'uv',
          endAngle: 360,
          fill: '#808080',
          innerRadius: 0,
          maxRadius: 275.77164466275354,
          midAngle: 327.8776290630975,
          middleRadius: 78,
          name: 'Page G',
          outerRadius: 156,
          paddingAngle: 0,
          payload: {
            amt: 1700,
            name: 'Page G',
            pv: 680,
            uv: 1400,
          },
          percent: 0.17845761631612492,
          pv: 680,
          startAngle: 295.75525812619503,
          stroke: '#fff',
          tooltipPayload: [
            {
              color: '#808080',
              fill: '#808080',
              dataKey: 'uv',
              name: 'Page G',
              payload: {
                amt: 1700,
                name: 'Page G',
                pv: 680,
                uv: 1400,
              },
              type: undefined,
              value: 1400,
              graphicalItemId: 'pie-id',
            },
          ],
          tooltipPosition: {
            x: 266.0593211796189,
            y: 241.47488499427035,
          },
          uv: 1400,
          value: 1400,
        },
      ];

      expect(spy).toHaveBeenNthCalledWith(1, undefined); // first render does not yet have the state done and parsed so it will provide undefined
      expect(spy).toHaveBeenNthCalledWith(2, expectedResultBefore); // second render has the right sectors
      expect(spy).toHaveBeenCalledTimes(2);

      const button = container.querySelector('button');
      assertNotNull(button);
      act(() => {
        button.click();
      });

      const expectedResultAfter: ReturnType<typeof selectPieSectors> = [
        {
          // @ts-expect-error we spread the data array into a soup of everything
          amt: 1400,
          cornerRadius: undefined,
          cx: 200,
          cy: 200,
          dataKey: 'pv',
          endAngle: 43.28874192093792,
          fill: '#808080',
          innerRadius: 0,
          maxRadius: 275.77164466275354,
          midAngle: 21.64437096046896,
          middleRadius: 78,
          name: 'Page A',
          outerRadius: 156,
          paddingAngle: 0,
          payload: {
            amt: 1400,
            name: 'Page A',
            pv: 800,
            uv: 590,
          },
          percent: 0.12024650533593867,
          pv: 800,
          startAngle: 0,
          stroke: '#fff',
          tooltipPayload: [
            {
              color: '#808080',
              fill: '#808080',
              dataKey: 'pv',
              name: 'Page A',
              payload: {
                amt: 1400,
                name: 'Page A',
                pv: 800,
                uv: 590,
              },
              type: undefined,
              value: 800,
              graphicalItemId: 'pie-id',
            },
          ],
          tooltipPosition: {
            x: 272.5003076980357,
            y: 171.23013062785745,
          },
          uv: 590,
          value: 800,
        },
        {
          // @ts-expect-error we spread the data array into a soup of everything
          amt: 1400,
          cornerRadius: undefined,
          cx: 200,
          cy: 200,
          dataKey: 'pv',
          endAngle: 86.57748384187585,
          fill: '#808080',
          innerRadius: 0,
          maxRadius: 275.77164466275354,
          midAngle: 64.93311288140688,
          middleRadius: 78,
          name: 'Page B',
          outerRadius: 156,
          paddingAngle: 0,
          payload: {
            amt: 1400,
            name: 'Page B',
            pv: 800,
            uv: 590,
          },
          percent: 0.12024650533593867,
          pv: 800,
          startAngle: 43.28874192093792,
          stroke: '#fff',
          tooltipPayload: [
            {
              color: '#808080',
              fill: '#808080',
              dataKey: 'pv',
              name: 'Page B',
              payload: {
                amt: 1400,
                name: 'Page B',
                pv: 800,
                uv: 590,
              },
              type: undefined,
              value: 800,
              graphicalItemId: 'pie-id',
            },
          ],
          tooltipPosition: {
            x: 233.0467278158159,
            y: 129.34652322307574,
          },
          uv: 590,
          value: 800,
        },
        {
          // @ts-expect-error we spread the data array into a soup of everything
          amt: 1506,
          cornerRadius: undefined,
          cx: 200,
          cy: 200,
          dataKey: 'pv',
          endAngle: 138.90275063880955,
          fill: '#808080',
          innerRadius: 0,
          maxRadius: 275.77164466275354,
          midAngle: 112.7401172403427,
          middleRadius: 78,
          name: 'Page C',
          outerRadius: 156,
          paddingAngle: 0,
          payload: {
            amt: 1506,
            name: 'Page C',
            pv: 967,
            uv: 868,
          },
          percent: 0.14534796332481587,
          pv: 967,
          startAngle: 86.57748384187585,
          stroke: '#fff',
          tooltipPayload: [
            {
              color: '#808080',
              fill: '#808080',
              dataKey: 'pv',
              name: 'Page C',
              payload: {
                amt: 1506,
                name: 'Page C',
                pv: 967,
                uv: 868,
              },
              type: undefined,
              value: 967,
              graphicalItemId: 'pie-id',
            },
          ],
          tooltipPosition: {
            x: 169.8489526980104,
            y: 128.06312248510375,
          },
          uv: 868,
          value: 967,
        },
        {
          // @ts-expect-error we spread the data array into a soup of everything
          amt: 989,
          cornerRadius: undefined,
          cx: 200,
          cy: 200,
          dataKey: 'pv',
          endAngle: 198.31654892529684,
          fill: '#808080',
          innerRadius: 0,
          maxRadius: 275.77164466275354,
          midAngle: 168.6096497820532,
          middleRadius: 78,
          name: 'Page D',
          outerRadius: 156,
          paddingAngle: 0,
          payload: {
            amt: 989,
            name: 'Page D',
            pv: 1098,
            uv: 1397,
          },
          percent: 0.16503832857357584,
          pv: 1098,
          startAngle: 138.90275063880955,
          stroke: '#fff',
          tooltipPayload: [
            {
              color: '#808080',
              fill: '#808080',
              dataKey: 'pv',
              name: 'Page D',
              payload: {
                amt: 989,
                name: 'Page D',
                pv: 1098,
                uv: 1397,
              },
              type: undefined,
              value: 1098,
              graphicalItemId: 'pie-id',
            },
          ],
          tooltipPosition: {
            x: 123.53625287967324,
            y: 184.59560529203694,
          },
          uv: 1397,
          value: 1098,
        },
        {
          // @ts-expect-error we spread the data array into a soup of everything
          amt: 1228,
          cornerRadius: undefined,
          cx: 200,
          cy: 200,
          dataKey: 'pv',
          endAngle: 263.2496618067037,
          fill: '#808080',
          innerRadius: 0,
          maxRadius: 275.77164466275354,
          midAngle: 230.78310536600029,
          middleRadius: 78,
          name: 'Page E',
          outerRadius: 156,
          paddingAngle: 0,
          payload: {
            amt: 1228,
            name: 'Page E',
            pv: 1200,
            uv: 1480,
          },
          percent: 0.180369758003908,
          pv: 1200,
          startAngle: 198.31654892529684,
          stroke: '#fff',
          tooltipPayload: [
            {
              color: '#808080',
              fill: '#808080',
              dataKey: 'pv',
              name: 'Page E',
              payload: {
                amt: 1228,
                name: 'Page E',
                pv: 1200,
                uv: 1480,
              },
              type: undefined,
              value: 1200,
              graphicalItemId: 'pie-id',
            },
          ],
          tooltipPosition: {
            x: 150.6838931027986,
            y: 260.4311310543151,
          },
          uv: 1480,
          value: 1200,
        },
        {
          // @ts-expect-error we spread the data array into a soup of everything
          amt: 1100,
          cornerRadius: undefined,
          cx: 200,
          cy: 200,
          dataKey: 'pv',
          endAngle: 323.20456936720274,
          fill: '#808080',
          innerRadius: 0,
          maxRadius: 275.77164466275354,
          midAngle: 293.22711558695323,
          middleRadius: 78,
          name: 'Page F',
          outerRadius: 156,
          paddingAngle: 0,
          payload: {
            amt: 1100,
            name: 'Page F',
            pv: 1108,
            uv: 1520,
          },
          percent: 0.16654140989027508,
          pv: 1108,
          startAngle: 263.2496618067037,
          stroke: '#fff',
          tooltipPayload: [
            {
              color: '#808080',
              fill: '#808080',
              dataKey: 'pv',
              name: 'Page F',
              payload: {
                amt: 1100,
                name: 'Page F',
                pv: 1108,
                uv: 1520,
              },
              type: undefined,
              value: 1108,
              graphicalItemId: 'pie-id',
            },
          ],
          tooltipPosition: {
            x: 230.76139445771477,
            y: 271.67800646653666,
          },
          uv: 1520,
          value: 1108,
        },
        {
          // @ts-expect-error we spread the data array into a soup of everything
          amt: 1700,
          cornerRadius: undefined,
          cx: 200,
          cy: 200,
          dataKey: 'pv',
          endAngle: 360,
          fill: '#808080',
          innerRadius: 0,
          maxRadius: 275.77164466275354,
          midAngle: 341.6022846836014,
          middleRadius: 78,
          name: 'Page G',
          outerRadius: 156,
          paddingAngle: 0,
          payload: {
            amt: 1700,
            name: 'Page G',
            pv: 680,
            uv: 1400,
          },
          percent: 0.10220952953554788,
          pv: 680,
          startAngle: 323.20456936720274,
          stroke: '#fff',
          tooltipPayload: [
            {
              color: '#808080',
              fill: '#808080',
              dataKey: 'pv',
              name: 'Page G',
              payload: {
                amt: 1700,
                name: 'Page G',
                pv: 680,
                uv: 1400,
              },
              type: undefined,
              value: 680,
              graphicalItemId: 'pie-id',
            },
          ],
          tooltipPosition: {
            x: 274.01331060303147,
            y: 224.61767360209305,
          },
          uv: 1400,
          value: 680,
        },
      ];

      // third render is when the Pie has rendered again after the dataKey change
      expect(spy).toHaveBeenNthCalledWith(3, expectedResultAfter);
      expect(spy).toHaveBeenCalledTimes(3);
    });
  });
});

describe('PieSectorData and PieSectorDataItem type should include data properties', () => {
  const customData = [
    { name: 'Group A', value: 400, customProp: 'test1', extraField: 123 },
    { name: 'Group B', value: 300, customProp: 'test2', extraField: 456 },
  ];

  const renderTestCase = createSelectorTestCase(({ children }) => (
    <PieChart width={400} height={400}>
      <Pie
        data={customData}
        dataKey="value"
        nameKey="name"
        cx={200}
        cy={200}
        outerRadius={80}
        fill="#8884d8"
        id="mypie"
      />
      {children}
    </PieChart>
  ));

  // Test that PieSectorData now includes ChartDataInput properties
  it('should include custom data properties in PieSectorDataItem', () => {
    const { spy } = renderTestCase(state => selectPieSectors(state, 'mypie', undefined));

    expect(spy).toHaveBeenCalledTimes(2);
    expectLastCalledWith(spy, [
      {
        cornerRadius: undefined,
        customProp: 'test1',
        cx: 205,
        cy: 205,
        dataKey: 'value',
        endAngle: 205.7142857142857,
        extraField: 123,
        fill: '#8884d8',
        innerRadius: 0,
        maxRadius: 275.77164466275354,
        midAngle: 102.85714285714285,
        middleRadius: 40,
        name: 'Group A',
        outerRadius: 80,
        paddingAngle: 0,
        payload: {
          customProp: 'test1',
          extraField: 123,
          name: 'Group A',
          value: 400,
        },
        percent: 0.5714285714285714,
        startAngle: 0,
        stroke: '#fff',
        tooltipPayload: [
          {
            color: '#8884d8',
            fill: '#8884d8',
            dataKey: 'value',
            name: 'Group A',
            payload: {
              customProp: 'test1',
              extraField: 123,
              name: 'Group A',
              value: 400,
            },
            type: undefined,
            value: 400,
            graphicalItemId: 'mypie',
          },
        ],
        tooltipPosition: {
          x: 196.09916264174743,
          y: 166.00288351272707,
        },
        value: 400,
      },
      {
        cornerRadius: undefined,
        customProp: 'test2',
        cx: 205,
        cy: 205,
        dataKey: 'value',
        endAngle: 360,
        extraField: 456,
        fill: '#8884d8',
        innerRadius: 0,
        maxRadius: 275.77164466275354,
        midAngle: 282.85714285714283,
        middleRadius: 40,
        name: 'Group B',
        outerRadius: 80,
        paddingAngle: 0,
        payload: {
          customProp: 'test2',
          extraField: 456,
          name: 'Group B',
          value: 300,
        },
        percent: 0.42857142857142855,
        startAngle: 205.7142857142857,
        stroke: '#fff',
        tooltipPayload: [
          {
            color: '#8884d8',
            fill: '#8884d8',
            dataKey: 'value',
            name: 'Group B',
            payload: {
              customProp: 'test2',
              extraField: 456,
              name: 'Group B',
              value: 300,
            },
            type: undefined,
            value: 300,
            graphicalItemId: 'mypie',
          },
        ],
        tooltipPosition: {
          x: 213.90083735825257,
          y: 243.99711648727293,
        },
        value: 300,
      },
    ]);
  });

  describe('when data contains zero-value items and paddingAngle is set', () => {
    // https://github.com/recharts/recharts/issues/1698
    // Zero-value sectors should not consume paddingAngle, which would create a double gap
    const renderZeroValueTestCase = createSelectorTestCase(({ children }) => (
      <PieChart width={400} height={400}>
        <Pie
          dataKey="value"
          data={[
            { name: 'A', value: 400 },
            { name: 'B', value: 300 },
            { name: 'C', value: 0 },
            { name: 'D', value: 200 },
          ]}
          cx={200}
          cy={200}
          outerRadius={80}
          paddingAngle={5}
          id="pie-id"
        />
        {children}
      </PieChart>
    ));

    it('should set paddingAngle to 0 for zero-value sectors', () => {
      const { spy } = renderZeroValueTestCase(state => selectPieSectors(state, 'pie-id', []));
      const sectors = spy.mock.lastCall?.[0];
      assertNotNull(sectors);
      expect(sectors).toHaveLength(4);
      // Non-zero sectors have paddingAngle = 5
      expect(sectors[0].paddingAngle).toBe(5);
      expect(sectors[1].paddingAngle).toBe(5);
      // Zero-value sector must have paddingAngle = 0, not 5
      // Otherwise the animation code adds an extra gap around the zero-value sector
      expect(sectors[2].paddingAngle).toBe(0);
      expect(sectors[3].paddingAngle).toBe(5);
    });
  });

  describe('when data contains null-value items and paddingAngle is set', () => {
    // https://github.com/recharts/recharts/issues/7965
    const renderNullValueTestCase = createSelectorTestCase(({ children }) => (
      <PieChart width={400} height={400}>
        <Pie
          dataKey="value"
          data={[
            { name: 'A', value: 1 },
            { name: 'Missing', value: null },
            { name: 'B', value: 1 },
          ]}
          cx={200}
          cy={200}
          outerRadius={80}
          paddingAngle={5}
          id="pie-id"
        />
        {children}
      </PieChart>
    ));

    it('should treat null-value sectors like zero-value sectors', () => {
      const { spy } = renderNullValueTestCase(state => selectPieSectors(state, 'pie-id', []));
      const sectors = spy.mock.lastCall?.[0];
      assertNotNull(sectors);
      expect(sectors.map(({ startAngle, endAngle, paddingAngle }) => ({ startAngle, endAngle, paddingAngle }))).toEqual(
        [
          { startAngle: 0, endAngle: 175, paddingAngle: 5 },
          { startAngle: 175, endAngle: 175, paddingAngle: 0 },
          { startAngle: 180, endAngle: 355, paddingAngle: 5 },
        ],
      );
    });
  });

  describe('when data starts with a zero-value item and paddingAngle is set', () => {
    const renderLeadingZeroTestCase = createSelectorTestCase(({ children }) => (
      <PieChart width={400} height={400}>
        <Pie
          dataKey="value"
          data={[
            { name: 'Zero', value: 0 },
            { name: 'A', value: 1 },
            { name: 'B', value: 1 },
          ]}
          cx={200}
          cy={200}
          outerRadius={80}
          startAngle={180}
          endAngle={0}
          paddingAngle={10}
          id="pie-id"
        />
        {children}
      </PieChart>
    ));

    it('should not put padding in front of the first non-zero sector', () => {
      const { spy } = renderLeadingZeroTestCase(state => selectPieSectors(state, 'pie-id', []));
      const sectors = spy.mock.lastCall?.[0];
      assertNotNull(sectors);
      expect(sectors.map(({ startAngle, endAngle, paddingAngle }) => ({ startAngle, endAngle, paddingAngle }))).toEqual(
        [
          { startAngle: 180, endAngle: 180, paddingAngle: 0 },
          { startAngle: 180, endAngle: 95, paddingAngle: 0 },
          { startAngle: 85, endAngle: 0, paddingAngle: -10 },
        ],
      );
    });
  });

  describe('when the only non-zero value comes after a zero value and paddingAngle is set', () => {
    const renderSingleNonZeroTestCase = createSelectorTestCase(({ children }) => (
      <PieChart width={400} height={400}>
        <Pie
          dataKey="value"
          data={[
            { name: 'Zero', value: 0 },
            { name: 'A', value: 1 },
          ]}
          cx={200}
          cy={200}
          outerRadius={80}
          paddingAngle={10}
          id="pie-id"
        />
        {children}
      </PieChart>
    ));

    it('should close the full circle like a pie with only that value', () => {
      const { spy } = renderSingleNonZeroTestCase(state => selectPieSectors(state, 'pie-id', []));
      const sectors = spy.mock.lastCall?.[0];
      assertNotNull(sectors);
      expect(sectors.map(({ startAngle, endAngle, paddingAngle }) => ({ startAngle, endAngle, paddingAngle }))).toEqual(
        [
          { startAngle: 0, endAngle: 0, paddingAngle: 0 },
          { startAngle: 0, endAngle: 360, paddingAngle: 0 },
        ],
      );
    });
  });

  describe('when paddingAngle is larger than the arc can hold', () => {
    const renderPaddingOverflowTestCase = (startAngle: number, endAngle: number) =>
      createSelectorTestCase(({ children }) => (
        <PieChart width={400} height={400}>
          <Pie
            dataKey="value"
            data={[
              { name: 'A', value: 1 },
              { name: 'B', value: 1 },
              { name: 'C', value: 1 },
              { name: 'D', value: 1 },
            ]}
            cx={200}
            cy={200}
            outerRadius={80}
            startAngle={startAngle}
            endAngle={endAngle}
            paddingAngle={100}
            id="pie-id"
          />
          {children}
        </PieChart>
      ));

    it('should shrink the padding to fit a semicircle instead of drawing the sectors backwards', () => {
      // 3 gaps of 100° do not fit in 180°, so each gap is 60° and the sectors get no angle
      const { spy } = renderPaddingOverflowTestCase(180, 0)(state => selectPieSectors(state, 'pie-id', []));
      const sectors = spy.mock.lastCall?.[0];
      assertNotNull(sectors);
      expect(sectors.map(({ startAngle, endAngle, paddingAngle }) => ({ startAngle, endAngle, paddingAngle }))).toEqual(
        [
          { startAngle: 180, endAngle: 180, paddingAngle: -60 },
          { startAngle: 120, endAngle: 120, paddingAngle: -60 },
          { startAngle: 60, endAngle: 60, paddingAngle: -60 },
          { startAngle: 0, endAngle: 0, paddingAngle: -60 },
        ],
      );
    });

    it('should shrink the padding to fit a full circle instead of drawing the sectors backwards', () => {
      // 4 gaps of 100° do not fit in 360°, so each gap is 90° and the sectors get no angle
      const { spy } = renderPaddingOverflowTestCase(0, 360)(state => selectPieSectors(state, 'pie-id', []));
      const sectors = spy.mock.lastCall?.[0];
      assertNotNull(sectors);
      expect(sectors.map(({ startAngle, endAngle, paddingAngle }) => ({ startAngle, endAngle, paddingAngle }))).toEqual(
        [
          { startAngle: 0, endAngle: 0, paddingAngle: 90 },
          { startAngle: 90, endAngle: 90, paddingAngle: 90 },
          { startAngle: 180, endAngle: 180, paddingAngle: 90 },
          { startAngle: 270, endAngle: 270, paddingAngle: 90 },
        ],
      );
    });

    const renderSaturatedPaddingTestCase = (count: number, startAngle: number, endAngle: number) =>
      createSelectorTestCase(({ children }) => (
        <PieChart width={400} height={400}>
          <Pie
            dataKey="value"
            data={Array.from({ length: count }, (_, i) => ({ name: `item-${i}`, value: 1 }))}
            cx={200}
            cy={200}
            outerRadius={80}
            startAngle={startAngle}
            endAngle={endAngle}
            paddingAngle={100}
            id="pie-id"
          />
          {children}
        </PieChart>
      ));

    it('should give every sector exactly zero angle when 11 gaps fill a 100° arc', () => {
      // 11 * (100 / 11) is 100.00000000000001 in floating point, which would sweep the sectors backwards
      const { spy } = renderSaturatedPaddingTestCase(12, 0, 100)(state => selectPieSectors(state, 'pie-id', []));
      const sectors = spy.mock.lastCall?.[0];
      assertNotNull(sectors);
      expect(sectors).toHaveLength(12);
      sectors.forEach(({ startAngle, endAngle }) => expect(endAngle).toBe(startAngle));
    });

    it('should give every sector exactly zero angle when 39 gaps fill a full circle', () => {
      // 39 * (360 / 39) is 359.99999999999994 in floating point, which would leave each sector a tiny sweep
      const { spy } = renderSaturatedPaddingTestCase(39, 0, 360)(state => selectPieSectors(state, 'pie-id', []));
      const sectors = spy.mock.lastCall?.[0];
      assertNotNull(sectors);
      expect(sectors).toHaveLength(39);
      sectors.forEach(({ startAngle, endAngle }) => expect(endAngle).toBe(startAngle));
    });
  });

  describe('when maxRadius is set', () => {
    // https://github.com/recharts/recharts/issues/4885
    // maxRadius should cap the radius that percentage-based innerRadius/outerRadius resolve against,
    // regardless of how much bigger the chart's own width/height are.
    const renderMaxRadiusTestCase = (maxRadius: number | undefined) =>
      createSelectorTestCase(({ children }) => (
        <PieChart width={800} height={800}>
          <Pie
            dataKey="value"
            data={[{ name: 'A', value: 400 }]}
            cx="50%"
            cy="50%"
            outerRadius="80%"
            maxRadius={maxRadius}
            id="pie-id"
          />
          {children}
        </PieChart>
      ));

    it('should resolve percentage outerRadius against maxRadius when provided', () => {
      const { spy } = renderMaxRadiusTestCase(100)(state => selectPieSectors(state, 'pie-id', []));
      const sectors = spy.mock.lastCall?.[0];
      assertNotNull(sectors);
      expect(sectors[0].outerRadius).toBe(80);
    });

    it('should fall back to a radius derived from chart size when maxRadius is not provided', () => {
      const { spy } = renderMaxRadiusTestCase(undefined)(state => selectPieSectors(state, 'pie-id', []));
      const sectors = spy.mock.lastCall?.[0];
      assertNotNull(sectors);
      expect(sectors[0].outerRadius).toBe(316);
    });

    it('should preserve a zero maxRadius when resolving percentage radii', () => {
      const { spy } = renderMaxRadiusTestCase(0)(state => selectPieSectors(state, 'pie-id', []));
      const sectors = spy.mock.lastCall?.[0];
      assertNotNull(sectors);
      expect(sectors[0].outerRadius).toBe(0);
      expect(sectors[0].maxRadius).toBe(0);
    });
  });
});
