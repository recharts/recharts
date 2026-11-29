import {
  AnyAction,
  createAction,
  isAnyOf,
  createListenerMiddleware,
  ListenerEffectAPI,
  ListenerMiddlewareInstance,
  ThunkDispatch,
} from '@reduxjs/toolkit';
import { setKeyboardInteraction, TooltipInteractionState } from './tooltipSlice';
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
import { resetZoom, setAxisViewport, setZoom } from './zoomSlice';
import {
  findNearestVisibleIndex,
  findNextVisibleIndex,
  selectVisibleKeyboardCoordinate,
  VisibleKeyboardIndex,
} from './keyboardTooltipVisibility';

export const keyDownAction = createAction<KeyboardEvent['key']>('keyDown');
export const focusAction = createAction('focus');
export const blurAction = createAction('blur');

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
              const coordinate = selectVisibleKeyboardCoordinate(currentState, tooltipEventType, i);
              if (coordinate != null) {
                next = { index: i, coordinate };
                break;
              }
            }
          }
        } else {
          const dataLength = tooltipTicks?.length || displayedData.length;
          // Skip the points zoomed out of view. From a point that is itself out of view, go to the
          // nearest visible one first.
          next =
            selectVisibleKeyboardCoordinate(currentState, tooltipEventType, currentIndex) == null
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
      // start at the first visible point; when nothing is visible, fall back to the first point
      const first = findNearestVisibleIndex(state, tooltipEventType, 0, dataLength);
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
 * The keyboard tooltip stores its coordinate, so it would not follow a zoom or pan on its own, and
 * its point could leave the visible window. Moves an active keyboard tooltip along with the zoom,
 * to the nearest visible point when its own has left the view, and hides it when no point is visible.
 */
keyboardEventsMiddleware.startListening({
  matcher: isAnyOf(setAxisViewport, setZoom, resetZoom),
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
    listenerApi.dispatch(
      nearest == null
        ? setKeyboardInteraction({
            active: false,
            activeIndex: keyboardInteraction.index,
            activeCoordinate: keyboardInteraction.coordinate,
          })
        : setKeyboardInteraction({
            active: true,
            activeIndex: String(nearest.index),
            activeCoordinate: nearest.coordinate,
          }),
    );
  },
});
