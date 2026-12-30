import {
  AnyAction,
  createAction,
  createListenerMiddleware,
  isAnyOf,
  ListenerEffectAPI,
  ListenerMiddlewareInstance,
  PayloadAction,
  ThunkDispatch,
} from '@reduxjs/toolkit';
import { AppDispatch, RechartsRootState } from './store';
import {
  mouseLeaveChart,
  setActiveClickItemIndex,
  setMouseClickAxisIndex,
  setMouseOverAxisIndex,
} from './tooltipSlice';
import { selectActivePropsFromChartPointer } from './selectors/selectActivePropsFromChartPointer';
import { selectTooltipEventType } from './selectors/selectTooltipEventType';
import { touchStartAction } from './touchEventsMiddleware';

import { getRelativeCoordinate } from '../util/getRelativeCoordinate';
import { RelativePointer, HTMLMousePointer } from '../util/types';

export const mouseClickAction = createAction<HTMLMousePointer>('mouseClick');

export const mouseClickMiddleware: ListenerMiddlewareInstance<
  RechartsRootState,
  ThunkDispatch<RechartsRootState, unknown, AnyAction>,
  unknown
> = createListenerMiddleware<RechartsRootState>();

// TODO: there's a bug here when you click the chart the activeIndex resets to zero
mouseClickMiddleware.startListening({
  actionCreator: mouseClickAction,
  effect: (action: PayloadAction<HTMLMousePointer>, listenerApi: ListenerEffectAPI<RechartsRootState, AppDispatch>) => {
    const chartPointer = getRelativeCoordinate(action.payload);
    const state = listenerApi.getState();
    const activeProps = selectActivePropsFromChartPointer(state, chartPointer);
    if (activeProps?.activeIndex != null) {
      listenerApi.dispatch(
        setMouseClickAxisIndex({
          activeIndex: activeProps.activeIndex,
          activeDataKey: undefined,
          activeCoordinate: activeProps.activeCoordinate,
        }),
      );
    }
    const isAwayFromData =
      activeProps?.activeIndex == null || selectTooltipEventType(state, state.tooltip.settings.shared) === 'item';
    state.tooltipTargets?.trackPointer(listenerApi, 'click', chartPointer, isAwayFromData);
  },
});

mouseClickMiddleware.startListening({
  actionCreator: setActiveClickItemIndex,
  effect: (_action, listenerApi: ListenerEffectAPI<RechartsRootState, AppDispatch>) => {
    listenerApi.getState().tooltipTargets?.trackItemClick(listenerApi);
  },
});

export const mouseMoveAction = createAction<HTMLMousePointer>('mouseMove');

/**
 * Creates the middleware that throttles mousemove events and turns them into tooltip updates.
 *
 * Each chart store must get its own instance, because the throttling state below belongs to one chart.
 * If it were shared, a mousemove in one chart would cancel the pending update of another chart.
 *
 * @returns a new listener middleware with its own throttling state
 */
export function createMouseMoveMiddleware(): ListenerMiddlewareInstance<RechartsRootState> {
  const mouseMoveMiddleware = createListenerMiddleware<RechartsRootState>();

  /*
   * This single rafId is safe because:
   * 1. Each chart has its own Redux store instance with its own instance of this middleware
   * 2. mouseMoveAction only fires from one DOM element (the chart wrapper)
   * 3. Rapid mousemove events from the same element SHOULD debounce - we only care about the latest position
   * This is different from externalEventsMiddleware which handles multiple event types
   * (click, mouseenter, mouseleave, etc.) that should NOT cancel each other.
   */
  let rafId: number | null = null;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  let latestChartPointer: RelativePointer | null = null;

  /*
   * A mousemove that is still waiting for its frame or timeout must not run after the mouse has left the chart,
   * otherwise it would show the tooltip again right after mouseLeaveChart has hidden it.
   * It must not run after a finger has touched the chart either, because the touch then controls the tooltip.
   */
  mouseMoveMiddleware.startListening({
    matcher: isAnyOf(mouseLeaveChart, touchStartAction),
    effect: (action, listenerApi: ListenerEffectAPI<RechartsRootState, AppDispatch>) => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      latestChartPointer = null;
      if (mouseLeaveChart.match(action)) {
        listenerApi.getState().tooltipTargets?.trackPointer(listenerApi, 'hover', undefined);
      }
    },
  });

  mouseMoveMiddleware.startListening({
    actionCreator: mouseMoveAction,
    effect: (
      action: PayloadAction<HTMLMousePointer>,
      listenerApi: ListenerEffectAPI<RechartsRootState, AppDispatch>,
    ) => {
      const mousePointer = action.payload;

      const state = listenerApi.getState();
      const { throttleDelay, throttledEvents } = state.eventSettings;
      const isThrottled = throttledEvents === 'all' || throttledEvents?.includes('mousemove');

      // Cancel any pending execution
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (timeoutId !== null && (typeof throttleDelay !== 'number' || !isThrottled)) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }

      /*
       * Here it is important to resolve the chart pointer _before_ the callback,
       * because once we leave the current event loop, the mousePointer event object will lose
       * reference to currentTarget which getRelativeCoordinate uses.
       */
      latestChartPointer = getRelativeCoordinate(mousePointer);
      const callback = () => {
        /*
         * Here we read a fresh state again inside the callback to ensure we have the latest state values
         * after any potential actions that may have been dispatched between the original event and this callback.
         */
        const currentState = listenerApi.getState();
        const tooltipEventType = selectTooltipEventType(currentState, currentState.tooltip.settings.shared);
        const chartPointer = latestChartPointer;
        if (!chartPointer) {
          rafId = null;
          timeoutId = null;
          return;
        }

        /*
         * This functionality only applies to charts that have axes.
         * Graphical items have its own mouse events handling mechanism where they attach events directly to the items.
         */
        if (tooltipEventType === 'axis') {
          const activeProps = selectActivePropsFromChartPointer(currentState, chartPointer);
          if (activeProps?.activeIndex != null) {
            listenerApi.dispatch(
              setMouseOverAxisIndex({
                activeIndex: activeProps.activeIndex,
                activeDataKey: undefined,
                activeCoordinate: activeProps.activeCoordinate,
              }),
            );
          } else {
            // this is needed to clear tooltip state when the mouse moves out of the inRange (svg - offset) function, but not yet out of the svg
            listenerApi.dispatch(mouseLeaveChart());
          }
        }
        // after mouseLeaveChart, because a shape can be outside of the axis range
        listenerApi.getState().tooltipTargets?.trackPointer(listenerApi, 'hover', chartPointer);
        rafId = null;
        timeoutId = null;
      };

      if (!isThrottled) {
        callback();
        return;
      }

      if (throttleDelay === 'raf') {
        rafId = requestAnimationFrame(callback);
      } else if (typeof throttleDelay === 'number') {
        if (timeoutId === null) {
          timeoutId = setTimeout(callback, throttleDelay);
        }
      }
    },
  });

  return mouseMoveMiddleware;
}
