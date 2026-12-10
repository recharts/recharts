import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector, useAppStateReader } from '../../state/hooks';
import { setAxisViewport } from '../../state/zoomSlice';
import { AxisViewport, FULL_VIEWPORT, getViewportWidth, viewportsEqual } from '../../util/zoom/viewport';
import { panViewport } from '../../util/zoom/viewportMath';
import { axisViewportToPixelWindow, pixelWindowToAxisViewport } from '../../util/zoom/viewportWindow';
import { clampDimensionToMaxZoomAnchored } from '../../util/zoom/zoomActions';
import type {
  BrushPointerEvent,
  BrushTravellerId,
  BrushZoomEditorProps,
  BrushZoomWindow,
} from '../../cartesian/brushZoomRegistry';
import { isDimensionFlipped } from './useZoomApi';
import { useChartData } from '../../context/chartDataContext';
import { selectChartLayout } from '../../context/chartLayoutContext';
import { selectTooltipAxis } from '../../state/selectors/axisSelectors';
import { selectTooltipAxisScale } from '../../state/selectors/tooltipSelectors';
import { getValueByDataKey } from '../../util/ChartUtils';
import { isNumber } from '../../util/DataUtils';
import type { ChartData } from '../../state/chartDataSlice';
import type { RechartsScale } from '../../util/scale/RechartsScale';
import type { DataKey } from '../../util/types';

/*
 * The Brush is horizontal, so it edits the viewport of the horizontal dimension: the category axis of
 * a horizontal chart, the value axis of a vertical one.
 */
const DIMENSION = 'x';

type Rail = {
  /** Pixel position of a traveller at the start of the rail. */
  start: number;
  /** How far a traveller moves from one end of the rail to the other, in pixels. */
  length: number;
  flipped: boolean;
};

type Drag = {
  target: 'slide' | BrushTravellerId;
  startPageX: number;
  /** The viewport when the drag started: every move is measured from it, so nothing drifts. */
  viewport: AxisViewport;
};

function pageXOf(event: MouseEvent | TouchEvent | BrushPointerEvent): number | undefined {
  if ('changedTouches' in event) {
    return event.changedTouches[0]?.pageX;
  }
  return event.pageX;
}

/**
 * Where each data point is along the x viewport, from 0 to 1, or `null` when the points are evenly
 * spaced. Points on a category axis are evenly spaced; on a number axis they are where their values are.
 */
function dataPositions(
  data: ChartData | undefined,
  dataKey: DataKey<unknown> | undefined,
  scale: RechartsScale | undefined,
): ReadonlyArray<number> | null {
  if (data == null || dataKey == null || scale == null) {
    return null;
  }
  const [rangeStart, rangeEnd] = scale.range();
  const span = (rangeEnd ?? 0) - (rangeStart ?? 0);
  if (rangeStart == null || span === 0) {
    return null;
  }
  // The scale is zoomed, but its range is the whole axis stretched, so these fractions do not change with zoom.
  const positions = data.map(entry => {
    const pixel = scale.map(getValueByDataKey(entry, dataKey));
    return isNumber(pixel) ? (pixel - rangeStart) / span : NaN;
  });
  return positions.every(Number.isFinite) ? positions : null;
}

function useDataPositions(): ReadonlyArray<number> | null {
  const data = useChartData();
  // The Brush edits the x viewport. Data points are along it only when the chart is horizontal.
  const isHorizontal = useAppSelector(selectChartLayout) === 'horizontal';
  const axis = useAppSelector(selectTooltipAxis);
  const scale = useAppSelector(selectTooltipAxisScale);
  const isNumberAxis = isHorizontal && axis?.type === 'number';
  return useMemo(
    () => (isNumberAxis ? dataPositions(data, axis?.dataKey, scale) : null),
    [isNumberAxis, data, axis?.dataKey, scale],
  );
}

/** Where data point `index` is along the rail, in pixels. */
function pixelOfIndex(index: number, rail: Rail, dataLength: number, positions: ReadonlyArray<number> | null): number {
  const fraction = positions?.[index] ?? index / Math.max(dataLength - 1, 1);
  return rail.start + (rail.flipped ? 1 - fraction : fraction) * rail.length;
}

/** The data index nearest to a traveller at `pixel`, counted the way the panorama shows the data. */
function indexAt(pixel: number, rail: Rail, dataLength: number, positions: ReadonlyArray<number> | null): number {
  const lastIndex = Math.max(dataLength - 1, 0);
  const ratio = rail.length > 0 ? (pixel - rail.start) / rail.length : 0;
  const fraction = rail.flipped ? 1 - ratio : ratio;
  if (positions == null) {
    return Math.min(Math.max(Math.round(fraction * lastIndex), 0), lastIndex);
  }
  let nearest = 0;
  let nearestDistance = Infinity;
  positions.forEach((position, index) => {
    const distance = Math.abs(position - fraction);
    if (distance < nearestDistance) {
      nearest = index;
      nearestDistance = distance;
    }
  });
  return nearest;
}

/** How far a traveller at `pixel` moves to reach the next data point in `direction`, in pixels. */
function keyboardStep(
  pixel: number,
  direction: -1 | 1,
  rail: Rail,
  dataLength: number,
  positions: ReadonlyArray<number> | null,
): number {
  if (positions == null) {
    // Evenly spaced: one step is the distance between two neighbouring data points.
    return (direction * rail.length) / Math.max(dataLength - 1, 1);
  }
  const tolerance = 1e-6;
  let step: number | null = null;
  for (let index = 0; index < dataLength; index++) {
    const delta = pixelOfIndex(index, rail, dataLength, positions) - pixel;
    if (direction * delta > tolerance && (step == null || Math.abs(delta) < Math.abs(step))) {
      step = delta;
    }
  }
  // Past the last data point the traveller goes to the end of the rail.
  return step ?? direction * rail.length;
}

/** Moves one traveller by `delta` pixels, up to the other one and the ends of the rail. */
function moveTraveller(
  viewport: AxisViewport,
  id: BrushTravellerId,
  delta: number,
  rail: Rail,
  maxZoom: number,
): AxisViewport {
  if (delta === 0) {
    return viewport;
  }
  const pixels = axisViewportToPixelWindow(viewport, rail.start, rail.length, rail.flipped);
  const railEnd = rail.start + rail.length;
  const startX = id === 'startX' ? Math.min(Math.max(pixels.start + delta, rail.start), pixels.end) : pixels.start;
  const endX = id === 'endX' ? Math.max(Math.min(pixels.end + delta, railEnd), pixels.start) : pixels.end;
  const next = pixelWindowToAxisViewport(startX, endX, rail.start, rail.length, rail.flipped);
  /*
   * The traveller being dragged stops at the zoom limit, and the other one stays where it is. A
   * viewport already zoomed in deeper, for example by `useZoom` with a higher limit, keeps its depth.
   */
  const width = getViewportWidth(viewport);
  const limit = width > 0 ? Math.max(maxZoom, 1 / width) : maxZoom;
  return clampDimensionToMaxZoomAnchored(next, viewport, limit);
}

/**
 * Lets a Brush edit the zoom viewport: dragging the slide pans, dragging a traveller or moving it
 * with the arrow keys zooms. Registered by `ZoomAndPan`, so only charts that zoom bundle it.
 */
export function BrushZoomEditor({ x, width, travellerWidth, dataLength, maxZoom, children }: BrushZoomEditorProps) {
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  const viewport = useAppSelector(state => state.zoom.viewport[DIMENSION]) ?? FULL_VIEWPORT;
  const flipped = useAppSelector(state => isDimensionFlipped(state, DIMENSION)) ?? false;
  const rail: Rail = { start: x, length: Math.max(width - travellerWidth, 0), flipped };
  // Read at event time, so the window listeners need not be attached again when these change.
  const positions = useDataPositions();
  const latest = useRef({ rail, maxZoom, positions });
  latest.current = { rail, maxZoom, positions };
  const dragRef = useRef<Drag | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const write = useCallback(
    (next: AxisViewport) => {
      const current = readState()?.zoom.viewport[DIMENSION];
      if (current == null || !viewportsEqual(current, next)) {
        dispatch(setAxisViewport({ dimension: DIMENSION, viewport: next }));
      }
    },
    [dispatch, readState],
  );

  const onMove = useCallback(
    (event: MouseEvent | TouchEvent) => {
      const drag = dragRef.current;
      const pageX = pageXOf(event);
      if (drag == null || pageX == null) {
        return;
      }
      const { rail: currentRail, maxZoom: currentMaxZoom } = latest.current;
      if (currentRail.length <= 0) {
        return;
      }
      const delta = pageX - drag.startPageX;
      if (drag.target === 'slide') {
        const ratio = (currentRail.flipped ? -delta : delta) / currentRail.length;
        write(panViewport(drag.viewport, ratio));
      } else {
        write(moveTraveller(drag.viewport, drag.target, delta, currentRail, currentMaxZoom));
      }
    },
    [write],
  );

  const onEnd = useCallback(() => {
    dragRef.current = null;
    setIsDragging(false);
    window.removeEventListener('mousemove', onMove, true);
    window.removeEventListener('touchmove', onMove, true);

    window.removeEventListener('mouseup', onEnd, true);
    window.removeEventListener('touchend', onEnd, true);
  }, [onMove]);

  const startDrag = useCallback(
    (target: Drag['target'], event: BrushPointerEvent) => {
      const pageX = pageXOf(event);
      const current = readState()?.zoom.viewport[DIMENSION];
      if (pageX == null || current == null) {
        return;
      }
      dragRef.current = { target, startPageX: pageX, viewport: current };
      setIsDragging(true);
      window.addEventListener('mousemove', onMove, true);
      window.addEventListener('touchmove', onMove, true);
      window.addEventListener('mouseup', onEnd, true);
      window.addEventListener('touchend', onEnd, true);
    },
    [readState, onMove, onEnd],
  );

  const onSlideDragStart = useCallback((event: BrushPointerEvent) => startDrag('slide', event), [startDrag]);
  const travellerDragStartHandlers = useMemo(
    (): BrushZoomWindow['travellerDragStartHandlers'] => ({
      startX: event => startDrag('startX', event),
      endX: event => startDrag('endX', event),
    }),
    [startDrag],
  );

  // Stop listening when the Brush unmounts in the middle of a drag.
  useEffect(() => onEnd, [onEnd]);

  const onTravellerMoveKeyboard = useCallback(
    (direction: -1 | 1, id: BrushTravellerId) => {
      const current = readState()?.zoom.viewport[DIMENSION];
      const { rail: currentRail, maxZoom: currentMaxZoom, positions: currentPositions } = latest.current;
      if (current == null || currentRail.length <= 0) {
        return;
      }
      const pixels = axisViewportToPixelWindow(current, currentRail.start, currentRail.length, currentRail.flipped);
      const pixel = id === 'startX' ? pixels.start : pixels.end;
      const step = keyboardStep(pixel, direction, currentRail, dataLength, currentPositions);
      write(moveTraveller(current, id, step, currentRail, currentMaxZoom));
    },
    [readState, write, dataLength],
  );

  const pixels = axisViewportToPixelWindow(viewport, rail.start, rail.length, rail.flipped);
  const brushWindow: BrushZoomWindow = {
    startX: pixels.start,
    endX: pixels.end,
    startIndex: indexAt(pixels.start, rail, dataLength, positions),
    endIndex: indexAt(pixels.end, rail, dataLength, positions),
    isDragging,
    onSlideDragStart,
    travellerDragStartHandlers,
    onTravellerMoveKeyboard,
  };
  return children(brushWindow);
}
