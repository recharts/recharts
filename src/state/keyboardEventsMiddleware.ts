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
  findCurrentItemTargetIndex,
  findNearestVisibleIndex,
  findNearestVisibleItemTarget,
  findNextVisibleIndex,
  findNextVisibleItemTarget,
  getItemKeyboardTargets,
  selectItemTargetCoordinate,
  selectVisibleItemKeyboardTarget,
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

        const tooltipEventType = selectTooltipEventType(currentState, currentState.tooltip.settings.shared);

        if (tooltipEventType === 'item') {
          const targets = getItemKeyboardTargets(currentState);
          const currentPos = findCurrentItemTargetIndex(targets, keyboardInteraction);
          if (key === 'Enter') {
            const target = currentPos >= 0 ? targets[currentPos] : undefined;
            if (target == null) {
              return;
            }
            listenerApi.dispatch(
              setKeyboardInteraction({
                active: !keyboardInteraction.active,
                activeIndex: String(target.index),
                activeCoordinate: selectItemTargetCoordinate(currentState, target),
                activeGraphicalItemId: target.graphicalItemId,
              }),
            );
            return;
          }

          const direction = selectChartDirection(currentState);
          const directionMultiplier = direction === 'left-to-right' ? 1 : -1;
          const movement = key === 'ArrowRight' ? 1 : -1;
          const step = movement * directionMultiplier > 0 ? 1 : -1;

          let next: VisibleKeyboardIndex | undefined;
          if (currentPos < 0) {
            next = findNextVisibleItemTarget(currentState, targets, step > 0 ? -1 : targets.length, step);
          } else {
            const currentTarget = targets[currentPos];
            next =
              currentTarget == null || selectVisibleItemKeyboardTarget(currentState, currentTarget) == null
                ? findNearestVisibleItemTarget(currentState, targets, currentPos)
                : findNextVisibleItemTarget(currentState, targets, currentPos, step);
          }
          if (next == null) {
            return;
          }
          listenerApi.dispatch(
            setKeyboardInteraction({
              active: true,
              activeIndex: next.index.toString(),
              activeCoordinate: next.coordinate,
              activeGraphicalItemId: next.graphicalItemId,
            }),
          );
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
      if (tooltipEventType === 'item') {
        const targets = getItemKeyboardTargets(state);
        const firstTarget = targets[0];
        if (firstTarget != null) {
          const first = findNearestVisibleItemTarget(state, targets, 0);
          listenerApi.dispatch(
            setKeyboardInteraction({
              active: true,
              activeIndex: String(first?.index ?? firstTarget.index),
              activeCoordinate: first?.coordinate ?? selectItemTargetCoordinate(state, firstTarget),
              activeGraphicalItemId: first ? first.graphicalItemId : firstTarget.graphicalItemId,
            }),
          );
          return;
        }
      }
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
          activeGraphicalItemId: keyboardInteraction.graphicalItemId,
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
    const tooltipEventType = selectTooltipEventType(state, state.tooltip.settings.shared);
    if (tooltipEventType === 'item') {
      const targets = getItemKeyboardTargets(state);
      const currentPos = findCurrentItemTargetIndex(targets, keyboardInteraction);
      const currentTarget = currentPos >= 0 ? targets[currentPos] : undefined;
      if (currentTarget == null) {
        return;
      }
      const nearest = findNearestVisibleItemTarget(state, targets, currentPos);
      const index = nearest?.index ?? currentTarget.index;
      const graphicalItemId = nearest ? nearest.graphicalItemId : currentTarget.graphicalItemId;
      const coordinate = nearest?.coordinate ?? selectItemTargetCoordinate(state, currentTarget);
      if (
        String(index) === keyboardInteraction.index &&
        graphicalItemId === keyboardInteraction.graphicalItemId &&
        coordinatesEqual(coordinate, keyboardInteraction.coordinate)
      ) {
        return;
      }
      listenerApi.dispatch(
        setKeyboardInteraction({
          active: true,
          activeIndex: String(index),
          activeCoordinate: coordinate,
          activeGraphicalItemId: graphicalItemId,
        }),
      );
      return;
    }
    const currentIndex = Number(keyboardInteraction.index);
    if (!Number.isInteger(currentIndex) || currentIndex < 0) {
      return;
    }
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
