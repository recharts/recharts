import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector, useAppStateReader } from '../../state/hooks';
import { setAxisViewport } from '../../state/zoomSlice';
import { AxisViewport, FULL_VIEWPORT, getViewportWidth, viewportsEqual } from '../../util/zoom/viewport';
import { MIN_VIEWPORT_WIDTH, panViewport } from '../../util/zoom/viewportMath';
import { axisViewportToPixelWindow, pixelWindowToAxisViewport } from '../../util/zoom/viewportWindow';
import { clampDimensionToMaxZoom } from '../../util/zoom/zoomActions';
import type { BrushStartEndIndex } from '../../context/brushUpdateContext';
import type {
  BrushPointerEvent,
  BrushTravellerId,
  BrushZoomEditorProps,
  BrushZoomWindow,
} from '../../cartesian/brushZoomRegistry';
import { isDimensionFlipped } from './useZoomApi';
import { useChartData } from '../../context/chartDataContext';
import { selectChartLayout } from '../../context/chartLayoutContext';
import { selectAxisScale, selectXAxisSettingsNoDefaults } from '../../state/selectors/axisSelectors';
import type { AxisId } from '../../state/cartesianAxisSlice';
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
   * The bands that fill the rail, as in a BarChart, or `null` when the axis has none. Evenly spaced points
   * without bands have one at each end of the rail, so there are only `n - 1` steps between them.
   */
  bands: ReadonlyArray<Band> | null;
  /**
   * Whether the x axis has its scale yet. Until then neither the layout of the data nor the direction
   * of the axis are known, so no data index can be turned into a viewport.
   */
  ready: boolean;
};

/** The first and the last data index in a band. Data points with the same category can share one. */
type Band = { first: number; last: number };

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

/** The bands of the x axis in the order of the data, or `null` when it has none. */
function dataBands(
  data: ChartData | undefined,
  dataKey: DataKey<unknown> | undefined,
  scale: RechartsScale | undefined,
): ReadonlyArray<Band> | null {
  // A point scale has a bandwidth too, but it is 0.
  if (data == null || scale == null || !((scale.bandwidth?.() ?? 0) > 0)) {
    return null;
  }
  const domain = scale.domain();
  if (dataKey == null || domain.length === data.length) {
    return domain.map((_, index) => ({ first: index, last: index }));
  }
  // There are fewer bands when data points share a category, or have none.
  const bands = new Map<unknown, Band>();
  data.forEach((entry, index) => {
    const category = getValueByDataKey(entry, dataKey);
    bands.set(category, { first: bands.get(category)?.first ?? index, last: index });
  });
  return domain.map((category, index) => bands.get(category) ?? { first: index, last: index });
}

/** Positions are fractions of the axis; this is far below a pixel and far above rounding errors. */
const POSITION_TOLERANCE = 1e-9;

function samePositions(a: ReadonlyArray<number> | null, b: ReadonlyArray<number> | null): boolean {
  if (a === b) {
    return true;
  }
  if (a == null || b == null || a.length !== b.length) {
    return false;
  }
  /*
   * The positions come from the zoomed scale, so each zoom step can change their last bits. Only a
   * difference larger than rounding is a change of the data. Two gaps (`NaN`) are equal.
   */
  return a.every((position, index) => {
    const other = b[index];
    if (other == null || Number.isNaN(position) || Number.isNaN(other)) {
      return Number.isNaN(position) && other != null && Number.isNaN(other);
    }
    return Math.abs(position - other) <= POSITION_TOLERANCE;
  });
}

function sameBands(a: ReadonlyArray<Band> | null, b: ReadonlyArray<Band> | null): boolean {
  if (a === b) {
    return true;
  }
  if (a == null || b == null || a.length !== b.length) {
    return false;
  }
  return a.every((band, index) => band.first === b[index]?.first && band.last === b[index]?.last);
}

function sameLayout(a: DataLayout, b: DataLayout): boolean {
  return a.ready === b.ready && samePositions(a.positions, b.positions) && sameBands(a.bands, b.bands);
}

function useDataLayout(xAxisId: AxisId): DataLayout {
  const data = useChartData();
  // The Brush edits the x viewport. Data points are along it only when the chart is horizontal.
  const isHorizontal = useAppSelector(selectChartLayout) === 'horizontal';
  // The same x axis whose direction decides which way the Brush moves the viewport.
  const axis = useAppSelector(state => selectXAxisSettingsNoDefaults(state, xAxisId));
  const scale = useAppSelector(state => selectAxisScale(state, 'xAxis', xAxisId, false));
  const isNumberAxis = isHorizontal && axis?.type === 'number';
  const computed = useMemo(
    (): DataLayout => ({
      positions: isNumberAxis ? dataPositions(data, axis?.dataKey, scale) : null,
      bands: isHorizontal && !isNumberAxis ? dataBands(data, axis?.dataKey, scale) : null,
      ready: scale != null,
    }),
    [isHorizontal, isNumberAxis, data, axis?.dataKey, scale],
  );
  /*
   * The scale changes with every zoom step, but the layout only changes with the data or the axis
   * domain. Keeping the same object while it is equal lets the layout tell when the data moved.
   */
  const stable = useRef(computed);
  if (!sameLayout(stable.current, computed)) {
    stable.current = computed;
  }
  return stable.current;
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
  { positions, bands }: DataLayout,
): number {
  const lastIndex = Math.max(dataLength - 1, 0);
  const ratio = rail.length > 0 ? (pixel - rail.start) / rail.length : 0;
  if (bands != null) {
    // Between two bands, each traveller belongs to the one inside the window.
    const position = ratio * bands.length;
    const nearest = id === 'startX' ? Math.floor(position + TOLERANCE) : Math.ceil(position - TOLERANCE) - 1;
    const bandIndex = Math.min(Math.max(nearest, 0), bands.length - 1);
    const band = bands[rail.flipped ? bands.length - 1 - bandIndex : bandIndex];
    // On a flipped axis the left traveller is over the end of the data.
    const index = (id === 'startX') !== rail.flipped ? band?.first : band?.last;
    return Math.min(index ?? 0, lastIndex);
  }
  if (positions == null) {
    const index = Math.min(Math.max(Math.round(ratio * lastIndex), 0), lastIndex);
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

/** A rail one unit long, to work in fractions of the axis rather than in pixels. */
function unitRail(flipped: boolean): Rail {
  return { start: 0, length: 1, flipped };
}

/** The lowest and the highest data index under the edges of the viewport, counted as the travellers count them. */
function indexesOfViewport(
  viewport: AxisViewport,
  flipped: boolean,
  dataLength: number,
  layout: DataLayout,
): BrushStartEndIndex {
  const rail = unitRail(flipped);
  const pixels = axisViewportToPixelWindow(viewport, 0, 1, flipped);
  const a = indexAt(pixels.start, 'startX', rail, dataLength, layout);
  const b = indexAt(pixels.end, 'endX', rail, dataLength, layout);
  return { startIndex: Math.min(a, b), endIndex: Math.max(a, b) };
}

/**
 * Where data point `index` is along the rail, in pixels: from the start to the end of its band on an
 * axis with bands, or one pixel for a data point. `null` when it has no position.
 */
function pixelSpanOfIndex(
  index: number,
  rail: Rail,
  dataLength: number,
  { positions, bands }: DataLayout,
): [number, number] | null {
  if (bands != null) {
    const bandIndex = bands.findIndex(band => band.first <= index && index <= band.last);
    if (bandIndex < 0) {
      return null;
    }
    // On a flipped axis the bands are drawn from the end of the rail.
    const shown = rail.flipped ? bands.length - 1 - bandIndex : bandIndex;
    return [rail.start + (shown / bands.length) * rail.length, rail.start + ((shown + 1) / bands.length) * rail.length];
  }
  const pixel = pixelOfIndex(index, rail, dataLength, positions);
  return Number.isFinite(pixel) ? [pixel, pixel] : null;
}

/** The viewport over data points `startIndex` to `endIndex`, or `null` if either has no position. */
function viewportOfIndexes(
  { startIndex, endIndex }: BrushStartEndIndex,
  flipped: boolean,
  dataLength: number,
  layout: DataLayout,
): AxisViewport | null {
  const rail = unitRail(flipped);
  const start = pixelSpanOfIndex(startIndex, rail, dataLength, layout);
  const end = pixelSpanOfIndex(endIndex, rail, dataLength, layout);
  if (start == null || end == null) {
    return null;
  }
  return pixelWindowToAxisViewport(Math.min(start[0], end[0]), Math.max(start[1], end[1]), 0, 1, flipped);
}

function clampIndex(index: number, dataLength: number): number {
  return Math.min(Math.max(Math.round(index), 0), Math.max(dataLength - 1, 0));
}

function sameIndexes(a: BrushStartEndIndex, b: BrushStartEndIndex): boolean {
  return a.startIndex === b.startIndex && a.endIndex === b.endIndex;
}

/**
 * How far traveller `id` at `pixel` moves with a `gap`: to the next place in `direction` where it is
 * over a data index that is a multiple of `gap`, or over the last one.
 */
function gapStep(
  pixel: number,
  direction: -1 | 1,
  id: BrushTravellerId,
  rail: Rail,
  dataLength: number,
  layout: DataLayout,
  gap: number,
): number {
  const lastIndex = dataLength - 1;
  // The places a traveller stops at: the edges of the bands, or the data points.
  const bandCount = layout.bands?.length;
  const stops =
    bandCount != null
      ? Array.from({ length: bandCount + 1 }, (_, edge) => rail.start + (edge / bandCount) * rail.length)
      : Array.from({ length: dataLength }, (_, index) => pixelOfIndex(index, rail, dataLength, layout.positions));
  let step: number | null = null;
  stops.forEach(stop => {
    const delta = stop - pixel;
    if (!(direction * delta > TOLERANCE) || (step != null && Math.abs(delta) >= Math.abs(step))) {
      return;
    }
    const index = indexAt(stop, id, rail, dataLength, layout);
    if (index % gap === 0 || index === lastIndex) {
      step = delta;
    }
  });
  // Past the last stop the traveller goes to the end of the rail.
  return step ?? direction * rail.length;
}

/** How far a traveller at `pixel` moves to reach the next data point in `direction`, in pixels. */
function keyboardStep(
  pixel: number,
  direction: -1 | 1,
  rail: Rail,
  dataLength: number,
  { positions, bands }: DataLayout,
): number {
  if (positions == null) {
    // Evenly spaced: one step is one band, or the distance between two neighbouring data points.
    return (direction * rail.length) / Math.max(bands?.length ?? dataLength - 1, 1);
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
export function BrushZoomEditor({
  x,
  width,
  travellerWidth,
  dataLength,
  maxZoom,
  xAxisId,
  startIndex,
  endIndex,
  gap,
  onChange,
  onDragEnd,
  children,
}: BrushZoomEditorProps) {
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  const viewport = useAppSelector(state => state.zoom.viewport[DIMENSION]) ?? FULL_VIEWPORT;
  const flipped = useAppSelector(state => isDimensionFlipped(state, DIMENSION, xAxisId)) ?? false;
  const rail: Rail = { start: x, length: Math.max(width - travellerWidth, 0), flipped };
  // Read at event time, so the window listeners need not be attached again when these change.
  const layout = useDataLayout(xAxisId);
  const latest = useRef({ rail, maxZoom, layout, dataLength, gap, onChange, onDragEnd });
  latest.current = { rail, maxZoom, layout, dataLength, gap, onChange, onDragEnd };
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
    const wasDragging = dragRef.current != null;
    dragRef.current = null;
    setIsDragging(false);
    window.removeEventListener('mousemove', onMove, true);
    window.removeEventListener('touchmove', onMove, true);

    window.removeEventListener('mouseup', onEnd, true);
    window.removeEventListener('touchend', onEnd, true);
    window.removeEventListener('touchcancel', onEnd, true);
    const current = readState()?.zoom.viewport[DIMENSION];
    const { rail: currentRail, dataLength: currentLength, layout: currentLayout } = latest.current;
    if (wasDragging && current != null) {
      latest.current.onDragEnd?.(indexesOfViewport(current, currentRail.flipped, currentLength, currentLayout));
    }
  }, [onMove, readState]);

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

  // Stop listening when the Brush unmounts in the middle of a drag. The drag did not end, so `onDragEnd` is not called.
  useEffect(
    () => () => {
      dragRef.current = null;
      onEnd();
    },
    [onEnd],
  );

  const onTravellerMoveKeyboard = useCallback(
    (direction: -1 | 1, id: BrushTravellerId) => {
      const current = readState()?.zoom.viewport[DIMENSION];
      const { rail: currentRail, maxZoom: currentMaxZoom, layout: currentLayout, gap: currentGap } = latest.current;
      if (current == null || currentRail.length <= 0) {
        return;
      }
      const pixels = axisViewportToPixelWindow(current, currentRail.start, currentRail.length, currentRail.flipped);
      const pixel = id === 'startX' ? pixels.start : pixels.end;
      const step =
        currentGap > 1
          ? gapStep(pixel, direction, id, currentRail, dataLength, currentLayout, currentGap)
          : keyboardStep(pixel, direction, currentRail, dataLength, currentLayout);
      write(moveTraveller(current, id, step, currentRail, currentMaxZoom));
    },
    [readState, write, dataLength],
  );

  /*
   * The indexes last told to the app, through `onChange` or the `startIndex` and `endIndex` props.
   * `null` until the axis is ready, so that learning its direction does not count as a change.
   */
  const reported = useRef<BrushStartEndIndex | null>(null);
  const shown = indexesOfViewport(viewport, flipped, dataLength, layout);
  const { startIndex: shownStart, endIndex: shownEnd } = shown;

  /*
   * What the `startIndex` and `endIndex` props were last applied to. When the props or the data change,
   * the props are applied again, and the indexes the change moves the travellers to are not reported.
   */
  const applied = useRef<{
    startIndex: number | undefined;
    endIndex: number | undefined;
    dataLength: number;
    layout: DataLayout;
    flipped: boolean;
  } | null>(null);

  /*
   * One effect, so that applying the props always comes before reporting:
   * - When the props or the data change, the viewport moves to `startIndex` and `endIndex`, but only
   *   if the Brush shows other indexes. An app that passes back what `onChange` reported therefore
   *   does not snap a smooth drag or a wheel zoom to the nearest data points.
   * - Otherwise `onChange` reports the indexes whenever they change, whatever changed the viewport:
   *   the Brush, a gesture, `useZoom` or a chart with the same `syncId`.
   * Data can arrive a render after the props that go with it. Its layout then changes, and the
   * props are applied again to the data they were meant for.
   */
  useLayoutEffect(() => {
    if (!layout.ready) {
      reported.current = null;
      applied.current = null;
      return;
    }
    /*
     * The indexes of the viewport in the store, not of this render: an earlier child may already have
     * changed it in its own layout effect, and the render that shows it comes later.
     */
    const current = readState()?.zoom.viewport[DIMENSION] ?? FULL_VIEWPORT;
    const next = indexesOfViewport(current, flipped, dataLength, layout);
    if (reported.current == null) {
      reported.current = next;
    }
    const appliedTo = { startIndex, endIndex, dataLength, layout, flipped };
    const previous = applied.current;
    const layoutChanged =
      previous == null ||
      previous.startIndex !== startIndex ||
      previous.endIndex !== endIndex ||
      previous.dataLength !== dataLength ||
      previous.layout !== layout ||
      previous.flipped !== flipped;
    applied.current = appliedTo;
    if (layoutChanged && dataLength > 0 && (startIndex != null || endIndex != null)) {
      const a = clampIndex(startIndex ?? 0, dataLength);
      const b = clampIndex(endIndex ?? dataLength - 1, dataLength);
      const requested = { startIndex: Math.min(a, b), endIndex: Math.max(a, b) };
      // The app already knows these indexes: they are its own props.
      reported.current = requested;
      const target = sameIndexes(next, requested) ? null : viewportOfIndexes(requested, flipped, dataLength, layout);
      if (target != null) {
        const clamped = clampDimensionToMaxZoom(target, latest.current.maxZoom);
        if (!viewportsEqual(current, clamped)) {
          write(clamped);
          return;
        }
        /*
         * The viewport is already there, so nothing renders again. If `maxZoom` widened it, the indexes
         * it shows differ from the props: report them below.
         */
      }
    }
    if (!sameIndexes(reported.current, next)) {
      reported.current = next;
      latest.current.onChange?.(next);
    }
    // `shownStart` and `shownEnd` are not read: they run the effect again when the viewport moves.
  }, [layout.ready, shownStart, shownEnd, startIndex, endIndex, dataLength, layout, flipped, readState, write]);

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
