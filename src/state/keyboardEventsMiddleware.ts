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
import { selectChartDirection, selectTooltipAxisDataKey } from './selectors/axisSelectors';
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

export const keyboardEventsMiddleware: ListenerMiddlewareInstance<
  RechartsRootState,
  ThunkDispatch<RechartsRootState, unknown, AnyAction>,
  unknown
> = createListenerMiddleware<RechartsRootState>();

type PendingKey = {
  rafId?: number;
  timeoutId?: ReturnType<typeof setTimeout>;
  trailingKey?: KeyboardEvent['key'];
};

const pendingKeys = new WeakMap<() => RechartsRootState, PendingKey>();

function cancelPendingKey(getState: () => RechartsRootState) {
  const pending = pendingKeys.get(getState);
  if (pending?.rafId != null) {
    cancelAnimationFrame(pending.rafId);
  }
  if (pending?.timeoutId != null) {
    clearTimeout(pending.timeoutId);
  }
  pendingKeys.delete(getState);
}

keyboardEventsMiddleware.startListening({
  actionCreator: keyDownAction,
  effect: (
    action: ReturnType<typeof keyDownAction>,
    listenerApi: ListenerEffectAPI<RechartsRootState, AppDispatch>,
  ) => {
    const { getState } = listenerApi;
    const { throttleDelay, throttledEvents } = getState().eventSettings;
    const isThrottled = throttledEvents === 'all' || throttledEvents.includes('keydown');
    const pending = pendingKeys.get(getState);
    if (isThrottled && typeof throttleDelay === 'number' && pending?.timeoutId != null) {
      pending.trailingKey = action.payload;
      return;
    }
    if (pending) {
      cancelPendingKey(getState);
    }

    const callback = (key: KeyboardEvent['key']) => {
      try {
        const currentState = listenerApi.getState();
        const accessibilityLayerIsActive = currentState.rootProps.accessibilityLayer !== false;
        if (!accessibilityLayerIsActive) {
          return;
        }
        const { keyboardInteraction } = currentState.tooltip;
        if (key !== 'ArrowRight' && key !== 'ArrowLeft' && key !== 'Enter') {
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

        const direction = selectChartDirection(currentState);
        const directionMultiplier = direction === 'left-to-right' ? 1 : -1;
        const movement = key === 'ArrowRight' ? 1 : -1;
        let next: VisibleKeyboardIndex | undefined;
        if (isOutsideDomain) {
          const axisDataKey = selectTooltipAxisDataKey(currentState);
          const domain = selectTooltipAxisDomain(currentState);
          const effectiveMovement = movement * directionMultiplier;

          // Build a minimal TooltipInteractionState for the candidate-index check.
          const mkInteraction = (i: number): TooltipInteractionState => ({
            active: false,
            index: String(i),
            dataKey: undefined,
            graphicalItemId: undefined,
            coordinate: undefined,
          });

          const start = effectiveMovement > 0 ? 0 : displayedData.length - 1;
          for (let i = start; i >= 0 && i < displayedData.length; i += effectiveMovement) {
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
              : findNextVisibleIndex(
                  currentState,
                  tooltipEventType,
                  currentIndex,
                  movement * directionMultiplier > 0 ? 1 : -1,
                  dataLength,
                );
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
        pendingKeys.delete(getState);
      }
    };

    if (!isThrottled) {
      callback(action.payload);
    } else if (throttleDelay === 'raf') {
      const rafId = requestAnimationFrame(() => callback(action.payload));
      pendingKeys.set(getState, { rafId });
    } else {
      callback(action.payload);
      const next: PendingKey = {};
      next.timeoutId = setTimeout(() => {
        if (next.trailingKey != null) {
          callback(next.trailingKey);
        } else {
          pendingKeys.delete(getState);
        }
      }, throttleDelay);
      pendingKeys.set(getState, next);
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
    cancelPendingKey(listenerApi.getState);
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
