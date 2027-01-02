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
import { mouseLeaveChart, setMouseClickAxisIndex, setMouseOverAxisIndex } from './tooltipSlice';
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
    const mousePointer = action.payload;
    const activeProps = selectActivePropsFromChartPointer(listenerApi.getState(), getRelativeCoordinate(mousePointer));
    if (activeProps?.activeIndex != null) {
      listenerApi.dispatch(
        setMouseClickAxisIndex({
          activeIndex: activeProps.activeIndex,
          activeDataKey: undefined,
          activeCoordinate: activeProps.activeCoordinate,
        }),
      );
    }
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
    effect: action => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      const preserveMoveCooldown = mouseLeaveChart.match(action) && action.payload?.preserveMoveCooldown;
      if (timeoutId !== null && !preserveMoveCooldown) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      latestChartPointer = null;
    },
  });

  mouseMoveMiddleware.startListening({
    matcher: isAnyOf(mouseMoveAction, mouseClickAction),
    effect: (action, listenerApi: ListenerEffectAPI<RechartsRootState, AppDispatch>) => {
      // Flush a pending move before onClick reads the hover state. A click on its own should not start a hover.
      const isClick = action.type === mouseClickAction.type;
      if (isClick && !latestChartPointer) {
        return;
      }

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
      if (!isClick) {
        latestChartPointer = getRelativeCoordinate(action.payload);
      }
      const callback = () => {
        // A click consumes the pending move, but the next move must still share the original
        // timeout with the trailing onMouseMove callback in externalEventsMiddleware.
        rafId = null;
        if (!isClick) {
          timeoutId = null;
        }
        const chartPointer = latestChartPointer;
        latestChartPointer = null;
        if (!chartPointer) {
          return;
        }

        /*
         * Here we read a fresh state again inside the callback to ensure we have the latest state values
         * after any potential actions that may have been dispatched between the original event and this callback.
         */
        const currentState = listenerApi.getState();
        const tooltipEventType = selectTooltipEventType(currentState, currentState.tooltip.settings.shared);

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
            // A click-flushed move outside the plot must keep the pending numeric deadline.
            listenerApi.dispatch(mouseLeaveChart(isClick ? { preserveMoveCooldown: true } : undefined));
          }
        }
      };

      if (isClick || !isThrottled) {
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
