/*
 * These tests record how Recharts decides today which interaction source drives the Tooltip:
 * mouse hover, mouse click, touch, keyboard, synchronisation, `defaultIndex` and the `active` prop.
 *
 * They describe current behaviour, not desired behaviour. Some of it is surprising or looks like a bug;
 * those tests still assert what the code does today, and a comment names the related issue or PR.
 * When the behaviour changes on purpose, update the test together with the change.
 *
 * Context: https://github.com/recharts/recharts/issues/784 (proposal for a `trigger` priority object).
 */
import React, { ComponentType, ReactNode } from 'react';
import { act, fireEvent } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { produce } from 'immer';
import { Line, LineChart, Tooltip, TooltipProps, XAxis } from '../../../src';
import { PageData } from '../../_data';
import { createSelectorTestCase, createSynchronisedSelectorTestCase } from '../../helper/createSelectorTestCase';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { assertNotNull } from '../../helper/assertNotNull';
import { userEventSetup } from '../../helper/userEventSetup';
import {
  expectTooltipNotVisible,
  expectTooltipPayload,
  hideTooltip,
  showTooltip,
  showTooltipClick,
  showTooltipOnCoordinateTouch,
} from './tooltipTestHelpers';
import { lineChartMouseHoverTooltipSelector } from './tooltipMouseHoverSelectors';
import {
  combineTooltipInteractionState,
  ResolvedAxisInteraction,
} from '../../../src/state/selectors/combiners/combineTooltipInteractionState';
import { initialState, noInteraction, TooltipInteractionState, TooltipState } from '../../../src/state/tooltipSlice';
import { RechartsRootState } from '../../../src/state/store';

/*
 * PageData: Page A uv 400, Page B uv 300, Page C uv 300, Page D uv 200, Page E uv 278, Page F uv 189.
 * With the mocked bounding rect below, `showTooltip` (clientX 200) hovers Page C, index 2.
 */
const hoveredLabel = 'Page C';
const hoveredContent = ['uv : 300'];
const defaultIndexLabel = 'Page D';
const defaultIndexContent = ['uv : 200'];
const firstLabel = 'Page A';
const firstContent = ['uv : 400'];
const secondLabel = 'Page B';
const secondContent = ['uv : 300'];

const selectKeyboardInteraction = (state: RechartsRootState) => state.tooltip.keyboardInteraction;
const selectSyncInteractionActive = (state: RechartsRootState) => state.tooltip.syncInteraction.active;

function renderLineChart(tooltipProps: Pick<TooltipProps<number, string>, 'active' | 'defaultIndex' | 'trigger'>) {
  const Chart: ComponentType<{ children: ReactNode }> = ({ children }) => (
    <LineChart width={400} height={400} data={PageData}>
      <Line isAnimationActive={false} dataKey="uv" />
      <XAxis dataKey="name" />
      <Tooltip {...tooltipProps} />
      {children}
    </LineChart>
  );
  return createSelectorTestCase(Chart)(selectKeyboardInteraction);
}

function getSurface(container: Element): SVGElement {
  const surface = container.querySelector('.recharts-wrapper > svg.recharts-surface');
  assertNotNull(surface);
  if (!(surface instanceof SVGElement)) {
    throw new Error('Expected the chart surface to be an SVGElement');
  }
  return surface;
}

function focusChart(container: Element) {
  const surface = getSurface(container);
  act(() => {
    surface.focus();
  });
}

function blurChart(container: Element) {
  const surface = getSurface(container);
  act(() => {
    surface.blur();
  });
}

function pressKey(container: Element, key: string) {
  const surface = getSurface(container);
  act(() => {
    fireEvent.keyDown(surface, { key });
    vi.runOnlyPendingTimers();
  });
}

function mouseLeave(container: Element) {
  hideTooltip(container, lineChartMouseHoverTooltipSelector);
  act(() => {
    vi.runOnlyPendingTimers();
  });
}

function interaction(index: string, coordinate = { x: 1, y: 2 }): TooltipInteractionState {
  return { active: true, index, dataKey: undefined, graphicalItemId: undefined, coordinate };
}

function inactive(state: TooltipInteractionState): TooltipInteractionState {
  return { ...state, active: false };
}

function tooltipState(recipe: (draft: TooltipState) => void): TooltipState {
  return produce(initialState, recipe);
}

describe('Tooltip interaction priority (current behaviour)', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 100, height: 100 });
  });

  describe('combineTooltipInteractionState read-time order', () => {
    const mouse = interaction('1', { x: 10, y: 10 });
    const keyboard = interaction('2', { x: 20, y: 20 });
    const sync = { ...interaction('3', { x: 30, y: 30 }), label: 'sync', sourceViewBox: undefined };
    const noAxis: ResolvedAxisInteraction = { hover: noInteraction, click: noInteraction };

    it('returns no interaction when tooltipEventType is undefined', () => {
      const state = tooltipState(() => {});
      expect(
        combineTooltipInteractionState(state, undefined, 'hover', '4', undefined, {
          hover: mouse,
          click: noInteraction,
        }),
      ).toBe(noInteraction);
    });

    it('active mouse channel beats active keyboard and active sync', () => {
      const state = tooltipState(draft => {
        draft.keyboardInteraction = keyboard;
        draft.syncInteraction = sync;
      });
      const resolvedAxis: ResolvedAxisInteraction = { hover: mouse, click: noInteraction };
      expect(combineTooltipInteractionState(state, 'axis', 'hover', '4', undefined, resolvedAxis)).toBe(
        resolvedAxis.hover,
      );
    });

    it('picks the mouse channel by trigger and tooltip event type', () => {
      const state = tooltipState(draft => {
        draft.itemInteraction.hover = interaction('3');
        draft.itemInteraction.click = interaction('4');
      });
      const resolvedAxis: ResolvedAxisInteraction = { hover: interaction('1'), click: interaction('2') };
      expect(combineTooltipInteractionState(state, 'axis', 'hover', undefined, undefined, resolvedAxis).index).toBe(
        '1',
      );
      expect(combineTooltipInteractionState(state, 'axis', 'click', undefined, undefined, resolvedAxis).index).toBe(
        '2',
      );
      expect(combineTooltipInteractionState(state, 'item', 'hover', undefined, undefined, resolvedAxis).index).toBe(
        '3',
      );
      expect(combineTooltipInteractionState(state, 'item', 'click', undefined, undefined, resolvedAxis).index).toBe(
        '4',
      );
    });

    it('active hover is ignored when trigger=click', () => {
      const state = tooltipState(draft => {
        draft.keyboardInteraction = keyboard;
      });
      const resolvedAxis: ResolvedAxisInteraction = { hover: mouse, click: noInteraction };
      expect(combineTooltipInteractionState(state, 'axis', 'click', undefined, undefined, resolvedAxis)).toBe(
        state.keyboardInteraction,
      );
    });

    it('active keyboard beats active sync', () => {
      const state = tooltipState(draft => {
        draft.keyboardInteraction = keyboard;
        draft.syncInteraction = sync;
      });
      expect(combineTooltipInteractionState(state, 'axis', 'hover', '4', undefined, noAxis)).toBe(
        state.keyboardInteraction,
      );
    });

    it('active sync is used when mouse and keyboard are inactive, and beats defaultIndex', () => {
      const state = tooltipState(draft => {
        draft.syncInteraction = sync;
      });
      expect(combineTooltipInteractionState(state, 'axis', 'hover', '4', undefined, noAxis)).toBe(
        state.syncInteraction,
      );
    });

    it('active sync without an index is skipped', () => {
      const state = tooltipState(draft => {
        draft.syncInteraction = { ...sync, index: null };
      });
      expect(combineTooltipInteractionState(state, 'axis', 'hover', '4', undefined, noAxis).index).toBe('4');
    });

    it('restores the last mouse position when the mouse had an index and settings.active=true', () => {
      const state = tooltipState(draft => {
        draft.keyboardInteraction = inactive(keyboard);
        draft.settings.active = true;
      });
      const resolvedAxis: ResolvedAxisInteraction = { hover: inactive(mouse), click: noInteraction };
      expect(combineTooltipInteractionState(state, 'axis', 'hover', '4', undefined, resolvedAxis)).toEqual({
        ...mouse,
        active: true,
      });
    });

    it('does not restore the last keyboard position when settings.active=true', () => {
      const state = tooltipState(draft => {
        draft.keyboardInteraction = inactive(keyboard);
        draft.settings.active = true;
      });
      expect(combineTooltipInteractionState(state, 'axis', 'hover', undefined, undefined, noAxis)).toEqual(
        noInteraction,
      );
    });

    it('uses defaultIndex when the mouse channel never had an index', () => {
      const state = tooltipState(draft => {
        draft.keyboardInteraction = inactive(keyboard);
        draft.syncInteraction = { ...sync, active: false };
      });
      expect(combineTooltipInteractionState(state, 'axis', 'hover', '4', undefined, noAxis)).toEqual({
        active: true,
        coordinate: undefined,
        dataKey: undefined,
        index: '4',
        graphicalItemId: undefined,
      });
    });

    it('ignores defaultIndex once the mouse channel had an index, and keeps only its coordinate', () => {
      const resolvedAxis: ResolvedAxisInteraction = { hover: inactive(mouse), click: noInteraction };
      expect(combineTooltipInteractionState(initialState, 'axis', 'hover', '4', undefined, resolvedAxis)).toEqual({
        ...noInteraction,
        coordinate: mouse.coordinate,
      });
    });

    it('hover history does not shadow defaultIndex under trigger=click, only click history does', () => {
      const hoverHistory: ResolvedAxisInteraction = { hover: inactive(mouse), click: noInteraction };
      expect(combineTooltipInteractionState(initialState, 'axis', 'click', '4', undefined, hoverHistory).index).toBe(
        '4',
      );

      const clickHistory: ResolvedAxisInteraction = { hover: noInteraction, click: inactive(mouse) };
      expect(combineTooltipInteractionState(initialState, 'axis', 'click', '4', undefined, clickHistory).index).toBe(
        null,
      );
    });

    it('returns no interaction when nothing applies', () => {
      expect(combineTooltipInteractionState(initialState, 'axis', 'hover', undefined, undefined, noAxis)).toEqual(
        noInteraction,
      );
    });
  });

  describe('in a rendered chart', () => {
    describe('mouse beats keyboard', () => {
      it('hovering while the keyboard drives the tooltip switches the tooltip to the mouse', () => {
        const { container, spy } = renderLineChart({});
        focusChart(container);
        pressKey(container, 'ArrowRight');
        expectTooltipPayload(container, secondLabel, secondContent);

        showTooltip(container, lineChartMouseHoverTooltipSelector);
        expectTooltipPayload(container, hoveredLabel, hoveredContent);
        // the hover reducer turns the keyboard off, it does not only shadow it
        expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ active: false, index: '1' }));
      });

      /*
       * A resting pointer beats the keyboard: the arrow key moves keyboardInteraction,
       * but the active hover still wins at read time, so the tooltip does not move.
       * This is https://github.com/recharts/recharts/issues/7905,
       * which the open PR https://github.com/recharts/recharts/pull/7906 fixes.
       */
      it('pressing ArrowRight while the pointer rests on a point keeps the tooltip on the hovered point', () => {
        const { container, spy } = renderLineChart({});
        showTooltip(container, lineChartMouseHoverTooltipSelector);
        expectTooltipPayload(container, hoveredLabel, hoveredContent);

        focusChart(container);
        pressKey(container, 'ArrowRight');

        expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ active: true }));
        expectTooltipPayload(container, hoveredLabel, hoveredContent);
      });
    });

    describe('keyboard beats sync', () => {
      const renderSynced = createSynchronisedSelectorTestCase(
        ({ children }) => (
          <LineChart width={400} height={400} data={PageData} syncId="priority-sync">
            <Line isAnimationActive={false} dataKey="uv" />
            <XAxis dataKey="name" />
            <Tooltip />
            {children}
          </LineChart>
        ),
        ({ children }) => (
          <LineChart width={400} height={400} data={PageData} syncId="priority-sync">
            <Line isAnimationActive={false} dataKey="uv" />
            <XAxis dataKey="name" />
            <Tooltip />
            {children}
          </LineChart>
        ),
      );

      it('focusing chart B while chart A is hovered shows the keyboard index in chart B', () => {
        const { wrapperA, wrapperB, spyB } = renderSynced(selectSyncInteractionActive);
        showTooltip(wrapperA, lineChartMouseHoverTooltipSelector);
        expectTooltipPayload(wrapperB, hoveredLabel, hoveredContent);
        expect(spyB).toHaveBeenLastCalledWith(true);

        focusChart(wrapperB);
        expectTooltipPayload(wrapperB, firstLabel, firstContent);
      });
    });

    describe('defaultIndex', () => {
      it('is shown before any interaction', () => {
        const { container } = renderLineChart({ defaultIndex: 3 });
        expectTooltipPayload(container, defaultIndexLabel, defaultIndexContent);
      });

      it('stays shadowed for good after the first hover: mouse leave hides the tooltip', () => {
        const { container } = renderLineChart({ defaultIndex: 3 });
        showTooltip(container, lineChartMouseHoverTooltipSelector);
        expectTooltipPayload(container, hoveredLabel, hoveredContent);

        mouseLeave(container);
        expectTooltipNotVisible(container);
      });

      it('comes back after keyboard blur when the mouse was never used', () => {
        const { container } = renderLineChart({ defaultIndex: 3 });
        focusChart(container);
        pressKey(container, 'ArrowRight');
        expectTooltipPayload(container, secondLabel, secondContent);

        blurChart(container);
        expectTooltipPayload(container, defaultIndexLabel, defaultIndexContent);
      });

      /*
       * Keyboard focus starts at index 0, not at defaultIndex, because `focusAction`
       * in keyboardEventsMiddleware always uses index '0' when the keyboard had no index.
       * https://github.com/recharts/recharts/pull/4070 intended defaultIndex to be the keyboard starting point.
       */
      it('is ignored by keyboard focus, which starts at index 0', () => {
        const { container, spy } = renderLineChart({ defaultIndex: 3 });
        focusChart(container);
        expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ active: true, index: '0' }));
        expectTooltipPayload(container, firstLabel, firstContent);

        pressKey(container, 'ArrowRight');
        expectTooltipPayload(container, secondLabel, secondContent);
      });

      describe('with synchronisation', () => {
        const renderSynced = createSynchronisedSelectorTestCase(
          ({ children }) => (
            <LineChart width={400} height={400} data={PageData} syncId="priority-default-index">
              <Line isAnimationActive={false} dataKey="uv" />
              <XAxis dataKey="name" />
              <Tooltip />
              {children}
            </LineChart>
          ),
          ({ children }) => (
            <LineChart width={400} height={400} data={PageData} syncId="priority-default-index">
              <Line isAnimationActive={false} dataKey="uv" />
              <XAxis dataKey="name" />
              <Tooltip defaultIndex={3} />
              {children}
            </LineChart>
          ),
        );

        it('comes back in chart B after the sync source sends inactive', () => {
          const { wrapperA, wrapperB } = renderSynced();
          expectTooltipPayload(wrapperB, defaultIndexLabel, defaultIndexContent);

          showTooltip(wrapperA, lineChartMouseHoverTooltipSelector);
          expectTooltipPayload(wrapperB, hoveredLabel, hoveredContent);

          mouseLeave(wrapperA);
          expectTooltipPayload(wrapperB, defaultIndexLabel, defaultIndexContent);
        });
      });
    });

    describe('trigger=click', () => {
      it('hover does not show the tooltip', () => {
        const { container } = renderLineChart({ trigger: 'click' });
        showTooltip(container, lineChartMouseHoverTooltipSelector);
        expectTooltipNotVisible(container);
      });

      it('hover turns off a keyboard-driven tooltip', () => {
        const { container, spy } = renderLineChart({ trigger: 'click' });
        focusChart(container);
        pressKey(container, 'ArrowRight');
        expectTooltipPayload(container, secondLabel, secondContent);

        showTooltip(container, lineChartMouseHoverTooltipSelector);
        expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ active: false, index: '1' }));
        expectTooltipNotVisible(container);
      });

      it('hover history does not shadow defaultIndex; click history does', () => {
        const { container } = renderLineChart({ trigger: 'click', defaultIndex: 3 });
        expectTooltipPayload(container, defaultIndexLabel, defaultIndexContent);

        showTooltip(container, lineChartMouseHoverTooltipSelector);
        mouseLeave(container);
        expectTooltipPayload(container, defaultIndexLabel, defaultIndexContent);

        showTooltipClick(container, lineChartMouseHoverTooltipSelector);
        expectTooltipPayload(container, hoveredLabel, hoveredContent);
      });

      describe('with synchronisation', () => {
        const renderSynced = createSynchronisedSelectorTestCase(
          ({ children }) => (
            <LineChart width={400} height={400} data={PageData} syncId="priority-click">
              <Line isAnimationActive={false} dataKey="uv" />
              <XAxis dataKey="name" />
              <Tooltip />
              {children}
            </LineChart>
          ),
          ({ children }) => (
            <LineChart width={400} height={400} data={PageData} syncId="priority-click">
              <Line isAnimationActive={false} dataKey="uv" />
              <XAxis dataKey="name" />
              <Tooltip trigger="click" />
              {children}
            </LineChart>
          ),
        );

        it('hovering chart B hides the tooltip synced from chart A', () => {
          const { wrapperA, wrapperB, spyB } = renderSynced(selectSyncInteractionActive);
          showTooltip(wrapperA, lineChartMouseHoverTooltipSelector);
          expectTooltipPayload(wrapperB, hoveredLabel, hoveredContent);

          showTooltip(wrapperB, lineChartMouseHoverTooltipSelector);
          expect(spyB).toHaveBeenLastCalledWith(false);
          expectTooltipNotVisible(wrapperB);
        });
      });
    });

    describe('touch uses the hover slots', () => {
      it('touch beats the keyboard, like hover', () => {
        const { container, spy } = renderLineChart({});
        focusChart(container);
        pressKey(container, 'ArrowRight');
        expectTooltipPayload(container, secondLabel, secondContent);

        showTooltipOnCoordinateTouch(container, lineChartMouseHoverTooltipSelector, { clientX: 200, clientY: 200 });
        expectTooltipPayload(container, hoveredLabel, hoveredContent);
        expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ active: false }));
      });

      it('touch shadows defaultIndex, like hover', () => {
        const { container } = renderLineChart({ defaultIndex: 3 });
        showTooltipOnCoordinateTouch(container, lineChartMouseHoverTooltipSelector, { clientX: 200, clientY: 200 });
        expectTooltipPayload(container, hoveredLabel, hoveredContent);
      });

      it('touch is not shown under trigger=click, like hover', () => {
        const { container } = renderLineChart({ trigger: 'click' });
        showTooltipOnCoordinateTouch(container, lineChartMouseHoverTooltipSelector, { clientX: 200, clientY: 200 });
        expectTooltipNotVisible(container);
      });
    });

    describe('Tooltip active prop', () => {
      it('active=false hides the tooltip for hover, keyboard and defaultIndex', () => {
        const { container } = renderLineChart({ active: false, defaultIndex: 3 });
        expectTooltipNotVisible(container);
        focusChart(container);
        pressKey(container, 'ArrowRight');
        expectTooltipNotVisible(container);
        showTooltip(container, lineChartMouseHoverTooltipSelector);
        expectTooltipNotVisible(container);
      });

      it('active=true does not show anything before the first interaction', () => {
        const { container } = renderLineChart({ active: true });
        expectTooltipNotVisible(container);
      });

      it('active=true shows defaultIndex', () => {
        const { container } = renderLineChart({ active: true, defaultIndex: 3 });
        expectTooltipPayload(container, defaultIndexLabel, defaultIndexContent);
      });

      it('active=true keeps the last mouse position after mouse leave', () => {
        const { container } = renderLineChart({ active: true });
        showTooltip(container, lineChartMouseHoverTooltipSelector);
        mouseLeave(container);
        expectTooltipPayload(container, hoveredLabel, hoveredContent);
      });

      it('active=true does not keep the keyboard index after blur', () => {
        const { container } = renderLineChart({ active: true });
        focusChart(container);
        pressKey(container, 'ArrowRight');
        expectTooltipPayload(container, secondLabel, secondContent);

        blurChart(container);
        /*
         * The combiner only restores the mouse history under active=true. With no mouse history
         * there is no index, so there is no payload and no coordinate, and the tooltip hides
         * even though `finalIsActive` is true.
         */
        expectTooltipNotVisible(container);
      });
    });

    describe('sync sends the winning combined state', () => {
      function SyncedChart({ children, defaultIndex }: { children: ReactNode; defaultIndex?: number }) {
        return (
          <LineChart width={400} height={400} data={PageData} syncId="priority-send">
            <Line isAnimationActive={false} dataKey="uv" />
            <XAxis dataKey="name" />
            <Tooltip defaultIndex={defaultIndex} />
            {children}
          </LineChart>
        );
      }

      // Chart A has defaultIndex and mounts first.
      const renderDefaultIndexFirst = createSynchronisedSelectorTestCase(
        ({ children }) => <SyncedChart defaultIndex={3}>{children}</SyncedChart>,
        ({ children }) => <SyncedChart>{children}</SyncedChart>,
      );

      // Chart B has defaultIndex and mounts last.
      const renderDefaultIndexLast = createSynchronisedSelectorTestCase(
        ({ children }) => <SyncedChart>{children}</SyncedChart>,
        ({ children }) => <SyncedChart defaultIndex={3}>{children}</SyncedChart>,
      );

      it('defaultIndex in the chart that mounts last shows up in the other chart', () => {
        const { wrapperA, wrapperB, spyA } = renderDefaultIndexLast(selectSyncInteractionActive);
        expectTooltipPayload(wrapperB, defaultIndexLabel, defaultIndexContent);
        expect(spyA).toHaveBeenLastCalledWith(true);
        expectTooltipPayload(wrapperA, defaultIndexLabel, defaultIndexContent);
      });

      /*
       * Mount order matters: chart A sends its defaultIndex state from an effect during the first commit,
       * before chart B has subscribed to the sync event, and A does not send it again later.
       * So chart B never sees chart A's defaultIndex. No issue is known for this yet.
       */
      it('defaultIndex in the chart that mounts first does not reach the other chart', () => {
        const { wrapperA, wrapperB, spyB } = renderDefaultIndexFirst(selectSyncInteractionActive);
        expectTooltipPayload(wrapperA, defaultIndexLabel, defaultIndexContent);
        expect(spyB).toHaveBeenLastCalledWith(false);
        expectTooltipNotVisible(wrapperB);
      });

      it('keyboard navigation in chart A shows up in chart B', () => {
        const { wrapperA, wrapperB } = renderDefaultIndexFirst();
        focusChart(wrapperA);
        expectTooltipPayload(wrapperB, firstLabel, firstContent);
        pressKey(wrapperA, 'ArrowRight');
        expectTooltipPayload(wrapperB, secondLabel, secondContent);
      });
    });

    /*
     * A mouse click on an unfocused chart focuses it first, which fires `focusAction`
     * and turns the keyboard on at index 0. Then the click reducer turns the keyboard off again,
     * but keyboardInteraction.index stays '0', so the next arrow key starts from index 0
     * instead of the clicked point.
     * Related: https://github.com/recharts/recharts/issues/7115 and https://github.com/recharts/recharts/issues/6961
     */
    describe('mouse click on an unfocused chart', () => {
      it('turns the keyboard on at index 0, then the click turns it off and leaves index 0 behind', async () => {
        const user = userEventSetup();
        const { container, spy } = renderLineChart({});
        expect(spy).toHaveBeenLastCalledWith(noInteraction);

        await user.pointer({
          keys: '[MouseLeft]',
          target: getSurface(container),
          coords: { clientX: 200, clientY: 200 },
        });

        expect(spy).toHaveBeenCalledWith(expect.objectContaining({ active: true, index: '0' }));
        expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ active: false, index: '0' }));
        expect(document.activeElement).toBe(getSurface(container));

        mouseLeave(container);
        pressKey(container, 'ArrowRight');
        expectTooltipPayload(container, secondLabel, secondContent);
      });
    });
  });
});
