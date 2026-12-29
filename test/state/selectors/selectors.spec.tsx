import React from 'react';
import { beforeEach, describe, expect, it, test, vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import { Store } from '@reduxjs/toolkit';
import {
  selectActiveCoordinate,
  selectActiveIndex,
  selectIsTooltipActive,
  selectTooltipPayload,
  selectTooltipPayloadConfigurations,
} from '../../../src/state/selectors/selectors';
import { AppDispatch, createRechartsStore, RechartsRootState } from '../../../src/state/store';
import { RechartsStoreProvider } from '../../../src/state/RechartsStoreProvider';
import {
  RelativePointer,
  Coordinate,
  PolarCoordinate,
  TooltipEventType,
  isPolarCoordinate,
} from '../../../src/util/types';
import { useAppDispatch, useAppSelector, useAppStateReader } from '../../../src/state/hooks';
import {
  addTooltipEntrySettings,
  mouseLeaveChart,
  mouseLeaveItem,
  setActiveClickItemIndex,
  setActiveMouseOverItemIndex,
  setMouseClickAxisPointer,
  setMouseOverAxisPointer,
  TooltipIndex,
  TooltipPayload,
  TooltipPayloadConfiguration,
  TooltipPayloadEntry,
} from '../../../src/state/tooltipSlice';
import { ChartDataState, initialChartDataState, setChartData } from '../../../src/state/chartDataSlice';
import { TooltipTrigger } from '../../../src/chart/types';
import { produceState } from '../../helper/produceState';
import { arrayTooltipSearcher } from '../../../src/state/optionsSlice';
import {
  Area,
  Bar,
  BarChart,
  ComposedChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  Scatter,
  Tooltip,
  useZoom,
  XAxis,
  YAxis,
} from '../../../src';
import { polarToCartesian } from '../../../src/util/PolarUtils';
import { selectPolarViewBox } from '../../../src/state/selectors/polarAxisSelectors';
import { PageData } from '../../_data';
import { pageData } from '../../../storybook/stories/data';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import {
  shouldReturnFromInitialState,
  shouldReturnUndefinedOutOfContext,
  useAppSelectorWithStableTest,
} from '../../helper/selectorTestHelpers';
import { selectActivePropsFromChartPointer } from '../../../src/state/selectors/selectActivePropsFromChartPointer';
import {
  selectActiveTooltipIndex,
  selectResolvedAxisInteractionState,
  selectTooltipAxisTicks,
} from '../../../src/state/selectors/tooltipSelectors';
import { selectChartDataState } from '../../../src/state/selectors/dataSelectors';
import { KeyboardGestureConfig, useKeyboardGesture } from '../../../src/chart/zoom/keyboardGesture';
import { zoomBindingsX } from '../../../src/chart/zoom/zoomBindingPresets';
import { useTooltipEventType } from '../../../src/state/selectors/selectTooltipEventType';
import { selectTooltipState } from '../../../src/state/selectors/selectTooltipState';
import { combineTooltipPayload } from '../../../src/state/selectors/combiners/combineTooltipPayload';
import { expectLastCalledWith } from '../../helper/expectLastCalledWith';
import { rechartsTestRender } from '../../helper/createSelectorTestCase';
import { noop } from '../../../src/util/DataUtils';

const exampleTooltipPayloadConfiguration1: TooltipPayloadConfiguration = {
  settings: {
    fill: 'fill',
    name: 'name is ignored in Scatter in recharts 2.x',
    color: 'color',
    dataKey: 'dataKey1',
    nameKey: 'nameKey1',
    graphicalItemId: 'graphicalItemId1',
  },
  dataDefinedOnItem: [
    [
      {
        name: 'stature',
        unit: 'cm',
        value: 100,
        payload: {
          x: 100,
          y: 200,
          z: 200,
        },
        dataKey: 'x',
      },
      {
        name: 'weight',
        unit: 'kg',
        value: 200,
        payload: {
          x: 100,
          y: 200,
          z: 200,
        },
        dataKey: 'y',
      },
    ],
  ],
  getPosition: noop,
};

const exampleTooltipPayloadConfiguration2: TooltipPayloadConfiguration = {
  settings: {
    fill: 'fill 2',
    name: 'name 2',
    color: 'color 2',
    dataKey: 'dataKey2',
    nameKey: 'nameKey2',
    graphicalItemId: 'graphicalItemId2',
  },
  dataDefinedOnItem: [
    [
      {
        name: 'height',
        unit: 'cm',
        value: 100,
        payload: {
          x: 100,
          y: 200,
          z: 200,
        },
        dataKey: 'x',
      },
      {
        name: 'width',
        unit: 'm',
        value: 4,
        payload: {
          x: 10,
          y: 20,
          z: 20,
        },
        dataKey: 'y',
      },
    ],
  ],
  getPosition: noop,
};

type TestCaseTooltipCombination = { tooltipEventType: TooltipEventType; trigger: TooltipTrigger };
const allTooltipCombinations: ReadonlyArray<TestCaseTooltipCombination> = [
  { tooltipEventType: 'axis', trigger: 'hover' },
  { tooltipEventType: 'axis', trigger: 'click' },
  { tooltipEventType: 'item', trigger: 'hover' },
  { tooltipEventType: 'item', trigger: 'click' },
];
const allTooltipEventTypes: ReadonlyArray<TooltipEventType> = ['axis', 'item'];

const preloadedState: Partial<RechartsRootState> = {
  options: {
    tooltipPayloadSearcher: arrayTooltipSearcher,
    chartName: '',
    eventEmitter: undefined,
    defaultTooltipEventType: 'axis',
  },
};

const activeCoordinate: Coordinate = {
  x: 100,
  y: 200,
};

/**
 * Renders a cartesian chart and returns its store so axis-pointer actions can be dispatched
 * and selectors read directly.
 */
function renderLineChartStore(): {
  dispatch: (action: Parameters<AppDispatch>[0]) => void;
  readState: () => RechartsRootState;
} {
  let capturedDispatch: AppDispatch | undefined, capturedReadState: (() => RechartsRootState | undefined) | undefined;
  const Probe = (): null => {
    capturedDispatch = useAppDispatch();
    capturedReadState = useAppStateReader();
    return null;
  };
  render(
    <LineChart width={100} height={100} data={PageData}>
      <XAxis dataKey="name" />
      <Line dataKey="uv" isAnimationActive={false} />
      <Probe />
    </LineChart>,
  );
  return {
    dispatch: action => {
      const dispatch = capturedDispatch;
      if (dispatch == null) {
        throw new Error('Chart store was not captured');
      }
      act(() => {
        dispatch(action);
      });
    },
    readState: () => {
      const readState = capturedReadState;
      if (readState == null) {
        throw new Error('Chart store was not captured');
      }
      const state = readState();
      if (state == null) {
        throw new Error('Chart store was not captured');
      }
      return state;
    },
  };
}

function pointerOnTick(state: RechartsRootState, index: number): RelativePointer {
  const tick = selectTooltipAxisTicks(state)?.find(item => item.index === index);
  if (tick == null) {
    throw new Error(`No tooltip tick at index ${index}`);
  }
  return { relativeX: tick.coordinate, relativeY: 30 };
}

describe('useTooltipEventType', () => {
  type TooltipEventTypeTestScenario = {
    testName: string;
    shared: undefined | boolean;
    defaultTooltipEventType: TooltipEventType;
    validateTooltipEventTypes: ReadonlyArray<TooltipEventType>;
    expected: TooltipEventType;
  };

  const testCases: ReadonlyArray<TooltipEventTypeTestScenario> = [
    {
      testName: 'default case',
      shared: undefined,
      defaultTooltipEventType: 'item',
      validateTooltipEventTypes: [],
      expected: 'item',
    },
    {
      testName: 'shared and axis type is allowed',
      shared: true,
      defaultTooltipEventType: 'item',
      validateTooltipEventTypes: ['axis', 'item'],
      expected: 'axis',
    },
    {
      testName: 'shared but axis type is not allowed',
      shared: true,
      defaultTooltipEventType: 'item',
      validateTooltipEventTypes: ['item'],
      expected: 'item',
    },
    {
      testName: 'not shared and item type is allowed',
      shared: false,
      defaultTooltipEventType: 'axis',
      validateTooltipEventTypes: ['axis', 'item'],
      expected: 'item',
    },
    {
      testName: 'not shared but item type is not allowed',
      shared: false,
      defaultTooltipEventType: 'axis',
      validateTooltipEventTypes: ['axis'],
      expected: 'axis',
    },
  ];

  it('should return undefined when outside of Redux context', () => {
    expect.assertions(1);
    const Comp = (): null => {
      const eventType = useTooltipEventType(undefined);
      expect(eventType).toBe(undefined);
      return null;
    };
    render(<Comp />);
  });

  test.each(testCases)(
    '$testName should return $expected',
    ({ shared, defaultTooltipEventType, validateTooltipEventTypes, expected }) => {
      expect.assertions(1);
      const Comp = (): null => {
        const eventType = useTooltipEventType(shared);
        expect(eventType).toBe(expected);
        return null;
      };
      const myPreloadedState: Partial<RechartsRootState> = {
        options: {
          defaultTooltipEventType,
          validateTooltipEventTypes,
          tooltipPayloadSearcher: arrayTooltipSearcher,
          chartName: '',
          eventEmitter: undefined,
        },
      };
      render(
        <RechartsStoreProvider preloadedState={myPreloadedState}>
          <Comp />
        </RechartsStoreProvider>,
      );
    },
  );
});

describe('selectTooltipPayload', () => {
  it.each(allTooltipCombinations)(
    'should return undefined when outside of Redux context for $tooltipEventType $trigger',
    ({ tooltipEventType, trigger }) => {
      expect.assertions(1);
      const Comp = (): null => {
        const payload = useAppSelectorWithStableTest(state =>
          selectTooltipPayload(state, tooltipEventType, trigger, undefined),
        );
        expect(payload).toBe(undefined);
        return null;
      };
      render(<Comp />);
    },
  );

  it.each(allTooltipCombinations)(
    'initial state should return undefined for $tooltipEventType $trigger',
    ({ tooltipEventType, trigger }) => {
      const store = createRechartsStore();
      expect(selectTooltipPayload(store.getState(), tooltipEventType, trigger, undefined)).toEqual(undefined);
    },
  );

  it('should return settings and data for axis tooltip when an active index is set', () => {
    const store = createRechartsStore(preloadedState);
    const tooltipSettings1: TooltipPayloadConfiguration = {
      getPosition: noop,
      settings: { nameKey: 'y', graphicalItemId: 'graphicalItemId1' },
      dataDefinedOnItem: undefined,
    };
    const expectedEntry1: TooltipPayloadEntry = {
      payload: undefined,
      dataKey: undefined,
      name: undefined,
      nameKey: 'y',
      value: undefined,
      graphicalItemId: 'graphicalItemId1',
    };
    const tooltipSettings2: TooltipPayloadConfiguration = {
      getPosition: noop,
      settings: {
        stroke: 'red',
        fill: 'green',
        dataKey: 'x',
        nameKey: 'y',
        name: 'foo',
        unit: 'bar',
        graphicalItemId: 'graphicalItemId2',
      },
      dataDefinedOnItem: [
        { x: 8, y: 9 },
        { x: 10, y: 11 },
      ],
    };
    const expectedEntry2: TooltipPayloadEntry = {
      name: 11,
      dataKey: 'x',
      nameKey: 'y',
      stroke: 'red',
      fill: 'green',
      payload: { x: 10, y: 11 },
      value: 10,
      unit: 'bar',
      graphicalItemId: 'graphicalItemId2',
    };
    store.dispatch(addTooltipEntrySettings(tooltipSettings1));
    store.dispatch(addTooltipEntrySettings(tooltipSettings2));
    expect(selectTooltipPayload(store.getState(), 'axis', 'hover', undefined)).toEqual(undefined);
    expect(selectTooltipPayload(store.getState(), 'axis', 'hover', '1')).toEqual([expectedEntry1, expectedEntry2]);
  });

  it('should return settings and data if defaultIndex is provided', () => {
    const store = createRechartsStore(preloadedState);
    const tooltipSettings1: TooltipPayloadConfiguration = {
      getPosition: noop,
      settings: { nameKey: 'y', graphicalItemId: 'graphicalItemId1' },
      dataDefinedOnItem: undefined,
    };
    const expectedEntry1: TooltipPayloadEntry = {
      payload: undefined,
      dataKey: undefined,
      name: undefined,
      nameKey: 'y',
      value: undefined,
      graphicalItemId: 'graphicalItemId1',
    };
    const tooltipSettings2: TooltipPayloadConfiguration = {
      getPosition: noop,
      settings: {
        stroke: 'red',
        fill: 'green',
        dataKey: 'x',
        nameKey: 'y',
        name: 'foo',
        unit: 'bar',
        graphicalItemId: 'graphicalItemId2',
      },
      dataDefinedOnItem: [
        { x: 8, y: 9 },
        { x: 10, y: 11 },
      ],
    };
    const expectedEntry2: TooltipPayloadEntry = {
      name: 11,
      dataKey: 'x',
      nameKey: 'y',
      stroke: 'red',
      fill: 'green',
      payload: { x: 10, y: 11 },
      value: 10,
      unit: 'bar',
      graphicalItemId: 'graphicalItemId2',
    };
    store.dispatch(addTooltipEntrySettings(tooltipSettings1));
    store.dispatch(addTooltipEntrySettings(tooltipSettings2));
    expect(selectTooltipPayload(store.getState(), 'axis', 'hover', '1')).toEqual([expectedEntry1, expectedEntry2]);
  });

  it('should fill in chartData, if it is not defined on the item for item hover', () => {
    const store = createRechartsStore(preloadedState);
    const tooltipSettings: TooltipPayloadConfiguration = {
      getPosition: noop,
      settings: {
        stroke: 'red',
        fill: 'green',
        dataKey: 'y',
        nameKey: 'x',
        name: 'foo',
        unit: 'bar',
        graphicalItemId: 'graphicalItemId1',
      },
      dataDefinedOnItem: undefined,
    };
    store.dispatch(addTooltipEntrySettings(tooltipSettings));
    store.dispatch(
      setChartData([
        { x: 1, y: 2 },
        { x: 3, y: 4 },
      ]),
    );
    store.dispatch(
      setActiveMouseOverItemIndex({
        activeIndex: '0',
        activeDataKey: 'y',
        activeCoordinate,
        activeGraphicalItemId: tooltipSettings.settings.graphicalItemId,
      }),
    );

    const expectedEntry: TooltipPayloadEntry = {
      name: 1,
      dataKey: 'y',
      nameKey: 'x',
      stroke: 'red',
      fill: 'green',
      payload: { x: 1, y: 2 },
      value: 2,
      unit: 'bar',
      graphicalItemId: 'graphicalItemId1',
    };

    expect(selectTooltipPayload(store.getState(), 'item', 'hover', undefined)).toEqual([expectedEntry]);
  });

  it('should not slice data defined on the item by the Brush indexes for item hover', () => {
    const store = createRechartsStore(preloadedState);
    const tooltipSettings: TooltipPayloadConfiguration = {
      getPosition: noop,
      settings: {
        stroke: 'red',
        fill: 'green',
        dataKey: 'y',
        nameKey: 'x',
        name: 'foo',
        graphicalItemId: 'graphicalItemId3',
      },
      dataDefinedOnItem: [
        { x: 1, y: 2 },
        { x: 3, y: 4 },
      ],
    };
    store.dispatch(addTooltipEntrySettings(tooltipSettings));
    store.dispatch(
      setChartData([
        { x: 1, y: 2 },
        { x: 3, y: 4 },
      ]),
    );
    expect(selectTooltipPayload(store.getState(), 'item', 'hover', undefined)).toEqual(undefined);
    store.dispatch(
      setActiveMouseOverItemIndex({
        activeIndex: '0',
        activeDataKey: 'y',
        activeCoordinate,
        activeGraphicalItemId: tooltipSettings.settings.graphicalItemId,
      }),
    );
    // The item's own data is used as given, so index 0 is its first entry.
    const expectedEntry: TooltipPayloadEntry = {
      name: 1,
      dataKey: 'y',
      nameKey: 'x',
      stroke: 'red',
      fill: 'green',
      payload: { x: 1, y: 2 },
      value: 2,
      graphicalItemId: 'graphicalItemId3',
    };
    expect(selectTooltipPayload(store.getState(), 'item', 'hover', undefined)).toEqual([expectedEntry]);
  });

  it('should return array of payloads for Scatter because Scatter naturally does its own special thing', () => {
    const chartDataState: ChartDataState = initialChartDataState;
    const activeLabel: string | undefined = undefined;
    const actual: TooltipPayload | undefined = combineTooltipPayload(
      [exampleTooltipPayloadConfiguration1],
      '0',
      chartDataState,
      undefined,
      activeLabel,
      arrayTooltipSearcher,
      'item',
    );
    const expectedEntry1: TooltipPayloadEntry = {
      name: 'stature',
      color: 'color',
      fill: 'fill',
      unit: 'cm',
      value: 100,
      payload: {
        x: 100,
        y: 200,
        z: 200,
      },
      dataKey: 'x',
      nameKey: 'nameKey1',
      graphicalItemId: 'graphicalItemId1',
    };
    const expectedEntry2: TooltipPayloadEntry = {
      name: 'weight',
      color: 'color',
      fill: 'fill',
      unit: 'kg',
      value: 200,
      payload: {
        x: 100,
        y: 200,
        z: 200,
      },
      dataKey: 'y',
      nameKey: 'nameKey1',
      graphicalItemId: 'graphicalItemId1',
    };
    const expected: ReadonlyArray<TooltipPayloadEntry> = [expectedEntry1, expectedEntry2];
    expect(actual).toEqual(expected);
  });

  it('should use dataKey from tooltipAxis, if item dataKey is undefined', () => {
    const tooltipPayloadConfiguration: TooltipPayloadConfiguration = {
      settings: { nameKey: undefined, graphicalItemId: 'graphicalItemId1' },
      dataDefinedOnItem: [],
      getPosition: noop,
    };
    const chartDataState: ChartDataState = initialChartDataState;
    const activeLabel: string | undefined = undefined;
    const actual: TooltipPayload | undefined = combineTooltipPayload(
      [tooltipPayloadConfiguration],
      '0',
      chartDataState,
      'dataKeyOnAxis',
      activeLabel,
      arrayTooltipSearcher,
      'axis',
    );
    const expected: TooltipPayloadEntry = {
      dataKey: 'dataKeyOnAxis',
      payload: undefined,
      value: undefined,
      graphicalItemId: 'graphicalItemId1',
    };
    expect(actual).toEqual([expected]);
  });

  it('should use label-based search when tooltipEventType is axis and tooltipAxisDataKey is provided', () => {
    const chartDataState: ChartDataState = {
      ...initialChartDataState,
      chartData: [
        { name: 'Page A', pv: 100 },
        { name: 'Page B', pv: 200 },
        { name: 'Page A', pv: 300 },
      ],
    };
    const tooltipPayloadConfiguration: TooltipPayloadConfiguration = {
      settings: {
        dataKey: 'pv',
        nameKey: 'name',
        graphicalItemId: 'bar-1',
        name: undefined,
      },
      dataDefinedOnItem: undefined,
      getPosition: noop,
    };
    const activeLabel = 'Page A';
    const actual: TooltipPayload | undefined = combineTooltipPayload(
      [tooltipPayloadConfiguration],
      '0',
      chartDataState,
      'name',
      activeLabel,
      arrayTooltipSearcher,
      'axis',
    );
    // When label-based search returns the first matching entry
    expect(actual).toHaveLength(1);
    expect(actual?.[0].payload).toEqual({ name: 'Page A', pv: 100 });
    expect(actual?.[0].value).toBe(100);
  });

  it('should not fall back to the entry at activeIndex when no entry matches the label', () => {
    const chartDataState: ChartDataState = {
      ...initialChartDataState,
      chartData: [
        { name: 'Page A', pv: 100 },
        { name: 'Page B', pv: 200 },
        { name: 'Page A', pv: 300 },
      ],
    };
    const tooltipPayloadConfiguration: TooltipPayloadConfiguration = {
      settings: {
        dataKey: 'pv',
        nameKey: 'name',
        graphicalItemId: 'bar-1',
        name: undefined,
      },
      dataDefinedOnItem: undefined,
      getPosition: noop,
    };
    const actual: TooltipPayload | undefined = combineTooltipPayload(
      [tooltipPayloadConfiguration],
      '1',
      chartDataState,
      'name',
      'NonExistent',
      arrayTooltipSearcher,
      'axis',
    );
    const expected: TooltipPayloadEntry = {
      dataKey: 'pv',
      nameKey: 'name',
      graphicalItemId: 'bar-1',
      name: undefined,
      payload: undefined,
      value: undefined,
    };
    expect(actual).toEqual([expected]);
  });
});

describe('selectActiveIndex', () => {
  it('should return null for initial state', () => {
    const initialState = createRechartsStore().getState();
    const expected: TooltipIndex = null;
    expect(selectActiveIndex(initialState, 'axis', 'hover', undefined)).toBe(expected);
    expect(selectActiveIndex(initialState, 'axis', 'click', undefined)).toBe(expected);
    expect(selectActiveIndex(initialState, 'item', 'hover', undefined)).toBe(expected);
    expect(selectActiveIndex(initialState, 'item', 'click', undefined)).toBe(expected);
  });

  it('should return defaultIndex if it is defined', () => {
    const initialState = createRechartsStore().getState();
    const expected: TooltipIndex = '7';
    expect(selectActiveIndex(initialState, 'axis', 'hover', '7')).toBe(expected);
    expect(selectActiveIndex(initialState, 'axis', 'click', '7')).toBe(expected);
    expect(selectActiveIndex(initialState, 'item', 'hover', '7')).toBe(expected);
    expect(selectActiveIndex(initialState, 'item', 'click', '7')).toBe(expected);
  });

  it('should ignore defaultIndex if item hover index is set and active', () => {
    const state = produceState(draft => {
      draft.tooltip.itemInteraction.hover.active = true;
      draft.tooltip.itemInteraction.hover.index = '7';
    });
    expect(selectActiveIndex(state, 'axis', 'hover', '8')).toBe('8' satisfies TooltipIndex);
    expect(selectActiveIndex(state, 'axis', 'click', '8')).toBe('8' satisfies TooltipIndex);
    expect(selectActiveIndex(state, 'item', 'hover', '8')).toBe('7' satisfies TooltipIndex);
    expect(selectActiveIndex(state, 'item', 'click', '8')).toBe('8' satisfies TooltipIndex);
  });

  it('should return item hover index', () => {
    const state = produceState(draft => {
      draft.tooltip.itemInteraction.hover.active = true;
      draft.tooltip.itemInteraction.hover.index = '7';
    });
    const expected: TooltipIndex = '7';
    expect(selectActiveIndex(state, 'item', 'hover', '9')).toBe(expected);
  });
  it('should return item click index', () => {
    const state = produceState(draft => {
      draft.tooltip.itemInteraction.click.active = true;
      draft.tooltip.itemInteraction.click.index = '7';
    });
    const expected: TooltipIndex = '7';
    expect(selectActiveIndex(state, 'item', 'click', '11')).toBe(expected);
  });
  it('should return axis hover index resolved from the pointer', () => {
    const { dispatch, readState } = renderLineChartStore();
    dispatch(setMouseOverAxisPointer({ pointer: pointerOnTick(readState(), 1) }));
    const expected: TooltipIndex = '1';
    expect(selectActiveIndex(readState(), 'axis', 'hover', '13')).toBe(expected);
  });
  it('should return axis click index resolved from the pointer', () => {
    const { dispatch, readState } = renderLineChartStore();
    dispatch(setMouseClickAxisPointer({ pointer: pointerOnTick(readState(), 1) }));
    const expected: TooltipIndex = '1';
    expect(selectActiveIndex(readState(), 'axis', 'click', '17')).toBe(expected);
  });
});

describe('selectActiveCoordinate', () => {
  it('should return undefined for initial state', () => {
    const initialState = createRechartsStore().getState();
    const expected: Coordinate | PolarCoordinate | undefined = undefined;
    expect(selectActiveCoordinate(initialState, 'axis', 'hover', undefined)).toBe(expected);
    expect(selectActiveCoordinate(initialState, 'axis', 'click', undefined)).toBe(expected);
    expect(selectActiveCoordinate(initialState, 'item', 'hover', undefined)).toBe(expected);
    expect(selectActiveCoordinate(initialState, 'item', 'click', undefined)).toBe(expected);
  });

  it('should return coordinates when mouseOverAxisPointer is fired and keep them after mouseLeaveChart', () => {
    const { dispatch, readState } = renderLineChartStore();
    const pointer = pointerOnTick(readState(), 1);
    const expected: Coordinate = { x: pointer.relativeX, y: pointer.relativeY };
    expect(selectActiveCoordinate(createRechartsStore().getState(), 'axis', 'hover', undefined)).toBe(undefined);

    dispatch(setMouseOverAxisPointer({ pointer, activeCoordinate: expected }));
    expect(selectActiveCoordinate(readState(), 'axis', 'hover', undefined)).toEqual(expected);

    dispatch(mouseLeaveChart());
    expect(selectActiveCoordinate(readState(), 'axis', 'hover', undefined)).toEqual(expected);
    // the pointer stays in store so the tooltip can animate from it after the pointer leaves
    expect(readState().tooltip.axisInteraction.hover.pointer).toEqual(pointer);
  });

  it('should return coordinates when mouseClickAxisPointer is fired and keep them after mouseLeaveChart', () => {
    const { dispatch, readState } = renderLineChartStore();
    const pointer = pointerOnTick(readState(), 1);
    const expected: Coordinate = { x: pointer.relativeX, y: pointer.relativeY };
    expect(selectActiveCoordinate(createRechartsStore().getState(), 'axis', 'click', undefined)).toBe(undefined);

    dispatch(setMouseClickAxisPointer({ pointer, activeCoordinate: expected }));
    expect(selectActiveCoordinate(readState(), 'axis', 'click', undefined)).toEqual(expected);

    dispatch(mouseLeaveChart());
    expect(selectActiveCoordinate(readState(), 'axis', 'click', undefined)).toEqual(expected);
  });

  it('should return coordinates when mouseOverItemIndex is fired and keep them after mouseLeaveItem', () => {
    const store = createRechartsStore(preloadedState);

    const initialState = createRechartsStore().getState();
    const expected: Coordinate | PolarCoordinate | undefined = { x: 100, y: 150 };
    expect(selectActiveCoordinate(initialState, 'item', 'hover', undefined)).toBe(undefined);

    store.dispatch(
      setActiveMouseOverItemIndex({
        activeIndex: '1',
        activeCoordinate: expected,
        activeDataKey: undefined,
        activeGraphicalItemId: 'id-1',
      }),
    );

    expect(selectActiveCoordinate(store.getState(), 'item', 'hover', undefined)).toBe(expected);

    // neither of these reset the coordinates and the selector does NOT stop returning them
    store.dispatch(mouseLeaveItem());
    store.dispatch(mouseLeaveChart());

    expect(selectActiveCoordinate(store.getState(), 'item', 'hover', undefined)).toEqual({
      x: 100,
      y: 150,
    });
    // the selector stops returning the coordinates but they should still be present in store for the next animation
    expect(store.getState().tooltip.itemInteraction.hover.coordinate).toBe(expected);
  });

  it('should return coordinates when mouseClickItemIndex is fired and keep them after mouseLeaveItem', () => {
    const store = createRechartsStore(preloadedState);

    const initialState = createRechartsStore().getState();
    const expected: Coordinate | PolarCoordinate | undefined = {
      x: 100,
      y: 150,
    };
    expect(selectActiveCoordinate(initialState, 'item', 'click', undefined)).toBe(undefined);

    store.dispatch(
      setActiveClickItemIndex({
        activeIndex: '1',
        activeCoordinate: expected,
        activeDataKey: undefined,
        activeGraphicalItemId: 'id-1',
      }),
    );

    expect(selectActiveCoordinate(store.getState(), 'item', 'click', undefined)).toBe(expected);

    // neither of these should reset coordinate
    store.dispatch(mouseLeaveItem());
    store.dispatch(mouseLeaveChart());

    expect(selectActiveCoordinate(store.getState(), 'item', 'click', undefined)).toBe(expected);
  });
});

describe('selectTooltipPayloadConfigurations', () => {
  let exampleStore: Store<RechartsRootState>;

  beforeEach(() => {
    exampleStore = createRechartsStore();
    exampleStore.dispatch(addTooltipEntrySettings(exampleTooltipPayloadConfiguration1));
    exampleStore.dispatch(addTooltipEntrySettings(exampleTooltipPayloadConfiguration2));
  });

  describe.each(allTooltipCombinations)(
    'tooltipEventType: $tooltipEventType tooltipTrigger: $trigger',
    ({ tooltipEventType, trigger }) => {
      it('should return undefined when outside of Redux context', () => {
        expect.assertions(1);
        const Comp = (): null => {
          const result = useAppSelectorWithStableTest(state =>
            selectTooltipPayloadConfigurations(state, tooltipEventType, trigger, undefined),
          );
          expect(result).toBe(undefined);
          return null;
        };
        render(<Comp />);
      });

      it('should return empty array from empty state', () => {
        const store = createRechartsStore();
        expect(selectTooltipPayloadConfigurations(store.getState(), tooltipEventType, trigger, undefined)).toEqual([]);
      });
    },
  );

  describe.each<TooltipTrigger>(['hover', 'click'])('tooltipEventType: "axis" tooltipTrigger: %s', trigger => {
    it('should return unfiltered configurations with tooltipEventType: axis', () => {
      const expected: ReadonlyArray<TooltipPayloadConfiguration> = [
        exampleTooltipPayloadConfiguration1,
        exampleTooltipPayloadConfiguration2,
      ];
      expect(selectTooltipPayloadConfigurations(exampleStore.getState(), 'axis', trigger, undefined)).toEqual(expected);
    });
  });

  it('should filter by dataKey with tooltipEventType: item and trigger: hover', () => {
    exampleStore.dispatch(
      setActiveMouseOverItemIndex({
        activeIndex: '1',
        activeDataKey: 'dataKey1',
        activeCoordinate: undefined,
        activeGraphicalItemId: exampleTooltipPayloadConfiguration1.settings.graphicalItemId,
      }),
    );
    expect(selectTooltipPayloadConfigurations(exampleStore.getState(), 'item', 'hover', undefined)).toEqual([
      exampleTooltipPayloadConfiguration1,
    ]);
    exampleStore.dispatch(
      setActiveMouseOverItemIndex({
        activeIndex: '1',
        activeDataKey: 'dataKey2',
        activeCoordinate: undefined,
        activeGraphicalItemId: exampleTooltipPayloadConfiguration2.settings.graphicalItemId,
      }),
    );
    expect(selectTooltipPayloadConfigurations(exampleStore.getState(), 'item', 'hover', undefined)).toEqual([
      exampleTooltipPayloadConfiguration2,
    ]);
  });

  it('should return nothing if the tooltipEventType is hover but the only interactions are clicks', () => {
    exampleStore.dispatch(
      setActiveClickItemIndex({
        activeIndex: '1',
        activeDataKey: 'dataKey1',
        activeGraphicalItemId: 'foo',
        activeCoordinate: undefined,
      }),
    );
    expect(selectTooltipPayloadConfigurations(exampleStore.getState(), 'item', 'hover', undefined)).toEqual([]);
    exampleStore.dispatch(setMouseClickAxisPointer({ pointer: { relativeX: 0, relativeY: 0 } }));
    expect(selectTooltipPayloadConfigurations(exampleStore.getState(), 'item', 'hover', undefined)).toEqual([]);
  });

  it('should return nothing if the tooltipEventType is click but the only interactions are hovers', () => {
    exampleStore.dispatch(
      setActiveMouseOverItemIndex({
        activeIndex: '1',
        activeDataKey: 'dataKey1',
        activeCoordinate: undefined,
        activeGraphicalItemId: 'foo',
      }),
    );
    expect(selectTooltipPayloadConfigurations(exampleStore.getState(), 'item', 'click', undefined)).toEqual([]);
    exampleStore.dispatch(setMouseOverAxisPointer({ pointer: { relativeX: 0, relativeY: 0 } }));
    expect(selectTooltipPayloadConfigurations(exampleStore.getState(), 'item', 'click', undefined)).toEqual([]);
  });

  describe('with defaultIndex', () => {
    it('should return the first configuration if the tooltipEventType is item and the defaultIndex is set, before user started interacting with the chart', () => {
      expect(selectTooltipPayloadConfigurations(exampleStore.getState(), 'item', 'hover', '1')).toEqual([
        exampleTooltipPayloadConfiguration1,
      ]);
    });

    it('should return configuration that matches the dataKey after user has started interacting', () => {
      exampleStore.dispatch(
        setActiveMouseOverItemIndex({
          activeIndex: '1',
          activeDataKey: 'dataKey2',
          activeCoordinate: undefined,
          activeGraphicalItemId: exampleTooltipPayloadConfiguration2.settings.graphicalItemId,
        }),
      );
      expect(selectTooltipPayloadConfigurations(exampleStore.getState(), 'item', 'hover', '1')).toEqual([
        exampleTooltipPayloadConfiguration2,
      ]);
    });

    it('should return empty array if user interacted with a an item that is not represented in the tooltip payloads', () => {
      exampleStore.dispatch(
        setActiveMouseOverItemIndex({
          activeIndex: '1',
          activeGraphicalItemId: 'id-notPresentInPayloads',
          activeCoordinate: undefined,
          activeDataKey: 'dataKey-notPresentInPayloads',
        }),
      );
      expect(selectTooltipPayloadConfigurations(exampleStore.getState(), 'item', 'hover', '1')).toEqual([]);
    });
  });
});

describe('selectIsTooltipActive', () => {
  describe.each(allTooltipCombinations)(
    'tooltipEventType: $tooltipEventType tooltipTrigger: $trigger',
    ({ tooltipEventType, trigger }) => {
      it('should return undefined when outside of Redux state', () => {
        expect.assertions(1);
        const Comp = (): null => {
          const result = useAppSelectorWithStableTest(state =>
            selectIsTooltipActive(state, tooltipEventType, trigger, undefined),
          );
          expect(result).toBe(undefined);
          return null;
        };
        render(<Comp />);
      });

      it('should return false from initial state', () => {
        const store = createRechartsStore();
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: false,
          activeIndex: null,
        });
      });

      it('should return true if a defaultIndex has been set', () => {
        const store = createRechartsStore();
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, '1')).toEqual({
          isActive: true,
          activeIndex: '1',
        });
      });
    },
  );

  describe('trigger: hover', () => {
    const trigger = 'hover';

    describe.each(allTooltipEventTypes)('tooltipEventType: %s', tooltipEventType => {
      it('should return false if user is clicking on a graphical item', () => {
        // in browser, this is difficult to reproduce - one usually has to mouse over first before clicking
        const store = createRechartsStore();
        store.dispatch(
          setActiveClickItemIndex({
            activeIndex: '1',
            activeDataKey: 'dataKey1',
            activeCoordinate,
            activeGraphicalItemId: 'foo',
          }),
        );
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: false,
          activeIndex: null,
        });
      });

      it('should return false if user is clicking on an axis', () => {
        // in browser, this is difficult to reproduce - one usually has to mouse over first before clicking
        const store = createRechartsStore();
        store.dispatch(setMouseClickAxisPointer({ pointer: { relativeX: 0, relativeY: 0 } }));
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: false,
          activeIndex: null,
        });
      });
    });

    describe('tooltipEventType: item', () => {
      const tooltipEventType = 'item';
      it('should return true if user is hovering over a graphical item but not axis', () => {
        const store = createRechartsStore();
        store.dispatch(setMouseOverAxisPointer({ pointer: { relativeX: 0, relativeY: 0 } }));
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: false,
          activeIndex: null,
        });
        store.dispatch(
          setActiveMouseOverItemIndex({
            activeIndex: '1',
            activeDataKey: 'dataKey1',
            activeCoordinate,
            activeGraphicalItemId: 'foo',
          }),
        );
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: true,
          activeIndex: '1',
        });
        store.dispatch(mouseLeaveItem());
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: false,
          activeIndex: null,
        });
      });

      it('should return false after mouse leaves the chart element', () => {
        const store = createRechartsStore();
        store.dispatch(
          setActiveMouseOverItemIndex({
            activeIndex: '1',
            activeDataKey: 'dataKey1',
            activeCoordinate,
            activeGraphicalItemId: 'id-1',
          }),
        );
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: true,
          activeIndex: '1',
        });
        store.dispatch(mouseLeaveChart());
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: false,
          activeIndex: null,
        });
      });
    });

    describe('tooltipEventType: axis', () => {
      const tooltipEventType = 'axis';
      it(`should return true if user is hovering over an axis,
          and then continue returning true when user hovers over and then leaves a graphical item`, () => {
        const { dispatch, readState } = renderLineChartStore();
        const pointer = pointerOnTick(readState(), 1);
        dispatch(
          setActiveMouseOverItemIndex({
            activeIndex: '1',
            activeDataKey: 'dataKey1',
            activeCoordinate,
            activeGraphicalItemId: 'foo',
          }),
        );
        expect(selectIsTooltipActive(readState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: false,
          activeIndex: null,
        });
        dispatch(setMouseOverAxisPointer({ pointer }));
        expect(selectIsTooltipActive(readState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: true,
          activeIndex: '1',
        });
        dispatch(
          setActiveMouseOverItemIndex({
            activeIndex: '1',
            activeDataKey: 'dataKey1',
            activeCoordinate,
            activeGraphicalItemId: 'foo',
          }),
        );
        expect(selectIsTooltipActive(readState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: true,
          activeIndex: '1',
        });
        dispatch(mouseLeaveItem());
        expect(selectIsTooltipActive(readState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: true,
          activeIndex: '1',
        });
      });

      it.todo('should return false after mouse leaves the chart element');
    });
  });

  describe('trigger: click', () => {
    const trigger = 'click';

    describe.each(allTooltipEventTypes)('tooltipEventType: %s', tooltipEventType => {
      it('should return false if user is hovering over a graphical item', () => {
        const store = createRechartsStore();
        store.dispatch(
          setActiveMouseOverItemIndex({
            activeIndex: '1',
            activeDataKey: 'dataKey1',
            activeCoordinate,
            activeGraphicalItemId: 'foo',
          }),
        );
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: false,
          activeIndex: null,
        });
      });

      it('should return false if user is hovering over an axis', () => {
        const store = createRechartsStore();
        store.dispatch(setMouseOverAxisPointer({ pointer: { relativeX: 0, relativeY: 0 } }));
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: false,
          activeIndex: null,
        });
      });
    });

    describe('tooltipEventType: item', () => {
      const tooltipEventType = 'item';
      it(`should return true if user is clicking a graphical item and continue returning true forever,
          because recharts does not allow ever turning off a tooltip that was triggered by a click`, () => {
        const store = createRechartsStore();
        store.dispatch(
          setActiveClickItemIndex({
            activeIndex: '1',
            activeDataKey: 'dataKey1',
            activeCoordinate,
            activeGraphicalItemId: 'foo',
          }),
        );
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: true,
          activeIndex: '1',
        });
        store.dispatch(
          setActiveClickItemIndex({
            activeIndex: '2',
            activeDataKey: undefined,
            activeCoordinate,
            activeGraphicalItemId: 'bar',
          }),
        );
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: true,
          activeIndex: '2',
        });
        store.dispatch(mouseLeaveItem());
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: true,
          activeIndex: '2',
        });
        store.dispatch(setMouseClickAxisPointer({ pointer: { relativeX: 0, relativeY: 0 } }));
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: true,
          activeIndex: '2',
        });
      });

      it('should return false if user is clicking on an axis', () => {
        const store = createRechartsStore();
        store.dispatch(setMouseClickAxisPointer({ pointer: { relativeX: 0, relativeY: 0 } }));
        expect(selectIsTooltipActive(store.getState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: false,
          activeIndex: null,
        });
      });
    });

    describe('tooltipEventType: axis', () => {
      const tooltipEventType = 'axis';
      it('should return true if user is clicking on an axis, and continue returning true forever', () => {
        const { dispatch, readState } = renderLineChartStore();
        dispatch(setMouseClickAxisPointer({ pointer: pointerOnTick(readState(), 1) }));
        expect(selectIsTooltipActive(readState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: true,
          activeIndex: '1',
        });
        dispatch(setMouseClickAxisPointer({ pointer: pointerOnTick(readState(), 2) }));
        expect(selectIsTooltipActive(readState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: true,
          activeIndex: '2',
        });
        dispatch(mouseLeaveItem());
        expect(selectIsTooltipActive(readState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: true,
          activeIndex: '2',
        });
        dispatch(
          setActiveClickItemIndex({
            activeIndex: '1',
            activeDataKey: 'dataKey1',
            activeCoordinate,
            activeGraphicalItemId: 'id-1',
          }),
        );
        expect(selectIsTooltipActive(readState(), tooltipEventType, trigger, undefined)).toEqual({
          isActive: true,
          activeIndex: '2',
        });
      });
    });
  });
});

describe('selectActiveIndexFromChartPointer', () => {
  const exampleChartPointer: RelativePointer = {
    relativeX: 10,
    relativeY: 10,
  };

  const selector = (state: RechartsRootState) => selectActivePropsFromChartPointer(state, exampleChartPointer);

  shouldReturnUndefinedOutOfContext(selector);
  shouldReturnFromInitialState(selector, undefined);

  it('should return active props after mouse hover', () => {
    const tooltipActiveSpy = vi.fn();
    mockGetBoundingClientRect({ width: 100, height: 100 });
    const Comp = (): null => {
      tooltipActiveSpy(useAppSelector(state => selectActivePropsFromChartPointer(state, exampleChartPointer)));
      return null;
    };
    render(
      <LineChart data={pageData} width={100} height={100}>
        <Line dataKey="pv" />
        <Comp />
      </LineChart>,
    );

    expect(tooltipActiveSpy).toHaveBeenLastCalledWith({
      activeCoordinate: {
        x: 5,
        y: 10,
      },
      activeIndex: '0',
    });
  });

  it('should be stable', () => {
    expect.assertions(2);
    mockGetBoundingClientRect({ width: 100, height: 100 });
    const Comp = (): null => {
      const result1 = useAppSelector(state => selectActivePropsFromChartPointer(state, exampleChartPointer));
      const result2 = useAppSelector(state => selectActivePropsFromChartPointer(state, exampleChartPointer));
      expect(result1).toBe(result2);
      return null;
    };
    render(
      <LineChart data={pageData} width={100} height={100}>
        <Line dataKey="pv" />
        <Comp />
      </LineChart>,
    );
  });
});

describe('selectActivePropsFromChartPointer on a specific axis', () => {
  const data = [
    { name: 'A', group: 'x', uv: 10 },
    { name: 'B', group: 'x', uv: 20 },
    { name: 'C', group: 'y', uv: 30 },
    { name: 'D', group: 'y', uv: 40 },
  ];
  const pointer: RelativePointer = { relativeX: 92, relativeY: 30 };

  it('should resolve the same pointer to a different index on each axis', () => {
    let readState: (() => RechartsRootState | undefined) | undefined;
    const Probe = (): null => {
      readState = useAppStateReader();
      return null;
    };
    mockGetBoundingClientRect({ width: 300, height: 100 });
    render(
      <LineChart width={300} height={100} data={data}>
        <XAxis xAxisId="names" dataKey="name" allowDuplicatedCategory={false} />
        <XAxis xAxisId="groups" dataKey="group" allowDuplicatedCategory={false} />
        <Line xAxisId="names" dataKey="uv" />
        <Line xAxisId="groups" dataKey="uv" />
        <Probe />
      </LineChart>,
    );
    if (readState == null) {
      throw new Error('Chart store was not captured');
    }
    const state = readState();
    if (state == null) {
      throw new Error('Chart store was not captured');
    }
    expect(selectActivePropsFromChartPointer(state, pointer, 'xAxis', 'names')?.activeIndex).toBe('1');
    expect(selectActivePropsFromChartPointer(state, pointer, 'xAxis', 'groups')?.activeIndex).toBe('0');
  });
});

describe('active axis tooltip when the tooltip axis has no ticks', () => {
  it('should hide the tooltip instead of resolving the origin while chart data remains', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 400, height: 300 });
    let readState: (() => RechartsRootState | undefined) | undefined;
    const Probe = (): null => {
      readState = useAppStateReader();
      return null;
    };
    const { container } = render(
      <BarChart
        width={400}
        height={300}
        data={[
          { name: 'A', uv: 10 },
          { name: 'B', uv: 20 },
        ]}
      >
        <XAxis dataKey="missing" allowDuplicatedCategory={false} />
        <YAxis />
        <Tooltip isAnimationActive={false} />
        <Bar dataKey="uv" isAnimationActive={false} />
        <Probe />
      </BarChart>,
    );
    const wrapper = container.querySelector('.recharts-wrapper');
    if (wrapper == null) {
      throw new Error('Chart did not render');
    }
    fireEvent.mouseOver(wrapper, { clientX: 200, clientY: 150 });
    act(() => {
      vi.runOnlyPendingTimers();
    });
    const state = readState?.();
    if (state == null) {
      throw new Error('Chart store was not captured');
    }
    expect(selectTooltipAxisTicks(state)).toEqual([]);
    expect(selectChartDataState(state).chartData).toHaveLength(2);
    expect(selectActiveIndex(state, 'axis', 'hover', undefined)).toBeNull();
    expect(selectActiveCoordinate(state, 'axis', 'hover', undefined)).toBeUndefined();
    expect(container.querySelector('.recharts-tooltip-wrapper')).toHaveStyle({ visibility: 'hidden' });
  });
});

describe('active axis tooltip when ticks move under a stationary pointer', () => {
  const data = [
    { name: 'A', value: 10 },
    { name: 'B', value: 20 },
    { name: 'C', value: 30 },
    { name: 'D', value: 40 },
  ];
  const keyboardConfig: KeyboardGestureConfig = {
    bindings: zoomBindingsX.keyboard,
    maxZoom: 25,
    zoomFactor: 2,
    panStep: 0.5,
  };

  function tooltipLabel(container: Element): string | null | undefined {
    return container.querySelector('.recharts-tooltip-label')?.textContent;
  }

  function stateOrThrow(readState: (() => RechartsRootState | undefined) | undefined): RechartsRootState {
    const state = readState?.();
    if (state == null) {
      throw new Error('Chart store was not captured');
    }
    return state;
  }

  function polarCoordinateOrThrow(readState: (() => RechartsRootState | undefined) | undefined): PolarCoordinate {
    const coordinate = selectActiveCoordinate(stateOrThrow(readState), 'axis', 'hover', undefined);
    if (coordinate == null || !isPolarCoordinate(coordinate)) {
      throw new Error('Missing polar coordinate');
    }
    return coordinate;
  }

  function showTooltipAtPoint(
    container: Element,
    readState: (() => RechartsRootState | undefined) | undefined,
    index: number,
    clientY: number,
    event: 'mouseOver' | 'click' = 'mouseOver',
  ): void {
    const tick = selectTooltipAxisTicks(stateOrThrow(readState))?.find(item => item.index === index);
    const wrapper = container.querySelector('.recharts-wrapper');
    if (tick == null || wrapper == null) {
      throw new Error('Chart did not render');
    }
    fireEvent[event](wrapper, { clientX: tick.coordinate, clientY });
    act(() => {
      vi.runOnlyPendingTimers();
    });
  }

  it('keeps a hovered tooltip on its data point when useZoom changes the viewport', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 320, height: 240 });
    let readState: (() => RechartsRootState | undefined) | undefined, zoomApi: ReturnType<typeof useZoom> | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      zoomApi = useZoom();
      return null;
    }
    const { container } = render(
      <LineChart width={320} height={240} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip isAnimationActive={false} />
        <Line dataKey="value" isAnimationActive={false} />
        <Probe />
      </LineChart>,
    );
    showTooltipAtPoint(container, readState, 1, 100);
    expect(tooltipLabel(container)).toBe('B');
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('1');

    act(() => {
      zoomApi?.setViewport({ x: { start: 0.5, end: 1 } });
    });
    act(() => {
      vi.runOnlyPendingTimers();
    });

    expect(tooltipLabel(container)).toBe('B');
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('1');
  });

  it('keeps a click-triggered tooltip on its data point when useZoom changes the viewport', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 320, height: 240 });
    let readState: (() => RechartsRootState | undefined) | undefined, zoomApi: ReturnType<typeof useZoom> | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      zoomApi = useZoom();
      return null;
    }
    const { container } = render(
      <LineChart width={320} height={240} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip trigger="click" isAnimationActive={false} />
        <Line dataKey="value" isAnimationActive={false} />
        <Probe />
      </LineChart>,
    );
    showTooltipAtPoint(container, readState, 1, 100, 'click');
    expect(tooltipLabel(container)).toBe('B');
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('1');

    act(() => {
      zoomApi?.setViewport({ x: { start: 0.5, end: 1 } });
    });
    act(() => {
      vi.runOnlyPendingTimers();
    });

    expect(tooltipLabel(container)).toBe('B');
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('1');
  });

  it('keeps an active-prop tooltip on its data point after the pointer leaves and the viewport changes', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 320, height: 240 });
    let readState: (() => RechartsRootState | undefined) | undefined, zoomApi: ReturnType<typeof useZoom> | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      zoomApi = useZoom();
      return null;
    }
    const { container } = render(
      <LineChart width={320} height={240} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip active isAnimationActive={false} />
        <Line dataKey="value" isAnimationActive={false} />
        <Probe />
      </LineChart>,
    );
    showTooltipAtPoint(container, readState, 1, 100);
    expect(tooltipLabel(container)).toBe('B');
    const wrapper = container.querySelector('.recharts-wrapper');
    if (wrapper == null) {
      throw new Error('Chart did not render');
    }
    fireEvent.mouseLeave(wrapper);
    act(() => {
      vi.runOnlyPendingTimers();
    });
    expect(tooltipLabel(container)).toBe('B');

    act(() => {
      zoomApi?.setViewport({ x: { start: 0.5, end: 1 } });
    });
    act(() => {
      vi.runOnlyPendingTimers();
    });

    expect(tooltipLabel(container)).toBe('B');
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('1');
  });

  it('keeps a hovered tooltip on its data point through a keyboard pan', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 320, height: 240 });
    let readState: (() => RechartsRootState | undefined) | undefined;
    function GestureProbe(): null {
      useKeyboardGesture(keyboardConfig, { xAxisId: 0, yAxisId: 0 });
      readState = useAppStateReader();
      return null;
    }
    const { container } = render(
      <LineChart width={320} height={240} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip isAnimationActive={false} />
        <Line dataKey="value" isAnimationActive={false} />
        <GestureProbe />
      </LineChart>,
    );
    const surface = container.querySelector<SVGSVGElement>('svg.recharts-surface');
    if (surface == null) {
      throw new Error('Chart did not render');
    }
    showTooltipAtPoint(container, readState, 2, 100);
    expect(tooltipLabel(container)).toBe('C');
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('2');

    fireEvent.keyDown(surface, { key: '+' });
    fireEvent.keyDown(surface, { key: 'ArrowRight', shiftKey: true });
    act(() => {
      vi.runOnlyPendingTimers();
    });

    expect(tooltipLabel(container)).toBe('C');
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('2');
  });

  it('keeps a hovered tooltip on its data point when the chart gets smaller', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 10, height: 10 });
    let readState: (() => RechartsRootState | undefined) | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      return null;
    }
    function Chart({ width }: { width: number }): React.ReactElement {
      return (
        <LineChart width={width} height={100} data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
          <XAxis dataKey="name" />
          <Line dataKey="value" isAnimationActive={false} />
          <Tooltip isAnimationActive={false} />
          <Probe />
        </LineChart>
      );
    }
    const { container, rerender } = render(<Chart width={400} />);
    showTooltipAtPoint(container, readState, 1, 20);
    expect(tooltipLabel(container)).toBe('B');

    rerender(<Chart width={100} />);
    act(() => {
      vi.runOnlyPendingTimers();
    });

    expect(tooltipLabel(container)).toBe('B');
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('1');
  });

  it('keeps a hovered tooltip on its data point when XAxis reversed changes', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 320, height: 240 });
    let readState: (() => RechartsRootState | undefined) | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      return null;
    }
    function Chart({ reversed }: { reversed: boolean }): React.ReactElement {
      return (
        <LineChart width={320} height={240} data={data}>
          <XAxis dataKey="name" reversed={reversed} />
          <YAxis />
          <Tooltip isAnimationActive={false} />
          <Line dataKey="value" isAnimationActive={false} />
          <Probe />
        </LineChart>
      );
    }
    const { container, rerender } = render(<Chart reversed={false} />);
    showTooltipAtPoint(container, readState, 1, 100);
    expect(tooltipLabel(container)).toBe('B');

    rerender(<Chart reversed />);
    act(() => {
      vi.runOnlyPendingTimers();
    });

    expect(tooltipLabel(container)).toBe('B');
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('1');
  });

  it('keeps a hovered tooltip on its data point when chart data changes', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 320, height: 240 });
    const sixRows = [
      { name: 'A', value: 10 },
      { name: 'B', value: 20 },
      { name: 'C', value: 30 },
      { name: 'D', value: 40 },
      { name: 'E', value: 50 },
      { name: 'F', value: 60 },
    ];
    let readState: (() => RechartsRootState | undefined) | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      return null;
    }
    function Chart({ rows }: { rows: typeof data }): React.ReactElement {
      return (
        <LineChart width={320} height={240} data={rows}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip isAnimationActive={false} />
          <Line dataKey="value" isAnimationActive={false} />
          <Probe />
        </LineChart>
      );
    }
    const { container, rerender } = render(<Chart rows={data} />);
    showTooltipAtPoint(container, readState, 2, 100);
    expect(tooltipLabel(container)).toBe('C');

    rerender(<Chart rows={sixRows} />);
    act(() => {
      vi.runOnlyPendingTimers();
    });

    expect(tooltipLabel(container)).toBe('C');
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('2');
  });

  it('keeps a hovered tooltip on its data point when chart data shrinks and grows back', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 320, height: 240 });
    let readState: (() => RechartsRootState | undefined) | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      return null;
    }
    function Chart({ rows }: { rows: typeof data }): React.ReactElement {
      return (
        <LineChart width={320} height={240} data={rows}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip isAnimationActive={false} />
          <Line dataKey="value" isAnimationActive={false} />
          <Probe />
        </LineChart>
      );
    }
    const { container, rerender } = render(<Chart rows={data} />);
    showTooltipAtPoint(container, readState, 2, 100);
    expect(tooltipLabel(container)).toBe('C');

    rerender(<Chart rows={data.slice(0, 1)} />);
    act(() => {
      vi.runOnlyPendingTimers();
    });
    rerender(<Chart rows={data} />);
    act(() => {
      vi.runOnlyPendingTimers();
    });

    expect(tooltipLabel(container)).toBe('C');
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('2');
    const restoredTick = selectTooltipAxisTicks(stateOrThrow(readState))?.find(item => item.index === 2);
    expect(selectActiveCoordinate(stateOrThrow(readState), 'axis', 'hover', undefined)).toEqual({
      x: restoredTick?.coordinate,
      y: 100,
    });
  });

  it('keeps a clicked tooltip on its data point when chart data shrinks and grows past its length', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 320, height: 240 });
    const sixRows = [...data, { name: 'E', value: 50 }, { name: 'F', value: 60 }];
    let readState: (() => RechartsRootState | undefined) | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      return null;
    }
    function Chart({ rows }: { rows: typeof data }): React.ReactElement {
      return (
        <LineChart width={320} height={240} data={rows}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip trigger="click" isAnimationActive={false} />
          <Line dataKey="value" isAnimationActive={false} />
          <Probe />
        </LineChart>
      );
    }
    const { container, rerender } = render(<Chart rows={data} />);
    showTooltipAtPoint(container, readState, 3, 100, 'click');
    expect(tooltipLabel(container)).toBe('D');

    rerender(<Chart rows={data.slice(0, 2)} />);
    act(() => {
      vi.runOnlyPendingTimers();
    });
    rerender(<Chart rows={sixRows} />);
    act(() => {
      vi.runOnlyPendingTimers();
    });

    expect(tooltipLabel(container)).toBe('D');
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('3');
  });

  it.each([
    { trigger: 'click', event: 'click' },
    { trigger: 'hover', event: 'mouseOver' },
  ] as const)(
    'keeps the $trigger tooltip on its data point when two points share a coordinate and the chart gets wider',
    ({ trigger, event }) => {
      const points = [
        { x: 0, value: 1 },
        { x: 2, value: 11 },
        { x: 2, value: 22 },
        { x: 4, value: 33 },
      ];
      function Chart({ width }: { width: number }): React.ReactElement {
        return (
          <LineChart width={width} height={300} data={points}>
            <XAxis type="number" dataKey="x" domain={[0, 4]} />
            <Tooltip trigger={trigger} isAnimationActive={false} />
            <Line dataKey="value" isAnimationActive={false} />
          </LineChart>
        );
      }
      const { container, rerender } = render(<Chart width={400} />);
      const tooltipValue = () => container.querySelector('.recharts-tooltip-item-value')?.textContent;
      const pointAt = (clientX: number) => {
        const wrapper = container.querySelector('.recharts-wrapper');
        if (wrapper == null) {
          throw new Error('Chart did not render');
        }
        fireEvent[event](wrapper, { clientX, clientY: 100 });
        act(() => {
          vi.runOnlyPendingTimers();
        });
      };

      mockGetBoundingClientRect({ x: 0, y: 0, width: 400, height: 300 });
      pointAt(240);
      expect(tooltipValue()).toBe('22');

      mockGetBoundingClientRect({ x: 0, y: 0, width: 500, height: 300 });
      rerender(<Chart width={500} />);
      expect(tooltipValue()).toBe('22');
      rerender(<Chart width={600} />);
      expect(tooltipValue()).toBe('22');

      mockGetBoundingClientRect({ x: 0, y: 0, width: 600, height: 300 });
      pointAt(280);
      expect(tooltipValue()).toBe('11');
    },
  );

  it.each([
    { trigger: 'click', event: 'click' },
    { trigger: 'hover', event: 'mouseOver' },
  ] as const)(
    'resolves the $trigger pointer on every other axis by its own ticks before and after a resize',
    ({ trigger, event }) => {
      const rows = [
        { name: 'A', x: 0, value: 10 },
        { name: 'B', x: 10, value: 20 },
        { name: 'C', x: 100, value: 30 },
      ];
      let readState: (() => RechartsRootState | undefined) | undefined;
      function Probe(): null {
        readState = useAppStateReader();
        return null;
      }
      function Chart({ width }: { width: number }): React.ReactElement {
        return (
          <LineChart width={width} height={300} data={rows}>
            <XAxis xAxisId="names" dataKey="name" />
            <XAxis xAxisId="reversed" dataKey="name" reversed />
            <XAxis xAxisId="numbers" dataKey="x" type="number" domain={[0, 100]} />
            <Tooltip axisId="names" trigger={trigger} isAnimationActive={false} />
            <Line xAxisId="names" dataKey="value" isAnimationActive={false} />
            <Line xAxisId="reversed" dataKey="value" isAnimationActive={false} />
            <Line xAxisId="numbers" dataKey="value" isAnimationActive={false} />
            <Probe />
          </LineChart>
        );
      }
      const { container, rerender } = render(<Chart width={400} />);
      const resolve = (axisId: string) =>
        selectResolvedAxisInteractionState(stateOrThrow(readState), 'xAxis', axisId)[trigger];
      const indexes = () => ['names', 'reversed', 'numbers'].map(axisId => resolve(axisId).index);
      const resize = (width: number) => {
        mockGetBoundingClientRect({ x: 0, y: 0, width, height: 300 });
        rerender(<Chart width={width} />);
      };
      const pointAt = (clientX: number) => {
        const wrapper = container.querySelector('.recharts-wrapper');
        if (wrapper == null) {
          throw new Error('Chart did not render');
        }
        fireEvent[event](wrapper, { clientX, clientY: 100 });
        act(() => {
          vi.runOnlyPendingTimers();
        });
      };

      mockGetBoundingClientRect({ x: 0, y: 0, width: 400, height: 300 });
      pointAt(45);
      expect(indexes()).toEqual(['0', '2', '1']);
      resize(500);
      expect(indexes()).toEqual(['0', '2', '1']);
      expect(resolve('names').coordinate).toEqual({ x: 5, y: 100 });
      expect(resolve('numbers').coordinate).toEqual({ x: 54, y: 100 });
      resize(450);
      expect(indexes()).toEqual(['0', '2', '1']);

      pointAt(440);
      expect(indexes()).toEqual(['2', '0', '2']);
      resize(300);
      expect(indexes()).toEqual(['2', '0', '2']);
    },
  );

  it('hides the clicked tooltip while the axis has no ticks and restores it when they return', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 400, height: 300 });
    let readState: (() => RechartsRootState | undefined) | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      return null;
    }
    function Chart({ dataKey, width }: { dataKey: string; width: number }): React.ReactElement {
      return (
        <LineChart width={width} height={300} data={data}>
          <XAxis dataKey={dataKey} allowDuplicatedCategory={false} />
          <Tooltip trigger="click" isAnimationActive={false} />
          <Line dataKey="value" isAnimationActive={false} />
          <Probe />
        </LineChart>
      );
    }
    const { container, rerender } = render(<Chart dataKey="name" width={400} />);
    showTooltipAtPoint(container, readState, 2, 100, 'click');
    expect(tooltipLabel(container)).toBe('C');

    rerender(<Chart dataKey="missing" width={400} />);
    expect(selectTooltipAxisTicks(stateOrThrow(readState))).toEqual([]);
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBeNull();
    expect(container.querySelector('.recharts-tooltip-wrapper')).toHaveStyle({ visibility: 'hidden' });

    rerender(<Chart dataKey="missing" width={500} />);
    rerender(<Chart dataKey="name" width={500} />);
    expect(tooltipLabel(container)).toBe('C');
    const tick = selectTooltipAxisTicks(stateOrThrow(readState))?.find(item => item.index === 2);
    expect(selectActiveCoordinate(stateOrThrow(readState), 'axis', 'click', undefined)).toEqual({
      x: tick?.coordinate,
      y: 100,
    });
  });

  it('keeps the coordinate and clamps to the last data point while the clicked one is missing', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 320, height: 240 });
    let readState: (() => RechartsRootState | undefined) | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      return null;
    }
    function Chart({ rows }: { rows: typeof data }): React.ReactElement {
      return (
        <LineChart width={320} height={240} data={rows}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip trigger="click" isAnimationActive={false} />
          <Line dataKey="value" isAnimationActive={false} />
          <Probe />
        </LineChart>
      );
    }
    const { container, rerender } = render(<Chart rows={data} />);
    showTooltipAtPoint(container, readState, 2, 100, 'click');
    const clicked = selectActiveCoordinate(stateOrThrow(readState), 'axis', 'click', undefined);
    expect(clicked).toBeDefined();

    rerender(<Chart rows={data.slice(0, 2)} />);

    expect(tooltipLabel(container)).toBe('B');
    expect(selectActiveCoordinate(stateOrThrow(readState), 'axis', 'click', undefined)).toEqual(clicked);
  });

  it('keeps the hovered data point for an active tooltip after leaving and changing the viewport', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 320, height: 240 });
    let readState: (() => RechartsRootState | undefined) | undefined, zoomApi: ReturnType<typeof useZoom> | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      zoomApi = useZoom();
      return null;
    }
    function Chart({ active }: { active: boolean }): React.ReactElement {
      return (
        <LineChart width={320} height={240} data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip active={active} isAnimationActive={false} />
          <Line dataKey="value" isAnimationActive={false} />
          <Probe />
        </LineChart>
      );
    }
    const { container, rerender } = render(<Chart active={false} />);
    showTooltipAtPoint(container, readState, 1, 100);
    expect(tooltipLabel(container)).toBe('B');
    const wrapper = container.querySelector('.recharts-wrapper');
    if (wrapper == null) {
      throw new Error('Chart did not render');
    }
    fireEvent.mouseLeave(wrapper);
    act(() => {
      vi.runOnlyPendingTimers();
    });

    act(() => {
      zoomApi?.setViewport({ x: { start: 0.5, end: 1 } });
    });
    act(() => {
      vi.runOnlyPendingTimers();
    });
    rerender(<Chart active />);
    act(() => {
      vi.runOnlyPendingTimers();
    });

    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('1');
  });

  it('keeps a RadarChart tooltip coordinate when only the Tooltip active prop changes', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 600, height: 600 });
    let readState: (() => RechartsRootState | undefined) | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      return null;
    }
    function Chart({ active }: { active?: boolean }): React.ReactElement {
      return (
        <RadarChart width={600} height={600} data={data}>
          <PolarAngleAxis dataKey="name" />
          <PolarRadiusAxis />
          <Radar dataKey="value" isAnimationActive={false} />
          <Tooltip active={active} isAnimationActive={false} />
          <Probe />
        </RadarChart>
      );
    }
    const { container, rerender } = render(<Chart active />);
    const tick = selectTooltipAxisTicks(stateOrThrow(readState))?.find(item => item.index === 1);
    const viewBox = selectPolarViewBox(stateOrThrow(readState));
    if (tick == null || viewBox == null) {
      throw new Error('Missing polar tick or viewBox');
    }
    const hoverRadius = viewBox.innerRadius + (viewBox.outerRadius - viewBox.innerRadius) * 0.85;
    const point = polarToCartesian(viewBox.cx, viewBox.cy, hoverRadius, tick.coordinate);
    const wrapper = container.querySelector('.recharts-wrapper');
    if (wrapper == null) {
      throw new Error('Chart did not render');
    }
    fireEvent.mouseOver(wrapper, { clientX: point.x, clientY: point.y });
    act(() => {
      vi.runOnlyPendingTimers();
    });
    const before = selectActiveCoordinate(stateOrThrow(readState), 'axis', 'hover', undefined);

    rerender(<Chart active={undefined} />);
    act(() => {
      vi.runOnlyPendingTimers();
    });

    expect(selectActiveCoordinate(stateOrThrow(readState), 'axis', 'hover', undefined)).toEqual(before);
  });

  it('keeps a RadialBarChart tooltip coordinate when only the Tooltip active prop changes', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 600, height: 600 });
    let readState: (() => RechartsRootState | undefined) | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      return null;
    }
    function Chart({ active }: { active?: boolean }): React.ReactElement {
      return (
        <RadialBarChart width={600} height={600} data={data}>
          <PolarAngleAxis type="number" domain={[0, 360]} />
          <PolarRadiusAxis dataKey="name" type="category" />
          <RadialBar dataKey="value" isAnimationActive={false} />
          <Tooltip active={active} isAnimationActive={false} />
          <Probe />
        </RadialBarChart>
      );
    }
    const { container, rerender } = render(<Chart active />);
    const tick = selectTooltipAxisTicks(stateOrThrow(readState))?.find(item => item.index === 1);
    const viewBox = selectPolarViewBox(stateOrThrow(readState));
    if (tick == null || viewBox == null) {
      throw new Error('Missing polar tick or viewBox');
    }
    const point = polarToCartesian(viewBox.cx, viewBox.cy, tick.coordinate, 90);
    const wrapper = container.querySelector('.recharts-wrapper');
    if (wrapper == null) {
      throw new Error('Chart did not render');
    }
    fireEvent.mouseOver(wrapper, { clientX: point.x, clientY: point.y });
    act(() => {
      vi.runOnlyPendingTimers();
    });
    const before = selectActiveCoordinate(stateOrThrow(readState), 'axis', 'hover', undefined);

    rerender(<Chart active={undefined} />);
    act(() => {
      vi.runOnlyPendingTimers();
    });

    expect(selectActiveCoordinate(stateOrThrow(readState), 'axis', 'hover', undefined)).toEqual(before);
  });

  it('keeps the reanchored coordinate after the pointer leaves a chart with Tooltip active', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 10, height: 10 });
    let readState: (() => RechartsRootState | undefined) | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      return null;
    }
    function Chart({ width }: { width: number }): React.ReactElement {
      return (
        <LineChart width={width} height={100} data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip active isAnimationActive={false} />
          <Line dataKey="value" isAnimationActive={false} />
          <Probe />
        </LineChart>
      );
    }
    const { container, rerender } = render(<Chart width={400} />);
    const wrapper = container.querySelector('.recharts-wrapper');
    if (wrapper == null) {
      throw new Error('Chart did not render');
    }
    const tick = selectTooltipAxisTicks(stateOrThrow(readState))?.find(item => item.index === 1);
    if (tick == null) {
      throw new Error('No tick 1');
    }
    fireEvent.mouseOver(wrapper, { clientX: tick.coordinate, clientY: 20 });
    act(() => {
      vi.runOnlyPendingTimers();
    });
    const beforeResize = selectActiveCoordinate(stateOrThrow(readState), 'axis', 'hover', undefined);

    rerender(<Chart width={100} />);
    act(() => {
      vi.runOnlyPendingTimers();
    });
    const afterResize = selectActiveCoordinate(stateOrThrow(readState), 'axis', 'hover', undefined);
    expect(afterResize).not.toEqual(beforeResize);

    fireEvent.mouseLeave(wrapper);
    act(() => {
      vi.runOnlyPendingTimers();
    });
    expect(selectActiveCoordinate(stateOrThrow(readState), 'axis', 'hover', undefined)).toEqual(afterResize);
  });

  it('keeps a RadarChart tooltip on its data point when the clamped radius lands on the new outerRadius', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 200, height: 200 });
    const twelve = Array.from({ length: 12 }, (_, index) => ({ name: `n${index}`, value: 10 + index }));
    let readState: (() => RechartsRootState | undefined) | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      return null;
    }
    function Chart({ outerRadius }: { outerRadius: string }): React.ReactElement {
      return (
        <RadarChart
          width={200}
          height={200}
          margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          data={twelve}
          outerRadius={outerRadius}
        >
          <PolarAngleAxis dataKey="name" />
          <PolarRadiusAxis />
          <Radar dataKey="value" isAnimationActive={false} />
          <Tooltip isAnimationActive={false} />
          <Probe />
        </RadarChart>
      );
    }
    const { container, rerender } = render(<Chart outerRadius="80%" />);
    const tick = selectTooltipAxisTicks(stateOrThrow(readState))?.find(
      item => Math.abs((((item.coordinate % 360) + 360) % 360) - 30) < 1e-6,
    );
    const viewBox = selectPolarViewBox(stateOrThrow(readState));
    const wrapper = container.querySelector('.recharts-wrapper');
    if (tick == null || viewBox == null || wrapper == null) {
      throw new Error('Missing polar tick, viewBox or wrapper');
    }
    const point = polarToCartesian(viewBox.cx, viewBox.cy, 60, tick.coordinate);
    fireEvent.mouseOver(wrapper, { clientX: point.x, clientY: point.y });
    act(() => {
      vi.runOnlyPendingTimers();
    });
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe(String(tick.index));

    rerender(<Chart outerRadius="40%" />);
    act(() => {
      vi.runOnlyPendingTimers();
    });
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe(String(tick.index));
    expect(polarCoordinateOrThrow(readState).radius).toBeCloseTo(40, 6);
  });

  it('keeps a RadialBarChart tooltip on its data point when the sector shrinks past the pointer angle', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 200, height: 200 });
    let readState: (() => RechartsRootState | undefined) | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      return null;
    }
    function Chart({ endAngle }: { endAngle: number }): React.ReactElement {
      return (
        <RadialBarChart
          width={200}
          height={200}
          margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          data={data}
          startAngle={0}
          endAngle={endAngle}
        >
          <PolarAngleAxis type="number" domain={[0, 360]} />
          <PolarRadiusAxis dataKey="name" type="category" />
          <RadialBar dataKey="value" isAnimationActive={false} />
          <Tooltip isAnimationActive={false} />
          <Probe />
        </RadialBarChart>
      );
    }
    const { container, rerender } = render(<Chart endAngle={360} />);
    const tick = selectTooltipAxisTicks(stateOrThrow(readState))?.find(item => item.index === 1);
    const viewBox = selectPolarViewBox(stateOrThrow(readState));
    const wrapper = container.querySelector('.recharts-wrapper');
    if (tick == null || viewBox == null || wrapper == null) {
      throw new Error('Missing polar tick, viewBox or wrapper');
    }
    const point = polarToCartesian(viewBox.cx, viewBox.cy, tick.coordinate, 270);
    fireEvent.mouseOver(wrapper, { clientX: point.x, clientY: point.y });
    act(() => {
      vi.runOnlyPendingTimers();
    });
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('1');

    rerender(<Chart endAngle={180} />);
    act(() => {
      vi.runOnlyPendingTimers();
    });
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('1');
    const coordinate = polarCoordinateOrThrow(readState);
    expect(coordinate.angle).toBeCloseTo(180, 6);
    expect(coordinate.radius).toBeCloseTo(tick.coordinate, 6);
  });

  it('keeps a RadialBarChart pointer angle that remains inside the changed sector', () => {
    mockGetBoundingClientRect({ x: 0, y: 0, width: 200, height: 200 });
    let readState: (() => RechartsRootState | undefined) | undefined;
    function Probe(): null {
      readState = useAppStateReader();
      return null;
    }
    function Chart({ endAngle }: { endAngle: number }): React.ReactElement {
      return (
        <RadialBarChart
          width={200}
          height={200}
          margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          data={data}
          startAngle={0}
          endAngle={endAngle}
        >
          <PolarAngleAxis type="number" domain={[0, 360]} />
          <PolarRadiusAxis dataKey="name" type="category" />
          <RadialBar dataKey="value" isAnimationActive={false} />
          <Tooltip isAnimationActive={false} />
          <Probe />
        </RadialBarChart>
      );
    }
    const { container, rerender } = render(<Chart endAngle={360} />);
    const tick = selectTooltipAxisTicks(stateOrThrow(readState))?.find(item => item.index === 1);
    const viewBox = selectPolarViewBox(stateOrThrow(readState));
    const wrapper = container.querySelector('.recharts-wrapper');
    if (tick == null || viewBox == null || wrapper == null) {
      throw new Error('Missing polar tick, viewBox or wrapper');
    }
    const point = polarToCartesian(viewBox.cx, viewBox.cy, tick.coordinate, 100);
    fireEvent.mouseOver(wrapper, { clientX: point.x, clientY: point.y });
    act(() => {
      vi.runOnlyPendingTimers();
    });
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('1');
    const before = polarCoordinateOrThrow(readState);
    expect(before.angle).toBeGreaterThan(90);
    expect(before.angle).toBeLessThan(110);

    rerender(<Chart endAngle={180} />);
    act(() => {
      vi.runOnlyPendingTimers();
    });
    expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('1');
    expect(polarCoordinateOrThrow(readState).angle).toBeCloseTo(before.angle, 6);
  });

  it.each([
    { name: 'RadialBarChart', from: 600, to: 300, radius: 0.9, angle: 90 },
    { name: 'RadarChart', from: 300, to: 600, radius: 0.7, angle: -180 },
  ])(
    'keeps the $name tooltip at its polar position when the chart is resized while the hovered point is missing',
    ({ name, from, to, radius, angle }) => {
      let readState: (() => RechartsRootState | undefined) | undefined;
      function Probe(): null {
        readState = useAppStateReader();
        return null;
      }
      function Chart({ size, rows }: { size: number; rows: typeof data }): React.ReactElement {
        const PolarChart = name === 'RadarChart' ? RadarChart : RadialBarChart;
        return (
          <PolarChart width={size} height={size} data={rows}>
            {name === 'RadarChart' ? (
              <PolarAngleAxis dataKey="name" />
            ) : (
              <PolarRadiusAxis dataKey="name" type="category" />
            )}
            {name === 'RadarChart' ? (
              <Radar dataKey="value" isAnimationActive={false} />
            ) : (
              <RadialBar dataKey="value" isAnimationActive={false} />
            )}
            <Tooltip isAnimationActive={false} />
            <Probe />
          </PolarChart>
        );
      }
      const resize = (size: number) => mockGetBoundingClientRect({ x: 0, y: 0, width: size, height: size });
      resize(from);
      const { container, rerender } = render(<Chart size={from} rows={data} />);
      const viewBox = selectPolarViewBox(stateOrThrow(readState));
      const wrapper = container.querySelector('.recharts-wrapper');
      if (viewBox == null || wrapper == null) {
        throw new Error('Missing viewBox or wrapper');
      }
      const point = polarToCartesian(viewBox.cx, viewBox.cy, viewBox.outerRadius * radius, angle);
      fireEvent.mouseOver(wrapper, { clientX: point.x, clientY: point.y });
      act(() => {
        vi.runOnlyPendingTimers();
      });
      expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('3');
      const before = polarCoordinateOrThrow(readState);

      resize(to);
      rerender(<Chart size={to} rows={data.slice(0, 2)} />);
      rerender(<Chart size={to} rows={data} />);

      expect(selectActiveTooltipIndex(stateOrThrow(readState))).toBe('3');
      const after = polarCoordinateOrThrow(readState);
      if (name === 'RadarChart') {
        expect(after.radius).toBeCloseTo(before.radius, 6);
      } else {
        expect(after.angle).toBeCloseTo(before.angle, 6);
      }
    },
  );
});

describe('selectTooltipState.tooltipItemPayloads', () => {
  it('should return undefined when called outside of Redux context', () => {
    expect.assertions(1);
    const Comp = (): null => {
      const payload = useAppSelector(selectTooltipState);
      expect(payload).toBe(undefined);
      return null;
    };
    render(<Comp />);
  });

  it('should return empty array for initial state', () => {
    const store = createRechartsStore();
    expect(selectTooltipState(store.getState()).tooltipItemPayloads).toEqual([]);
  });

  it('should return empty array in an empty chart', () => {
    const spy = vi.fn();
    const Comp = (): null => {
      const tooltipData = useAppSelector(selectTooltipState)?.tooltipItemPayloads.map(tp => tp.dataDefinedOnItem);
      spy(tooltipData);
      return null;
    };
    render(
      <BarChart data={PageData} width={100} height={100}>
        <Comp />
      </BarChart>,
    );
    expect(spy).toHaveBeenCalledTimes(1);
    expectLastCalledWith(spy, []);
  });

  it('should return all tooltip payloads defined on graphical items in ComposedChart', () => {
    const spy = vi.fn();
    const Comp = (): null => {
      const tooltipData = useAppSelector(selectTooltipState)?.tooltipItemPayloads.map(tp => tp.dataDefinedOnItem);
      spy(tooltipData);
      return null;
    };
    const data1 = [{ x: 1 }, { x: 2 }, { x: 3 }];
    const data2 = [{ x: 10 }, { x: 20 }, { x: 30 }];
    render(
      <ComposedChart data={PageData} width={100} height={100}>
        <Area dataKey="x" data={data1} />
        <Area dataKey="x" data={data2} />
        <Line data={[4, 5, 6]} />
        <Line data={[40, 50, 60]} />
        <Scatter data={[{ x: 7 }, { x: 8 }, { x: 9 }]} dataKey="x" />
        <Scatter data={[{ y: 70 }, { y: 80 }, { y: 90 }]} dataKey="y" />
        <Comp />
      </ComposedChart>,
    );
    expect(spy).toHaveBeenCalledTimes(3);
    // two of these elements will send the data as defined; Scatter decides to pre-chew it
    expectLastCalledWith(spy, [
      data1,
      data2,
      [4, 5, 6],
      [40, 50, 60],
      [
        [
          {
            dataKey: 'x',
            graphicalItemId: expect.stringMatching(/^recharts-scatter-.+/),
            name: undefined,
            payload: {
              x: 7,
            },
            type: undefined,
            unit: '',
            value: 7,
          },
          {
            dataKey: 'x',
            graphicalItemId: expect.stringMatching(/^recharts-scatter-.+/),
            name: undefined,
            payload: {
              x: 7,
            },
            type: undefined,
            unit: '',
            value: 7,
          },
        ],
        [
          {
            dataKey: 'x',
            graphicalItemId: expect.stringMatching(/^recharts-scatter-.+/),
            name: undefined,
            payload: {
              x: 8,
            },
            type: undefined,
            unit: '',
            value: 8,
          },
          {
            dataKey: 'x',
            graphicalItemId: expect.stringMatching(/^recharts-scatter-.+/),
            name: undefined,
            payload: {
              x: 8,
            },
            type: undefined,
            unit: '',
            value: 8,
          },
        ],
        [
          {
            dataKey: 'x',
            graphicalItemId: expect.stringMatching(/^recharts-scatter-.+/),
            name: undefined,
            payload: {
              x: 9,
            },
            type: undefined,
            unit: '',
            value: 9,
          },
          {
            dataKey: 'x',
            graphicalItemId: expect.stringMatching(/^recharts-scatter-.+/),
            name: undefined,
            payload: {
              x: 9,
            },
            type: undefined,
            unit: '',
            value: 9,
          },
        ],
      ],
      [
        [
          {
            dataKey: 'y',
            graphicalItemId: expect.stringMatching(/^recharts-scatter-.+/),
            name: undefined,
            payload: {
              y: 70,
            },
            type: undefined,
            unit: '',
            value: 70,
          },
          {
            dataKey: 'y',
            graphicalItemId: expect.stringMatching(/^recharts-scatter-.+/),
            name: undefined,
            payload: {
              y: 70,
            },
            type: undefined,
            unit: '',
            value: 70,
          },
        ],
        [
          {
            dataKey: 'y',
            graphicalItemId: expect.stringMatching(/^recharts-scatter-.+/),
            name: undefined,
            payload: {
              y: 80,
            },
            type: undefined,
            unit: '',
            value: 80,
          },
          {
            dataKey: 'y',
            graphicalItemId: expect.stringMatching(/^recharts-scatter-.+/),
            name: undefined,
            payload: {
              y: 80,
            },
            type: undefined,
            unit: '',
            value: 80,
          },
        ],
        [
          {
            dataKey: 'y',
            graphicalItemId: expect.stringMatching(/^recharts-scatter-.+/),
            name: undefined,
            payload: {
              y: 90,
            },
            type: undefined,
            unit: '',
            value: 90,
          },
          {
            dataKey: 'y',
            graphicalItemId: expect.stringMatching(/^recharts-scatter-.+/),
            name: undefined,
            payload: {
              y: 90,
            },
            type: undefined,
            unit: '',
            value: 90,
          },
        ],
      ],
    ]);
  });

  it('should return all payloads in PieChart', () => {
    const spy = vi.fn();
    const Comp = (): null => {
      const tooltipData = useAppSelector(selectTooltipState)?.tooltipItemPayloads.map(tp => tp.dataDefinedOnItem);
      spy(tooltipData);
      return null;
    };
    rechartsTestRender(
      <PieChart width={100} height={100}>
        <Comp />
        <Pie data={[{ x: 1 }, { x: 2 }, { x: 3 }]} dataKey="x" id="pie-1" />
        <Pie data={[{ y: 10 }, { y: 20 }, { y: 30 }]} dataKey="y" id="pie-2" />
      </PieChart>,
    );
    expect(spy).toHaveBeenCalledTimes(2);
    expectLastCalledWith(spy, [
      [
        [
          {
            color: '#808080',
            dataKey: 'x',
            fill: '#808080',
            name: 0,
            payload: { x: 1 },
            type: undefined,
            value: 1,
            graphicalItemId: 'pie-1',
          },
        ],
        [
          {
            color: '#808080',
            dataKey: 'x',
            fill: '#808080',
            name: 1,
            payload: { x: 2 },
            type: undefined,
            value: 2,
            graphicalItemId: 'pie-1',
          },
        ],
        [
          {
            color: '#808080',
            dataKey: 'x',
            fill: '#808080',
            name: 2,
            payload: { x: 3 },
            type: undefined,
            value: 3,
            graphicalItemId: 'pie-1',
          },
        ],
      ],
      [
        [
          {
            color: '#808080',
            dataKey: 'y',
            fill: '#808080',
            name: 0,
            payload: { y: 10 },
            type: undefined,
            value: 10,
            graphicalItemId: 'pie-2',
          },
        ],
        [
          {
            color: '#808080',
            dataKey: 'y',
            fill: '#808080',
            name: 1,
            payload: { y: 20 },
            type: undefined,
            value: 20,
            graphicalItemId: 'pie-2',
          },
        ],
        [
          {
            color: '#808080',
            dataKey: 'y',
            fill: '#808080',
            name: 2,
            payload: { y: 30 },
            type: undefined,
            value: 30,
            graphicalItemId: 'pie-2',
          },
        ],
      ],
    ]);
  });
});
