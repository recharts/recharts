import React from 'react';
import { act, fireEvent } from '@testing-library/react';
import { expect, Mock, vi } from 'vitest';
import { Cell, Legend, Label, Pie, PieChart, Sector, SectorProps, Tooltip, useChartHeight } from '../../src';
import { useChartWidth, useViewBox } from '../../src/context/chartLayoutContext';
import { useClipPathId } from '../../src/container/ClipPathProvider';
import { createSelectorTestCase, rechartsTestRender } from '../helper/createSelectorTestCase';
import { expectPieSectorAngles, expectPieSectors, selectPieSectors } from '../helper/expectPieSectors';
import { expectLegendLabels } from '../helper/expectLegendLabels';
import { expectLastCalledWith } from '../helper/expectLastCalledWith';
import { selectDisplayedData, selectPieLegend } from '../../src/state/selectors/pieSelectors';
import { userEventSetup } from '../helper/userEventSetup';
import { assertNotNull } from '../helper/assertNotNull';

describe('<PieChart />', () => {
  const data = [
    { name: 'Group A', value: 400, v: 89 },
    { name: 'Group B', value: 300, v: 100 },
    { name: 'Group C', value: 200, v: 200 },
    { name: 'Group D', value: 200, v: 20 },
    { name: 'Group E', value: 278, v: 40 },
    { name: 'Group F', value: 189, v: 60 },
  ];

  test('Renders 1 sector in simple PieChart', () => {
    const { container } = rechartsTestRender(
      <PieChart width={800} height={400}>
        <Pie
          dataKey="value"
          isAnimationActive={false}
          data={[data[0]]}
          cx={200}
          cy={200}
          outerRadius={80}
          fill="#ff7300"
          label
        />
      </PieChart>,
    );

    expectPieSectors(container, [{ d: 'M 285,205 A 80,80,0,0,0,125,205 A 80,80,0,0,0,285,205 Z' }]);
  });

  test('render 4 equal sectors in PieChart with 4 data points', () => {
    const crossData = [
      { name: 'Group A', value: 100 },
      { name: 'Group B', value: 100 },
      { name: 'Group C', value: 100 },
      { name: 'Group D', value: 100 },
    ];

    const { container } = rechartsTestRender(
      <PieChart width={800} height={400}>
        <Pie
          dataKey="value"
          isAnimationActive={false}
          data={crossData}
          cx={200}
          cy={200}
          outerRadius={80}
          fill="#ff7300"
          label
        />
      </PieChart>,
    );

    expectPieSectorAngles(container, [
      { startAngle: 0, endAngle: 90 },
      { startAngle: 90, endAngle: 180 },
      { startAngle: 180, endAngle: 270 },
      { startAngle: 270, endAngle: 0 },
    ]);
  });

  test('minAngle does not shift segments when all are already above the threshold', () => {
    // https://github.com/recharts/recharts/issues/6814
    // data [300, 30, 20, 10], sum = 360 → natural angles = [300°, 30°, 20°, 10°]
    // All natural angles are above minAngle=9, so no redistribution should happen
    const { container } = rechartsTestRender(
      <PieChart width={800} height={400}>
        <Pie
          dataKey="value"
          isAnimationActive={false}
          data={[
            { name: 'A', value: 300 },
            { name: 'B', value: 30 },
            { name: 'C', value: 20 },
            { name: 'D', value: 10 },
          ]}
          cx={200}
          cy={200}
          outerRadius={80}
          fill="#ff7300"
          minAngle={9}
        />
      </PieChart>,
    );

    expectPieSectorAngles(container, [
      { startAngle: 0, endAngle: 300 },
      { startAngle: 300, endAngle: 330 },
      { startAngle: 330, endAngle: 350 },
      { startAngle: 350, endAngle: 0 },
    ]);
  });

  test('minAngle accounts for paddingAngle when deciding whether a segment needs the minimum', () => {
    // data [10, 90] with paddingAngle=20 → 360 - 2 * 20 = 320° left for the sectors.
    // The small sector would get 10% of 320° = 32°, below minAngle=34, so it must be enlarged:
    // 34 + 10% of (320 - 2 * 34) = 59.2°, and the large one 34 + 90% of 252 = 260.8°.
    const { container } = rechartsTestRender(
      <PieChart width={800} height={400}>
        <Pie
          dataKey="value"
          isAnimationActive={false}
          data={[
            { name: 'A', value: 10 },
            { name: 'B', value: 90 },
          ]}
          cx={200}
          cy={200}
          outerRadius={80}
          paddingAngle={20}
          minAngle={34}
        />
      </PieChart>,
    );

    expectPieSectorAngles(container, [
      { startAngle: 0, endAngle: 59.2 },
      { startAngle: 79.2, endAngle: 340 },
    ]);
  });

  test('minAngle is not applied when the minimums do not fit next to the padding', () => {
    // data [10, 90] with paddingAngle=170 → 360 - 2 * 170 = 20° left for the sectors,
    // which can't hold two 30° minimums. The sectors keep their natural 2° and 18° instead of running backwards.
    const { container } = rechartsTestRender(
      <PieChart width={800} height={400}>
        <Pie
          dataKey="value"
          isAnimationActive={false}
          data={[
            { name: 'A', value: 10 },
            { name: 'B', value: 90 },
          ]}
          cx={200}
          cy={200}
          outerRadius={80}
          paddingAngle={170}
          minAngle={30}
        />
      </PieChart>,
    );

    expectPieSectorAngles(container, [
      { startAngle: 0, endAngle: 2 },
      { startAngle: 172, endAngle: 190 },
    ]);
  });

  describe('missing values with a function dataKey', () => {
    type Datum = { name: string; value?: number };
    const sparseData: Array<Datum> = [{ name: 'A', value: 1 }, { name: 'Missing' }, { name: 'B', value: 1 }];
    const getValue = (entry: Datum): number | undefined => entry.value;

    test.each(['value', getValue])('does not allocate a minimum-angle slice for dataKey %s', dataKey => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <PieChart width={400} height={400}>
          <Pie data={sparseData} dataKey={dataKey} minAngle={10} isAnimationActive={false} />
          {children}
        </PieChart>
      ));
      const { container } = renderTestCase();
      expectPieSectorAngles(container, [
        { startAngle: 0, endAngle: 180 },
        { startAngle: 180, endAngle: 0 },
      ]);
    });

    test.each(['value', getValue])('does not allocate padding for missing data with dataKey %s', dataKey => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <PieChart width={400} height={400}>
          <Pie data={sparseData} dataKey={dataKey} paddingAngle={5} isAnimationActive={false} />
          {children}
        </PieChart>
      ));
      const { container } = renderTestCase();
      expectPieSectorAngles(container, [
        { startAngle: 0, endAngle: 175 },
        { startAngle: 180, endAngle: 355 },
      ]);
    });
  });

  describe('null values', () => {
    type Datum = { name: string; value: number | null };
    const nullData: Array<Datum> = [
      { name: 'A', value: 1 },
      { name: 'Missing', value: null },
      { name: 'B', value: 1 },
    ];
    const getValue = (entry: Datum): number | null => entry.value;

    test.each(['value', getValue])(
      'does not allocate a minimum-angle slice to a null value with dataKey %s',
      dataKey => {
        const renderTestCase = createSelectorTestCase(({ children }) => (
          <PieChart width={400} height={400}>
            <Pie data={nullData} dataKey={dataKey} minAngle={10} isAnimationActive={false} />
            {children}
          </PieChart>
        ));
        const { container } = renderTestCase();
        expectPieSectorAngles(container, [
          { startAngle: 0, endAngle: 180 },
          { startAngle: 180, endAngle: 0 },
        ]);
      },
    );

    test.each(['value', getValue])('does not allocate padding to a null value with dataKey %s', dataKey => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <PieChart width={400} height={400}>
          <Pie data={nullData} dataKey={dataKey} paddingAngle={5} isAnimationActive={false} />
          {children}
        </PieChart>
      ));
      const { container } = renderTestCase();
      expectPieSectorAngles(container, [
        { startAngle: 0, endAngle: 175 },
        { startAngle: 180, endAngle: 355 },
      ]);
    });
  });

  describe('zero values at the start with paddingAngle', () => {
    const dataStartingWithZero = [
      { name: 'Zero', value: 0 },
      { name: 'A', value: 1 },
      { name: 'B', value: 1 },
    ];

    test('keeps a half pie between startAngle and endAngle', () => {
      const { container } = rechartsTestRender(
        <PieChart width={400} height={400}>
          <Pie
            data={dataStartingWithZero}
            dataKey="value"
            startAngle={180}
            endAngle={0}
            paddingAngle={10}
            isAnimationActive={false}
          />
        </PieChart>,
      );
      expectPieSectorAngles(container, [
        { startAngle: 180, endAngle: 95 },
        { startAngle: 85, endAngle: 0 },
      ]);
    });

    test('starts a full pie at startAngle', () => {
      const { container } = rechartsTestRender(
        <PieChart width={400} height={400}>
          <Pie data={dataStartingWithZero} dataKey="value" paddingAngle={10} isAnimationActive={false} />
        </PieChart>,
      );
      expectPieSectorAngles(container, [
        { startAngle: 0, endAngle: 170 },
        { startAngle: 180, endAngle: 350 },
      ]);
    });
  });

  test('Renders 6 sectors circles in simple PieChart', () => {
    const { container } = rechartsTestRender(
      <PieChart width={800} height={400}>
        <Pie
          dataKey="value"
          isAnimationActive={false}
          data={data}
          cx={200}
          cy={200}
          outerRadius={80}
          fill="#ff7300"
          label
        />
      </PieChart>,
    );

    expectPieSectors(container, [
      { d: 'M 285,205 A 80,80,0, 0,0, 202.3541,125.0438 L 205,205 Z' },
      { d: 'M 202.3541,125.0438 A 80,80,0, 0,0, 129.4422,178.7128 L 205,205 Z' },
      { d: 'M 129.4422,178.7128 A 80,80,0, 0,0, 133.5708,241.026 L 205,205 Z' },
      { d: 'M 133.5708,241.026 A 80,80,0, 0,0, 181.2263,281.3859 L 205,205 Z' },
      { d: 'M 181.2263,281.3859 A 80,80,0, 0,0, 263.1063,259.9878 L 205,205 Z' },
      { d: 'M 263.1063,259.9878 A 80,80,0, 0,0, 285,205 L 205,205 Z' },
    ]);
  });

  describe('active shape interactions', () => {
    function assertActiveShapeInteractions(container: HTMLElement, selectors: string) {
      const sectorNodes = container.querySelectorAll('.recharts-pie-sector');
      expect(sectorNodes.length).toBeGreaterThanOrEqual(2);
      const [sector1, sector2] = Array.from(sectorNodes);

      fireEvent.mouseOver(sector1, { pageX: 200, pageY: 200 });
      expect(container.querySelectorAll(selectors)).toHaveLength(1);

      fireEvent.mouseOver(sector2, { pageX: 200, pageY: 200 });
      expect(container.querySelectorAll(selectors)).toHaveLength(1);

      fireEvent.mouseOut(sector2);
      expect(container.querySelectorAll(selectors)).toHaveLength(0);
    }

    test('With Tooltip render customized active sector when activeShape is set to be an element', () => {
      const { container } = rechartsTestRender(
        <PieChart width={800} height={400}>
          <Pie
            dataKey="value"
            isAnimationActive={false}
            activeShape={<Sector fill="#ff7300" className="customized-active-shape" />}
            data={data}
            cx={200}
            cy={200}
            outerRadius={80}
            fill="#ff7300"
            label
          />
          <Tooltip />
        </PieChart>,
      );

      assertActiveShapeInteractions(container, '.recharts-active-shape');
      assertActiveShapeInteractions(container, '.customized-active-shape');
    });

    test('With Tooltip render customized active sector when activeShape is set to be a function', () => {
      const { container } = rechartsTestRender(
        <PieChart width={800} height={400}>
          <Pie
            dataKey="value"
            isAnimationActive={false}
            activeShape={(props: SectorProps) => (
              <Sector {...props} fill="#ff7300" className="customized-active-shape" />
            )}
            data={data}
            cx={200}
            cy={200}
            outerRadius={80}
            fill="#ff7300"
            label
          />
          <Tooltip />
        </PieChart>,
      );

      assertActiveShapeInteractions(container, '.recharts-active-shape');
      assertActiveShapeInteractions(container, '.customized-active-shape');
    });

    test('With Tooltip render customized active sector when activeShape is set to be an object', () => {
      const { container } = rechartsTestRender(
        <PieChart width={800} height={400}>
          <Pie
            dataKey="value"
            isAnimationActive={false}
            activeShape={{ fill: '#ff7300', className: 'customized-active-shape' }}
            data={data}
            cx={200}
            cy={200}
            outerRadius={80}
            fill="#ff7300"
            label
          />
          <Tooltip />
        </PieChart>,
      );

      assertActiveShapeInteractions(container, '.recharts-active-shape');
      assertActiveShapeInteractions(container, '.customized-active-shape');
    });

    test('With Tooltip render customized active sector when activeShape is set to be a truthy boolean', () => {
      const { container } = rechartsTestRender(
        <PieChart width={800} height={400}>
          <Pie
            dataKey="value"
            isAnimationActive={false}
            activeShape
            data={data}
            cx={200}
            cy={200}
            outerRadius={80}
            fill="#ff7300"
            label
          />
          <Tooltip />
        </PieChart>,
      );

      assertActiveShapeInteractions(container, '.recharts-active-shape');
    });
  });

  test('Renders 6 sectors circles when add Cell to specified props of each slice', () => {
    const { container } = rechartsTestRender(
      <PieChart width={800} height={400}>
        <Pie dataKey="value" isAnimationActive={false} cx={200} cy={200} outerRadius={80} fill="#ff7300" label>
          {data.map((entry, index) => (
            <Cell key={`cell-${entry.name}`} {...entry} strokeWidth={index + 1} />
          ))}
        </Pie>
      </PieChart>,
    );

    expectPieSectors(container, [
      { d: 'M 285,205 A 80,80,0, 0,0, 202.3541,125.0438 L 205,205 Z' },
      { d: 'M 202.3541,125.0438 A 80,80,0, 0,0, 129.4422,178.7128 L 205,205 Z' },
      { d: 'M 129.4422,178.7128 A 80,80,0, 0,0, 133.5708,241.026 L 205,205 Z' },
      { d: 'M 133.5708,241.026 A 80,80,0, 0,0, 181.2263,281.3859 L 205,205 Z' },
      { d: 'M 181.2263,281.3859 A 80,80,0, 0,0, 263.1063,259.9878 L 205,205 Z' },
      { d: 'M 263.1063,259.9878 A 80,80,0, 0,0, 285,205 L 205,205 Z' },
    ]);
  });

  describe('when all values are zero', () => {
    const emptyData = [
      { name: 'Group A', value: 0 },
      { name: 'Group B', value: 0 },
      { name: 'Group C', value: 0 },
      { name: 'Group D', value: 0 },
      { name: 'Group E', value: 0 },
      { name: 'Group F', value: 0 },
    ];
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <PieChart width={800} height={400}>
        <Pie
          dataKey="value"
          data={emptyData}
          isAnimationActive={false}
          cx={200}
          cy={200}
          outerRadius={80}
          id="empty-pie"
        />
        <Legend />
        {children}
      </PieChart>
    ));

    test('selectDisplayedData', () => {
      const { spy } = renderTestCase(state => selectDisplayedData(state, 'empty-pie', undefined));
      expectLastCalledWith(spy, emptyData);
    });

    test('selectPieLegend', () => {
      const { spy } = renderTestCase(state => selectPieLegend(state, 'empty-pie', undefined));
      expectLastCalledWith(spy, [
        {
          color: '#808080',
          dataKey: 'value',
          inactive: false,
          payload: {
            name: 'Group A',
            value: 0,
          },
          type: 'rect',
          value: 'Group A',
        },
        {
          color: '#808080',
          dataKey: 'value',
          inactive: false,
          payload: {
            name: 'Group B',
            value: 0,
          },
          type: 'rect',
          value: 'Group B',
        },
        {
          color: '#808080',
          dataKey: 'value',
          inactive: false,
          payload: {
            name: 'Group C',
            value: 0,
          },
          type: 'rect',
          value: 'Group C',
        },
        {
          color: '#808080',
          dataKey: 'value',
          inactive: false,
          payload: {
            name: 'Group D',
            value: 0,
          },
          type: 'rect',
          value: 'Group D',
        },
        {
          color: '#808080',
          dataKey: 'value',
          inactive: false,
          payload: {
            name: 'Group E',
            value: 0,
          },
          type: 'rect',
          value: 'Group E',
        },
        {
          color: '#808080',
          dataKey: 'value',
          inactive: false,
          payload: {
            name: 'Group F',
            value: 0,
          },
          type: 'rect',
          value: 'Group F',
        },
      ]);
    });

    test('Renders legend when all the values are 0', () => {
      const { container } = renderTestCase();
      expectLegendLabels(container, [
        { fill: '#808080', stroke: undefined, textContent: 'Group A' },
        { fill: '#808080', stroke: undefined, textContent: 'Group B' },
        { fill: '#808080', stroke: undefined, textContent: 'Group C' },
        { fill: '#808080', stroke: undefined, textContent: 'Group D' },
        { fill: '#808080', stroke: undefined, textContent: 'Group E' },
        { fill: '#808080', stroke: undefined, textContent: 'Group F' },
      ]);
    });
  });

  test("Don't renders any sectors when width or height is smaller than 0", () => {
    const { container } = rechartsTestRender(
      <PieChart width={-10} height={400}>
        <Pie
          dataKey="value"
          isAnimationActive={false}
          data={data}
          cx={200}
          cy={200}
          outerRadius={80}
          fill="#ff7300"
          label
        />
      </PieChart>,
    );

    expectPieSectors(container, []);
  });

  describe('with Legend', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <PieChart width={800} height={400}>
        <Pie
          dataKey="value"
          isAnimationActive={false}
          data={data}
          cx={200}
          cy={200}
          outerRadius={80}
          fill="#ff7300"
          label
          id="pie1"
        />
        <Legend />
        {children}
      </PieChart>
    ));

    test('selectDisplayedData', () => {
      const { spy } = renderTestCase(state => selectDisplayedData(state, 'pie1', undefined));
      expectLastCalledWith(spy, data);
    });

    test('selectPieLegend', () => {
      const { spy } = renderTestCase(state => selectPieLegend(state, 'pie1', undefined));
      expectLastCalledWith(spy, [
        {
          color: '#ff7300',
          dataKey: 'value',
          inactive: false,
          payload: {
            name: 'Group A',
            v: 89,
            value: 400,
          },
          type: 'rect',
          value: 'Group A',
        },
        {
          color: '#ff7300',
          dataKey: 'value',
          inactive: false,
          payload: {
            name: 'Group B',
            v: 100,
            value: 300,
          },
          type: 'rect',
          value: 'Group B',
        },
        {
          color: '#ff7300',
          dataKey: 'value',
          inactive: false,
          payload: {
            name: 'Group C',
            v: 200,
            value: 200,
          },
          type: 'rect',
          value: 'Group C',
        },
        {
          color: '#ff7300',
          dataKey: 'value',
          inactive: false,
          payload: {
            name: 'Group D',
            v: 20,
            value: 200,
          },
          type: 'rect',
          value: 'Group D',
        },
        {
          color: '#ff7300',
          dataKey: 'value',
          inactive: false,
          payload: {
            name: 'Group E',
            v: 40,
            value: 278,
          },
          type: 'rect',
          value: 'Group E',
        },
        {
          color: '#ff7300',
          dataKey: 'value',
          inactive: false,
          payload: {
            name: 'Group F',
            v: 60,
            value: 189,
          },
          type: 'rect',
          value: 'Group F',
        },
      ]);
    });

    describe('issue #7056 - dataKey in Legend payload for PieChart', () => {
      const renderIssueTestCase = createSelectorTestCase(({ children }) => (
        <PieChart width={400} height={400}>
          <Pie
            id="issue-pie"
            dataKey="visits"
            data={[
              { browser: 'chrome', visits: 2764 },
              { browser: 'safari', visits: 4048 },
            ]}
            cx={200}
            cy={200}
            outerRadius={80}
            fill="#ff7300"
          />
          <Legend />
          {children}
        </PieChart>
      ));

      test('Legend payload should contain dataKey', () => {
        const { spy } = renderIssueTestCase(state => selectPieLegend(state, 'issue-pie', undefined));
        expectLastCalledWith(spy, [
          expect.objectContaining({ dataKey: 'visits' }),
          expect.objectContaining({ dataKey: 'visits' }),
        ]);
      });

      test('Legend payload dataKey matches the Pie dataKey prop', () => {
        const { spy } = renderIssueTestCase(state => selectPieLegend(state, 'issue-pie', undefined));
        const payload = spy.mock.lastCall?.[0];
        expect(payload).toBeDefined();
        payload?.forEach(entry => {
          expect(entry.dataKey).toBe('visits');
        });
      });

      test('Legend payload should contain dataKey even when dataKey is a function', () => {
        const dataKeyFn = (d: { browser: string; visits: number }) => d.visits;
        const renderFnTestCase = createSelectorTestCase(({ children }) => (
          <PieChart width={400} height={400}>
            <Pie
              id="fn-pie"
              dataKey={dataKeyFn}
              data={[
                { browser: 'chrome', visits: 2764 },
                { browser: 'safari', visits: 4048 },
              ]}
              cx={200}
              cy={200}
              outerRadius={80}
              fill="#ff7300"
            />
            <Legend />
            {children}
          </PieChart>
        ));

        const { spy } = renderFnTestCase(state => selectPieLegend(state, 'fn-pie', undefined));
        const payload = spy.mock.lastCall?.[0];
        expect(payload).toBeDefined();
        payload?.forEach(entry => {
          expect(entry.dataKey).toBe(dataKeyFn);
          expect(typeof entry.dataKey).toBe('function');
        });
      });
    });

    test('Renders 6 legend items', () => {
      const { container } = renderTestCase();

      expectLegendLabels(container, [
        { fill: '#ff7300', stroke: undefined, textContent: 'Group A' },
        { fill: '#ff7300', stroke: undefined, textContent: 'Group B' },
        { fill: '#ff7300', stroke: undefined, textContent: 'Group C' },
        { fill: '#ff7300', stroke: undefined, textContent: 'Group D' },
        { fill: '#ff7300', stroke: undefined, textContent: 'Group E' },
        { fill: '#ff7300', stroke: undefined, textContent: 'Group F' },
      ]);
    });
  });

  test('Renders tooltip when add a Tooltip element', () => {
    const { container } = rechartsTestRender(
      <PieChart width={800} height={400}>
        <Pie
          isAnimationActive={false}
          dataKey="value"
          data={data}
          cx={200}
          cy={200}
          outerRadius={80}
          fill="#ff7300"
          label
        />
        <Tooltip />
      </PieChart>,
    );

    expect(container.querySelectorAll('.recharts-tooltip-wrapper')).toHaveLength(1);
    expect(container.querySelectorAll('.recharts-default-tooltip')).toHaveLength(1);
  });

  describe('mouse events', () => {
    const getPieChart = (eventProps: { onClick?: Mock; onMouseEnter?: Mock; onMouseLeave?: Mock }) => {
      return (
        <PieChart width={800} height={400} {...eventProps} throttledEvents={['mouseenter']}>
          <Pie
            dataKey="value"
            isAnimationActive={false}
            data={data}
            cx={200}
            cy={200}
            outerRadius={80}
            fill="#ff7300"
            label
          />
        </PieChart>
      );
    };

    test('click on Sector should invoke onClick callback', async () => {
      const user = userEventSetup();
      const onClick = vi.fn();

      const { container } = rechartsTestRender(getPieChart({ onClick }));
      const sectors = container.querySelectorAll('.recharts-sector');
      const sector = sectors[2];
      expect(sector).not.toBeNull();

      expect(onClick).toHaveBeenCalledTimes(0);
      // need to hover first to make the sector active because active shapes have an extra layer that events
      // don't seem to bubble through in tests
      await user.hover(sector);
      await user.click(container.querySelector('.recharts-layer .recharts-active-shape')!);
      act(() => {
        vi.runOnlyPendingTimers();
      });

      expect(onClick).toHaveBeenCalledTimes(1);
      expect(onClick).toHaveBeenLastCalledWith(
        {
          activeCoordinate: {
            x: 165.08751071020006,
            y: 207.64446567223055,
          },
          activeDataKey: 'value',
          activeIndex: '2',
          activeLabel: 2,
          activeTooltipIndex: '2',
          isTooltipActive: true,
        },
        // second argument is the synthetic event from React
        expect.any(Object),
      );
    });

    test('onMouseEnter Sector should invoke onMouseEnter callback', async () => {
      const user = userEventSetup();
      const onMouseEnter = vi.fn();

      const { container } = rechartsTestRender(getPieChart({ onMouseEnter }));
      const sectors = container.querySelectorAll('.recharts-sector');
      const sector = sectors[2];

      expect(onMouseEnter).toHaveBeenCalledTimes(0);
      await user.hover(sector);
      act(() => {
        vi.runOnlyPendingTimers();
      });

      expect(onMouseEnter).toHaveBeenCalledTimes(1);
      const firstArg = onMouseEnter.mock.calls[0][0];
      expect(firstArg).toEqual({
        activeCoordinate: {
          x: 165.08751071020006,
          y: 207.64446567223055,
        },
        activeDataKey: 'value',
        activeIndex: '2',
        activeLabel: 2,
        activeTooltipIndex: '2',
        isTooltipActive: true,
      });
    });

    test('onMouseLeave Sector should invoke onMouseLeave callback', async () => {
      const user = userEventSetup();
      const onMouseLeave = vi.fn();

      const { container } = rechartsTestRender(getPieChart({ onMouseLeave }));
      const sectors = container.querySelectorAll('.recharts-sector');
      const sector = sectors[2];

      // need to hover first to make the sector active because active shapes have an extra layer that events
      // don't seem to bubble through in tests
      await user.hover(sector);
      expect(onMouseLeave).toHaveBeenCalledTimes(0);
      await user.hover(container.querySelector('.recharts-layer .recharts-active-shape')!);
      act(() => {
        vi.runOnlyPendingTimers();
      });

      expect(onMouseLeave).toHaveBeenCalledTimes(1);
      await user.unhover(sector);
      act(() => {
        vi.runOnlyPendingTimers();
      });

      expect(onMouseLeave).toHaveBeenCalledTimes(2);
      expect(onMouseLeave).toHaveBeenLastCalledWith(
        {
          activeCoordinate: { x: 165.08751071020006, y: 207.64446567223055 },
          activeDataKey: undefined,
          activeIndex: null,
          activeLabel: undefined,
          activeTooltipIndex: null,
          isTooltipActive: false,
        },
        // second argument is the synthetic event from React
        expect.any(Object),
      );
    });
  });

  describe('PieChart layout context', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <PieChart width={100} height={50} barSize={20}>
        {children}
      </PieChart>
    ));

    it('should provide viewBox', () => {
      const { spy } = renderTestCase(useViewBox);

      expectLastCalledWith(spy, { height: 40, width: 90, x: 5, y: 5 });
      expect(spy).toHaveBeenCalledTimes(1);
    });

    it('should provide clipPathId', () => {
      const { spy } = renderTestCase(useClipPathId);

      expectLastCalledWith(spy, expect.stringMatching(/recharts\d+-clip/));
      expect(spy).toHaveBeenCalledTimes(1);
    });

    it('should provide chart width', () => {
      const { spy } = renderTestCase(useChartWidth);

      expectLastCalledWith(spy, 100);
      expect(spy).toHaveBeenCalledTimes(1);
    });

    it('should provide chart height', () => {
      const { spy } = renderTestCase(useChartHeight);

      expectLastCalledWith(spy, 50);
      expect(spy).toHaveBeenCalledTimes(1);
    });
  });

  test('classNames can be given to label and labelLine.', () => {
    const { container } = rechartsTestRender(
      <PieChart width={800} height={400}>
        <Pie
          dataKey="value"
          isAnimationActive={false}
          data={data}
          cx={200}
          cy={200}
          outerRadius={80}
          fill="#ff7300"
          label={{ className: 'label-custom-className' }}
          labelLine={{ className: 'label-line-custom-className' }}
        />
        <Tooltip />
      </PieChart>,
    );

    expect(container.querySelectorAll('.label-custom-className')).toHaveLength(6);
    expect(container.querySelectorAll('.label-line-custom-className')).toHaveLength(6);
  });

  describe('PieChart sector radius rendering', () => {
    const assertSectorRadius = (element: Element, radius: number) => {
      // Checks if the 'd' attribute has an arc with the specified radius.
      const dAttribute = element.getAttribute('d');
      const arcRadius = new RegExp(`A ${radius},${radius}`);
      expect(dAttribute).toMatch(arcRadius);
    };

    it('renders sectors with a constant radius', () => {
      const outerRadius = 80;
      const { container } = rechartsTestRender(
        <PieChart width={800} height={400}>
          <Pie
            dataKey="value"
            isAnimationActive={false}
            data={[
              { name: 'Group A', value: 400 },
              { name: 'Group B', value: 300 },
            ]}
            cx={200}
            cy={200}
            outerRadius={outerRadius}
            fill="#ff7300"
          />
        </PieChart>,
      );

      const elementA = container.querySelector('path[name="Group A"]');
      assertNotNull(elementA);
      assertSectorRadius(elementA, outerRadius);

      const elementB = container.querySelector('path[name="Group B"]');
      assertNotNull(elementB);
      assertSectorRadius(elementB, outerRadius);
    });

    it('renders sectors with radius based on outerRadius function', () => {
      const { container } = rechartsTestRender(
        <PieChart width={800} height={400}>
          <Pie
            dataKey="value"
            isAnimationActive={false}
            data={[
              { name: 'Group A', value: 400 },
              { name: 'Group B', value: 300 },
            ]}
            cx={200}
            cy={200}
            outerRadius={(element: any) => {
              return element.value / 10;
            }}
            fill="#ff7300"
          />
        </PieChart>,
      );

      const elementA = container.querySelector('path[name="Group A"]');
      assertNotNull(elementA);
      assertSectorRadius(elementA, 40);

      const elementB = container.querySelector('path[name="Group B"]');
      assertNotNull(elementB);
      assertSectorRadius(elementB, 30);
    });
  });

  describe('without dataKey', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <PieChart width={100} height={100}>
        <Pie
          data={[
            { name: 'A', value: 100 },
            { name: 'B', value: 200 },
          ]}
          cx={50}
          cy={50}
          outerRadius={40}
          isAnimationActive={false}
        />
        {children}
      </PieChart>
    ));

    it('should default to dataKey = value', () => {
      const { container } = renderTestCase();
      expect(selectPieSectors(container)).toHaveLength(2);
    });
  });

  describe('Label children viewBox - issue #7445', () => {
    test('should pass correct innerRadius to custom Label content when Pie has innerRadius set', () => {
      const labelSpy = vi.fn().mockReturnValue(null);

      rechartsTestRender(
        <PieChart width={400} height={400}>
          <Pie
            dataKey="value"
            isAnimationActive={false}
            data={[
              { name: 'Group A', value: 400 },
              { name: 'Group B', value: 300 },
            ]}
            cx={200}
            cy={200}
            innerRadius={80}
            outerRadius={120}
          >
            <Label content={labelSpy} />
          </Pie>
        </PieChart>,
      );

      act(() => {
        vi.runOnlyPendingTimers();
      });

      expect(labelSpy).toHaveBeenCalled();
      const props = labelSpy.mock.calls[0][0];
      expect(props.viewBox.innerRadius).toBe(80);
      expect(props.viewBox.outerRadius).toBe(120);
    });

    test('should pass correct innerRadius of 0 when Pie has no innerRadius set', () => {
      const labelSpy = vi.fn().mockReturnValue(null);

      rechartsTestRender(
        <PieChart width={400} height={400}>
          <Pie
            dataKey="value"
            isAnimationActive={false}
            data={[
              { name: 'Group A', value: 400 },
              { name: 'Group B', value: 300 },
            ]}
            cx={200}
            cy={200}
            outerRadius={120}
          >
            <Label content={labelSpy} />
          </Pie>
        </PieChart>,
      );

      act(() => {
        vi.runOnlyPendingTimers();
      });

      expect(labelSpy).toHaveBeenCalled();
      const props = labelSpy.mock.calls[0][0];
      expect(props.viewBox.innerRadius).toBe(0);
    });

    test('should pass the Pie center to custom Label content with position=center', () => {
      const labelSpy = vi.fn().mockReturnValue(null);

      rechartsTestRender(
        <PieChart width={400} height={400}>
          <Pie
            dataKey="value"
            isAnimationActive={false}
            data={[
              { name: 'Group A', value: 400 },
              { name: 'Group B', value: 300 },
            ]}
            cx={100}
            cy={300}
            innerRadius={60}
            outerRadius={90}
          >
            <Label position="center" content={labelSpy} />
          </Pie>
        </PieChart>,
      );

      act(() => {
        vi.runOnlyPendingTimers();
      });

      expect(labelSpy).toHaveBeenCalled();
      const props = labelSpy.mock.calls[0][0];
      expect(props.viewBox.cx).toBe(105);
      expect(props.viewBox.cy).toBe(305);
      expect(props.x).toBe(105);
      expect(props.y).toBe(305);
    });

    test('should render children directly when Pie has no sectors', () => {
      const labelSpy = vi.fn().mockReturnValue(null);

      rechartsTestRender(
        <PieChart width={400} height={400}>
          <Pie dataKey="value" isAnimationActive={false} data={[]} cx={200} cy={200} outerRadius={120}>
            <Label content={labelSpy} />
          </Pie>
        </PieChart>,
      );

      act(() => {
        vi.runOnlyPendingTimers();
      });

      // Label should not be called when there are no sectors
      expect(labelSpy).not.toHaveBeenCalled();
    });
  });
});
