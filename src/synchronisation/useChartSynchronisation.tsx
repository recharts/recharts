import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { PayloadAction } from '@reduxjs/toolkit';
import { useAppDispatch, useAppSelector, useAppStateReader } from '../state/hooks';
import { selectEventEmitter, selectSyncId, selectSyncMethod } from '../state/selectors/rootPropsSelectors';
import { BRUSH_SYNC_EVENT, eventCenter, TOOLTIP_SYNC_EVENT, ZOOM_SYNC_EVENT } from '../util/Events';
import { createEventEmitter } from '../state/optionsSlice';
import { setSyncInteraction, TooltipIndex, TooltipSyncState } from '../state/tooltipSlice';
import { selectTooltipDataKey } from '../state/selectors/selectors';
import { Coordinate, TickItem, TooltipEventType } from '../util/types';
import { TooltipTrigger } from '../chart/types';
import { selectActiveTooltipGraphicalItemId, selectTooltipAxisTicks } from '../state/selectors/tooltipSelectors';
import { selectSynchronisedTooltipState } from './syncSelectors';
import { useChartLayout, useViewBox } from '../context/chartLayoutContext';
import { BrushStartEndIndex } from '../context/brushUpdateContext';
import { setDataStartEndIndexes } from '../state/chartDataSlice';
import { ActiveLabel, MouseHandlerDataParam } from './types';
import { noop } from '../util/DataUtils';
import { setZoom } from '../state/zoomSlice';
import type { ZoomState } from '../state/zoomSlice';
import { changedZoomViewport, viewportsEqual } from '../util/zoom/viewport';
import { selectIsZoomSupported, selectZoom } from '../state/selectors/zoomSelectors';
import { useIsPanorama } from '../context/PanoramaContext';

function zoomStatesEqual(a: ZoomState, b: ZoomState): boolean {
  return viewportsEqual(a.x, b.x) && viewportsEqual(a.y, b.y);
}

type IncomingZoomUpdate = {
  viewport: ZoomState;
  sequence: number;
};

/**
 * Listens for tooltip sync events from other charts and dispatches the appropriate
 * sync interaction state based on the current chart's syncMethod.
 *
 * Handles three sync methods:
 * - 'index': passes through the tooltip index with coordinate scaling between chart viewBoxes
 * - 'value': matches the incoming label against this chart's axis ticks by string comparison
 * - function: delegates tick resolution to a user-provided callback
 *
 * When a synced label has no matching tick (e.g. sparse chart), the tooltip is hidden
 * but sourceViewBox is preserved to prevent counter-emission cascades.
 */
function useTooltipSyncEventsListener() {
  const mySyncId = useAppSelector(selectSyncId);
  const myEventEmitter = useAppSelector(selectEventEmitter);
  const dispatch = useAppDispatch();
  const syncMethod = useAppSelector(selectSyncMethod);
  const tooltipTicks = useAppSelector(selectTooltipAxisTicks);
  const layout = useChartLayout();
  const viewBox = useViewBox();

  const className = useAppSelector(state => state.rootProps.className);
  useEffect(() => {
    if (mySyncId == null) {
      // This chart is not synchronised with any other chart so we don't need to listen for any events.
      return noop;
    }

    const listener = (incomingSyncId: number | string, action: PayloadAction<TooltipSyncState>, emitter: symbol) => {
      if (myEventEmitter === emitter) {
        // We don't want to dispatch actions that we sent ourselves.
        return;
      }
      if (mySyncId !== incomingSyncId) {
        // This event is not for this chart
        return;
      }

      /*
       * Handle source chart deactivation (mouseLeave) for ALL sync methods.
       * This must be checked before any syncMethod-specific logic to ensure
       * sourceViewBox is cleared, which allows isReceivingSynchronisation
       * to become false and lets the normal emission flow resume.
       */
      if (action.payload.active === false) {
        dispatch(
          setSyncInteraction({
            active: false,
            coordinate: undefined,
            dataKey: undefined,
            index: null,
            label: undefined,
            sourceViewBox: undefined,
            graphicalItemId: undefined,
          }),
        );
        return;
      }

      if (syncMethod === 'index') {
        if (viewBox && action?.payload?.coordinate && action.payload.sourceViewBox) {
          const { x, y, ...otherCoordinateProps } = action.payload.coordinate;
          const { x: sourceX, y: sourceY, width: sourceWidth, height: sourceHeight } = action.payload.sourceViewBox;

          const scaledCoordinate = {
            ...otherCoordinateProps,
            x: viewBox.x + (sourceWidth ? (x - sourceX) / sourceWidth : 0) * viewBox.width,
            y: viewBox.y + (sourceHeight ? (y - sourceY) / sourceHeight : 0) * viewBox.height,
          };

          /*
           * Scaling alone assumes that both charts place the same index at the same relative position.
           * That is not true when the axes have different scales - for example LineChart puts points
           * on the edges of the plot area, while BarChart puts them in the middle of each band.
           * So along the tooltip axis, snap to where this chart renders the synchronised index.
           */
          const activeTick = tooltipTicks?.find(tick => String(tick.index) === String(action.payload.index));
          if (activeTick != null) {
            if (layout === 'horizontal') {
              scaledCoordinate.x = activeTick.coordinate;
            } else if (layout === 'vertical') {
              scaledCoordinate.y = activeTick.coordinate;
            }
          }

          dispatch({
            ...action,
            payload: {
              ...action.payload,
              coordinate: scaledCoordinate,
            },
          });
        } else {
          dispatch(action);
        }
        return;
      }

      if (tooltipTicks == null) {
        // for the other two sync methods, we need the ticks to be available
        return;
      }

      let activeTick: TickItem | undefined;
      if (typeof syncMethod === 'function') {
        /*
         * This is what the data shape in 2.x CategoricalChartState used to look like.
         * In 3.x we store things differently but let's try to keep the old shape for compatibility.
         */
        const syncMethodParam: MouseHandlerDataParam = {
          activeTooltipIndex: action.payload.index == null ? undefined : Number(action.payload.index),
          isTooltipActive: action.payload.active,
          activeIndex: action.payload.index == null ? undefined : Number(action.payload.index),
          activeLabel: action.payload.label,
          activeDataKey: action.payload.dataKey,
          activeCoordinate: action.payload.coordinate,
        };
        // Call a callback function. If there is an application specific algorithm
        const activeTooltipIndex = syncMethod(tooltipTicks, syncMethodParam);
        activeTick = tooltipTicks[activeTooltipIndex];
      } else if (syncMethod === 'value') {
        // labels are always strings, tick.value might be a string or a number, depending on axis type
        activeTick = tooltipTicks.find(tick => String(tick.value) === action.payload.label);
      }

      const { coordinate } = action.payload;

      if (coordinate == null || viewBox == null) {
        dispatch(
          setSyncInteraction({
            active: false,
            coordinate: undefined,
            dataKey: undefined,
            index: null,
            label: undefined,
            sourceViewBox: undefined,
            graphicalItemId: undefined,
          }),
        );
        return;
      }

      if (activeTick == null) {
        /*
         * The label from the source chart doesn't match any tick in this chart.
         * This happens when synced charts have different data arrays
         * (e.g., one chart has 3 data points while another has 252).
         *
         * We set active: false so the tooltip hides (correct — no data for this date),
         * but we keep sourceViewBox set to signal that we're still receiving sync events.
         * The emission guard in useTooltipChartSynchronisation checks sourceViewBox
         * (not active) to decide whether to suppress outgoing sync events.
         * Without this, the chart would emit a counter-sync event with active: false,
         * cascading to clear tooltips on ALL other synced charts.
         */
        dispatch(
          setSyncInteraction({
            active: false,
            coordinate: undefined,
            dataKey: undefined,
            index: null,
            label: undefined,
            sourceViewBox: action.payload.sourceViewBox,
            graphicalItemId: undefined,
          }),
        );
        return;
      }

      const { x, y } = coordinate;
      const validateChartX = Math.min(x, viewBox.x + viewBox.width);
      const validateChartY = Math.min(y, viewBox.y + viewBox.height);
      const activeCoordinate: Coordinate = {
        x: layout === 'horizontal' ? activeTick.coordinate : validateChartX,
        y: layout === 'horizontal' ? validateChartY : activeTick.coordinate,
      };

      const syncAction = setSyncInteraction({
        active: action.payload.active,
        coordinate: activeCoordinate,
        dataKey: action.payload.dataKey,
        index: String(activeTick.index),
        label: action.payload.label,
        sourceViewBox: action.payload.sourceViewBox,
        graphicalItemId: action.payload.graphicalItemId,
      });
      dispatch(syncAction);
    };
    eventCenter.on(TOOLTIP_SYNC_EVENT, listener);

    return () => {
      eventCenter.off(TOOLTIP_SYNC_EVENT, listener);
    };
  }, [className, dispatch, myEventEmitter, mySyncId, syncMethod, tooltipTicks, layout, viewBox]);
}

type CachedBrushSyncEntry = {
  action: BrushStartEndIndex;
  registrations: Set<symbol>;
};

const latestBrushSyncBySyncId = new Map<number | string, Map<symbol, CachedBrushSyncEntry>>();

type ControlledBrushEndpoints = {
  controlsStartIndex: boolean;
  controlsEndIndex: boolean;
};

const controlledBrushRegistrationsByEmitter = new Map<symbol, Map<symbol, ControlledBrushEndpoints>>();

function getControlledBrushEndpoints(emitter: symbol | undefined): ControlledBrushEndpoints {
  const registrations = emitter == null ? undefined : controlledBrushRegistrationsByEmitter.get(emitter);
  if (registrations == null || registrations.size === 0) {
    return { controlsStartIndex: false, controlsEndIndex: false };
  }
  let controlsStartIndex = false;
  let controlsEndIndex = false;
  for (const entry of registrations.values()) {
    if (entry.controlsStartIndex) {
      controlsStartIndex = true;
    }
    if (entry.controlsEndIndex) {
      controlsEndIndex = true;
    }
    if (controlsStartIndex && controlsEndIndex) {
      break;
    }
  }
  return { controlsStartIndex, controlsEndIndex };
}

function getLatestBrushSync(syncId: number | string): { emitter: symbol; action: BrushStartEndIndex } | undefined {
  const entries = latestBrushSyncBySyncId.get(syncId);
  if (entries == null || entries.size === 0) {
    return undefined;
  }
  let latest: { emitter: symbol; action: BrushStartEndIndex } | undefined;
  for (const [emitter, entry] of entries) {
    latest = { emitter, action: entry.action };
  }
  return latest;
}

/**
 * Listens for brush sync events from other charts and updates this chart's
 * data start/end indexes to match, keeping brush positions synchronised.
 */
function useBrushSyncEventsListener() {
  const mySyncId = useAppSelector(selectSyncId);
  const myEventEmitter = useAppSelector(selectEventEmitter);
  const chartData = useAppSelector(state => state.chartData.chartData);
  const readState = useAppStateReader();
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (mySyncId == null) {
      // This chart is not synchronised with any other chart so we don't need to listen for any events.
      return noop;
    }

    const applyIncomingBrushRange = (action: BrushStartEndIndex) => {
      const { controlsStartIndex, controlsEndIndex } = getControlledBrushEndpoints(myEventEmitter);
      const chartDataState = readState()?.chartData;
      const currentStartIndex = chartDataState?.dataStartIndex;
      const currentEndIndex = chartDataState?.dataEndIndex;

      if (!controlsStartIndex && !controlsEndIndex) {
        if (action.startIndex === currentStartIndex && action.endIndex === currentEndIndex) {
          return;
        }
        dispatch(setDataStartEndIndexes(action));
      } else if (!controlsStartIndex) {
        if (
          action.startIndex !== currentStartIndex &&
          (currentEndIndex == null || action.startIndex <= currentEndIndex)
        ) {
          dispatch(setDataStartEndIndexes({ startIndex: action.startIndex }));
        }
      } else if (!controlsEndIndex) {
        if (
          action.endIndex !== currentEndIndex &&
          (currentStartIndex == null || action.endIndex >= currentStartIndex)
        ) {
          dispatch(setDataStartEndIndexes({ endIndex: action.endIndex }));
        }
      }
    };

    const listener = (incomingSyncId: number | string, action: BrushStartEndIndex, emitter: symbol) => {
      if (myEventEmitter === emitter) {
        // We don't want to dispatch actions that we sent ourselves.
        return;
      }
      if (mySyncId === incomingSyncId) {
        applyIncomingBrushRange(action);
      }
    };
    eventCenter.on(BRUSH_SYNC_EVENT, listener);

    const latestBrushSync = getLatestBrushSync(mySyncId);
    if (latestBrushSync != null && latestBrushSync.emitter !== myEventEmitter) {
      applyIncomingBrushRange(latestBrushSync.action);
    }

    return () => {
      eventCenter.off(BRUSH_SYNC_EVENT, listener);
    };
  }, [chartData, dispatch, myEventEmitter, mySyncId, readState]);
}

/**
 * Will send events to other charts.
 * If syncId is undefined, no events will be sent.
 *
 * This ignores the syncMethod, because that is set and computed on the receiving end.
 *
 * Outgoing emissions are suppressed when `isReceivingSynchronisation` is true,
 * which is determined by the presence of `sourceViewBox` in the sync state (not by
 * the tooltip's `active` flag). This matters for charts with sparse data: when an
 * incoming sync label has no matching tick, the tooltip becomes inactive but
 * `sourceViewBox` remains set, so the chart is still considered "receiving" and
 * will not emit a counter-sync event that would cascade-clear other charts' tooltips.
 *
 * @param tooltipEventType from Tooltip
 * @param trigger from Tooltip
 * @param activeCoordinate from state
 * @param activeLabel from state
 * @param activeIndex from state
 * @param isTooltipActive from state
 * @returns void
 */
export function useTooltipChartSynchronisation(
  tooltipEventType: TooltipEventType | undefined,
  trigger: TooltipTrigger,
  activeCoordinate: Coordinate | undefined,
  activeLabel: ActiveLabel,
  activeIndex: TooltipIndex | undefined,
  isTooltipActive: boolean,
) {
  const activeDataKey = useAppSelector(state => selectTooltipDataKey(state, tooltipEventType, trigger));
  const activeGraphicalItemId = useAppSelector(selectActiveTooltipGraphicalItemId);
  const eventEmitterSymbol = useAppSelector(selectEventEmitter);
  const syncId = useAppSelector(selectSyncId);
  const syncMethod = useAppSelector(selectSyncMethod);
  const tooltipState = useAppSelector(selectSynchronisedTooltipState);
  /*
   * Use sourceViewBox (not active) to determine if we're receiving sync events.
   * sourceViewBox is set whenever another chart sends a sync event to us — even when
   * our own tooltip is inactive (because the label didn't match our data).
   * This prevents charts with sparse data from emitting counter-sync events
   * that would clear tooltips on all other synced charts.
   */
  const isReceivingSynchronisation = tooltipState?.sourceViewBox != null;
  const viewBox = useViewBox();
  const lastSentActiveRef = useRef(false);

  useEffect(() => {
    if (syncId == null || eventEmitterSymbol == null) {
      return noop;
    }
    return () => {
      /*
       * The other charts keep the tooltip this chart sent them until they get an inactive event.
       * Unmounting under the pointer fires no mouseleave, so send that event here.
       */
      if (lastSentActiveRef.current) {
        lastSentActiveRef.current = false;
        eventCenter.emit(
          TOOLTIP_SYNC_EVENT,
          syncId,
          setSyncInteraction({
            active: false,
            coordinate: undefined,
            dataKey: undefined,
            index: null,
            label: undefined,
            sourceViewBox: undefined,
            graphicalItemId: undefined,
          }),
          eventEmitterSymbol,
        );
      }
    };
  }, [syncId, eventEmitterSymbol]);

  useEffect(() => {
    if (isReceivingSynchronisation) {
      /*
       * This chart is currently receiving synchronisation events from another chart.
       * Let's not send any outgoing synchronisation events while that's happening
       * to avoid infinite loops and cascading tooltip clears.
       */
      lastSentActiveRef.current = false;
      return;
    }
    if (syncId == null) {
      /*
       * syncId is not set, means that this chart is not synchronised with any other chart,
       * means we don't need to send synchronisation events
       */
      return;
    }
    if (eventEmitterSymbol == null) {
      /*
       * When using Recharts internal hooks and selectors outside charts context,
       * these properties will be undefined. Let's return silently instead of throwing an error.
       */
      return;
    }
    const syncAction = setSyncInteraction({
      active: isTooltipActive,
      coordinate: activeCoordinate,
      dataKey: activeDataKey,
      index: activeIndex,
      label: typeof activeLabel === 'number' ? String(activeLabel) : activeLabel,
      sourceViewBox: viewBox,
      graphicalItemId: activeGraphicalItemId,
    });
    lastSentActiveRef.current = isTooltipActive;
    eventCenter.emit(TOOLTIP_SYNC_EVENT, syncId, syncAction, eventEmitterSymbol);
  }, [
    isReceivingSynchronisation,
    activeCoordinate,
    activeDataKey,
    activeGraphicalItemId,
    activeIndex,
    activeLabel,
    eventEmitterSymbol,
    syncId,
    syncMethod,
    isTooltipActive,
    viewBox,
  ]);
}

/**
 * Emits brush sync events to other charts when the brush start/end indexes change.
 * If syncId is undefined, no events will be sent.
 */
export function useBrushChartSynchronisation(controlsStartIndex: boolean = false, controlsEndIndex: boolean = false) {
  const syncId = useAppSelector(selectSyncId);
  const eventEmitterSymbol = useAppSelector(selectEventEmitter);
  const brushStartIndex = useAppSelector(state => state.chartData.dataStartIndex);
  const brushEndIndex = useAppSelector(state => state.chartData.dataEndIndex);
  const registrationRef = useRef<symbol | null>(null);
  if (registrationRef.current == null) {
    registrationRef.current = Symbol('brushSyncRegistration');
  }

  useEffect(() => {
    const registration = registrationRef.current;
    if ((!controlsStartIndex && !controlsEndIndex) || eventEmitterSymbol == null || registration == null) {
      return noop;
    }
    let registrations = controlledBrushRegistrationsByEmitter.get(eventEmitterSymbol);
    if (registrations == null) {
      registrations = new Map();
      controlledBrushRegistrationsByEmitter.set(eventEmitterSymbol, registrations);
    }
    registrations.set(registration, { controlsStartIndex, controlsEndIndex });
    return () => {
      const currentRegistrations = controlledBrushRegistrationsByEmitter.get(eventEmitterSymbol);
      if (currentRegistrations == null) {
        return;
      }
      currentRegistrations.delete(registration);
      if (currentRegistrations.size === 0) {
        controlledBrushRegistrationsByEmitter.delete(eventEmitterSymbol);
      }
    };
  }, [controlsEndIndex, controlsStartIndex, eventEmitterSymbol]);

  useEffect(() => {
    const registration = registrationRef.current;
    if (
      syncId == null ||
      brushStartIndex == null ||
      brushEndIndex == null ||
      eventEmitterSymbol == null ||
      registration == null
    ) {
      return noop;
    }
    const syncAction: BrushStartEndIndex = { startIndex: brushStartIndex, endIndex: brushEndIndex };
    let entries = latestBrushSyncBySyncId.get(syncId);
    if (entries == null) {
      entries = new Map();
      latestBrushSyncBySyncId.set(syncId, entries);
    }
    const existingEntry = entries.get(eventEmitterSymbol);
    const registrations = existingEntry?.registrations ?? new Set<symbol>();
    registrations.add(registration);
    // Re-insert so this emitter becomes the most recent entry for this syncId.
    entries.delete(eventEmitterSymbol);
    entries.set(eventEmitterSymbol, { action: syncAction, registrations });
    eventCenter.emit(BRUSH_SYNC_EVENT, syncId, syncAction, eventEmitterSymbol);
    return () => {
      const currentEntries = latestBrushSyncBySyncId.get(syncId);
      const currentEntry = currentEntries?.get(eventEmitterSymbol);
      if (currentEntries == null || currentEntry == null) {
        return;
      }
      currentEntry.registrations.delete(registration);
      if (currentEntry.registrations.size === 0) {
        currentEntries.delete(eventEmitterSymbol);
      }
      if (currentEntries.size === 0) {
        latestBrushSyncBySyncId.delete(syncId);
      }
    };
  }, [brushEndIndex, brushStartIndex, eventEmitterSymbol, syncId]);
}

/**
 * Keeps the semantic zoom viewport in step for charts that share a `syncId`.
 *
 * A receiver shows the viewport as sent: the sending chart's controls already clamped it. Incoming
 * updates carry a sequence so only the matching passive observation is suppressed.
 */
function useZoomChartSynchronisation(): void {
  const syncId = useAppSelector(selectSyncId);
  const eventEmitterSymbol = useAppSelector(selectEventEmitter);
  const zoom = useAppSelector(selectZoom);
  const isZoomSupported = useAppSelector(selectIsZoomSupported);
  const isPanorama = useIsPanorama();
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  const [incomingSequence, setIncomingSequence] = useState(0);
  const incomingSequenceRef = useRef(0);
  const incomingUpdateRef = useRef<IncomingZoomUpdate | null>(null);
  const lastObservedZoomRef = useRef(zoom);
  const didInitializeSyncBaselineRef = useRef(false);

  useLayoutEffect(() => {
    if (didInitializeSyncBaselineRef.current) {
      return;
    }
    didInitializeSyncBaselineRef.current = true;
    const initializedZoom = readState()?.zoom.viewport;
    if (initializedZoom != null) {
      lastObservedZoomRef.current = initializedZoom;
    }
  }, [readState]);

  useEffect(() => {
    if (syncId == null || isPanorama || !isZoomSupported) {
      return noop;
    }

    const listener = (incomingSyncId: number | string, incomingZoom: ZoomState, emitter: symbol) => {
      if (eventEmitterSymbol === emitter || incomingSyncId !== syncId) {
        return;
      }

      const state = readState();
      if (state == null) {
        return;
      }
      // The sending chart's controls already clamped the viewport: follow both dimensions as sent.
      const next = changedZoomViewport(selectZoom(state), incomingZoom);
      if (next == null) {
        return;
      }

      const sequence = incomingSequenceRef.current + 1;
      incomingSequenceRef.current = sequence;
      incomingUpdateRef.current = {
        viewport: next,
        sequence,
      };
      setIncomingSequence(sequence);
      dispatch(setZoom(next));
    };

    eventCenter.on(ZOOM_SYNC_EVENT, listener);
    return () => {
      eventCenter.off(ZOOM_SYNC_EVENT, listener);
    };
  }, [dispatch, eventEmitterSymbol, isPanorama, isZoomSupported, readState, syncId]);

  useEffect(() => {
    if (zoom == null) {
      return;
    }
    const currentZoom = readState()?.zoom.viewport;
    if (currentZoom == null || !zoomStatesEqual(currentZoom, zoom)) {
      return;
    }
    const incomingUpdate = incomingUpdateRef.current;
    if (incomingUpdate != null && incomingUpdate.sequence > incomingSequence) {
      return;
    }

    const previous = lastObservedZoomRef.current;
    lastObservedZoomRef.current = zoom;

    if (incomingUpdate != null) {
      incomingUpdateRef.current = null;
      if (zoomStatesEqual(incomingUpdate.viewport, zoom)) {
        return;
      }
    }

    if (syncId == null || eventEmitterSymbol == null || previous == null || zoomStatesEqual(previous, zoom)) {
      return;
    }

    eventCenter.emit(ZOOM_SYNC_EVENT, syncId, zoom, eventEmitterSymbol);
  }, [eventEmitterSymbol, incomingSequence, readState, syncId, zoom]);
}

/**
 * Will receive synchronisation events from other charts.
 *
 * Reads syncMethod from state and decides how to synchronise the tooltip based on that. The same
 * chart-level listener also receives classic Brush and semantic zoom viewport updates.
 *
 * @returns void
 */
export function useSynchronisedEventsFromOtherCharts() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(createEventEmitter());
  }, [dispatch]);

  useTooltipSyncEventsListener();
  useBrushSyncEventsListener();
  useZoomChartSynchronisation();
}
