import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import {
  axisIncludes,
  isInteractiveZoomTarget,
  PointerRegion,
  SelectionRect,
  ZoomGestureInstaller,
} from './ZoomGestureApi';
import { ZoomViewport } from '../../util/zoom/viewport';
import type { DragRegion } from './pointerGesture';

const DOUBLE_TAP_MS = 300;
/** Maximum distance (px) between the two tap positions in a double-tap. */
const DOUBLE_TAP_MAX_DISTANCE = 32;
/** Movement (px) after the second tap before it becomes a double-tap-drag rather than a double-tap. */
const DOUBLE_TAP_MOVE_TOLERANCE = 8;
/** Zoom factor change per pixel of vertical drag in the double-tap-drag zoom. */
const DRAG_ZOOM_SENSITIVITY = 0.01;
/** Movement (px) before a one-finger plot touch becomes a pan instead of a tap/tooltip update. */
const SINGLE_TOUCH_PAN_TOLERANCE = 4;
/** Minimum drag length (as a fraction of the visible window) before a selection counts. */
const MIN_SELECT_FRACTION = 0.01;

const DIMENSIONS: ReadonlyArray<ZoomDimension> = ['x', 'y'];

export type TouchGestureConfig = {
  /** Which dimensions the touch gestures may change. */
  axis: ZoomAxis;
  /**
   * Where a touch gesture may start. On the plot, gestures change every dimension of `axis`; on an
   * axis band, a one-finger drag pans that axis and a pinch zooms only that axis.
   */
  regions: ReadonlyArray<DragRegion>;
  /**
   * What a one-finger drag on the plot does: leave it to the tooltip and the page (`tooltip`), or pan
   * (`pan`). A tap updates the tooltip either way.
   */
  singleFingerDrag: 'tooltip' | 'pan';
  /** What a double-tap on the plot does. */
  doubleTap: 'reset' | 'none';
  /**
   * What a double-tap, then drag, on the plot does: zoom in and out by dragging up and down (`zoom`,
   * like a maps app), draw a rectangle and zoom into it (`select`), or nothing (`none`).
   */
  doubleTapDrag: 'zoom' | 'select' | 'none';
  /** For `doubleTapDrag: 'select'`: report the selected window here instead of zooming into it. */
  onSelect?: (selection: ZoomViewport) => void;
  /** Finger spread (px) before a pinch starts zooming, so small two-finger moves stay a pure pan. */
  pinchThreshold: number;
};

type Pt = { clientX: number; clientY: number };

function distance(a: Pt, b: Pt): number {
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
}

function midpoint(a: Pt, b: Pt): Pt {
  return { clientX: (a.clientX + b.clientX) / 2, clientY: (a.clientY + b.clientY) / 2 };
}

/** Whether an event carries touches. A guard rather than `instanceof`, which some environments lack. */
function isTouchEvent(event: Event): event is TouchEvent {
  return 'touches' in event;
}

function isDragRegion(region: PointerRegion): region is DragRegion {
  return region === 'plot' || region === 'xAxis' || region === 'yAxis';
}

/** The dimensions a gesture that starts in `region` may change: an axis band changes only its own axis. */
function regionDimensions(region: DragRegion, axis: ZoomAxis): ReadonlyArray<ZoomDimension> {
  const candidates: ReadonlyArray<ZoomDimension> = region === 'plot' ? DIMENSIONS : [region === 'xAxis' ? 'x' : 'y'];
  return candidates.filter(dimension => axisIncludes(axis, dimension));
}

/**
 * Touch zoom and pan, using `event.touches` as the single source of truth (so a missed touchend can
 * never leave a phantom finger stuck):
 * - two fingers: pinch to zoom and drag to pan; over an axis band only that axis changes,
 * - one finger on an axis band: pan that axis,
 * - one finger on the plot: left to the tooltip and the page unless `singleFingerDrag` is `pan`,
 * - double-tap on the plot: reset, and double-tap then drag: zoom or select.
 *
 * A touch is only claimed (its default prevented) once it starts a gesture this config enables, so
 * the page keeps scrolling everywhere else. Mouse and pen are left to the pointer and wheel gestures.
 */
export const installTouchGesture: ZoomGestureInstaller<TouchGestureConfig> = (api, getConfig) => {
  let mode: 'none' | 'axisPan' | 'plotTap' | 'plotPan' | 'pinch' | 'doubleTapPending' | 'doubleTapDrag' = 'none';
  // one-finger axis / plot pan
  let panDimensions: ReadonlyArray<ZoomDimension> = [];
  let lastPan: Pt | null = null;
  let tapStart: Pt | null = null;
  let plotPanEngaged = false;
  // double-tap / double-tap-drag
  let tapCandidate: { endedAt: number; position: Pt } | null = null;
  let doubleTapStart: Pt | null = null;
  let anchor: { x: number; y: number } | null = null;
  let anchorPixels: { x: number; y: number } | null = null;
  let lastDragClient: Pt | null = null;
  let lastDragY = 0;
  // pinch
  let pinchDimensions: ReadonlyArray<ZoomDimension> = [];
  let initialDistance = 0;
  let zoomDistance = 0;
  let zooming = false;
  let lastMid: Pt | null = null;
  // Elements a touch started on, also listened to directly: see `trackTarget`.
  let targetListeners: AbortController | null = null;
  const trackedTargets = new Set<EventTarget>();
  // A touch event reaches both a tracked target and, by bubbling, the chart element. Handle it once.
  const handledEvents = new WeakSet<Event>();

  const untrackTargets = (): void => {
    targetListeners?.abort();
    targetListeners = null;
    trackedTargets.clear();
  };

  const clearState = (): void => {
    mode = 'none';
    panDimensions = [];
    lastPan = null;
    tapStart = null;
    plotPanEngaged = false;
    doubleTapStart = null;
    anchor = null;
    anchorPixels = null;
    lastDragClient = null;
    pinchDimensions = [];
    lastMid = null;
    zooming = false;
    initialDistance = 0;
    zoomDistance = 0;
    api.setSelection(null);
  };

  /** Pans so the content follows a finger that moved by `delta` screen pixels. */
  const panWithFinger = (dimensions: ReadonlyArray<ZoomDimension>, from: Pt, to: Pt): void => {
    const offset = api.getOffset();
    if (offset == null || offset.width <= 0 || offset.height <= 0) {
      return;
    }
    if (dimensions.includes('x')) {
      api.panBy('x', -(to.clientX - from.clientX) / offset.width);
    }
    if (dimensions.includes('y')) {
      api.panBy('y', -(to.clientY - from.clientY) / offset.height);
    }
  };

  const regionAt = (clientX: number, clientY: number, target: EventTarget | null): DragRegion | null => {
    const region = api.pointerRegion(clientX, clientY, target);
    return isDragRegion(region) && getConfig().regions.includes(region) ? region : null;
  };

  const selectionRect = (currentPixels: { x: number; y: number }): SelectionRect | null => {
    const start = anchorPixels;
    if (start == null) {
      return null;
    }
    const offset = api.getOffset();
    const { axis } = getConfig();
    const rect: SelectionRect = {
      x: Math.min(start.x, currentPixels.x),
      y: Math.min(start.y, currentPixels.y),
      width: Math.abs(currentPixels.x - start.x),
      height: Math.abs(currentPixels.y - start.y),
    };
    // A selection constrained to one dimension spans the full extent of the other.
    if (offset != null && !axisIncludes(axis, 'x')) {
      rect.x = offset.left;
      rect.width = offset.width;
    }
    if (offset != null && !axisIncludes(axis, 'y')) {
      rect.y = offset.top;
      rect.height = offset.height;
    }
    return rect;
  };

  const commitSelection = (endClient: Pt): void => {
    const from = anchor;
    const to = api.plotFractions(endClient.clientX, endClient.clientY);
    if (from == null || to == null) {
      return;
    }
    const { axis, onSelect } = getConfig();
    const selection: ZoomViewport = {};
    DIMENSIONS.forEach(dimension => {
      if (axisIncludes(axis, dimension) && Math.abs(to[dimension] - from[dimension]) > MIN_SELECT_FRACTION) {
        const viewport = api.selectionToViewport(dimension, from[dimension], to[dimension]);
        if (viewport != null) {
          selection[dimension] = viewport;
        }
      }
    });
    if (onSelect != null) {
      if (selection.x != null || selection.y != null) {
        onSelect(selection);
      }
      return;
    }
    DIMENSIONS.forEach(dimension => {
      const viewport = selection[dimension];
      if (viewport != null) {
        api.setAxisViewport(dimension, viewport);
      }
    });
    api.refreshPointer(endClient.clientX, endClient.clientY);
  };

  const startPinch = (event: TouchEvent, a: Pt, b: Pt): void => {
    const m = midpoint(a, b);
    const region = regionAt(m.clientX, m.clientY, event.target);
    const dimensions = region == null ? [] : regionDimensions(region, getConfig().axis);
    if (dimensions.length === 0) {
      return;
    }
    // Suppress the browser's native pinch-zoom only after the touch has been accepted.
    if (event.cancelable) {
      event.preventDefault();
    }
    mode = 'pinch';
    pinchDimensions = dimensions;
    initialDistance = distance(a, b);
    zoomDistance = initialDistance;
    zooming = false;
    lastMid = m;
  };

  /** Restarts the pinch from the current pair, so a change of fingers neither zooms nor pans by itself. */
  const rebaselinePinch = (a: Pt, b: Pt): void => {
    const d = distance(a, b);
    if (!zooming) {
      initialDistance = d;
    }
    zoomDistance = d;
    lastMid = midpoint(a, b);
  };

  const onTouchStart = (event: TouchEvent): void => {
    if (isInteractiveZoomTarget(event.target)) {
      tapCandidate = null;
      clearState();
      return;
    }
    const { touches } = event;
    const a = touches[0];
    const b = touches[1];

    if (a != null && b != null) {
      tapCandidate = null;
      clearState();
      startPinch(event, a, b);
      return;
    }

    const candidate = tapCandidate;
    tapCandidate = null;
    clearState();
    if (a == null) {
      return;
    }
    const position = { clientX: a.clientX, clientY: a.clientY };
    const region = regionAt(a.clientX, a.clientY, event.target);
    const config = getConfig();
    if (region == null) {
      return;
    }
    if (region !== 'plot') {
      panDimensions = regionDimensions(region, config.axis);
      if (panDimensions.length > 0) {
        mode = 'axisPan';
        lastPan = position;
        if (event.cancelable) {
          event.preventDefault();
        }
      }
      return;
    }

    // On the plot a single finger stays with the tooltip/cursor, or pans when requested. In both
    // modes a plain tap is left alone so it can update the tooltip/cursor at that position.
    tapStart = position;
    const isDoubleTap =
      (config.doubleTap !== 'none' || config.doubleTapDrag !== 'none') &&
      candidate != null &&
      Date.now() - candidate.endedAt <= DOUBLE_TAP_MS &&
      distance(candidate.position, position) <= DOUBLE_TAP_MAX_DISTANCE;
    if (isDoubleTap) {
      mode = 'doubleTapPending';
      anchor = api.plotFractions(a.clientX, a.clientY);
      anchorPixels = api.plotPixels(a.clientX, a.clientY);
      doubleTapStart = position;
      lastDragClient = position;
      lastDragY = a.clientY;
      if (event.cancelable) {
        event.preventDefault();
      }
      return;
    }
    if (config.singleFingerDrag === 'pan') {
      panDimensions = regionDimensions('plot', config.axis);
      mode = 'plotPan';
      lastPan = position;
      plotPanEngaged = false;
    } else {
      mode = 'plotTap';
    }
  };

  const movePinch = (event: TouchEvent, a: Pt, b: Pt): void => {
    if (event.cancelable) {
      event.preventDefault();
    }
    const d = distance(a, b);
    const m = midpoint(a, b);
    const { pinchThreshold } = getConfig();
    if (!zooming && Math.abs(d - initialDistance) > pinchThreshold) {
      zooming = true;
      // Start zooming from the edge of the dead zone so there is no jump when it engages.
      zoomDistance = initialDistance + Math.sign(d - initialDistance) * pinchThreshold;
    }
    if (zooming && zoomDistance > 0 && d > 0) {
      const fractions = api.plotFractions(m.clientX, m.clientY);
      if (fractions != null) {
        const factor = d / zoomDistance;
        pinchDimensions.forEach(dimension => api.zoomBy(dimension, factor, fractions[dimension]));
      }
      zoomDistance = d;
    }
    if (lastMid != null) {
      panWithFinger(pinchDimensions, lastMid, m);
      /*
       * A pinch points at no data, so it shows no tooltip: keep a tooltip that was already active on
       * its data point as the view moves, rather than refreshing it where the fingers are.
       */
      api.refreshPointer();
    }
    lastMid = m;
  };

  const moveDoubleTap = (event: TouchEvent, t: Pt): void => {
    if (
      mode === 'doubleTapPending' &&
      doubleTapStart != null &&
      distance(doubleTapStart, t) < DOUBLE_TAP_MOVE_TOLERANCE
    ) {
      return;
    }
    const { doubleTapDrag, axis } = getConfig();
    if (doubleTapDrag === 'none') {
      // Abandon the gesture, so the move neither zooms nor counts as a double-tap when the finger lifts.
      mode = 'none';
      return;
    }
    mode = 'doubleTapDrag';
    if (event.cancelable) {
      event.preventDefault();
    }
    lastDragClient = { clientX: t.clientX, clientY: t.clientY };
    if (doubleTapDrag === 'select') {
      const pixels = api.plotPixels(t.clientX, t.clientY);
      api.setSelection(pixels == null ? null : selectionRect(pixels));
      return;
    }
    const dy = t.clientY - lastDragY;
    lastDragY = t.clientY;
    // Drag up (dy < 0) zooms in, drag down zooms out.
    const factor = 1 - dy * DRAG_ZOOM_SENSITIVITY;
    const focus = anchor;
    if (focus != null && factor > 0) {
      DIMENSIONS.filter(dimension => axisIncludes(axis, dimension)).forEach(dimension =>
        api.zoomBy(dimension, factor, focus[dimension]),
      );
      api.refreshPointer(t.clientX, t.clientY);
    }
  };

  const onTouchMove = (event: TouchEvent): void => {
    const { touches } = event;
    const a = touches[0];
    const b = touches[1];

    if (mode === 'pinch') {
      if (a != null && b != null) {
        tapCandidate = null;
        movePinch(event, a, b);
      }
      return;
    }
    if (a == null || touches.length !== 1) {
      return;
    }
    if (mode === 'plotTap' && tapStart != null) {
      if (distance(tapStart, a) >= SINGLE_TOUCH_PAN_TOLERANCE) {
        // A drag, not a tap: leave it to the tooltip and the page.
        mode = 'none';
        tapStart = null;
      }
      return;
    }
    if ((mode === 'axisPan' || mode === 'plotPan') && lastPan != null) {
      if (mode === 'plotPan' && !plotPanEngaged && tapStart != null) {
        if (distance(tapStart, a) < SINGLE_TOUCH_PAN_TOLERANCE) {
          return;
        }
        plotPanEngaged = true;
      }
      if (event.cancelable) {
        event.preventDefault();
      }
      panWithFinger(panDimensions, lastPan, a);
      lastPan = { clientX: a.clientX, clientY: a.clientY };
      // The finger may be off the plot (axis band): keep the active tooltip on its data point.
      api.refreshPointer();
      return;
    }
    if (mode === 'doubleTapPending' || mode === 'doubleTapDrag') {
      moveDoubleTap(event, a);
    }
  };

  const onTouchEnd = (event: TouchEvent): void => {
    const fingersLeft = event.touches.length;
    const completedTap =
      fingersLeft === 0 && tapStart != null && (mode === 'plotTap' || (mode === 'plotPan' && !plotPanEngaged))
        ? tapStart
        : null;
    if (mode === 'doubleTapDrag' && lastDragClient != null && getConfig().doubleTapDrag === 'select') {
      commitSelection(lastDragClient);
    }
    if (mode === 'doubleTapPending' && getConfig().doubleTap === 'reset') {
      // Released without dragging: a plain double-tap.
      api.reset(getConfig().axis);
      if (doubleTapStart != null) {
        api.refreshPointer(doubleTapStart.clientX, doubleTapStart.clientY);
      }
    }
    // event.touches is authoritative: reconcile state with however many fingers actually remain.
    if (fingersLeft === 0) {
      untrackTargets();
      clearState();
      if (completedTap != null) {
        tapCandidate = { endedAt: Date.now(), position: completedTap };
      }
    } else if (mode === 'pinch') {
      const a = event.touches[0];
      const b = event.touches[1];
      if (a != null && b != null) {
        // A third finger lifted, or one of the pair did and the third took its place.
        rebaselinePinch(a, b);
      } else {
        // Lifting one finger of a pinch ends it; the remaining finger starts nothing new.
        clearState();
      }
    }
  };

  const onTouchCancel = (): void => {
    untrackTargets();
    tapCandidate = null;
    clearState();
  };

  /** Wraps a handler so it runs once per event, whichever of its listeners sees the event first. */
  const once =
    (handler: (event: TouchEvent) => void) =>
    (event: Event): void => {
      if (!isTouchEvent(event) || handledEvents.has(event)) {
        return;
      }
      handledEvents.add(event);
      handler(event);
    };
  const handleMove = once(onTouchMove);
  const handleEnd = once(onTouchEnd);
  const handleCancel = once(onTouchCancel);

  /*
   * Touch events keep going to the element a touch started on, even after it leaves the document.
   * Zooming re-renders axis ticks, so a touch that starts on a tick label can lose its target mid
   * gesture, and the events of a detached target no longer bubble to the chart element. Listening on
   * the target itself keeps the gesture alive until every finger lifts.
   */
  const trackTarget = (target: EventTarget | null): void => {
    if (target == null || target === api.element || trackedTargets.has(target)) {
      return;
    }
    if (targetListeners == null) {
      targetListeners = new AbortController();
    }
    trackedTargets.add(target);
    const { signal } = targetListeners;
    target.addEventListener('touchmove', handleMove, { passive: false, signal });
    target.addEventListener('touchend', handleEnd, { signal });
    target.addEventListener('touchcancel', handleCancel, { signal });
  };

  const handleStart = (event: TouchEvent): void => {
    trackTarget(event.target);
    onTouchStart(event);
  };

  api.element.addEventListener('touchstart', handleStart, { passive: false });
  api.element.addEventListener('touchmove', handleMove, { passive: false });
  api.element.addEventListener('touchend', handleEnd);
  api.element.addEventListener('touchcancel', handleCancel);
  return () => {
    api.element.removeEventListener('touchstart', handleStart);
    api.element.removeEventListener('touchmove', handleMove);
    api.element.removeEventListener('touchend', handleEnd);
    api.element.removeEventListener('touchcancel', handleCancel);
    untrackTargets();
    clearState();
  };
};
