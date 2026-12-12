import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector, useAppStateReader } from '../../state/hooks';
import { setAxisViewport } from '../../state/zoomSlice';
import { AxisViewport, FULL_VIEWPORT, getViewportWidth, viewportsEqual } from '../../util/zoom/viewport';
import { MIN_VIEWPORT_WIDTH, panViewport } from '../../util/zoom/viewportMath';
import { axisViewportToPixelWindow } from '../../util/zoom/viewportWindow';
import type {
  BrushPointerEvent,
  BrushTravellerId,
  BrushZoomEditorProps,
  BrushZoomWindow,
} from '../../cartesian/brushZoomRegistry';
import { isDimensionFlipped, primaryAxisId } from './useZoomApi';
import { useChartData } from '../../context/chartDataContext';
import { selectChartLayout } from '../../context/chartLayoutContext';
import { selectAxisScale } from '../../state/selectors/axisSelectors';
import { selectAllXAxes } from '../../state/selectors/selectAllAxes';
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

/** How the data is laid out along the rail. */
type DataLayout = {
  /** Where each data point is, see {@link dataPositions}; `null` when they are evenly spaced. */
  positions: ReadonlyArray<number> | null;
  /**
   * True when each data point has a band of its own, as in a BarChart: `n` bands fill the rail. Evenly
   * spaced points without bands have one at each end of the rail, so only `n - 1` steps between them.
   */
  hasBands: boolean;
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
 * Where each data point is along the x axis, from 0 at its left end to 1 at its right end, or `null`
 * when the points are evenly spaced. Points on a category axis are evenly spaced; on a number axis
 * they are where their values are.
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
  /*
   * The range runs from left to right, also on a reversed axis. The scale is zoomed, but its range is
   * the whole axis stretched, so these fractions do not change with zoom.
   */
  // `Array.from` visits the holes of a sparse array too, so they become gaps like rows without an x value.
  const positions = Array.from(data, entry => {
    const value = getValueByDataKey(entry, dataKey);
    // Checked before the scale maps it: a custom scale may place a missing value somewhere.
    if (value == null) {
      return NaN;
    }
    const pixel = scale.map(value);
    return isNumber(pixel) ? (pixel - rangeStart) / span : NaN;
  });
  // A row without an x value is a gap in the line: it is `NaN` here, and no traveller stops at it.
  return positions.some(Number.isFinite) ? positions : null;
}

function useDataLayout(): DataLayout {
  const data = useChartData();
  // The Brush edits the x viewport. Data points are along it only when the chart is horizontal.
  const isHorizontal = useAppSelector(selectChartLayout) === 'horizontal';
  // The same x axis whose direction decides which way the Brush moves the viewport.
  const xAxes = useAppSelector(selectAllXAxes) ?? [];
  const axisId = primaryAxisId(xAxes);
  const axis = xAxes.find(xAxis => xAxis.id === axisId);
  const scale = useAppSelector(state => (axisId == null ? undefined : selectAxisScale(state, 'xAxis', axisId, false)));
  const isNumberAxis = isHorizontal && axis?.type === 'number';
  // A point scale has a bandwidth too, but it is 0.
  const hasBands = isHorizontal && !isNumberAxis && (scale?.bandwidth?.() ?? 0) > 0;
  return useMemo(
    () => ({ positions: isNumberAxis ? dataPositions(data, axis?.dataKey, scale) : null, hasBands }),
    [isNumberAxis, hasBands, data, axis?.dataKey, scale],
  );
}

/** Where data point `index` is along the rail, in pixels. */
function pixelOfIndex(index: number, rail: Rail, dataLength: number, positions: ReadonlyArray<number> | null): number {
  const position = positions?.[index];
  if (position != null) {
    return rail.start + position * rail.length;
  }
  const fraction = index / Math.max(dataLength - 1, 1);
  return rail.start + (rail.flipped ? 1 - fraction : fraction) * rail.length;
}

/** Absorbs rounding errors, so that a traveller on a data point or between two bands counts as exactly there. */
const TOLERANCE = 1e-6;

/**
 * The data index of the traveller `id` at `pixel`, counted the way the panorama shows the data: the
 * nearest data point, or on an axis with bands, the band under the traveller.
 */
function indexAt(
  pixel: number,
  id: BrushTravellerId,
  rail: Rail,
  dataLength: number,
  { positions, hasBands }: DataLayout,
): number {
  const lastIndex = Math.max(dataLength - 1, 0);
  const ratio = rail.length > 0 ? (pixel - rail.start) / rail.length : 0;
  if (positions == null) {
    let index = Math.round(ratio * lastIndex);
    if (hasBands) {
      // Between two bands, each traveller belongs to the one inside the window.
      const band = ratio * dataLength;
      index = id === 'startX' ? Math.floor(band + TOLERANCE) : Math.ceil(band - TOLERANCE) - 1;
    }
    index = Math.min(Math.max(index, 0), lastIndex);
    return rail.flipped ? lastIndex - index : index;
  }
  let nearest = 0;
  let nearestDistance = Infinity;
  positions.forEach((position, index) => {
    const distance = Math.abs(position - ratio);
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
  { positions, hasBands }: DataLayout,
): number {
  if (positions == null) {
    // Evenly spaced: one step is one band, or the distance between two neighbouring data points.
    return (direction * rail.length) / Math.max(hasBands ? dataLength : dataLength - 1, 1);
  }
  let step: number | null = null;
  for (let index = 0; index < dataLength; index++) {
    const delta = pixelOfIndex(index, rail, dataLength, positions) - pixel;
    if (direction * delta > TOLERANCE && (step == null || Math.abs(delta) < Math.abs(step))) {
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
  if (delta === 0 || rail.length <= 0) {
    return viewport;
  }
  /*
   * Only the edge under the traveller moves; the other one keeps its exact value. The traveller stops
   * at the zoom limit. A viewport already zoomed in deeper, for example by `useZoom` with a higher
   * limit, keeps its depth.
   */
  const minWidth = Math.min(Math.max(1 / maxZoom, MIN_VIEWPORT_WIDTH), getViewportWidth(viewport));
  const ratioDelta = (rail.flipped ? -delta : delta) / rail.length;
  // On a flipped axis the left traveller is over the end of the viewport.
  if ((id === 'startX') !== rail.flipped) {
    return { start: Math.min(Math.max(viewport.start + ratioDelta, 0), viewport.end - minWidth), end: viewport.end };
  }
  return { start: viewport.start, end: Math.max(Math.min(viewport.end + ratioDelta, 1), viewport.start + minWidth) };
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
  const layout = useDataLayout();
  const latest = useRef({ rail, maxZoom, layout });
  latest.current = { rail, maxZoom, layout };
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
    window.removeEventListener('touchcancel', onEnd, true);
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
      window.addEventListener('touchcancel', onEnd, true);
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
      const { rail: currentRail, maxZoom: currentMaxZoom, layout: currentLayout } = latest.current;
      if (current == null || currentRail.length <= 0) {
        return;
      }
      const pixels = axisViewportToPixelWindow(current, currentRail.start, currentRail.length, currentRail.flipped);
      const pixel = id === 'startX' ? pixels.start : pixels.end;
      const step = keyboardStep(pixel, direction, currentRail, dataLength, currentLayout);
      write(moveTraveller(current, id, step, currentRail, currentMaxZoom));
    },
    [readState, write, dataLength],
  );

  const pixels = axisViewportToPixelWindow(viewport, rail.start, rail.length, rail.flipped);
  const brushWindow: BrushZoomWindow = {
    startX: pixels.start,
    endX: pixels.end,
    startIndex: indexAt(pixels.start, 'startX', rail, dataLength, layout),
    endIndex: indexAt(pixels.end, 'endX', rail, dataLength, layout),
    isDragging,
    onSlideDragStart,
    travellerDragStartHandlers,
    onTravellerMoveKeyboard,
  };
  return children(brushWindow);
}
