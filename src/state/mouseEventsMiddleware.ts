import {
  AnyAction,
  createAction,
  createListenerMiddleware,
  ListenerEffectAPI,
  ListenerMiddlewareInstance,
  PayloadAction,
  ThunkDispatch,
} from '@reduxjs/toolkit';
import { AppDispatch, RechartsRootState } from './store';
import {
  mouseLeaveChart,
  setAxisInteractionAnchor,
  setMouseClickAxisPointer,
  setMouseOverAxisPointer,
} from './tooltipSlice';
import { selectActivePropsFromChartPointer } from './selectors/selectActivePropsFromChartPointer';
import { selectTooltipEventType } from './selectors/selectTooltipEventType';
import { selectResolvedAxisInteractionState, selectTooltipAxisTicks } from './selectors/tooltipSelectors';
import { selectPolarViewBox } from './selectors/polarAxisSelectors';
import { selectChartLayout } from '../context/chartLayoutContext';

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

const tooltipPassiveSlices = new Set(['eventSettings', 'renderedTicks', 'tooltip', 'zIndex']);
function geometryChanged(before: RechartsRootState, after: RechartsRootState): boolean {
  const beforeSlices: Record<string, unknown> = before;
  const afterSlices: Record<string, unknown> = after;
  const changed = Object.keys(beforeSlices).some(
    key => !tooltipPassiveSlices.has(key) && beforeSlices[key] !== afterSlices[key],
  );
  return changed || before.tooltip.settings !== after.tooltip.settings;
}
function clampToSector(angle: number, startAngle: number, endAngle: number): number {
  const turn = Math.floor(Math.min(startAngle, endAngle) / 360) * 360;
  const lower = Math.min(startAngle, endAngle) - turn;
  const upper = Math.max(startAngle, endAngle) - turn;
  const candidate = angle - Math.floor((angle - lower) / 360) * 360;
  if (upper - lower >= 360 || candidate <= upper) return angle;
  return candidate - upper <= lower + 360 - candidate ? upper : lower + 360;
}
function pointerForIndex(
  before: RechartsRootState,
  after: RechartsRootState,
  index: string,
  pointer: RelativePointer,
): RelativePointer | undefined {
  const tick = selectTooltipAxisTicks(after)?.find(entry => String(entry.index) === String(index));
  if (tick == null) {
    return undefined;
  }
  const layout = selectChartLayout(after);
  if (layout === 'horizontal') {
    return { relativeX: tick.coordinate, relativeY: pointer.relativeY };
  }
  if (layout === 'vertical') {
    return { relativeX: pointer.relativeX, relativeY: tick.coordinate };
  }
  const viewBox = selectPolarViewBox(after);
  const oldViewBox = selectPolarViewBox(before);
  if (viewBox == null || oldViewBox == null) {
    return undefined;
  }
  const dx = pointer.relativeX - oldViewBox.cx;
  const dy = pointer.relativeY - oldViewBox.cy;
  const radius =
    layout === 'centric'
      ? Math.min(viewBox.outerRadius, Math.max(viewBox.innerRadius, Math.hypot(dx, dy)))
      : tick.coordinate;
  const pointerAngle = (Math.atan2(-dy, dx) * 180) / Math.PI;
  const angle =
    layout === 'centric' ? tick.coordinate : clampToSector(pointerAngle, viewBox.startAngle, viewBox.endAngle);
  const point = polarToCartesian(viewBox.cx, viewBox.cy, radius, angle);
  return { relativeX: point.x, relativeY: point.y };
}
function moveWithPolarCenter(
  before: RechartsRootState,
  after: RechartsRootState,
  pointer: RelativePointer,
): RelativePointer {
  const from = selectPolarViewBox(before);
  const to = selectPolarViewBox(after);
  if (from == null || to == null) {
    return pointer;
  }
  return { relativeX: pointer.relativeX + to.cx - from.cx, relativeY: pointer.relativeY + to.cy - from.cy };
}
function reanchorAxisPointers(listenerApi: ListenerEffectAPI<RechartsRootState, AppDispatch>): void {
  const before = listenerApi.getOriginalState();
  const after = listenerApi.getState();
  (['hover', 'click'] as const).forEach(trigger => {
    const { active, anchor, pointer } = before.tooltip.axisInteraction[trigger];
    if (pointer == null) {
      return;
    }
    const index = anchor?.index ?? selectResolvedAxisInteractionState(before)[trigger].index;
    if (index == null) {
      return;
    }
    const oldPointer = anchor?.pointer ?? pointer;
    const movedPointer = pointerForIndex(before, after, index, oldPointer);
    const newPointer = movedPointer ?? moveWithPolarCenter(before, after, oldPointer);
    if (
      anchor != null &&
      newPointer.relativeX === oldPointer.relativeX &&
      newPointer.relativeY === oldPointer.relativeY
    ) {
      return;
    }
    const coordinate =
      active && movedPointer != null
        ? selectActivePropsFromChartPointer(after, movedPointer)?.activeCoordinate
        : undefined;
    listenerApi.dispatch(setAxisInteractionAnchor({ trigger, anchor: { index, pointer: newPointer }, coordinate }));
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
    predicate: (_action, currentState, originalState) => geometryChanged(originalState, currentState),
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
