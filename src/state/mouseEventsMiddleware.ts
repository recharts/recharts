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
  setAxisInteractionPointer,
  setMouseClickAxisPointer,
  setMouseOverAxisPointer,
} from './tooltipSlice';
import { selectActivePropsFromChartPointer } from './selectors/selectActivePropsFromChartPointer';
import { selectTooltipEventType } from './selectors/selectTooltipEventType';
import { selectResolvedAxisInteractionState, selectTooltipAxisTicks } from './selectors/tooltipSelectors';
import { selectPolarViewBox } from './selectors/polarAxisSelectors';
import { selectChartLayout } from '../context/chartLayoutContext';
import { setAxisViewport, setZoom } from './zoomSlice';
import { setChartSize, setLayout, setMargin } from './layoutSlice';
import { updateXAxisHeight, updateYAxisWidth } from './cartesianAxisSlice';
import { setLegendSettings, setLegendSize } from './legendSlice';
import { setBrushSettings } from './brushSlice';

import { getRelativeCoordinate } from '../util/getRelativeCoordinate';
import { polarToCartesian } from '../util/PolarUtils';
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
    const pointer = getRelativeCoordinate(mousePointer);
    const activeProps = selectActivePropsFromChartPointer(listenerApi.getState(), pointer);
    if (activeProps?.activeIndex != null) {
      listenerApi.dispatch(
        setMouseClickAxisPointer({
          pointer,
          activeCoordinate: activeProps.activeCoordinate,
        }),
      );
    }
  },
});

export const mouseMoveAction = createAction<HTMLMousePointer>('mouseMove');

const geometryChanged = isAnyOf(
  setAxisViewport,
  setZoom,
  setChartSize,
  setMargin,
  setLayout,
  updateYAxisWidth,
  updateXAxisHeight,
  setLegendSize,
  setLegendSettings,
  setBrushSettings,
);

function pointerForIndex(
  state: RechartsRootState,
  index: string,
  pointer: RelativePointer,
): RelativePointer | undefined {
  const tick = selectTooltipAxisTicks(state)?.find(entry => String(entry.index) === String(index));
  if (tick == null) {
    return undefined;
  }
  const layout = selectChartLayout(state);
  if (layout === 'horizontal') {
    return { relativeX: tick.coordinate, relativeY: pointer.relativeY };
  }
  if (layout === 'vertical') {
    return { relativeX: pointer.relativeX, relativeY: tick.coordinate };
  }
  const viewBox = selectPolarViewBox(state);
  if (viewBox == null) {
    return undefined;
  }
  const radius = layout === 'centric' ? (viewBox.innerRadius + viewBox.outerRadius) / 2 : tick.coordinate;
  const angle = layout === 'centric' ? tick.coordinate : (viewBox.startAngle + viewBox.endAngle) / 2;
  const point = polarToCartesian(viewBox.cx, viewBox.cy, radius, angle);
  return { relativeX: point.x, relativeY: point.y };
}

function reanchorAxisPointers(listenerApi: ListenerEffectAPI<RechartsRootState, AppDispatch>): void {
  const before = listenerApi.getOriginalState();
  const after = listenerApi.getState();
  const resolved = selectResolvedAxisInteractionState(before);
  (['hover', 'click'] as const).forEach(trigger => {
    const previous = before.tooltip.axisInteraction[trigger];
    const { index } = resolved[trigger];
    const oldPointer = previous.pointer;
    if ((!previous.active && before.tooltip.settings.active !== true) || oldPointer == null || index == null) {
      return;
    }
    const pointer = pointerForIndex(after, index, oldPointer);
    if (pointer == null || (pointer.relativeX === oldPointer.relativeX && pointer.relativeY === oldPointer.relativeY)) {
      return;
    }
    listenerApi.dispatch(setAxisInteractionPointer({ trigger, pointer }));
  });
}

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

  mouseMoveMiddleware.startListening({
    matcher: geometryChanged,
    effect: (_action, listenerApi) => {
      reanchorAxisPointers(listenerApi);
    },
  });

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
   */
  mouseMoveMiddleware.startListening({
    actionCreator: mouseLeaveChart,
    effect: () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      latestChartPointer = null;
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
        if (!latestChartPointer) {
          rafId = null;
          timeoutId = null;
          return;
        }

        /*
         * This functionality only applies to charts that have axes.
         * Graphical items have its own mouse events handling mechanism where they attach events directly to the items.
         */
        if (tooltipEventType === 'axis') {
          const activeProps = selectActivePropsFromChartPointer(currentState, latestChartPointer);
          if (activeProps?.activeIndex != null) {
            listenerApi.dispatch(
              setMouseOverAxisPointer({
                pointer: latestChartPointer,
                activeCoordinate: activeProps.activeCoordinate,
              }),
            );
          } else {
            // this is needed to clear tooltip state when the mouse moves out of the inRange (svg - offset) function, but not yet out of the svg
            listenerApi.dispatch(mouseLeaveChart());
          }
        }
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
