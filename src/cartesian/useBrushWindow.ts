import type { MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from 'react';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { BrushStartEndIndex, OnBrushUpdate } from '../context/brushUpdateContext';
import { useChartData } from '../context/chartDataContext';
import { useGetChartScaleX } from '../context/chartElementContext';
import type { ChartData } from '../state/chartDataSlice';
import { useAppDispatch, useAppSelector, useAppStateReader } from '../state/hooks';
import { selectCategoricalDimension, selectCategoricalViewport } from '../state/selectors/axisSelectors';
import {
  isSamePlacement,
  selectActiveZoomControl,
  selectDataPlacement,
  selectIsBrushFlipped,
  selectNarrowestBrushWidth,
  selectVisibleDataIndexes,
} from '../state/selectors/visibleDataSelectors';
import type { RechartsRootState } from '../state/store';
import type { ZoomKeyBinding } from '../chart/zoom/keyboardGesture';
import type { ZoomAxisBinding } from '../chart/zoom/ZoomGestureApi';
import { setAxisViewport, setZoom } from '../state/zoomSlice';
import type { ZoomDimension, ZoomGestureRegistration, ZoomState } from '../state/zoomSlice';
import {
  isSelectionInSynchronisedChart,
  sendZoomToSynchronisedCharts,
} from '../synchronisation/useChartSynchronisation';
import {
  dataIndexesInViewport,
  dataIndexExtent,
  DataPlacement,
  endIndexAfterDataChange,
  isSameDataIndexes,
  nextDataEdge,
  viewportOfDataIndexes,
} from '../util/zoom/dataIndexViewport';
import { AxisViewport, FULL_VIEWPORT, getViewportWidth, isFullViewport, viewportsEqual } from '../util/zoom/viewport';
import { panViewport } from '../util/zoom/viewportMath';
import { axisViewportToPixelWindow } from '../util/zoom/viewportWindow';
import { clampDimensionToMaxZoom } from '../util/zoom/zoomActions';

/*
 * What a Brush selects is the zoom viewport of the categorical axis. The viewport is the only state:
 * these hooks draw the window of the Brush over it, change it when the user moves the window, and
 * translate it from and to the data indexes in the props of the Brush.
 */

/** `startX` is always the left traveller: the travellers cannot be moved past each other. */
export type BrushTravellerId = 'startX' | 'endX';

export type BrushPointerEvent = ReactMouseEvent<SVGGElement> | ReactTouchEvent<SVGGElement>;

/**
 * The viewports that a Brush wrote, to tell them from the zoom of `useZoom` and the gestures. By reference: the store
 * and the `syncId` synchronisation keep the object, so this also knows the selection of a Brush in another chart.
 */
const brushSelections = new WeakSet<AxisViewport>();

function useWriteViewport(): (state: RechartsRootState, viewport: AxisViewport) => void {
  const dispatch = useAppDispatch();
  return useCallback(
    (state, viewport) => {
      const dimension = selectCategoricalDimension(state);
      if (dimension != null && !viewportsEqual(state.zoom.viewport[dimension], viewport)) {
        brushSelections.add(viewport);
        dispatch(setAxisViewport({ dimension, viewport }));
      }
    },
    [dispatch],
  );
}

/** The keyboard pan actions name their direction. All other bindings have an `axis`, which is both when omitted. */
const dimensionOfAction: Record<string, ZoomDimension | undefined> = {
  panLeft: 'x',
  panRight: 'x',
  panUp: 'y',
  panDown: 'y',
};

/** Whether the user can change the viewport along this axis with the gesture. */
function isGestureAlong({ settings }: ZoomGestureRegistration, dimension: ZoomDimension): boolean {
  // The band of an axis changes only that axis. The 'brush' region is gone together with the Brush.
  if (
    'regions' in settings &&
    !settings.regions.some(region => region === 'plot' || region === (dimension === 'x' ? 'xAxis' : 'yAxis'))
  ) {
    return false;
  }
  return Object.entries<ReadonlyArray<ZoomAxisBinding & Partial<ZoomKeyBinding>>>(settings.bindings).some(
    ([action, bindings]) =>
      bindings.some(binding => {
        const axis = dimensionOfAction[action] ?? binding.axis ?? 'xy';
        return axis === 'xy' || axis === dimension;
      }),
  );
}

/**
 * Whether a Brush made the selection along this axis, and nothing is left in the chart, or in the ones synchronised
 * with it, to change it.
 */
function isSelectionAbandoned(state: RechartsRootState, dimension: ZoomDimension): boolean {
  const viewport = state.zoom.viewport[dimension];
  return (
    !isFullViewport(viewport) &&
    brushSelections.has(viewport) &&
    state.brush.length === 0 &&
    !Object.values(state.zoom.gestures).some(gesture => isGestureAlong(gesture, dimension)) &&
    !isSelectionInSynchronisedChart(state, dimension)
  );
}

/**
 * Shows all the data again when the Brush unmounts, because its selection would otherwise stay with no way to change it.
 *
 * Returns a ref to the selection that was taken back. React can also clean up the effects of a Brush that it keeps, to
 * hide it in an `Activity`. The ref has a value until the effects run again, and then the selection returns.
 */
function useReleaseSelection(): { readonly current: ZoomState | null } {
  const readState = useAppStateReader();
  const dispatch = useAppDispatch();
  const released = useRef<ZoomState | null>(null);
  useEffect(() => {
    const current = readState()?.zoom.viewport;
    if (released.current != null && current != null) {
      // Zoom that something else set in the meantime is newer than the selection, and stays.
      const { x, y } = released.current;
      dispatch(setZoom({ x: isFullViewport(current.x) ? x : current.x, y: isFullViewport(current.y) ? y : current.y }));
    }
    released.current = null;
    return () => {
      /*
       * Only after all effects of this commit: what replaces the Brush registers later than this cleanup, and what
       * unmounts with it can still be registered. `StrictMode` has also run the effects of the Brush again by then.
       */
      queueMicrotask(() => {
        const state = readState();
        if (state == null) {
          return;
        }
        // Both axes: the layout can have changed in the same update, and a synchronised Brush can select along the other.
        const isXAbandoned = isSelectionAbandoned(state, 'x');
        const isYAbandoned = isSelectionAbandoned(state, 'y');
        if (!isXAbandoned && !isYAbandoned) {
          return;
        }
        const { x, y } = state.zoom.viewport;
        released.current = { x: isXAbandoned ? x : FULL_VIEWPORT, y: isYAbandoned ? y : FULL_VIEWPORT };
        const next = { x: isXAbandoned ? FULL_VIEWPORT : x, y: isYAbandoned ? FULL_VIEWPORT : y };
        dispatch(setZoom(next));
        // The chart sends its viewport by itself, but not when it unmounted together with the Brush.
        sendZoomToSynchronisedCharts(state, next);
      });
    };
  }, [readState, dispatch]);
  return released;
}

/**
 * Moves the viewport to `startIndex` and `endIndex`, and reports the visible data indexes to `onChange`.
 *
 * One function does both, so that moving the viewport always comes before reporting:
 * - When the props change, or the data points move along the axis, the viewport moves to the data points
 *   that the props ask for, unless it shows them already. An app that passes back what `onChange`
 *   reported therefore does not snap a smooth drag to the data points.
 * - Without `startIndex` the Brush keeps its first index. Without `endIndex`, new data only moves an end
 *   that was on the last data point. Without either, only new data moves the viewport. A new array with
 *   its points in the same places moves nothing, so data written inline is fine.
 * - `onChange` reports the indexes whenever they change, whatever moved the viewport: the Brush, a
 *   gesture, `useZoom` or a chart with the same `syncId`. Indexes that the props ask for are not reported.
 * - When the Brush unmounts, its selection goes with it, unless something else can still change it.
 */
export function useBrushIndexes({
  startIndex,
  endIndex,
  onChange,
}: {
  startIndex: number | undefined;
  endIndex: number | undefined;
  onChange: OnBrushUpdate | undefined;
}): void {
  const readState = useAppStateReader();
  const writeViewport = useWriteViewport();
  const visibleDataIndexes = useAppSelector(selectVisibleDataIndexes);
  const currentPlacement = useAppSelector(selectDataPlacement);
  const chartData = useChartData();
  // Before the effects below: they need the selection back when React runs all effects again.
  const releasedSelection = useReleaseSelection();

  /** The indexes last told to the app through `onChange`, or that its own props asked for. */
  const reported = useRef<BrushStartEndIndex | null>(null);
  /** What the indexes were last applied to. */
  const applied = useRef<{
    startIndex: number | undefined;
    endIndex: number | undefined;
    placement: DataPlacement;
    data: ChartData;
  } | null>(null);

  const showAndReport = useCallback((): void => {
    // Read from the store: an earlier child can move the viewport before the render that shows it.
    const state = readState();
    const placement = state == null ? undefined : selectDataPlacement(state);
    const data = state?.chartData.chartData;
    if (state == null || placement == null || data == null || data.length === 0) {
      // The axis has no scale yet, or the data is empty. Data that comes back continues from the last indexes.
      return;
    }
    let visible: BrushStartEndIndex = selectVisibleDataIndexes(state);
    if (reported.current == null) {
      reported.current = visible;
    }
    const previous = applied.current;
    applied.current = { startIndex, endIndex, placement, data };
    // Not by reference: the data in the store is empty for a moment whenever the chart gets a new array.
    const isMoved = previous == null || !isSamePlacement(previous.placement, placement);
    const isDataChanged = previous != null && previous.data !== data && isMoved;
    const isPropsChanged = previous == null || previous.startIndex !== startIndex || previous.endIndex !== endIndex;
    const isControlled = startIndex != null || endIndex != null;

    if (isControlled ? isPropsChanged || isMoved : isDataChanged) {
      // The viewport shows other indexes of the new data, so the first one before it is the last reported one.
      const from = startIndex ?? (isDataChanged ? reported.current : visible).startIndex;
      const lastIndex = data.length - 1;
      const defaultEnd = isDataChanged
        ? endIndexAfterDataChange(reported.current.endIndex, previous.data.length, data.length)
        : visible.endIndex;
      // A `startIndex` past the kept end shows the data up to the last point.
      const to = endIndex ?? (defaultEnd < from ? lastIndex : defaultEnd);
      const requested = viewportOfDataIndexes(placement, { startIndex: from, endIndex: to });
      /*
       * These can be more than the props ask for, when data points share a category or are not sorted along the axis.
       * When the viewport shows just what the props ask for, it stays: the user dragged it there.
       */
      const requestedIndexes = isSameDataIndexes(visible, { startIndex: from, endIndex: to })
        ? visible
        : dataIndexesInViewport(placement, requested);
      if (isControlled) {
        reported.current = requestedIndexes;
      }
      if (!isSameDataIndexes(visible, requestedIndexes)) {
        const control = selectActiveZoomControl(state);
        // `maxZoom` can widen the range, and then the Brush shows other indexes than requested, and reports them.
        const next = control == null ? requested : clampDimensionToMaxZoom(requested, control.maxZoom);
        writeViewport(state, next);
        visible = dataIndexesInViewport(placement, next);
      }
    }
    if (!isSameDataIndexes(reported.current, visible)) {
      reported.current = visible;
      onChange?.(visible);
    }
  }, [startIndex, endIndex, onChange, readState, writeViewport]);

  /*
   * The axes, the series and `ZoomAndPan` get into the store in layout effects, and the data in an effect of a
   * component that comes before the chart's children. React runs all effects of a commit before it renders again,
   * so here the store has everything that the next render draws. Moving the viewport now makes that render draw only
   * the selection. Without this, a chart that mounts or gets its data draws all of the data first, only for the
   * layout effect below to replace it. It runs after every render, to not miss new data.
   * It is also always the first to apply the indexes: the layout effects of a `ZoomAndPan` that comes after the
   * Brush run later than those of the Brush, which would not know its `maxZoom` yet.
   */
  useEffect(showAndReport);

  useLayoutEffect(() => {
    if (applied.current != null && releasedSelection.current == null) {
      showAndReport();
    }
    // The selected values are not read: they run the effect again when the viewport or the data changes.
  }, [visibleDataIndexes, currentPlacement, chartData, showAndReport, releasedSelection]);
}

/** Moves one edge of the viewport, up to `minWidth` from the other edge, which keeps its exact value. */
function moveEdge(viewport: AxisViewport, edge: keyof AxisViewport, to: number, minWidth: number): AxisViewport {
  if (to === viewport[edge]) {
    return viewport;
  }
  if (edge === 'start') {
    return { start: Math.min(Math.max(to, 0), viewport.end - minWidth), end: viewport.end };
  }
  return { start: viewport.start, end: Math.max(Math.min(to, 1), viewport.start + minWidth) };
}

/** A viewport already zoomed in deeper than the Brush can, for example by `useZoom` with a higher limit, keeps its depth. */
function narrowestWidth(state: RechartsRootState, viewport: AxisViewport): number {
  return Math.min(selectNarrowestBrushWidth(state), getViewportWidth(viewport));
}

/** On a flipped axis the left traveller is over the end of the viewport. */
function edgeOfTraveller(id: BrushTravellerId, isFlipped: boolean): keyof AxisViewport {
  return (id === 'startX') === isFlipped ? 'end' : 'start';
}

function pageXOf(event: MouseEvent | TouchEvent | BrushPointerEvent): number | undefined {
  return 'changedTouches' in event ? event.changedTouches[0]?.pageX : event.pageX;
}

function isNonPrimaryMouseButton(event: MouseEvent | TouchEvent | BrushPointerEvent): boolean {
  return 'button' in event && event.button !== 0;
}

/**
 * The events of a touch go to the element where it started, also after that is removed from the document,
 * and then they never reach the window. Moving to another zIndex layer removes it in the middle of a drag.
 */
function listenToTouch(element: EventTarget, onMove: (event: TouchEvent) => void, onEnd: () => void): () => void {
  // An object, because an `EventTarget` does not know that a touchmove listener gets a `TouchEvent`.
  const moveListener = { handleEvent: onMove };
  element.addEventListener('touchmove', moveListener);
  element.addEventListener('touchend', onEnd);
  element.addEventListener('touchcancel', onEnd);
  return () => {
    element.removeEventListener('touchmove', moveListener);
    element.removeEventListener('touchend', onEnd);
    element.removeEventListener('touchcancel', onEnd);
  };
}

type Drag = {
  target: 'slide' | BrushTravellerId;
  startPageX: number;
  /** The viewport when the drag started: every move of what is dragged is measured from it, so nothing drifts. */
  viewport: AxisViewport;
};

/** Where the window of the Brush is, and the handlers that move it. */
export type BrushWindow = {
  /** Pixel position of the left edge of the left traveller. */
  startX: number;
  /** Pixel position of the left edge of the right traveller. */
  endX: number;
  /** The visible data index at the left traveller. */
  leftIndex: number;
  /** The visible data index at the right traveller. */
  rightIndex: number;
  isDragging: boolean;
  onSlideDragStart: (event: BrushPointerEvent) => void;
  travellerDragStartHandlers: Record<BrushTravellerId, (event: BrushPointerEvent) => void>;
  onTravellerMoveKeyboard: (direction: -1 | 1, id: BrushTravellerId) => void;
};

/** Whether the last visible data point is at the left end: on a flipped axis, or when the data descends along it. */
function isLastIndexLeft(
  placement: DataPlacement | undefined,
  { startIndex, endIndex }: BrushStartEndIndex,
  isFlipped: boolean,
): boolean {
  if (placement == null) {
    return isFlipped;
  }
  const distance = dataIndexExtent(placement, endIndex).start - dataIndexExtent(placement, startIndex).start;
  // `NaN` when one of the data points is not on the axis.
  return distance < 0 ? !isFlipped : isFlipped;
}

const noDataIndexes: BrushStartEndIndex = { startIndex: 0, endIndex: 0 };

/**
 * Draws the window of the Brush over the viewport, and lets the user move it: dragging the slide pans,
 * and dragging a traveller or moving it with the arrow keys zooms.
 */
export function useBrushWindow({
  x,
  width,
  gap,
  onDragEnd,
}: {
  /** Pixel position of a traveller at the left end of the Brush. */
  x: number;
  /** How far a traveller moves from one end of the Brush to the other, in pixels. */
  width: number;
  gap: number;
  onDragEnd: OnBrushUpdate | undefined;
}): BrushWindow {
  const readState = useAppStateReader();
  const writeViewport = useWriteViewport();
  const getChartScaleX = useGetChartScaleX();
  const viewport = useAppSelector(selectCategoricalViewport) ?? FULL_VIEWPORT;
  const isFlipped = useAppSelector(selectIsBrushFlipped) ?? false;
  const placement = useAppSelector(selectDataPlacement);
  const visible = useAppSelector(selectVisibleDataIndexes) ?? noDataIndexes;

  const dragRef = useRef<Drag | null>(null);
  const stopTouchRef = useRef<(() => void) | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  // Read at event time, so the window listeners need not be attached again when these change.
  const latest = useRef({ width, gap, onDragEnd });
  useLayoutEffect(() => {
    latest.current = { width, gap, onDragEnd };
  });

  const onMove = useCallback(
    (event: MouseEvent | TouchEvent) => {
      const drag = dragRef.current;
      const pageX = pageXOf(event);
      const state = readState();
      if (drag == null || pageX == null || state == null || latest.current.width <= 0) {
        return;
      }
      // The Brush is in chart pixels, and the pointer in screen pixels.
      const right = (pageX - drag.startPageX) / getChartScaleX() / latest.current.width;
      const isFlippedNow = selectIsBrushFlipped(state);
      const delta = isFlippedNow ? -right : right;
      if (drag.target === 'slide') {
        writeViewport(state, panViewport(drag.viewport, delta));
      } else {
        const edge = edgeOfTraveller(drag.target, isFlippedNow);
        // The other edge is the current one: new props or data can move it during the drag.
        const current = selectCategoricalViewport(state);
        // Something else can also have zoomed in deeper than the Brush can since the drag started.
        const minWidth = Math.min(narrowestWidth(state, drag.viewport), getViewportWidth(current));
        writeViewport(state, moveEdge(current, edge, drag.viewport[edge] + delta, minWidth));
      }
    },
    [readState, writeViewport, getChartScaleX],
  );

  const onEnd = useCallback(
    (event?: MouseEvent | TouchEvent) => {
      if (event != null && isNonPrimaryMouseButton(event)) {
        return;
      }
      const wasDragging = dragRef.current != null;
      dragRef.current = null;
      setIsDragging(false);
      window.removeEventListener('mousemove', onMove, true);
      window.removeEventListener('touchmove', onMove, true);
      window.removeEventListener('mouseup', onEnd, true);
      window.removeEventListener('touchend', onEnd, true);
      window.removeEventListener('touchcancel', onEnd, true);
      stopTouchRef.current?.();
      stopTouchRef.current = null;
      const state = readState();
      if (wasDragging && state != null) {
        latest.current.onDragEnd?.(selectVisibleDataIndexes(state));
      }
    },
    [onMove, readState],
  );

  // Stop listening when the Brush unmounts in the middle of a drag. The drag did not end, so `onDragEnd` is not called.
  useEffect(
    () => () => {
      dragRef.current = null;
      onEnd();
    },
    [onEnd],
  );

  const startDrag = useCallback(
    (target: Drag['target'], event: BrushPointerEvent) => {
      if (isNonPrimaryMouseButton(event)) {
        return;
      }
      const pageX = pageXOf(event);
      const state = readState();
      if (pageX == null || state == null) {
        return;
      }
      dragRef.current = { target, startPageX: pageX, viewport: selectCategoricalViewport(state) };
      setIsDragging(true);
      window.addEventListener('mousemove', onMove, true);
      window.addEventListener('touchmove', onMove, true);
      window.addEventListener('mouseup', onEnd, true);
      window.addEventListener('touchend', onEnd, true);
      window.addEventListener('touchcancel', onEnd, true);
      // A second finger can start another drag before the first one ends.
      stopTouchRef.current?.();
      // Not `currentTarget`: a custom traveller can render in a portal, and then its events do not pass through that.
      stopTouchRef.current = 'changedTouches' in event ? listenToTouch(event.target, onMove, onEnd) : null;
    },
    [readState, onMove, onEnd],
  );

  const onSlideDragStart = useCallback((event: BrushPointerEvent) => startDrag('slide', event), [startDrag]);
  const travellerDragStartHandlers = useMemo(
    (): BrushWindow['travellerDragStartHandlers'] => ({
      startX: event => startDrag('startX', event),
      endX: event => startDrag('endX', event),
    }),
    [startDrag],
  );

  const onTravellerMoveKeyboard = useCallback(
    (direction: -1 | 1, id: BrushTravellerId) => {
      const state = readState();
      const placementNow = state == null ? undefined : selectDataPlacement(state);
      if (state == null || placementNow == null) {
        return;
      }
      const current = selectCategoricalViewport(state);
      const isFlippedNow = selectIsBrushFlipped(state);
      const edge = edgeOfTraveller(id, isFlippedNow);
      const axisDirection = isFlippedNow === direction > 0 ? -1 : 1;
      const to = nextDataEdge(placementNow, edge, current[edge], axisDirection, latest.current.gap);
      writeViewport(state, moveEdge(current, edge, to, narrowestWidth(state, current)));
    },
    [readState, writeViewport],
  );

  const pixels = axisViewportToPixelWindow(viewport, x, width, isFlipped);
  const isSwapped = isLastIndexLeft(placement, visible, isFlipped);
  return {
    startX: pixels.start,
    endX: pixels.end,
    leftIndex: isSwapped ? visible.endIndex : visible.startIndex,
    rightIndex: isSwapped ? visible.startIndex : visible.endIndex,
    isDragging,
    onSlideDragStart,
    travellerDragStartHandlers,
    onTravellerMoveKeyboard,
  };
}
