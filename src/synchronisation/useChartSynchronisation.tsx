import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { RechartsRootState } from '../state/store';
import { useAppDispatch, useAppSelector, useAppStateReader } from '../state/hooks';
import { selectEventEmitter, selectSyncId, selectSyncMethod } from '../state/selectors/rootPropsSelectors';
import { eventCenter, TOOLTIP_SYNC_EVENT, ZOOM_SYNC_EVENT, ZOOM_SYNC_REQUEST_EVENT } from '../util/Events';
import type { ZoomSyncArguments } from '../util/Events';
import { createEventEmitter } from '../state/optionsSlice';
import { setSyncInteraction, TooltipIndex, TooltipSyncState } from '../state/tooltipSlice';
import { selectTooltipDataKey } from '../state/selectors/selectors';
import {
  Coordinate,
  isPolarCoordinate,
  LayoutType,
  PolarCoordinate,
  PolarViewBoxRequired,
  TickItem,
  TooltipEventType,
} from '../util/types';
import { TooltipTrigger } from '../chart/types';
import { selectActiveTooltipGraphicalItemId, selectTooltipAxisTicks } from '../state/selectors/tooltipSelectors';
import { selectPolarViewBox } from '../state/selectors/polarAxisSelectors';
import { getActivePolarCoordinate } from '../util/getActiveCoordinate';
import { selectSynchronisedTooltipState } from './syncSelectors';
import { useChartLayout, useViewBox } from '../context/chartLayoutContext';
import { ActiveLabel, MouseHandlerDataParam } from './types';
import { noop } from '../util/DataUtils';
import { setValueAxisFit, setZoom, setZoomAnimation } from '../state/zoomSlice';
import type { ValueAxisFit, ZoomDimension, ZoomState } from '../state/zoomSlice';
import type { ZoomAnimation } from '../animation/zoomAnimationRegistry';
import { changedZoomViewport, FULL_VIEWPORT, isFullViewport, viewportsEqual } from '../util/zoom/viewport';
import { selectCategoricalDimension } from '../state/selectors/axisSelectors';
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
 * Polar charts draw the cursor from the angle and radius, so scaling x and y is not enough.
 * Along the tooltip axis this uses the tick of the receiving chart, across it the position of the source pointer.
 *
 * @returns undefined if either of the two charts is not polar, or if the receiving chart has no such tick
 */
function getSynchronisedPolarCoordinate(
  layout: LayoutType | undefined,
  polarViewBox: PolarViewBoxRequired | undefined,
  activeTick: TickItem | undefined,
  source: Coordinate | PolarCoordinate,
): PolarCoordinate | undefined {
  if (
    (layout !== 'centric' && layout !== 'radial') ||
    polarViewBox == null ||
    activeTick == null ||
    !isPolarCoordinate(source)
  ) {
    return undefined;
  }
  const { innerRadius, outerRadius } = polarViewBox;
  const sourceSpan = source.outerRadius - source.innerRadius;
  const sourceRatio = sourceSpan ? (source.radius - source.innerRadius) / sourceSpan : 0;
  return getActivePolarCoordinate(layout, [activeTick], activeTick.index, {
    ...polarViewBox,
    angle: source.angle,
    radius: innerRadius + sourceRatio * (outerRadius - innerRadius),
  });
}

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
  const polarViewBox = useAppSelector(selectPolarViewBox);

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
              coordinate:
                getSynchronisedPolarCoordinate(layout, polarViewBox, activeTick, action.payload.coordinate) ??
                scaledCoordinate,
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
      const activeCoordinate: Coordinate = getSynchronisedPolarCoordinate(
        layout,
        polarViewBox,
        activeTick,
        coordinate,
      ) ?? {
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
  }, [className, dispatch, myEventEmitter, mySyncId, syncMethod, tooltipTicks, layout, viewBox, polarViewBox]);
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

    const listener = (
      incomingSyncId: number | string,
      incomingZoom: ZoomState | null,
      emitter: symbol,
      valueAxisFit: ValueAxisFit | null,
      animation: ZoomAnimation | null,
    ) => {
      if (eventEmitterSymbol === emitter || incomingSyncId !== syncId) {
        return;
      }

      const state = readState();
      if (state == null) {
        return;
      }
      // A chart synchronised with a Brush fits its value axis to the visible data, as the Brush's own chart does.
      if (valueAxisFit != null && state.zoom.valueAxisFit == null) {
        dispatch(setValueAxisFit(valueAxisFit));
      }
      // Its series follow the zoom too, instead of starting a new animation at every step of a drag.
      if (animation != null && state.zoom.animation == null) {
        dispatch(setZoomAnimation(animation));
      }
      if (incomingZoom == null) {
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

    /*
     * Events are sent when the viewport changes, so a chart that mounts later has missed them. A `Brush`
     * selection outlives that: the new chart asks for it, and follows it only in the dimensions that it
     * has not zoomed by itself. Other zoom reaches it with the next change.
     */
    const catchUp = (...[incomingSyncId, incomingZoom, emitter, valueAxisFit, animation]: ZoomSyncArguments) => {
      const state = readState();
      if (state == null || incomingZoom == null) {
        return;
      }
      const { x, y } = selectZoom(state);
      listener(
        incomingSyncId,
        { x: isFullViewport(x) ? incomingZoom.x : x, y: isFullViewport(y) ? incomingZoom.y : y },
        emitter,
        valueAxisFit,
        animation,
      );
    };

    eventCenter.on(ZOOM_SYNC_EVENT, listener);
    if (eventEmitterSymbol != null) {
      eventCenter.emit(ZOOM_SYNC_REQUEST_EVENT, syncId, catchUp);
    }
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

    const { valueAxisFit = null, animation = null } = readState()?.zoom ?? {};
    eventCenter.emit(ZOOM_SYNC_EVENT, syncId, zoom, eventEmitterSymbol, valueAxisFit, animation);
  }, [eventEmitterSymbol, incomingSequence, readState, syncId, zoom]);

  /*
   * A Brush can mount when the charts are zoomed already. It changes how the value axis fits, but not the
   * viewport, so this sends the fit alone: a viewport would reset the zoom of the other charts. The same
   * goes for how series animate through zoom.
   */
  const valueAxisFit = useAppSelector(state => state.zoom.valueAxisFit) ?? null;
  const animation = useAppSelector(state => state.zoom.animation) ?? null;
  useEffect(() => {
    if (syncId != null && eventEmitterSymbol != null && (valueAxisFit != null || animation != null)) {
      eventCenter.emit(ZOOM_SYNC_EVENT, syncId, null, eventEmitterSymbol, valueAxisFit, animation);
    }
  }, [eventEmitterSymbol, syncId, valueAxisFit, animation]);
}

/**
 * Tells a chart with the same `syncId` that mounts later what the `Brush` of this chart selects.
 * Only the `Brush` calls this, so charts without one do not bundle it.
 */
export function useBrushSelectionSynchronisation(): void {
  const syncId = useAppSelector(selectSyncId);
  const eventEmitterSymbol = useAppSelector(selectEventEmitter);
  const readState = useAppStateReader();

  useEffect(() => {
    if (syncId == null || eventEmitterSymbol == null) {
      return noop;
    }
    const answer = (incomingSyncId: number | string, reply: (...args: ZoomSyncArguments) => void) => {
      const state = readState();
      if (incomingSyncId !== syncId || state == null) {
        return;
      }
      const { viewport, valueAxisFit, animation } = state.zoom;
      const dimension = selectCategoricalDimension(state);
      // A `Brush` that selects all the data has nothing to tell, and another one may have a selection.
      if (dimension == null || isFullViewport(viewport[dimension])) {
        return;
      }
      // Only what the `Brush` selects: the other dimension can be zoomed by `useZoom`, which is not replayed.
      const selection = { x: FULL_VIEWPORT, y: FULL_VIEWPORT, [dimension]: viewport[dimension] };
      reply(syncId, selection, eventEmitterSymbol, valueAxisFit, animation);
    };
    eventCenter.on(ZOOM_SYNC_REQUEST_EVENT, answer);
    return () => {
      eventCenter.off(ZOOM_SYNC_REQUEST_EVENT, answer);
    };
  }, [eventEmitterSymbol, readState, syncId]);
}

/**
 * Whether another chart with the same `syncId` has a `Brush` with a selection along this axis.
 * Only the `Brush` calls this.
 */
export function isSelectionInSynchronisedChart(state: RechartsRootState, dimension: ZoomDimension): boolean {
  const syncId = selectSyncId(state);
  const ownEmitter = selectEventEmitter(state);
  if (syncId == null) {
    return false;
  }
  let isFound = false;
  // The answers come synchronously, one from each `Brush` with a selection.
  eventCenter.emit(ZOOM_SYNC_REQUEST_EVENT, syncId, (_syncId, selection, emitter) => {
    // A `Brush` in a chart with the other layout selects along the other axis, and answers with a full viewport here.
    isFound = isFound || (emitter !== ownEmitter && selection != null && !isFullViewport(selection[dimension]));
  });
  return isFound;
}

/**
 * Sends the viewport to the charts with the same `syncId`, also from a chart that has unmounted. Charts that show it
 * already ignore it. Only the `Brush` calls this.
 */
export function sendZoomToSynchronisedCharts(state: RechartsRootState, zoom: ZoomState): void {
  const syncId = selectSyncId(state);
  const eventEmitterSymbol = selectEventEmitter(state);
  if (syncId != null && eventEmitterSymbol != null) {
    eventCenter.emit(ZOOM_SYNC_EVENT, syncId, zoom, eventEmitterSymbol, null, null);
  }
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
  useZoomChartSynchronisation();
}
