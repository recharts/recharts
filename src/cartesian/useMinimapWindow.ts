import type { MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from 'react';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { AxisId } from '../state/cartesianAxisSlice';
import { useAppDispatch, useAppSelector, useAppStateReader } from '../state/hooks';
import { selectAxisDomain, selectAxisRangeWithReverse } from '../state/selectors/axisSelectors';
import { selectAxisViewport } from '../state/selectors/zoomSelectors';
import type { RechartsRootState } from '../state/store';
import { setAxisViewport, ZoomDimension } from '../state/zoomSlice';
import { useChartElementHost, useGetChartScaleX } from '../context/chartElementContext';
import { isNumber } from '../util/DataUtils';
import { AxisViewport, FULL_VIEWPORT, getViewportWidth, viewportsEqual } from '../util/zoom/viewport';
import { panViewport } from '../util/zoom/viewportMath';
import { axisViewportToPixelWindow } from '../util/zoom/viewportWindow';
import { DEFAULT_MAX_ZOOM } from '../util/zoom/zoomActions';

/**
 * Which edge handle of a {@link Minimap} window the user is interacting with.
 * `start` is the low-pixel edge (left for `axis="x"`, top for `axis="y"`).
 * `end` is the high-pixel edge (right for `axis="x"`, bottom for `axis="y"`).
 */
export type MinimapTravellerId = 'start' | 'end';

export type MinimapPointerEvent = ReactMouseEvent<SVGGElement> | ReactTouchEvent<SVGGElement>;

/** Default keyboard pan step as a fraction of the visible window, matching `ZoomAndPan`. */
const DEFAULT_KEYBOARD_PAN_STEP = 0.1;

function getAxisMaxZoom(state: RechartsRootState): number {
  const controls = Object.values(state.zoom.controls);
  const active = controls[controls.length - 1];
  return active?.maxZoom ?? DEFAULT_MAX_ZOOM;
}

function getNarrowestWidth(state: RechartsRootState, viewport: AxisViewport): number {
  const maxZoom = getAxisMaxZoom(state);
  const minWidth = maxZoom > 0 ? 1 / maxZoom : 0;
  return Math.min(minWidth, getViewportWidth(viewport));
}

function moveEdge(viewport: AxisViewport, edge: keyof AxisViewport, to: number, minWidth: number): AxisViewport {
  if (to === viewport[edge]) {
    return viewport;
  }
  if (edge === 'start') {
    return { start: Math.min(Math.max(to, 0), viewport.end - minWidth), end: viewport.end };
  }
  return { start: viewport.start, end: Math.max(Math.min(to, 1), viewport.start + minWidth) };
}

function edgeOfTraveller(id: MinimapTravellerId, isFlipped: boolean): keyof AxisViewport {
  return (id === 'start') === isFlipped ? 'end' : 'start';
}

function getPointerCoordinate(
  event: MouseEvent | TouchEvent | MinimapPointerEvent,
  dimension: ZoomDimension,
): number | undefined {
  if ('changedTouches' in event) {
    const touch = event.changedTouches[0];
    if (touch == null) {
      return undefined;
    }
    return dimension === 'x' ? (touch.clientX ?? touch.pageX) : (touch.clientY ?? touch.pageY);
  }
  return dimension === 'x' ? event.clientX : event.clientY;
}

function getDomainValueAtFraction(domain: ReadonlyArray<unknown> | undefined, fraction: number): unknown {
  if (domain == null || domain.length === 0) {
    return Math.round(fraction * 100);
  }
  if (domain.length === 2 && isNumber(domain[0]) && isNumber(domain[1])) {
    return domain[0] + fraction * (domain[1] - domain[0]);
  }
  const index = Math.round(Math.min(Math.max(fraction, 0), 1) * (domain.length - 1));
  return domain[index];
}

function formatEdgeLabel(
  value: unknown,
  tickFormatter: ((value: unknown) => number | string) | undefined,
): string | number {
  if (typeof tickFormatter === 'function') {
    return tickFormatter(value);
  }
  if (typeof value === 'number') {
    return Number.isInteger(value) ? value : Number(value.toFixed(2));
  }
  return value == null ? '' : String(value);
}

function useGetChartScaleY(): () => number {
  const host = useChartElementHost();
  return useCallback(() => {
    const element = host?.getElement();
    if (element == null || element.offsetHeight <= 0) {
      return 1;
    }
    const scaleY = element.getBoundingClientRect().height / element.offsetHeight;
    return scaleY > 0 ? scaleY : 1;
  }, [host]);
}

type Drag = {
  target: 'slide' | MinimapTravellerId;
  startPointer: number;
  viewport: AxisViewport;
};

export type MinimapWindow = {
  startPos: number;
  endPos: number;
  startFraction: number;
  endFraction: number;
  startLabel: string | number;
  endLabel: string | number;
  isDragging: boolean;
  onSlideDragStart: (event: MinimapPointerEvent) => void;
  travellerDragStartHandlers: Record<MinimapTravellerId, (event: MinimapPointerEvent) => void>;
  onTravellerMoveKeyboard: (direction: -1 | 1 | 'home' | 'end', id: MinimapTravellerId) => void;
};

/**
 * Pure zoom-viewport controller for {@link Minimap}. Reads and writes `state.zoom.viewport[dimension]`
 * directly with no dependency on data indexes or Brush internals.
 */
export function useMinimapWindow({
  dimension,
  axisId,
  start,
  length,
  tickFormatter,
}: {
  dimension: ZoomDimension;
  axisId: AxisId;
  start: number;
  length: number;
  tickFormatter: ((value: unknown) => number | string) | undefined;
}): MinimapWindow {
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  const getChartScaleX = useGetChartScaleX();
  const getChartScaleY = useGetChartScaleY();
  const axisType: 'xAxis' | 'yAxis' = dimension === 'x' ? 'xAxis' : 'yAxis';

  const viewport = useAppSelector(state => selectAxisViewport(state, dimension)) ?? FULL_VIEWPORT;
  const isFlipped =
    useAppSelector(state => {
      const range = selectAxisRangeWithReverse(state, axisType, axisId, false);
      return range != null && range[0] > range[1];
    }) ?? false;
  const domain = useAppSelector(state => selectAxisDomain(state, axisType, axisId, false));

  const writeViewport = useCallback(
    (state: RechartsRootState, next: AxisViewport) => {
      if (!viewportsEqual(state.zoom.viewport[dimension], next)) {
        dispatch(setAxisViewport({ dimension, viewport: next }));
      }
    },
    [dispatch, dimension],
  );

  const dragRef = useRef<Drag | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const latest = useRef({ length, dimension, axisType, axisId });
  useLayoutEffect(() => {
    latest.current = { length, dimension, axisType, axisId };
  });

  const isAxisFlipped = useCallback((state: RechartsRootState): boolean => {
    const range = selectAxisRangeWithReverse(state, latest.current.axisType, latest.current.axisId, false);
    return range != null && range[0] > range[1];
  }, []);

  const onMove = useCallback(
    (event: MouseEvent | TouchEvent) => {
      const drag = dragRef.current;
      const pointer = getPointerCoordinate(event, latest.current.dimension);
      const state = readState();
      if (drag == null || pointer == null || state == null || latest.current.length <= 0) {
        return;
      }
      const scale = latest.current.dimension === 'x' ? getChartScaleX() : getChartScaleY();
      const rawDelta = (pointer - drag.startPointer) / scale / latest.current.length;
      const flippedNow = isAxisFlipped(state);
      const delta = flippedNow ? -rawDelta : rawDelta;
      if (drag.target === 'slide') {
        writeViewport(state, panViewport(drag.viewport, delta));
      } else {
        const edge = edgeOfTraveller(drag.target, flippedNow);
        const current = selectAxisViewport(state, latest.current.dimension);
        const minWidth = Math.min(getNarrowestWidth(state, drag.viewport), getViewportWidth(current));
        writeViewport(state, moveEdge(current, edge, drag.viewport[edge] + delta, minWidth));
      }
    },
    [readState, writeViewport, getChartScaleX, getChartScaleY, isAxisFlipped],
  );

  const onEnd = useCallback(() => {
    dragRef.current = null;
    setIsDragging(false);
    window.removeEventListener('mousemove', onMove, true);
    window.removeEventListener('touchmove', onMove, true);
    window.removeEventListener('mouseup', onEnd, true);
    window.removeEventListener('touchend', onEnd, true);
    window.removeEventListener('touchcancel', onEnd, true);
  }, [onMove]);

  useEffect(
    () => () => {
      dragRef.current = null;
      onEnd();
    },
    [onEnd],
  );

  const startDrag = useCallback(
    (target: Drag['target'], event: MinimapPointerEvent) => {
      event.stopPropagation();
      const pointer = getPointerCoordinate(event, latest.current.dimension);
      const state = readState();
      if (pointer == null || state == null) {
        return;
      }
      dragRef.current = {
        target,
        startPointer: pointer,
        viewport: selectAxisViewport(state, latest.current.dimension),
      };
      setIsDragging(true);
      window.addEventListener('mousemove', onMove, true);
      window.addEventListener('touchmove', onMove, true);
      window.addEventListener('mouseup', onEnd, true);
      window.addEventListener('touchend', onEnd, true);
      window.addEventListener('touchcancel', onEnd, true);
    },
    [readState, onMove, onEnd],
  );

  const onSlideDragStart = useCallback((event: MinimapPointerEvent) => startDrag('slide', event), [startDrag]);
  const travellerDragStartHandlers = useMemo<Record<MinimapTravellerId, (event: MinimapPointerEvent) => void>>(
    () => ({
      start: event => startDrag('start', event),
      end: event => startDrag('end', event),
    }),
    [startDrag],
  );

  const onTravellerMoveKeyboard = useCallback(
    (direction: -1 | 1 | 'home' | 'end', id: MinimapTravellerId) => {
      const state = readState();
      if (state == null) {
        return;
      }
      const current = selectAxisViewport(state, latest.current.dimension);
      const flippedNow = isAxisFlipped(state);
      const edge = edgeOfTraveller(id, flippedNow);
      const minWidth = getNarrowestWidth(state, current);
      if (direction === 'home') {
        const to = flippedNow ? 1 : 0;
        writeViewport(state, moveEdge(current, edge, to, minWidth));
        return;
      }
      if (direction === 'end') {
        const to = flippedNow ? 0 : 1;
        writeViewport(state, moveEdge(current, edge, to, minWidth));
        return;
      }
      const step = getViewportWidth(current) * DEFAULT_KEYBOARD_PAN_STEP;
      const axisDirection = flippedNow === direction > 0 ? -1 : 1;
      const next = current[edge] + axisDirection * step;
      writeViewport(state, moveEdge(current, edge, next, minWidth));
    },
    [readState, writeViewport, isAxisFlipped],
  );

  const pixels = axisViewportToPixelWindow(viewport, start, length, isFlipped);
  const startFraction = isFlipped ? viewport.end : viewport.start;
  const endFraction = isFlipped ? viewport.start : viewport.end;

  return {
    startPos: pixels.start,
    endPos: pixels.end,
    startFraction,
    endFraction,
    startLabel: formatEdgeLabel(getDomainValueAtFraction(domain, startFraction), tickFormatter),
    endLabel: formatEdgeLabel(getDomainValueAtFraction(domain, endFraction), tickFormatter),
    isDragging,
    onSlideDragStart,
    travellerDragStartHandlers,
    onTravellerMoveKeyboard,
  };
}
