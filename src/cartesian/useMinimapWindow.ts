import type { MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from 'react';
import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { AxisId } from '../state/cartesianAxisSlice';
import { useAppDispatch, useAppSelector, useAppStateReader } from '../state/hooks';
import {
  selectAxisDomainIncludingNiceTicks,
  selectAxisRangeWithReverse,
  selectCheckedAxisDomain,
  selectDuplicateDomain,
  selectRealScaleType,
  selectXAxisSettings,
  selectYAxisSettings,
} from '../state/selectors/axisSelectors';
import { combineConfiguredScale } from '../state/selectors/combiners/combineConfiguredScale';
import { selectAxisViewport } from '../state/selectors/zoomSelectors';
import type { RechartsRootState } from '../state/store';
import { mouseLeaveChart } from '../state/tooltipSlice';
import { setAxisViewport, ZoomDimension } from '../state/zoomSlice';
import { useChartElementHost, useGetChartScaleX } from '../context/chartElementContext';
import { isNumber } from '../util/DataUtils';
import type { CustomScaleDefinition } from '../util/scale/CustomScaleDefinition';
import { AxisViewport, FULL_VIEWPORT, getViewportWidth, viewportsEqual } from '../util/zoom/viewport';
import { clampViewport, MIN_VIEWPORT_WIDTH, panViewport } from '../util/zoom/viewportMath';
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
  const minWidth = maxZoom > 0 ? Math.max(1 / maxZoom, MIN_VIEWPORT_WIDTH) : MIN_VIEWPORT_WIDTH;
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

type TouchLike = {
  identifier?: number;
  clientX?: number;
  pageX?: number;
  clientY?: number;
  pageY?: number;
};

function findTouchById(touches: ArrayLike<TouchLike>, touchId: number | undefined): TouchLike | undefined {
  for (let i = 0; i < touches.length; i += 1) {
    const touch = touches[i];
    if (touch != null && touch.identifier === touchId) {
      return touch;
    }
  }
  return undefined;
}

function getTouchCoordinate(touch: TouchLike, dimension: ZoomDimension): number | undefined {
  return dimension === 'x' ? (touch.clientX ?? touch.pageX) : (touch.clientY ?? touch.pageY);
}

function getDomainValueAtFraction(
  domain: ReadonlyArray<unknown> | undefined,
  duplicateDomain: ReadonlyArray<unknown> | undefined,
  fraction: number,
  unzoomedScale: CustomScaleDefinition | undefined,
  unzoomedRange: readonly [number, number],
  isLinearScale: boolean,
  isNumericAxis: boolean,
): unknown {
  const invert =
    unzoomedScale != null && 'invert' in unzoomedScale && typeof unzoomedScale.invert === 'function'
      ? unzoomedScale.invert.bind(unzoomedScale)
      : undefined;
  if (
    invert != null &&
    isLinearScale &&
    domain != null &&
    domain.length === 2 &&
    isNumber(domain[0]) &&
    isNumber(domain[1])
  ) {
    return domain[0] + fraction * (domain[1] - domain[0]);
  }
  if (invert != null) {
    const position = unzoomedRange[0] + fraction * (unzoomedRange[1] - unzoomedRange[0]);
    return invert(position);
  }
  if (isNumericAxis && domain != null && domain.length === 2 && isNumber(domain[0]) && isNumber(domain[1])) {
    return domain[0] + fraction * (domain[1] - domain[0]);
  }
  if (domain == null || domain.length === 0) {
    return Math.round(fraction * 100);
  }
  const index = Math.round(Math.min(Math.max(fraction, 0), 1) * (domain.length - 1));
  const rawValue = domain[index];
  if (duplicateDomain != null && typeof rawValue === 'number' && rawValue >= 0 && rawValue < duplicateDomain.length) {
    return duplicateDomain[rawValue];
  }
  return rawValue;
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
  dimension: ZoomDimension;
  startPointer: number;
  viewport: AxisViewport;
  isTouch: boolean;
  touchId: number | undefined;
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
  const unzoomedRange = useAppSelector(state => selectAxisRangeWithReverse(state, axisType, axisId, false));
  const isFlipped = unzoomedRange != null && unzoomedRange[0] > unzoomedRange[1];
  const axis = useAppSelector(state =>
    axisType === 'xAxis' ? selectXAxisSettings(state, axisId) : selectYAxisSettings(state, axisId),
  );
  const realScaleType = useAppSelector(state => selectRealScaleType(state, axisType, axisId));
  const checkedDomain = useAppSelector(state => selectCheckedAxisDomain(state, axisType, axisId, false));
  const domain = useAppSelector(state => selectAxisDomainIncludingNiceTicks(state, axisType, axisId, false));
  const duplicateDomain = useAppSelector(state => selectDuplicateDomain(state, axisType, axisId, false));

  const effectiveUnzoomedRange = useMemo<readonly [number, number]>(
    () => (unzoomedRange != null && unzoomedRange[0] !== unzoomedRange[1] ? unzoomedRange : [0, 1]),
    [unzoomedRange],
  );
  const unzoomedScale = useMemo(() => {
    if (axis == null || checkedDomain == null) {
      return undefined;
    }
    return combineConfiguredScale(axis, realScaleType, checkedDomain, effectiveUnzoomedRange);
  }, [axis, realScaleType, checkedDomain, effectiveUnzoomedRange]);
  const isLinearScale = realScaleType === 'linear' && typeof axis?.scale !== 'function';
  const isNumericAxis = axis?.type === 'number';

  const writeViewport = useCallback(
    (state: RechartsRootState, next: AxisViewport) => {
      const clamped = clampViewport(next);
      if (!viewportsEqual(state.zoom.viewport[dimension], clamped)) {
        dispatch(setAxisViewport({ dimension, viewport: clamped }));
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

  const onMoveRef = useRef<(event: MouseEvent | TouchEvent) => void>(() => {});
  const onEndRef = useRef<(event: MouseEvent | TouchEvent) => void>(() => {});

  const handleWindowMove = useCallback((event: MouseEvent | TouchEvent) => {
    onMoveRef.current(event);
  }, []);

  const handleWindowEnd = useCallback((event: MouseEvent | TouchEvent) => {
    onEndRef.current(event);
  }, []);

  const stopDrag = useCallback(() => {
    dragRef.current = null;
    setIsDragging(false);
    window.removeEventListener('mousemove', handleWindowMove, true);
    window.removeEventListener('touchmove', handleWindowMove, true);
    window.removeEventListener('mouseup', handleWindowEnd, true);
    window.removeEventListener('touchend', handleWindowEnd, true);
    window.removeEventListener('touchcancel', handleWindowEnd, true);
  }, [handleWindowMove, handleWindowEnd]);

  const onMove = useCallback(
    (event: MouseEvent | TouchEvent) => {
      const drag = dragRef.current;
      if (drag == null) {
        return;
      }
      if (drag.dimension !== latest.current.dimension) {
        stopDrag();
        return;
      }
      let pointer: number | undefined;
      if ('changedTouches' in event) {
        if (!drag.isTouch) {
          return;
        }
        const touch = findTouchById(event.changedTouches, drag.touchId);
        if (touch == null) {
          return;
        }
        pointer = getTouchCoordinate(touch, latest.current.dimension);
      } else {
        if (drag.isTouch) {
          return;
        }
        pointer = latest.current.dimension === 'x' ? event.clientX : event.clientY;
      }
      const state = readState();
      if (pointer == null || state == null || latest.current.length <= 0) {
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
    [stopDrag, readState, writeViewport, getChartScaleX, getChartScaleY, isAxisFlipped],
  );

  const onEnd = useCallback(
    (event: MouseEvent | TouchEvent) => {
      const drag = dragRef.current;
      if (drag == null) {
        stopDrag();
        return;
      }
      if ('changedTouches' in event) {
        if (!drag.isTouch || findTouchById(event.changedTouches, drag.touchId) == null) {
          return;
        }
      } else if (drag.isTouch) {
        return;
      }
      stopDrag();
    },
    [stopDrag],
  );

  useLayoutEffect(() => {
    onMoveRef.current = onMove;
    onEndRef.current = onEnd;
  });

  useLayoutEffect(
    () => () => {
      stopDrag();
    },
    [dimension, stopDrag],
  );

  const startDrag = useCallback(
    (target: Drag['target'], event: MinimapPointerEvent) => {
      event.stopPropagation();
      if (dragRef.current != null) {
        return;
      }
      dispatch(mouseLeaveChart());
      let isTouch = false;
      let touchId: number | undefined, pointer: number | undefined;
      if ('changedTouches' in event) {
        const touch = event.changedTouches[0];
        if (touch == null) {
          return;
        }
        isTouch = true;
        touchId = touch.identifier;
        pointer = getTouchCoordinate(touch, latest.current.dimension);
      } else {
        pointer = latest.current.dimension === 'x' ? event.clientX : event.clientY;
      }
      const state = readState();
      if (pointer == null || state == null) {
        return;
      }
      dragRef.current = {
        target,
        dimension: latest.current.dimension,
        startPointer: pointer,
        viewport: selectAxisViewport(state, latest.current.dimension),
        isTouch,
        touchId,
      };
      setIsDragging(true);
      window.addEventListener('mousemove', handleWindowMove, true);
      window.addEventListener('touchmove', handleWindowMove, true);
      window.addEventListener('mouseup', handleWindowEnd, true);
      window.addEventListener('touchend', handleWindowEnd, true);
      window.addEventListener('touchcancel', handleWindowEnd, true);
    },
    [dispatch, readState, handleWindowMove, handleWindowEnd],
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
    startLabel: formatEdgeLabel(
      getDomainValueAtFraction(
        domain,
        duplicateDomain,
        startFraction,
        unzoomedScale,
        effectiveUnzoomedRange,
        isLinearScale,
        isNumericAxis,
      ),
      tickFormatter,
    ),
    endLabel: formatEdgeLabel(
      getDomainValueAtFraction(
        domain,
        duplicateDomain,
        endFraction,
        unzoomedScale,
        effectiveUnzoomedRange,
        isLinearScale,
        isNumericAxis,
      ),
      tickFormatter,
    ),
    isDragging,
    onSlideDragStart,
    travellerDragStartHandlers,
    onTravellerMoveKeyboard,
  };
}
