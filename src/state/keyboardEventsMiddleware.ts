import {
  AnyAction,
  createAction,
  isAnyOf,
  createListenerMiddleware,
  ListenerEffectAPI,
  ListenerMiddlewareInstance,
  ThunkDispatch,
} from '@reduxjs/toolkit';
import {
  addTooltipEntrySettings,
  replaceTooltipEntrySettings,
  setKeyboardInteraction,
  TooltipInteractionState,
} from './tooltipSlice';
import { Coordinate } from '../util/types';
import { AppDispatch, RechartsRootState } from './store';
import {
  selectTooltipAxisDomain,
  selectTooltipAxisTicks,
  selectTooltipDisplayedData,
} from './selectors/tooltipSelectors';
import { selectCoordinateForDefaultIndex } from './selectors/selectors';
import { AxisDirection, selectChartDirection, selectTooltipAxisDataKey } from './selectors/axisSelectors';
import { combineActiveTooltipIndex } from './selectors/combiners/combineActiveTooltipIndex';
import { selectTooltipEventType } from './selectors/selectTooltipEventType';
import { setAxisViewport, setZoom } from './zoomSlice';
import {
  findNearestVisibleIndex,
  findNextVisibleIndex,
  selectVisibleKeyboardIndex,
  VisibleKeyboardIndex,
} from './keyboardTooltipVisibility';

function coordinatesEqual(a: Coordinate | undefined, b: Coordinate | undefined): boolean {
  return a === b || (a != null && b != null && a.x === b.x && a.y === b.y);
}

export const keyDownAction = createAction<KeyboardEvent['key']>('keyDown');
export const focusAction = createAction('focus');
export const blurAction = createAction('blur');

/**
 * Converts an arrow key into a step through the data, taking the direction of the chart into account.
 *
 * - ArrowRight / ArrowLeft step forward / backward. They are flipped only for the `right-to-left` direction,
 *   that is a horizontal layout with a reversed XAxis. In a vertical layout they are never flipped,
 *   not even when the YAxis is reversed.
 * - ArrowDown / ArrowUp step along the categories of a vertical chart, and follow the direction of the YAxis.
 *   They are ignored in all other layouts, where the browser keeps their default.
 *
 * @param key the pressed key
 * @param direction the direction in which the data are laid out
 * @returns +1 for the next data point, -1 for the previous one, or null if the key does not move the tooltip
 */
function getKeyboardMovement(key: KeyboardEvent['key'], direction: AxisDirection | undefined): 1 | -1 | null {
  switch (key) {
    case 'ArrowRight':
      return direction === 'right-to-left' ? -1 : 1;
    case 'ArrowLeft':
      return direction === 'right-to-left' ? 1 : -1;
    case 'ArrowDown':
      if (direction === 'top-to-bottom') {
        return 1;
      }
      return direction === 'bottom-to-top' ? -1 : null;
    case 'ArrowUp':
      if (direction === 'top-to-bottom') {
        return -1;
      }
      return direction === 'bottom-to-top' ? 1 : null;
    default:
      return null;
  }
}

export const keyboardEventsMiddleware: ListenerMiddlewareInstance<
  RechartsRootState,
  ThunkDispatch<RechartsRootState, unknown, AnyAction>,
  unknown
> = createListenerMiddleware<RechartsRootState>();

let rafId: number | null = null;
let timeoutId: ReturnType<typeof setTimeout> | null = null;
let latestKeyboardActionPayload: KeyboardEvent['key'] | null = null;

keyboardEventsMiddleware.startListening({
  actionCreator: keyDownAction,
  effect: (
    action: ReturnType<typeof keyDownAction>,
    listenerApi: ListenerEffectAPI<RechartsRootState, AppDispatch>,
  ) => {
    latestKeyboardActionPayload = action.payload;

    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    const state: RechartsRootState = listenerApi.getState();
    const { throttleDelay, throttledEvents } = state.eventSettings;
    const isThrottled = throttledEvents === 'all' || throttledEvents.includes('keydown');

    if (timeoutId !== null && (typeof throttleDelay !== 'number' || !isThrottled)) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }

    const callback = () => {
      try {
        const currentState = listenerApi.getState();
        const accessibilityLayerIsActive = currentState.rootProps.accessibilityLayer !== false;
        if (!accessibilityLayerIsActive) {
          return;
        }
        const { keyboardInteraction } = currentState.tooltip;
        const key = latestKeyboardActionPayload;
        if (
          key !== 'ArrowRight' &&
          key !== 'ArrowLeft' &&
          key !== 'ArrowDown' &&
          key !== 'ArrowUp' &&
          key !== 'Enter'
        ) {
          return;
        }

        // TODO this is lacking index for charts that do not support numeric indexes
        const resolvedIndex = combineActiveTooltipIndex(
          keyboardInteraction,
          selectTooltipDisplayedData(currentState),
          selectTooltipAxisDataKey(currentState),
          selectTooltipAxisDomain(currentState),
        );
        const currentIndex = resolvedIndex == null ? -1 : Number(resolvedIndex);
        const isOutsideDomain = !Number.isFinite(currentIndex) || currentIndex < 0;
        const tooltipTicks = selectTooltipAxisTicks(currentState);
        const displayedData = selectTooltipDisplayedData(currentState);
        const tooltipEventType = selectTooltipEventType(currentState, currentState.tooltip.settings.shared);
        if (key === 'Enter') {
          if (isOutsideDomain) {
            return;
          }
          const coordinate = selectCoordinateForDefaultIndex(
            currentState,
            tooltipEventType,
            'hover',
            String(keyboardInteraction.index),
          );
          listenerApi.dispatch(
            setKeyboardInteraction({
              active: !keyboardInteraction.active,
              activeIndex: keyboardInteraction.index,
              activeCoordinate: coordinate,
            }),
          );
          return;
        }

        const movement = getKeyboardMovement(key, selectChartDirection(currentState));
        if (movement == null) {
          return;
        }
        let next: VisibleKeyboardIndex | undefined;
        if (isOutsideDomain) {
          const axisDataKey = selectTooltipAxisDataKey(currentState);
          const domain = selectTooltipAxisDomain(currentState);

          // Build a minimal TooltipInteractionState for the candidate-index check.
          const mkInteraction = (i: number): TooltipInteractionState => ({
            active: false,
            index: String(i),
            dataKey: undefined,
            graphicalItemId: undefined,
            coordinate: undefined,
          });

          const start = movement > 0 ? 0 : displayedData.length - 1;
          for (let i = start; i >= 0 && i < displayedData.length; i += movement) {
            if (combineActiveTooltipIndex(mkInteraction(i), displayedData, axisDataKey, domain) != null) {
              next = selectVisibleKeyboardIndex(currentState, tooltipEventType, i);
              if (next != null) {
                break;
              }
            }
          }
        } else {
          const dataLength = tooltipTicks?.length || displayedData.length;
          // Skip the points zoomed out of view. From a point that is itself out of view, go to the
          // nearest visible one first.
          next =
            selectVisibleKeyboardIndex(currentState, tooltipEventType, currentIndex) == null
              ? findNearestVisibleIndex(currentState, tooltipEventType, currentIndex, dataLength)
              : findNextVisibleIndex(currentState, tooltipEventType, currentIndex, movement, dataLength);
        }
        if (next == null) {
          return;
        }
        listenerApi.dispatch(
          setKeyboardInteraction({
            active: true,
            activeIndex: next.index.toString(),
            activeCoordinate: next.coordinate,
          }),
        );
      } finally {
        rafId = null;
        timeoutId = null;
      }
    };

    if (!isThrottled) {
      callback();
      return;
    }

    if (throttleDelay === 'raf') {
      rafId = requestAnimationFrame(callback);
    } else if (typeof throttleDelay === 'number') {
      if (timeoutId === null) {
        callback();
        latestKeyboardActionPayload = null;

        timeoutId = setTimeout(() => {
          if (latestKeyboardActionPayload) {
            callback();
          } else {
            timeoutId = null;
            rafId = null;
          }
        }, throttleDelay);
      }
    }
  },
});

keyboardEventsMiddleware.startListening({
  actionCreator: focusAction,
  effect: (_action, listenerApi: ListenerEffectAPI<RechartsRootState, AppDispatch>) => {
    const state: RechartsRootState = listenerApi.getState();
    const accessibilityLayerIsActive = state.rootProps.accessibilityLayer !== false;
    if (!accessibilityLayerIsActive) {
      return;
    }
    const { keyboardInteraction } = state.tooltip;
    if (keyboardInteraction.active) {
      return;
    }
    if (keyboardInteraction.index == null) {
      const tooltipEventType = selectTooltipEventType(state, state.tooltip.settings.shared);
      const dataLength = selectTooltipAxisTicks(state)?.length || selectTooltipDisplayedData(state).length;
      // Start at the first visible point. While every point is zoomed out of view, start at the first
      // point anyway: the tooltip stays hidden until that point comes back into view.
      const first = findNearestVisibleIndex(state, tooltipEventType, 0, Math.max(dataLength, 1));
      listenerApi.dispatch(
        setKeyboardInteraction({
          active: true,
          activeIndex: String(first?.index ?? 0),
          activeCoordinate: first?.coordinate ?? selectCoordinateForDefaultIndex(state, tooltipEventType, 'hover', '0'),
        }),
      );
    }
  },
});

keyboardEventsMiddleware.startListening({
  actionCreator: blurAction,
  effect: (_action, listenerApi: ListenerEffectAPI<RechartsRootState, AppDispatch>) => {
    const state: RechartsRootState = listenerApi.getState();
    const accessibilityLayerIsActive = state.rootProps.accessibilityLayer !== false;
    if (!accessibilityLayerIsActive) {
      return;
    }
    const { keyboardInteraction } = state.tooltip;
    if (keyboardInteraction.active) {
      listenerApi.dispatch(
        setKeyboardInteraction({
          active: false,
          activeIndex: keyboardInteraction.index,
          activeCoordinate: keyboardInteraction.coordinate,
        }),
      );
    }
  },
});

/**
 * Keeps an active keyboard tooltip on a point in view. When a zoom or pan moves its point out of view,
 * it moves to the nearest visible point. When no point is visible it keeps its point, and the tooltip
 * stays hidden until that point is back in view (see `selectPlaceTooltipIndex`).
 *
 * Graphical items such as Scatter register their point positions after the zoom has rendered, so
 * this also runs when those registrations change, and corrects a choice made from stale positions.
 */
keyboardEventsMiddleware.startListening({
  matcher: isAnyOf(setAxisViewport, setZoom, addTooltipEntrySettings, replaceTooltipEntrySettings),
  effect: (_action, listenerApi: ListenerEffectAPI<RechartsRootState, AppDispatch>) => {
    const state: RechartsRootState = listenerApi.getState();
    const accessibilityLayerIsActive = state.rootProps.accessibilityLayer !== false;
    const { keyboardInteraction } = state.tooltip;
    if (!accessibilityLayerIsActive || !keyboardInteraction.active || keyboardInteraction.index == null) {
      return;
    }
    const currentIndex = Number(keyboardInteraction.index);
    if (!Number.isInteger(currentIndex) || currentIndex < 0) {
      return;
    }
    const tooltipEventType = selectTooltipEventType(state, state.tooltip.settings.shared);
    const dataLength = selectTooltipAxisTicks(state)?.length || selectTooltipDisplayedData(state).length;
    const nearest = findNearestVisibleIndex(state, tooltipEventType, currentIndex, dataLength);
    const index = nearest?.index ?? currentIndex;
    // refresh the stored coordinate too, which the tooltip uses again once the chart is not zoomed
    const coordinate =
      nearest?.coordinate ?? selectCoordinateForDefaultIndex(state, tooltipEventType, 'hover', String(index));
    if (String(index) === keyboardInteraction.index && coordinatesEqual(coordinate, keyboardInteraction.coordinate)) {
      return;
    }
    listenerApi.dispatch(
      setKeyboardInteraction({
        active: true,
        activeIndex: String(index),
        activeCoordinate: coordinate,
      }),
    );
  },
});
