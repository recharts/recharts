import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { describe, expect, it, Mock, test, vi } from 'vitest';
import { createSelector } from 'reselect';
import {
  DefaultZIndexes,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
  RadialBarProps,
} from '../../../src';
import { useAppSelector } from '../../../src/state/hooks';
import { RechartsRootState } from '../../../src/state/store';
import { selectPolarItemsSettings } from '../../../src/state/selectors/polarSelectors';
import { PageData, ringsData } from '../../_data';
import { expectRadialBars, getRadialBarPaths } from '../../helper/expectRadialBars';
import { createSelectorTestCase, rechartsTestRender } from '../../helper/createSelectorTestCase';
import { expectLastCalledWithScale } from '../../helper/expectScale';
import {
  selectPolarAxisScale,
  selectPolarAxisTicks,
  selectPolarGraphicalItemAxisTicks,
} from '../../../src/state/selectors/polarScaleSelectors';
import {
  pickMaxBarSize,
  selectBandSizeOfPolarAxis,
  selectPolarBarBandSize,
  selectPolarBarPosition,
  selectPolarBarSizeList,
  selectRadialBarSectors,
} from '../../../src/state/selectors/radialBarSelectors';
import {
  selectAngleAxis,
  selectRadiusAxis,
  selectRadiusAxisRangeWithReversed,
} from '../../../src/state/selectors/polarAxisSelectors';
import {
  selectBarCategoryGap,
  selectBarGap,
  selectRootMaxBarSize,
} from '../../../src/state/selectors/rootPropsSelectors';
import { selectRealScaleType } from '../../../src/state/selectors/axisSelectors';
import { selectLegendPayload } from '../../../src/state/selectors/legendSelectors';
import { RadialBarSettings } from '../../../src/state/types/RadialBarSettings';
import { expectLastCalledWith } from '../../helper/expectLastCalledWith';
import { userEventSetup } from '../../helper/userEventSetup';
import { assertZIndexLayerOrder } from '../../helper/assertZIndexLayerOrder';
import { assertNotNull } from '../../helper/assertNotNull';
import { RadialBarDataItem } from '../../../src/polar/RadialBar';

describe('<RadialBar />', () => {
  describe('with implicit axes', () => {
    const radialBarSettings: RadialBarSettings = {
      id: 'radial-bar-uv',
      dataKey: 'pv',
      minAngle: 0,
      minPointSize: 0,
      stackId: undefined,
      maxBarSize: undefined,
      barSize: undefined,
      type: 'radialBar',
      angleAxisId: 0,
      radiusAxisId: 0,
      data: undefined,
      hide: false,
    };

    const renderTestCase = createSelectorTestCase(({ children }) => (
      <RadialBarChart width={500} height={500} data={PageData}>
        <RadialBar isAnimationActive={false} label dataKey="pv" />
        {children}
      </RadialBarChart>
    ));

    it('should select polar items', () => {
      const { spy } = renderTestCase(state => selectPolarItemsSettings(state, 'angleAxis', 0));
      expectLastCalledWith(spy, [
        {
          id: expect.stringMatching('radialBar-'),
          maxBarSize: undefined,
          minAngle: 0,
          minPointSize: 0,
          angleAxisId: 0,
          barSize: undefined,
          data: undefined,
          dataKey: 'pv',
          hide: false,
          radiusAxisId: 0,
          stackId: undefined,
          type: 'radialBar',
        },
      ]);
    });

    it('should select angle axis settings', () => {
      const { spy } = renderTestCase(state => selectAngleAxis(state, 0));
      expectLastCalledWith(spy, {
        allowDataOverflow: false,
        allowDecimals: false,
        allowDuplicatedCategory: false,
        dataKey: undefined,
        domain: undefined,
        id: 0,
        includeHidden: false,
        name: undefined,
        reversed: false,
        niceTicks: 'auto',
        scale: 'auto',
        tick: true,
        tickCount: undefined,
        ticks: undefined,
        type: 'number',
        unit: undefined,
      });
    });

    it('should select angle axis scale', () => {
      const { spy } = renderTestCase(state => selectPolarAxisScale(state, 'angleAxis', 0));
      expectLastCalledWithScale(spy, {
        domain: [0, 9800],
        range: [0, 360],
      });
    });

    it('should select radius axis settings', () => {
      const { spy } = renderTestCase(state => selectRadiusAxis(state, 0));
      expectLastCalledWith(spy, {
        allowDataOverflow: false,
        allowDecimals: false,
        allowDuplicatedCategory: true,
        dataKey: undefined,
        domain: undefined,
        id: 0,
        includeHidden: false,
        name: undefined,
        reversed: false,
        niceTicks: 'auto',
        scale: 'auto',
        tick: true,
        tickCount: 5,
        ticks: undefined,
        type: 'category',
        unit: undefined,
      });
    });

    it('should select radius axis scale', () => {
      const { spy } = renderTestCase(state => selectPolarAxisScale(state, 'radiusAxis', 0));
      expectLastCalledWithScale(spy, {
        domain: [0, 1, 2, 3, 4, 5],
        range: [0, 196],
      });
    });

    it('should select radius axis ticks', () => {
      const { spy } = renderTestCase(state => selectPolarAxisTicks(state, 'radiusAxis', 0, false));
      expectLastCalledWith(spy, [
        {
          coordinate: 16.333333333333332,
          index: 0,
          offset: 16.333333333333332,
          value: 0,
        },
        {
          coordinate: 49,
          index: 1,
          offset: 16.333333333333332,
          value: 1,
        },
        {
          coordinate: 81.66666666666666,
          index: 2,
          offset: 16.333333333333332,
          value: 2,
        },
        {
          coordinate: 114.33333333333333,
          index: 3,
          offset: 16.333333333333332,
          value: 3,
        },
        {
          coordinate: 147,
          index: 4,
          offset: 16.333333333333332,
          value: 4,
        },
        {
          coordinate: 179.66666666666666,
          index: 5,
          offset: 16.333333333333332,
          value: 5,
        },
      ]);
    });

    it('should select barBandSize', () => {
      const { spy } = renderTestCase(state => selectBandSizeOfPolarAxis(state, 0, 0));
      expectLastCalledWith(spy, 32.666666666666664);
    });

    it('should pick childMaxBarSize', () => {
      const { spy } = renderTestCase(state => pickMaxBarSize(state, 0, 0, radialBarSettings, undefined));
      expectLastCalledWith(spy, undefined);
    });

    it('should select selectRootMaxBarSize', () => {
      const { spy } = renderTestCase(selectRootMaxBarSize);
      expectLastCalledWith(spy, undefined);
    });

    it('should select bar size list', () => {
      const { spy } = renderTestCase(state => selectPolarBarSizeList(state, 0, 0, radialBarSettings, undefined));
      expectLastCalledWith(spy, [
        {
          barSize: undefined,
          dataKeys: ['pv'],
          stackId: undefined,
        },
      ]);
    });

    it('should select barGap', () => {
      const { spy } = renderTestCase(selectBarGap);
      expectLastCalledWith(spy, 4);
    });

    it('should select barCategoryGap', () => {
      const { spy } = renderTestCase(selectBarCategoryGap);
      expectLastCalledWith(spy, '10%');
    });

    it('should select bandSize', () => {
      const { spy } = renderTestCase(state => selectPolarBarBandSize(state, 0, 0, radialBarSettings, undefined));
      expectLastCalledWith(spy, 32.666666666666664);
    });

    it('should select bar position and offset', () => {
      const { spy } = renderTestCase(state => selectPolarBarPosition(state, 0, 0, radialBarSettings, undefined));
      expectLastCalledWith(spy, { offset: 3.266666666666666, size: 26 });
    });

    it('should select radial bar sectors', () => {
      const { spy } = renderTestCase(state => selectRadialBarSectors(state, 0, 0, radialBarSettings, undefined));
      expectLastCalledWith(spy, [
        {
          // @ts-expect-error extra properties not expected in the type
          amt: 2400,
          background: {
            cx: 250,
            cy: 250,
            endAngle: 360,
            innerRadius: 3.266666666666666,
            outerRadius: 29.266666666666666,
            startAngle: 0,
          },
          cx: 250,
          cy: 250,
          endAngle: 88.16326530612244,
          innerRadius: 3.266666666666666,
          name: 'Page A',
          outerRadius: 29.266666666666666,
          payload: {
            amt: 2400,
            name: 'Page A',
            pv: 2400,
            uv: 400,
          },
          pv: 2400,
          startAngle: 0,
          uv: 400,
          value: 2400,
        },
        {
          // @ts-expect-error extra properties not expected in the type
          amt: 2400,
          background: {
            cx: 250,
            cy: 250,
            endAngle: 360,
            innerRadius: 35.93333333333333,
            outerRadius: 61.93333333333333,
            startAngle: 0,
          },
          cx: 250,
          cy: 250,
          endAngle: 167.76734693877552,
          innerRadius: 35.93333333333333,
          name: 'Page B',
          outerRadius: 61.93333333333333,
          payload: {
            amt: 2400,
            name: 'Page B',
            pv: 4567,
            uv: 300,
          },
          pv: 4567,
          startAngle: 0,
          uv: 300,
          value: 4567,
        },
        {
          // @ts-expect-error extra properties not expected in the type
          amt: 2400,
          background: {
            cx: 250,
            cy: 250,
            endAngle: 360,
            innerRadius: 68.6,
            outerRadius: 94.6,
            startAngle: 0,
          },
          cx: 250,
          cy: 250,
          endAngle: 51.35510204081632,
          innerRadius: 68.6,
          name: 'Page C',
          outerRadius: 94.6,
          payload: {
            amt: 2400,
            name: 'Page C',
            pv: 1398,
            uv: 300,
          },
          pv: 1398,
          startAngle: 0,
          uv: 300,
          value: 1398,
        },
        {
          // @ts-expect-error extra properties not expected in the type
          amt: 2400,
          background: {
            cx: 250,
            cy: 250,
            endAngle: 360,
            innerRadius: 101.26666666666667,
            outerRadius: 127.26666666666667,
            startAngle: 0,
          },
          cx: 250,
          cy: 250,
          endAngle: 360,
          innerRadius: 101.26666666666667,
          name: 'Page D',
          outerRadius: 127.26666666666667,
          payload: {
            amt: 2400,
            name: 'Page D',
            pv: 9800,
            uv: 200,
          },
          pv: 9800,
          startAngle: 0,
          uv: 200,
          value: 9800,
        },
        {
          // @ts-expect-error extra properties not expected in the type
          amt: 2400,
          background: {
            cx: 250,
            cy: 250,
            endAngle: 360,
            innerRadius: 133.93333333333334,
            outerRadius: 159.93333333333334,
            startAngle: 0,
          },
          cx: 250,
          cy: 250,
          endAngle: 143.5591836734694,
          innerRadius: 133.93333333333334,
          name: 'Page E',
          outerRadius: 159.93333333333334,
          payload: {
            amt: 2400,
            name: 'Page E',
            pv: 3908,
            uv: 278,
          },
          pv: 3908,
          startAngle: 0,
          uv: 278,
          value: 3908,
        },
        {
          // @ts-expect-error extra properties not expected in the type
          amt: 2400,
          background: {
            cx: 250,
            cy: 250,
            endAngle: 360,
            innerRadius: 166.6,
            outerRadius: 192.6,
            startAngle: 0,
          },
          cx: 250,
          cy: 250,
          endAngle: 176.32653061224488,
          innerRadius: 166.6,
          name: 'Page F',
          outerRadius: 192.6,
          payload: {
            amt: 2400,
            name: 'Page F',
            pv: 4800,
            uv: 189,
          },
          pv: 4800,
          startAngle: 0,
          uv: 189,
          value: 4800,
        },
      ]);
    });

    it('should render sectors', () => {
      const { container } = renderTestCase();

      expectRadialBars(container, [
        {
          d: 'M 279.2667,250 A 29.2667,29.2667,0, 0,0, 250.938,220.7484 L 250.1047,246.735 A 3.2667,3.2667,0, 0,1, 253.2667,250 Z',
        },
        {
          d: 'M 311.9333,250 A 61.9333,61.9333,0, 0,0, 189.4728,236.8775 L 214.8825,242.3864 A 35.9333,35.9333,0, 0,1, 285.9333,250 Z',
        },
        {
          d: 'M 344.6,250 A 94.6,94.6,0, 0,0, 309.0769,176.1144 L 292.8401,196.4212 A 68.6,68.6,0, 0,1, 318.6,250 Z',
        },
        {
          d: 'M 377.2667,250 A 127.2667,127.2667,0, 1,0, 377.2667,250.0022 L 351.2667,250.0018 A 101.2667,101.2667,0, 1,1, 351.2667,250 Z',
        },
        {
          d: 'M 409.9333,250 A 159.9333,159.9333,0, 0,0, 121.3383,155.0009 L 142.2545,170.4447 A 133.9333,133.9333,0, 0,1, 383.9333,250 Z',
        },
        {
          d: 'M 442.6,250 A 192.6,192.6,0, 0,0, 57.7957,237.6601 L 83.7423,239.3259 A 166.6,166.6,0, 0,1, 416.6,250 Z',
        },
      ]);
    });
  });

  describe('minAngle', () => {
    // https://github.com/recharts/recharts/issues/2986
    const data = [
      { name: 'A', pv: 100 },
      { name: 'B', pv: 5 },
      { name: 'C', pv: 0 },
    ];

    const radialBarSettings: RadialBarSettings = {
      id: 'radial-bar-min-angle',
      dataKey: 'pv',
      minAngle: 30,
      minPointSize: 0,
      stackId: undefined,
      maxBarSize: undefined,
      barSize: undefined,
      type: 'radialBar',
      angleAxisId: 0,
      radiusAxisId: 0,
      data: undefined,
      hide: false,
    };

    const renderTestCase = createSelectorTestCase(({ children }) => (
      <RadialBarChart width={500} height={500} data={data}>
        <RadialBar isAnimationActive={false} dataKey="pv" minAngle={30} />
        {children}
      </RadialBarChart>
    ));

    it('forwards the minAngle prop from RadialBar into its Redux settings', () => {
      const { spy } = renderTestCase(state => selectPolarItemsSettings(state, 'angleAxis', 0));
      expectLastCalledWith(spy, [
        {
          id: expect.stringMatching('radialBar-'),
          maxBarSize: undefined,
          minAngle: 30,
          minPointSize: 0,
          angleAxisId: 0,
          barSize: undefined,
          data: undefined,
          dataKey: 'pv',
          hide: false,
          radiusAxisId: 0,
          stackId: undefined,
          type: 'radialBar',
        },
      ]);
    });

    it('extends a bar below the threshold, leaves a zero-value bar at zero degrees, and leaves an already-large bar untouched', () => {
      const { spy } = renderTestCase(state => selectRadialBarSectors(state, 0, 0, radialBarSettings, undefined));
      const lastResult: ReadonlyArray<RadialBarDataItem> | undefined = spy.mock.calls.at(-1)?.[0];
      assertNotNull(lastResult);
      const angles = lastResult.map(({ startAngle, endAngle }) => ({ startAngle, endAngle }));
      expect(angles).toEqual([
        // 100 out of a domain of [0, 100] naturally reaches the full 360°, well above minAngle
        { startAngle: 0, endAngle: 360 },
        // 5 out of 100 naturally is only 18°, extended up to the 30° minAngle
        { startAngle: 0, endAngle: 30 },
        // 0 stays at 0°, minAngle must never manufacture a visible sliver for an empty bar
        { startAngle: 0, endAngle: 0 },
      ]);
    });

    it('treats a negative minAngle the same as its positive counterpart, matching how Pie normalizes minAngle', () => {
      const negativeSettings: RadialBarSettings = { ...radialBarSettings, minAngle: -30 };
      const negativeRenderTestCase = createSelectorTestCase(({ children }) => (
        <RadialBarChart width={500} height={500} data={data}>
          <RadialBar isAnimationActive={false} dataKey="pv" minAngle={-30} />
          {children}
        </RadialBarChart>
      ));
      const { spy } = negativeRenderTestCase(state => selectRadialBarSectors(state, 0, 0, negativeSettings, undefined));
      const lastResult: ReadonlyArray<RadialBarDataItem> | undefined = spy.mock.calls.at(-1)?.[0];
      assertNotNull(lastResult);
      const angles = lastResult.map(({ startAngle, endAngle }) => ({ startAngle, endAngle }));
      // Same expansion as minAngle={30}: the small bar is still extended up to 30°.
      expect(angles).toEqual([
        { startAngle: 0, endAngle: 360 },
        { startAngle: 0, endAngle: 30 },
        { startAngle: 0, endAngle: 0 },
      ]);
    });

    it('can overlap stacked bars, same as the pre-existing minPointSize behavior', () => {
      // minAngle expands each bar's angle independently, without knowledge of its stacked
      // neighbor. minPointSize has always had this same limitation in `radial` layout - this
      // test pins the current, known-imperfect behavior rather than asserting it is correct.
      const stackedData = [{ name: 'A', a: 1, b: 99 }];

      const stackedRenderTestCase = createSelectorTestCase(({ children }) => (
        <RadialBarChart width={500} height={500} data={stackedData}>
          <RadialBar isAnimationActive={false} dataKey="a" stackId="s" minAngle={30} />
          <RadialBar isAnimationActive={false} dataKey="b" stackId="s" minAngle={30} />
          {children}
        </RadialBarChart>
      ));

      // Settings must come from the real registered items (with their real, auto-generated
      // ids) rather than a hand-rolled object, otherwise the stacked-data lookup silently
      // fails to find a match and each bar falls back to its raw, non-cumulative value.
      //
      // This is wrapped in createSelector (rather than a plain function) because the test
      // harness asserts that calling the selector twice on the same state returns a
      // referentially stable result, the same guarantee every real selector in this codebase
      // provides.
      const selectStackedAAndB = createSelector(
        [(state: RechartsRootState) => selectPolarItemsSettings(state, 'angleAxis', 0)],
        allSettings => {
          // Both bars register asynchronously; ignore intermediate renders where only one has.
          if (allSettings.length < 2) {
            return undefined;
          }
          const settingsA = allSettings.find(
            (s): s is RadialBarSettings => s.type === 'radialBar' && s.dataKey === 'a',
          );
          const settingsB = allSettings.find(
            (s): s is RadialBarSettings => s.type === 'radialBar' && s.dataKey === 'b',
          );
          assertNotNull(settingsA);
          assertNotNull(settingsB);
          return { settingsA, settingsB };
        },
      );
      const selectStackedSectors = createSelector(
        [selectStackedAAndB, (state: RechartsRootState) => state],
        (found, state) => {
          if (found == null) {
            return undefined;
          }
          return {
            a: selectRadialBarSectors(state, 0, 0, found.settingsA, undefined),
            b: selectRadialBarSectors(state, 0, 0, found.settingsB, undefined),
          };
        },
      );

      const { spy } = stackedRenderTestCase(selectStackedSectors);
      const lastResult = spy.mock.calls.at(-1)?.[0];
      assertNotNull(lastResult);
      const { a: resultA, b: resultB } = lastResult;

      // The angle axis domain here is [0, 100], the stack total.
      // Bar 'a' (cumulative range [0, 1]) naturally spans [0, 3.6], expanded to [0, 30] by minAngle.
      expect(resultA[0].startAngle).toBe(0);
      expect(resultA[0].endAngle).toBe(30);

      // Bar 'b' (cumulative range [1, 100], stacked on top of 'a') naturally spans [3.6, 360],
      // well above the threshold so it is untouched - but that overlaps bar 'a's expanded range
      // by roughly 26.4°.
      expect(resultB[0].startAngle).toBeCloseTo(360 / 100, 5);
      expect(resultB[0].endAngle).toBe(360);
    });
  });

  describe('minPointSize', () => {
    it.each([
      { startAngle: 0, endAngle: 360, reversed: false, expected: { startAngle: 0, endAngle: 10 } },
      { startAngle: 0, endAngle: 360, reversed: true, expected: { startAngle: 360, endAngle: 350 } },
      { startAngle: 180, endAngle: 0, reversed: false, expected: { startAngle: 180, endAngle: 170 } },
      { startAngle: 180, endAngle: 0, reversed: true, expected: { startAngle: 0, endAngle: 10 } },
    ])(
      'should keep a zero value bar inside of the angle range from $startAngle to $endAngle when reversed=$reversed',
      ({ startAngle, endAngle, reversed, expected }) => {
        const shape = vi.fn(() => <g />);
        render(
          <RadialBarChart width={300} height={300} startAngle={startAngle} endAngle={endAngle} data={[{ value: 0 }]}>
            <PolarAngleAxis type="number" domain={[0, 100]} reversed={reversed} />
            <RadialBar isAnimationActive={false} dataKey="value" minPointSize={10} shape={shape} />
          </RadialBarChart>,
        );

        expect(shape).toHaveBeenLastCalledWith(expect.objectContaining(expected), expect.anything());
      },
    );

    it.each([
      { value: 0, reversed: true, innerRadius: 90, outerRadius: 100 },
      { value: 50, reversed: true, innerRadius: 60, outerRadius: 100 },
      { value: -50, reversed: false, innerRadius: 40, outerRadius: 60 },
    ])(
      'should render a bar that grows towards the center with value=$value and reversed=$reversed',
      ({ value, reversed, innerRadius, outerRadius }) => {
        const { container } = render(
          <RadialBarChart
            layout="centric"
            width={300}
            height={300}
            innerRadius={20}
            outerRadius={100}
            data={[{ value }]}
          >
            <PolarRadiusAxis type="number" domain={[value < 0 ? -100 : 0, 100]} reversed={reversed} />
            <PolarAngleAxis type="category" />
            <RadialBar isAnimationActive={false} dataKey="value" minPointSize={10} />
          </RadialBarChart>,
        );

        const sectors = container.querySelectorAll('path.recharts-sector');
        expect(sectors).toHaveLength(1);
        const path = sectors[0]?.getAttribute('d');
        expect(path).toContain(`A ${outerRadius},${outerRadius},`);
        expect(path).toContain(`A ${innerRadius},${innerRadius},`);
      },
    );
  });

  describe('with configured axes', () => {
    const radialBarSettings: RadialBarSettings = {
      id: 'my-radial-bar',
      dataKey: 'pv',
      minAngle: 0,
      minPointSize: 0,
      stackId: undefined,
      maxBarSize: undefined,
      barSize: undefined,
      type: 'radialBar',
      angleAxisId: '',
      radiusAxisId: '',
      data: [],
      hide: false,
    };

    const renderTestCase = createSelectorTestCase(({ children }) => (
      <RadialBarChart width={500} height={500} data={PageData}>
        <PolarAngleAxis dataKey="pv" type="number" axisLineType="circle" />
        <PolarRadiusAxis dataKey="name" orientation="middle" type="category" angle={90} />
        <RadialBar isAnimationActive={false} dataKey="pv" />
        {children}
      </RadialBarChart>
    ));

    it('should select polar items', () => {
      const { spy } = renderTestCase(state => selectPolarItemsSettings(state, 'angleAxis', 0));
      expectLastCalledWith(spy, [
        {
          id: expect.stringMatching('radialBar-'),
          angleAxisId: 0,
          barSize: undefined,
          data: undefined,
          dataKey: 'pv',
          hide: false,
          radiusAxisId: 0,
          stackId: undefined,
          type: 'radialBar',
          maxBarSize: undefined,
          minAngle: 0,
          minPointSize: 0,
        },
      ]);
    });

    it('should select angle axis settings', () => {
      const { spy } = renderTestCase(state => selectAngleAxis(state, 0));
      expectLastCalledWith(spy, {
        allowDataOverflow: false,
        allowDecimals: false,
        allowDuplicatedCategory: false,
        dataKey: 'pv',
        domain: undefined,
        id: 0,
        includeHidden: false,
        name: undefined,
        reversed: false,
        niceTicks: 'auto',
        scale: 'auto',
        tick: true,
        tickCount: undefined,
        ticks: undefined,
        type: 'number',
        unit: undefined,
      });
    });

    it('should select angle axis scale', () => {
      const { spy } = renderTestCase(state => selectPolarAxisScale(state, 'angleAxis', 0));
      expectLastCalledWithScale(spy, {
        domain: [0, 9800],
        range: [0, 360],
      });
    });

    it('should select radius axis settings', () => {
      const { spy } = renderTestCase(state => selectRadiusAxis(state, 0));
      expectLastCalledWith(spy, {
        allowDataOverflow: false,
        allowDecimals: false,
        allowDuplicatedCategory: true,
        dataKey: 'name',
        domain: undefined,
        id: 0,
        includeHidden: false,
        name: undefined,
        reversed: false,
        niceTicks: 'auto',
        scale: 'auto',
        tick: true,
        tickCount: 5,
        ticks: undefined,
        type: 'category',
        unit: undefined,
      });
    });

    it('should select radius axis realScaleType', () => {
      const { spy } = renderTestCase(state => selectRealScaleType(state, 'radiusAxis', 0));
      expectLastCalledWith(spy, 'band');
    });

    it('should select radius axis scale', () => {
      const { spy } = renderTestCase(state => selectPolarAxisScale(state, 'radiusAxis', 0));
      expectLastCalledWithScale(spy, {
        domain: ['Page A', 'Page B', 'Page C', 'Page D', 'Page E', 'Page F'],
        range: [0, 196],
        bandwidth: 32.666666666666664,
      });
    });

    it('should select radius axis range', () => {
      const { spy } = renderTestCase(state => selectRadiusAxisRangeWithReversed(state, 0));
      expectLastCalledWith(spy, [0, 196]);
    });

    it('should select radius axis ticks', () => {
      const { spy } = renderTestCase(state => selectPolarAxisTicks(state, 'radiusAxis', 0, false));
      expectLastCalledWith(spy, [
        {
          coordinate: 16.333333333333332,
          index: 0,
          offset: 16.333333333333332,
          value: 'Page A',
        },
        {
          coordinate: 49,
          index: 1,
          offset: 16.333333333333332,
          value: 'Page B',
        },
        {
          coordinate: 81.66666666666666,
          index: 2,
          offset: 16.333333333333332,
          value: 'Page C',
        },
        {
          coordinate: 114.33333333333333,
          index: 3,
          offset: 16.333333333333332,
          value: 'Page D',
        },
        {
          coordinate: 147,
          index: 4,
          offset: 16.333333333333332,
          value: 'Page E',
        },
        {
          coordinate: 179.66666666666666,
          index: 5,
          offset: 16.333333333333332,
          value: 'Page F',
        },
      ]);
    });

    it('should select bar size and offset', () => {
      const { spy } = renderTestCase(state => selectPolarBarPosition(state, 0, 0, radialBarSettings, undefined));
      expectLastCalledWith(spy, { offset: 3.266666666666666, size: 26 });
    });

    it('should select bandSize', () => {
      const { spy } = renderTestCase(state => selectPolarBarBandSize(state, 0, 0, radialBarSettings, undefined));
      expectLastCalledWith(spy, 32.666666666666664);
    });

    it('should select bar size list', () => {
      const { spy } = renderTestCase(state => selectPolarBarSizeList(state, 0, 0, radialBarSettings, undefined));
      expectLastCalledWith(spy, [
        {
          barSize: undefined,
          dataKeys: ['pv'],
          stackId: undefined,
        },
      ]);
    });

    it('should select barGap', () => {
      const { spy } = renderTestCase(selectBarGap);
      expectLastCalledWith(spy, 4);
    });

    it('should select barCategoryGap', () => {
      const { spy } = renderTestCase(selectBarCategoryGap);
      expectLastCalledWith(spy, '10%');
    });

    it('should select radial bar sectors', () => {
      const { spy } = renderTestCase(state => selectRadialBarSectors(state, 0, 0, radialBarSettings, undefined));
      expectLastCalledWith(spy, [
        {
          // @ts-expect-error extra properties not expected in the type
          amt: 2400,
          background: {
            cx: 250,
            cy: 250,
            endAngle: 360,
            innerRadius: 3.266666666666666,
            outerRadius: 29.266666666666666,
            startAngle: 0,
          },
          cx: 250,
          cy: 250,
          endAngle: 88.16326530612244,
          innerRadius: 3.266666666666666,
          name: 'Page A',
          outerRadius: 29.266666666666666,
          payload: {
            amt: 2400,
            name: 'Page A',
            pv: 2400,
            uv: 400,
          },
          pv: 2400,
          startAngle: 0,
          uv: 400,
          value: 2400,
        },
        {
          // @ts-expect-error extra properties not expected in the type
          amt: 2400,
          background: {
            cx: 250,
            cy: 250,
            endAngle: 360,
            innerRadius: 35.93333333333333,
            outerRadius: 61.93333333333333,
            startAngle: 0,
          },
          cx: 250,
          cy: 250,
          endAngle: 167.76734693877552,
          innerRadius: 35.93333333333333,
          name: 'Page B',
          outerRadius: 61.93333333333333,
          payload: {
            amt: 2400,
            name: 'Page B',
            pv: 4567,
            uv: 300,
          },
          pv: 4567,
          startAngle: 0,
          uv: 300,
          value: 4567,
        },
        {
          // @ts-expect-error extra properties not expected in the type
          amt: 2400,
          background: {
            cx: 250,
            cy: 250,
            endAngle: 360,
            innerRadius: 68.6,
            outerRadius: 94.6,
            startAngle: 0,
          },
          cx: 250,
          cy: 250,
          endAngle: 51.35510204081632,
          innerRadius: 68.6,
          name: 'Page C',
          outerRadius: 94.6,
          payload: {
            amt: 2400,
            name: 'Page C',
            pv: 1398,
            uv: 300,
          },
          pv: 1398,
          startAngle: 0,
          uv: 300,
          value: 1398,
        },
        {
          // @ts-expect-error extra properties not expected in the type
          amt: 2400,
          background: {
            cx: 250,
            cy: 250,
            endAngle: 360,
            innerRadius: 101.26666666666667,
            outerRadius: 127.26666666666667,
            startAngle: 0,
          },
          cx: 250,
          cy: 250,
          endAngle: 360,
          innerRadius: 101.26666666666667,
          name: 'Page D',
          outerRadius: 127.26666666666667,
          payload: {
            amt: 2400,
            name: 'Page D',
            pv: 9800,
            uv: 200,
          },
          pv: 9800,
          startAngle: 0,
          uv: 200,
          value: 9800,
        },
        {
          // @ts-expect-error extra properties not expected in the type
          amt: 2400,
          background: {
            cx: 250,
            cy: 250,
            endAngle: 360,
            innerRadius: 133.93333333333334,
            outerRadius: 159.93333333333334,
            startAngle: 0,
          },
          cx: 250,
          cy: 250,
          endAngle: 143.5591836734694,
          innerRadius: 133.93333333333334,
          name: 'Page E',
          outerRadius: 159.93333333333334,
          payload: {
            amt: 2400,
            name: 'Page E',
            pv: 3908,
            uv: 278,
          },
          pv: 3908,
          startAngle: 0,
          uv: 278,
          value: 3908,
        },
        {
          // @ts-expect-error extra properties not expected in the type
          amt: 2400,
          background: {
            cx: 250,
            cy: 250,
            endAngle: 360,
            innerRadius: 166.6,
            outerRadius: 192.6,
            startAngle: 0,
          },
          cx: 250,
          cy: 250,
          endAngle: 176.32653061224488,
          innerRadius: 166.6,
          name: 'Page F',
          outerRadius: 192.6,
          payload: {
            amt: 2400,
            name: 'Page F',
            pv: 4800,
            uv: 189,
          },
          pv: 4800,
          startAngle: 0,
          uv: 189,
          value: 4800,
        },
      ]);
    });

    it('should render sectors', () => {
      const { container } = renderTestCase();
      expectRadialBars(container, [
        {
          d: 'M 279.2667,250 A 29.2667,29.2667,0, 0,0, 250.938,220.7484 L 250.1047,246.735 A 3.2667,3.2667,0, 0,1, 253.2667,250 Z',
        },
        {
          d: 'M 311.9333,250 A 61.9333,61.9333,0, 0,0, 189.4728,236.8775 L 214.8825,242.3864 A 35.9333,35.9333,0, 0,1, 285.9333,250 Z',
        },
        {
          d: 'M 344.6,250 A 94.6,94.6,0, 0,0, 309.0769,176.1144 L 292.8401,196.4212 A 68.6,68.6,0, 0,1, 318.6,250 Z',
        },
        {
          d: 'M 377.2667,250 A 127.2667,127.2667,0, 1,0, 377.2667,250.0022 L 351.2667,250.0018 A 101.2667,101.2667,0, 1,1, 351.2667,250 Z',
        },
        {
          d: 'M 409.9333,250 A 159.9333,159.9333,0, 0,0, 121.3383,155.0009 L 142.2545,170.4447 A 133.9333,133.9333,0, 0,1, 383.9333,250 Z',
        },
        {
          d: 'M 442.6,250 A 192.6,192.6,0, 0,0, 57.7957,237.6601 L 83.7423,239.3259 A 166.6,166.6,0, 0,1, 416.6,250 Z',
        },
      ]);
    });
  });

  describe('RingsWithTypes', () => {
    const radialBarSettings: RadialBarSettings = {
      id: 'my-radial-bar',
      dataKey: 'rings',
      minAngle: 0,
      minPointSize: 0,
      stackId: undefined,
      maxBarSize: undefined,
      barSize: undefined,
      type: 'radialBar',
      angleAxisId: '',
      radiusAxisId: '',
      data: [],
      hide: false,
    };

    const renderTestCase = createSelectorTestCase(({ children }) => (
      <RadialBarChart width={500} height={500} data={ringsData}>
        <RadialBar isAnimationActive={false} dataKey="rings" />
        <PolarGrid gridType="circle" />
        <PolarAngleAxis type="number" />
        <PolarRadiusAxis type="category" stroke="black" />
        {children}
      </RadialBarChart>
    ));

    it('should select polar items', () => {
      const { spy } = renderTestCase(state => selectPolarItemsSettings(state, 'angleAxis', 0));
      expectLastCalledWith(spy, [
        {
          id: expect.stringMatching('radialBar-'),
          angleAxisId: 0,
          barSize: undefined,
          data: undefined,
          dataKey: 'rings',
          hide: false,
          radiusAxisId: 0,
          stackId: undefined,
          type: 'radialBar',
          maxBarSize: undefined,
          minAngle: 0,
          minPointSize: 0,
        },
      ]);
    });

    it('should select angle axis settings', () => {
      const { spy } = renderTestCase(state => selectAngleAxis(state, 0));
      expectLastCalledWith(spy, {
        allowDataOverflow: false,
        allowDecimals: false,
        allowDuplicatedCategory: false,
        dataKey: undefined,
        domain: undefined,
        id: 0,
        includeHidden: false,
        name: undefined,
        reversed: false,
        niceTicks: 'auto',
        scale: 'auto',
        tick: true,
        tickCount: undefined,
        ticks: undefined,
        type: 'number',
        unit: undefined,
      });
    });

    it('should select angle axis realScaleType', () => {
      const { spy } = renderTestCase(state => selectRealScaleType(state, 'angleAxis', 0));
      expectLastCalledWith(spy, 'linear');
    });

    it('should select angle axis scale', () => {
      const { spy } = renderTestCase(state => selectPolarAxisScale(state, 'angleAxis', 0));
      expectLastCalledWithScale(spy, {
        domain: [0, 9],
        range: [0, 360],
      });
    });

    it('should select radius axis settings', () => {
      const { spy } = renderTestCase(state => selectRadiusAxis(state, 0));
      expectLastCalledWith(spy, {
        allowDataOverflow: false,
        allowDecimals: false,
        allowDuplicatedCategory: true,
        dataKey: undefined,
        domain: undefined,
        id: 0,
        includeHidden: false,
        name: undefined,
        reversed: false,
        niceTicks: 'auto',
        scale: 'auto',
        tick: true,
        tickCount: 5,
        ticks: undefined,
        type: 'category',
        unit: undefined,
      });
    });

    it('should select radius axis realScaleType', () => {
      const { spy } = renderTestCase(state => selectRealScaleType(state, 'radiusAxis', 0));
      expectLastCalledWith(spy, 'band');
    });

    it('should select radius axis scale', () => {
      const { spy } = renderTestCase(state => selectPolarAxisScale(state, 'radiusAxis', 0));
      expectLastCalledWithScale(spy, {
        domain: [0, 1, 2, 3],
        range: [0, 196],
        bandwidth: 49,
      });
    });

    it('should select radius axis ticks for axis', () => {
      const { spy } = renderTestCase(state => selectPolarAxisTicks(state, 'radiusAxis', 0, false));
      expectLastCalledWith(spy, [
        { coordinate: 24.5, index: 0, offset: 24.5, value: 0 },
        { coordinate: 73.5, index: 1, offset: 24.5, value: 1 },
        { coordinate: 122.5, index: 2, offset: 24.5, value: 2 },
        { coordinate: 171.5, index: 3, offset: 24.5, value: 3 },
      ]);
    });

    it('should select radius axis ticks for graphical item', () => {
      const { spy } = renderTestCase(state => selectPolarGraphicalItemAxisTicks(state, 'radiusAxis', 0, false));
      expectLastCalledWith(spy, [
        { coordinate: 0, value: 0, index: 0, offset: 0 },
        { coordinate: 49, value: 1, index: 1, offset: 0 },
        { coordinate: 98, value: 2, index: 2, offset: 0 },
        { coordinate: 147, value: 3, index: 3, offset: 0 },
      ]);
    });

    it('should select radial bar sectors', () => {
      const { spy } = renderTestCase(state => selectRadialBarSectors(state, 0, 0, radialBarSettings, undefined));
      expectLastCalledWith(spy, [
        {
          name: 'Elves',
          // @ts-expect-error extra properties not expected in the type
          rings: 3,
          fill: 'green',
          stroke: 'green',
          background: {
            cx: 250,
            cy: 250,
            innerRadius: 4.9,
            outerRadius: 43.9,
            startAngle: 0,
            endAngle: 360,
          },
          payload: { name: 'Elves', rings: 3, fill: 'green', stroke: 'green' },
          value: 3,
          cx: 250,
          cy: 250,
          innerRadius: 4.9,
          outerRadius: 43.9,
          startAngle: 0,
          endAngle: 120,
        },
        {
          name: 'Dwarves',
          // @ts-expect-error extra properties not expected in the type
          rings: 7,
          fill: 'blue',
          stroke: 'blue',
          background: {
            cx: 250,
            cy: 250,
            innerRadius: 53.9,
            outerRadius: 92.9,
            startAngle: 0,
            endAngle: 360,
          },
          payload: { name: 'Dwarves', rings: 7, fill: 'blue', stroke: 'blue' },
          value: 7,
          cx: 250,
          cy: 250,
          innerRadius: 53.9,
          outerRadius: 92.9,
          startAngle: 0,
          endAngle: 280,
        },
        {
          name: 'Humans',
          // @ts-expect-error extra properties not expected in the type
          rings: 9,
          fill: 'red',
          stroke: 'red',
          background: {
            cx: 250,
            cy: 250,
            innerRadius: 102.9,
            outerRadius: 141.9,
            startAngle: 0,
            endAngle: 360,
          },
          payload: { name: 'Humans', rings: 9, fill: 'red', stroke: 'red' },
          value: 9,
          cx: 250,
          cy: 250,
          innerRadius: 102.9,
          outerRadius: 141.9,
          startAngle: 0,
          endAngle: 360,
        },
        {
          name: 'Sauron',
          // @ts-expect-error extra properties not expected in the type
          rings: 1,
          fill: 'black',
          stroke: 'black',
          background: {
            cx: 250,
            cy: 250,
            innerRadius: 151.9,
            outerRadius: 190.9,
            startAngle: 0,
            endAngle: 360,
          },
          payload: { name: 'Sauron', rings: 1, fill: 'black', stroke: 'black' },
          value: 1,
          cx: 250,
          cy: 250,
          innerRadius: 151.9,
          outerRadius: 190.9,
          startAngle: 0,
          endAngle: 40,
        },
      ]);
    });

    it('should render sectors', () => {
      const { container } = renderTestCase();
      expectRadialBars(container, [
        {
          d: 'M 293.9,250 A 43.9,43.9,0, 0,0, 228.05,211.9815 L 247.55,245.7565 A 4.9,4.9,0, 0,1, 254.9,250 Z',
        },
        {
          d: 'M 342.9,250 A 92.9,92.9,0, 1,0, 266.1319,341.4886 L 259.3596,303.0811 A 53.9,53.9,0, 1,1, 303.9,250 Z',
        },
        {
          d: 'M 391.9,250 A 141.9,141.9,0, 1,0, 391.9,250.0025 L 352.9,250.0018 A 102.9,102.9,0, 1,1, 352.9,250 Z',
        },
        {
          d: 'M 440.9,250 A 190.9,190.9,0, 0,0, 396.2379,127.2918 L 366.3622,152.3606 A 151.9,151.9,0, 0,1, 401.9,250 Z',
        },
      ]);
    });
  });

  test("Don't render any sector when data is empty", () => {
    const { container } = render(
      <RadialBarChart width={500} height={500} data={[]}>
        <RadialBar dataKey="uv" />
      </RadialBarChart>,
    );

    expectRadialBars(container, []);
  });

  test('Should render RadialBar in a custom component', () => {
    const CustomRadialBar = (props: RadialBarProps) => {
      return <RadialBar {...props} />;
    };

    const { container } = render(
      <RadialBarChart width={500} height={500} data={[]}>
        <CustomRadialBar dataKey="uv" />
      </RadialBarChart>,
    );

    expectRadialBars(container, []);
  });

  test('calls mouse handler events', async () => {
    const user = userEventSetup();
    const onMouseEnter: Mock<(data: RadialBarDataItem, index: number, e: React.MouseEvent) => void> = vi.fn();
    const onMouseLeave: Mock<(data: RadialBarDataItem, index: number, e: React.MouseEvent) => void> = vi.fn();
    const onClick: Mock<(data: RadialBarDataItem, index: number, e: React.MouseEvent) => void> = vi.fn();

    const { container } = render(
      <RadialBarChart width={500} height={500} data={PageData} throttledEvents={[]}>
        <RadialBar
          isAnimationActive={false}
          cx={250}
          cy={250}
          dataKey="amt"
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          onClick={onClick}
        />
      </RadialBarChart>,
    );

    const sector = container.querySelectorAll('.recharts-sector')[0];

    await user.hover(sector);
    expect(onMouseEnter).toHaveBeenCalledTimes(1);
    expectLastCalledWith(
      onMouseEnter,
      {
        name: 'Page A',
        // @ts-expect-error Recharts spreads the data item in the main object
        uv: 400,
        pv: 2400,
        amt: 2400,
        background: {
          cx: 250,
          cy: 250,
          innerRadius: 3.266666666666666,
          outerRadius: 29.266666666666666,
          startAngle: 0,
          endAngle: 360,
        },
        payload: {
          name: 'Page A',
          uv: 400,
          pv: 2400,
          amt: 2400,
        },
        value: 2400,
        cx: 250,
        cy: 250,
        innerRadius: 3.266666666666666,
        outerRadius: 29.266666666666666,
        startAngle: 0,
        endAngle: 360,
      },
      0,
      expect.any(Object),
    );

    await user.unhover(sector);
    expect(onMouseLeave).toHaveBeenCalledTimes(1);
    expectLastCalledWith(
      onMouseLeave,
      {
        name: 'Page A',
        // @ts-expect-error Recharts spreads the data item in the main object
        uv: 400,
        pv: 2400,
        amt: 2400,
        background: {
          cx: 250,
          cy: 250,
          innerRadius: 3.266666666666666,
          outerRadius: 29.266666666666666,
          startAngle: 0,
          endAngle: 360,
        },
        payload: {
          name: 'Page A',
          uv: 400,
          pv: 2400,
          amt: 2400,
        },
        value: 2400,
        cx: 250,
        cy: 250,
        innerRadius: 3.266666666666666,
        outerRadius: 29.266666666666666,
        startAngle: 0,
        endAngle: 360,
      },
      0,
      expect.any(Object),
    );

    await user.click(sector);
    expect(onClick).toHaveBeenCalledTimes(1);
    expectLastCalledWith(
      onClick,
      {
        name: 'Page A',
        // @ts-expect-error Recharts spreads the data item in the main object
        uv: 400,
        pv: 2400,
        amt: 2400,
        background: {
          cx: 250,
          cy: 250,
          innerRadius: 3.266666666666666,
          outerRadius: 29.266666666666666,
          startAngle: 0,
          endAngle: 360,
        },
        payload: {
          name: 'Page A',
          uv: 400,
          pv: 2400,
          amt: 2400,
        },
        value: 2400,
        cx: 250,
        cy: 250,
        innerRadius: 3.266666666666666,
        outerRadius: 29.266666666666666,
        startAngle: 0,
        endAngle: 360,
      },
      0,
      expect.any(Object),
    );
  });

  test('calls touch handler events', async () => {
    const onTouchMove = vi.fn();
    const onTouchEnd = vi.fn();

    const { container } = render(
      <RadialBarChart width={500} height={500} data={PageData} throttledEvents={[]}>
        <RadialBar
          isAnimationActive={false}
          cx={250}
          cy={250}
          dataKey="amt"
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        />
      </RadialBarChart>,
    );

    const sector = container.querySelectorAll('.recharts-sector')[0];

    fireEvent.touchMove(sector, { touches: [{ clientX: 200, clientY: 200 }] });
    expect(onTouchMove).toHaveBeenCalledTimes(1);
    expectLastCalledWith(
      onTouchMove,
      {
        name: 'Page A',
        uv: 400,
        pv: 2400,
        amt: 2400,
        background: {
          cx: 250,
          cy: 250,
          innerRadius: 3.266666666666666,
          outerRadius: 29.266666666666666,
          startAngle: 0,
          endAngle: 360,
        },
        payload: {
          name: 'Page A',
          uv: 400,
          pv: 2400,
          amt: 2400,
        },
        value: 2400,
        cx: 250,
        cy: 250,
        innerRadius: 3.266666666666666,
        outerRadius: 29.266666666666666,
        startAngle: 0,
        endAngle: 360,
      },
      0,
      expect.any(Object),
    );
  });

  describe('with a null value', () => {
    type Datum = { name: string; value: number | null };
    const dataWithNull: Array<Datum> = [
      { name: 'A', value: 50 },
      { name: 'Missing', value: null },
      { name: 'B', value: 25 },
    ];

    const nullValueSettings: RadialBarSettings = {
      id: 'radial-bar-value',
      dataKey: 'value',
      minPointSize: 0,
      stackId: undefined,
      maxBarSize: undefined,
      minAngle: 0,
      barSize: undefined,
      type: 'radialBar',
      angleAxisId: 0,
      radiusAxisId: 0,
      data: undefined,
      hide: false,
    };

    const createTestCase = (minPointSize: number) =>
      createSelectorTestCase(({ children }) => (
        <RadialBarChart width={400} height={400} data={dataWithNull} innerRadius={20} outerRadius={180}>
          <PolarAngleAxis type="number" domain={[0, 100]} />
          <RadialBar isAnimationActive={false} dataKey="value" minPointSize={minPointSize} />
          {children}
        </RadialBarChart>
      ));

    it.each([0, 5])('should select an empty sector for a null value with minPointSize %s', minPointSize => {
      const settings: RadialBarSettings = { ...nullValueSettings, minPointSize };
      const { spy } = createTestCase(minPointSize)(state => selectRadialBarSectors(state, 0, 0, settings, undefined));
      const sectors = spy.mock.lastCall?.[0];
      assertNotNull(sectors);
      expect(sectors.map(({ startAngle, endAngle }) => ({ startAngle, endAngle }))).toEqual([
        { startAngle: 0, endAngle: 180 },
        { startAngle: 0, endAngle: 0 },
        { startAngle: 0, endAngle: 90 },
      ]);
    });

    it('should not render a sector for a null value', () => {
      const { container } = createTestCase(0)();
      expect(getRadialBarPaths(container)).toHaveLength(2);
    });
  });

  describe('cornerRadius', () => {
    const renderPaths = (cornerRadius: string | number) => {
      const { container } = render(
        <RadialBarChart width={400} height={400} data={PageData} innerRadius={20} outerRadius={180}>
          <RadialBar isAnimationActive={false} dataKey="uv" cornerRadius={cornerRadius} background />
        </RadialBarChart>,
      );
      return Array.from(
        container.querySelectorAll('path.recharts-radial-bar-sector, path.recharts-radial-bar-background-sector'),
        path => path.getAttribute('d'),
      );
    };

    it('reads a decimal string the same as the number', () => {
      const paths = renderPaths('7.5');
      expect(paths).toHaveLength(PageData.length * 2);
      expect(paths).toEqual(renderPaths(7.5));
      expect(paths).not.toEqual(renderPaths(7));
    });
  });

  describe('state integration', () => {
    it('should report its settings to Redux state, and remove it when removed from DOM', () => {
      const polarItemsSpy = vi.fn();
      const Comp = (): null => {
        polarItemsSpy(useAppSelector(state => selectPolarItemsSettings(state, 'angleAxis', 0)));
        return null;
      };
      const { rerender } = render(
        <RadialBarChart width={100} height={100} data={PageData}>
          <RadialBar dataKey="value" />
          <Comp />
        </RadialBarChart>,
      );

      const expectedPolarItemsSettings: RadialBarSettings = {
        id: expect.stringMatching('radialBar-'),
        barSize: undefined,
        stackId: undefined,
        type: 'radialBar',
        angleAxisId: 0,
        data: undefined,
        dataKey: 'value',
        hide: false,
        radiusAxisId: 0,
        minAngle: 0,
        minPointSize: 0,
        maxBarSize: undefined,
      };
      expect(polarItemsSpy).toHaveBeenLastCalledWith([expectedPolarItemsSettings]);
      expect(polarItemsSpy).toHaveBeenCalledTimes(2);

      rerender(
        <RadialBarChart width={100} height={100} data={PageData}>
          <Comp />
        </RadialBarChart>,
      );

      expect(polarItemsSpy).toHaveBeenLastCalledWith([]);
      expect(polarItemsSpy).toHaveBeenCalledTimes(4);
    });

    it('should keep the same legend payload when the chart rerenders with the same props', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <RadialBarChart width={100} height={100} data={PageData}>
          <RadialBar dataKey="uv" />
          {children}
        </RadialBarChart>
      ));
      const { spy, rerenderSameComponent } = renderTestCase(selectLegendPayload);
      const payloadBefore = spy.mock.lastCall?.[0];
      assertNotNull(payloadBefore);
      expect(payloadBefore).toHaveLength(PageData.length);

      rerenderSameComponent();

      expect(spy.mock.lastCall?.[0]).toBe(payloadBefore);
    });

    it('should not render any sectors when rendered outside of a chart', () => {
      const { container } = render(
        <svg>
          <RadialBar dataKey="uv" />
        </svg>,
      );
      expect(container.querySelectorAll('.recharts-radial-bar-sector')).toHaveLength(0);
    });
  });
});

describe('RadialBar background zIndex', () => {
  const dataWithBackground = [
    { name: 'A', uv: 400, pv: 2400, fill: '#8884d8' },
    { name: 'B', uv: 300, pv: 4567, fill: '#83a6ed' },
  ];

  it('should render background with default zIndex when background prop is true', () => {
    const { container } = rechartsTestRender(
      <RadialBarChart width={500} height={500} data={dataWithBackground}>
        <RadialBar background isAnimationActive={false} dataKey="pv" />
      </RadialBarChart>,
    );

    const backgroundSectors = container.querySelectorAll('.recharts-radial-bar-background-sector');
    expect(backgroundSectors).toHaveLength(dataWithBackground.length);
    const radialBarSectors = container.querySelectorAll('.recharts-radial-bar-sector');
    assertZIndexLayerOrder({ front: radialBarSectors[0], back: backgroundSectors[0] });
  });

  it('should render background with default zIndex when background prop is an object without zIndex', () => {
    const { container } = rechartsTestRender(
      <RadialBarChart width={500} height={500} data={dataWithBackground}>
        <RadialBar background={{ fill: '#eee' }} isAnimationActive={false} dataKey="pv" />
      </RadialBarChart>,
    );

    const backgroundSectors = container.querySelectorAll('.recharts-radial-bar-background-sector');
    expect(backgroundSectors).toHaveLength(dataWithBackground.length);
    const radialBarSectors = container.querySelectorAll('.recharts-radial-bar-sector');
    assertZIndexLayerOrder({ front: radialBarSectors[0], back: backgroundSectors[0] });
  });

  it('should render background with custom zIndex when background prop includes zIndex', () => {
    const customZIndex = DefaultZIndexes.bar + 1;
    const { container } = rechartsTestRender(
      <RadialBarChart width={500} height={500} data={dataWithBackground}>
        <RadialBar background={{ fill: '#eee', zIndex: customZIndex }} isAnimationActive={false} dataKey="pv" />
      </RadialBarChart>,
    );
    act(() => vi.runOnlyPendingTimers());

    const backgroundSectors = container.querySelectorAll('.recharts-radial-bar-background-sector');
    expect(backgroundSectors).toHaveLength(dataWithBackground.length);
    const radialBarSectors = container.querySelectorAll('.recharts-radial-bar-sector');
    assertZIndexLayerOrder({ back: radialBarSectors[0], front: backgroundSectors[0] });
  });

  it('should handle background with zIndex as 0', () => {
    const { container } = rechartsTestRender(
      <RadialBarChart width={500} height={500} data={dataWithBackground}>
        <RadialBar background={{ fill: '#eee', zIndex: 0 }} isAnimationActive={false} dataKey="pv" />
      </RadialBarChart>,
    );

    const backgroundSectors = container.querySelectorAll('.recharts-radial-bar-background-sector');
    expect(backgroundSectors).toHaveLength(dataWithBackground.length);
    const radialBarSectors = container.querySelectorAll('.recharts-radial-bar-sector');
    assertZIndexLayerOrder({ front: radialBarSectors[0], back: backgroundSectors[0] });
  });

  it('should handle negative zIndex values in background prop', () => {
    const { container } = rechartsTestRender(
      <RadialBarChart width={500} height={500} data={dataWithBackground}>
        <RadialBar background={{ fill: '#eee', zIndex: -150 }} isAnimationActive={false} dataKey="pv" />
      </RadialBarChart>,
    );
    act(() => vi.runOnlyPendingTimers());

    const backgroundSectors = container.querySelectorAll('.recharts-radial-bar-background-sector');
    expect(backgroundSectors).toHaveLength(dataWithBackground.length);
    const radialBarSectors = container.querySelectorAll('.recharts-radial-bar-sector');
    assertZIndexLayerOrder({ front: radialBarSectors[0], back: backgroundSectors[0] });
  });

  it('should ignore non-number zIndex values and use default', () => {
    const { container } = rechartsTestRender(
      <RadialBarChart width={500} height={500} data={dataWithBackground}>
        {/* @ts-expect-error testing runtime behavior with invalid zIndex */}
        <RadialBar background={{ fill: '#eee', zIndex: '1200' }} isAnimationActive={false} dataKey="pv" />
      </RadialBarChart>,
    );
    act(() => vi.runOnlyPendingTimers());

    const backgroundSectors = container.querySelectorAll('.recharts-radial-bar-background-sector');
    expect(backgroundSectors).toHaveLength(dataWithBackground.length);
    const radialBarSectors = container.querySelectorAll('.recharts-radial-bar-sector');
    assertZIndexLayerOrder({ front: radialBarSectors[0], back: backgroundSectors[0] });
  });

  it('should handle background prop when it is undefined', () => {
    const { container } = rechartsTestRender(
      <RadialBarChart width={500} height={500} data={dataWithBackground}>
        <RadialBar background={undefined} isAnimationActive={false} dataKey="pv" />
      </RadialBarChart>,
    );

    const backgroundSectors = container.querySelectorAll('.recharts-radial-bar-background-sector');
    expect(backgroundSectors).toHaveLength(0);
  });

  it('should handle background prop when it is false', () => {
    const { container } = rechartsTestRender(
      <RadialBarChart width={500} height={500} data={dataWithBackground}>
        <RadialBar background={false} isAnimationActive={false} dataKey="pv" />
      </RadialBarChart>,
    );

    const backgroundSectors = container.querySelectorAll('.recharts-radial-bar-background-sector');
    expect(backgroundSectors).toHaveLength(0);
  });

  it.each([null, false, undefined] as const)('should not render any background when background=%s', background => {
    const { container } = rechartsTestRender(
      <RadialBarChart width={500} height={500} data={dataWithBackground}>
        {/* @ts-expect-error testing runtime behavior */}
        <RadialBar background={background} isAnimationActive={false} dataKey="pv" />
      </RadialBarChart>,
    );

    const backgroundSectors = container.querySelectorAll('.recharts-radial-bar-background-sector');
    expect(backgroundSectors).toHaveLength(0);
  });

  it('should render backgrounds with non-object values - typescript says it will not but it does!', () => {
    const { container } = rechartsTestRender(
      <RadialBarChart width={500} height={500} data={dataWithBackground}>
        {/* @ts-expect-error testing runtime behavior */}
        <RadialBar background="invalid" isAnimationActive={false} dataKey="pv" />
      </RadialBarChart>,
    );

    const backgroundSectors = container.querySelectorAll('.recharts-radial-bar-background-sector');
    expect(backgroundSectors).toHaveLength(dataWithBackground.length);
  });
});

describe('RadialBar custom background', () => {
  const data = [
    { name: 'A', pv: 2400 },
    { name: 'B', pv: 4567 },
  ];

  it('should render a custom background element instead of the default sector', () => {
    const CustomBackground = () => <path className="custom-background" />;
    const { container } = rechartsTestRender(
      <RadialBarChart width={500} height={500} data={data}>
        <RadialBar background={<CustomBackground />} isAnimationActive={false} dataKey="pv" />
      </RadialBarChart>,
    );

    expect(container.querySelectorAll('.custom-background')).toHaveLength(data.length);
    expect(container.querySelectorAll('.recharts-radial-bar-background-sector')).toHaveLength(0);
  });

  it('should call a custom background function with the background geometry of each bar', () => {
    const background = vi.fn((_props: unknown) => <path className="custom-background" />);
    const { container } = rechartsTestRender(
      <RadialBarChart width={500} height={500} data={data} startAngle={90} endAngle={-270}>
        <RadialBar background={background} isAnimationActive={false} dataKey="pv" />
      </RadialBarChart>,
    );

    expect(container.querySelectorAll('.custom-background')).toHaveLength(data.length);
    expect(container.querySelectorAll('.recharts-radial-bar-background-sector')).toHaveLength(0);
    expect(background).toHaveBeenCalledWith(
      expect.objectContaining({ startAngle: 90, endAngle: -270, index: 1, payload: data[1] }),
      1,
    );
  });
});
