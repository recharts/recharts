import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector, useAppStateReader } from '../../state/hooks';
import { setAxisViewport } from '../../state/zoomSlice';
import { AxisViewport, FULL_VIEWPORT, viewportsEqual } from '../../util/zoom/viewport';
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

/** The data index nearest to a traveller at `pixel`, counted the way the panorama shows the data. */
function indexAt(pixel: number, rail: Rail, dataLength: number): number {
  const lastIndex = Math.max(dataLength - 1, 0);
  const ratio = rail.length > 0 ? (pixel - rail.start) / rail.length : 0;
  const index = Math.min(Math.max(Math.round(ratio * lastIndex), 0), lastIndex);
  return rail.flipped ? lastIndex - index : index;
}

/** Moves one traveller by `delta` pixels, up to the other one and the ends of the rail. */
function moveTraveller(
  viewport: AxisViewport,
  id: BrushTravellerId,
  delta: number,
  rail: Rail,
  maxZoom: number,
): AxisViewport {
  const pixels = axisViewportToPixelWindow(viewport, rail.start, rail.length, rail.flipped);
  const railEnd = rail.start + rail.length;
  const startX = id === 'startX' ? Math.min(Math.max(pixels.start + delta, rail.start), pixels.end) : pixels.start;
  const endX = id === 'endX' ? Math.max(Math.min(pixels.end + delta, railEnd), pixels.start) : pixels.end;
  const next = pixelWindowToAxisViewport(startX, endX, rail.start, rail.length, rail.flipped);
  // The traveller being dragged stops at the zoom limit, and the other one stays where it is.
  return clampDimensionToMaxZoomAnchored(next, viewport, maxZoom);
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
  const latest = useRef({ rail, maxZoom });
  latest.current = { rail, maxZoom };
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
      const { rail: currentRail, maxZoom: currentMaxZoom } = latest.current;
      if (current == null || currentRail.length <= 0) {
        return;
      }
      // One step is the distance between two neighbouring data points in the panorama.
      const step = currentRail.length / Math.max(dataLength - 1, 1);
      write(moveTraveller(current, id, direction * step, currentRail, currentMaxZoom));
    },
    [readState, write, dataLength],
  );

  const pixels = axisViewportToPixelWindow(viewport, rail.start, rail.length, rail.flipped);
  const brushWindow: BrushZoomWindow = {
    startX: pixels.start,
    endX: pixels.end,
    startIndex: indexAt(pixels.start, rail, dataLength),
    endIndex: indexAt(pixels.end, rail, dataLength),
    isDragging,
    onSlideDragStart,
    travellerDragStartHandlers,
    onTravellerMoveKeyboard,
  };
  return children(brushWindow);
}
