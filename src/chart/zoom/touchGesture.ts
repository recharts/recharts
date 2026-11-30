import { axisIncludes, isInteractiveZoomTarget, ZoomGestureInstaller, ZoomSelection } from './ZoomGestureApi';
import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';

const DOUBLE_TAP_MS = 300;
/** Maximum distance (px) between the two tap positions in a double-tap. */
const DOUBLE_TAP_MAX_DISTANCE = 32;
/** Movement (px) after the second tap before it becomes a drag-zoom rather than a reset. */
const DOUBLE_TAP_MOVE_TOLERANCE = 8;
/** Zoom factor change per pixel of vertical drag in the double-tap-drag gesture. */
const DRAG_ZOOM_SENSITIVITY = 0.01;
/** Movement (px) before a one-finger plot touch becomes a pan instead of a tap/tooltip update. */
const SINGLE_TOUCH_PAN_TOLERANCE = 4;

type Pt = { clientX: number; clientY: number };

function distance(a: Pt, b: Pt): number {
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
}

function midpoint(a: Pt, b: Pt): Pt {
  return { clientX: (a.clientX + b.clientX) / 2, clientY: (a.clientY + b.clientY) / 2 };
}

type TouchRegion = 'plot' | 'xAxis' | 'yAxis' | 'outside';

export type TouchGestureConfig = {
  /** Which dimensions the touch gestures may change. */
  axis: ZoomAxis;
  /** Whether one-finger drags may pan (on an axis band, or on the plot with `touchDrag: 'pan'`). */
  pan: boolean;
  /** Whether gestures over the axis bands are handled (one-finger axis pan, single-axis pinch). */
  axisInteractions: boolean;
  /** Whether a plain double-tap resets the view. */
  doubleClickReset: boolean;
  /** What a one-finger drag on the plot does: leave it to the tooltip, or pan. */
  touchDrag: 'tooltip' | 'pan';
  /** Whether two-finger pinch / pan is handled. */
  touchPinch: boolean;
  /** Whether a one-finger drag on an axis band pans that axis. */
  touchAxisPan: boolean;
  /** What double-tap-then-drag does: maps-style zoom, a selection (zoomed into and/or reported), or nothing. */
  touchDoubleTapDrag: 'zoom' | 'selectZoom' | 'selectCallback' | 'none';
  /** Finger-spread (px) before a pinch starts zooming, so small two-finger moves stay pure pan. */
  pinchThreshold: number;
  /** Receives the selected window of a double-tap-drag selection. */
  onTouchSelectRegion?: (selection: ZoomSelection) => void;
};

/**
 * All touch gestures, using `event.touches` as the single source of truth (so a missed touchend can
 * never leave a phantom finger stuck):
 * - one finger on an axis (the label area outside the plot): pan that axis,
 * - one finger on the plot: left to the tooltip, with double-tap to reset and double-tap-then-drag to zoom,
 * - two fingers: pinch to zoom + pan; over an axis it zooms only that axis, over the plot both.
 *
 * Mouse / pen pan and wheel are handled by the pointer / axis / wheel gestures, which ignore touch.
 */
export const installTouchGesture: ZoomGestureInstaller<TouchGestureConfig> = (api, getConfig) => {
  let mode: 'none' | 'axisPan' | 'plotTap' | 'plotPan' | 'pinch' | 'doubleTapPending' | 'doubleTapDrag' = 'none';
  // single-finger axis/plot pan
  let panAxis: ZoomDimension | null = null;
  let lastAxis: Pt | null = null;
  let tapStart: Pt | null = null;
  let plotPanStart: Pt | null = null;
  let lastPlotPan: Pt | null = null;
  let plotPanEngaged = false;
  // double-tap / double-tap-drag (Google-Maps style)
  let tapCandidate: { endedAt: number; position: Pt } | null = null;
  let doubleTapStart: Pt | null = null;
  let anchor: { x: number; y: number } | null = null;
  let anchorPixels: { x: number; y: number } | null = null;
  let lastDragClient: Pt | null = null;
  let lastDragY = 0;
  // pinch
  let pinchAxis: ZoomDimension | 'both' = 'both';
  let initialDistance = 0;
  let zoomDistance = 0;
  let zooming = false;
  let lastMid: Pt | null = null;

  const clearState = () => {
    mode = 'none';
    panAxis = null;
    lastAxis = null;
    tapStart = null;
    plotPanStart = null;
    lastPlotPan = null;
    plotPanEngaged = false;
    doubleTapStart = null;
    anchor = null;
    anchorPixels = null;
    lastDragClient = null;
    lastMid = null;
    zooming = false;
    initialDistance = 0;
    zoomDistance = 0;
    api.setSelection(null);
  };

  // The content follows the finger, so the view moves the opposite way.
  const panByPixels = (dimension: ZoomDimension, deltaPixels: number) => {
    const offset = api.getOffset();
    if (offset == null) {
      return;
    }
    const size = dimension === 'x' ? offset.width : offset.height;
    if (size > 0 && axisIncludes(getConfig().axis, dimension)) {
      api.panBy(dimension, -deltaPixels / size);
    }
  };

  const zoomBy = (dimension: ZoomDimension, factor: number, plotFocus: number) => {
    if (axisIncludes(getConfig().axis, dimension)) {
      api.zoomBy(dimension, factor, plotFocus);
    }
  };

  const selectInto = (dimension: ZoomDimension, from: number, to: number) => {
    const viewport = api.selectionToViewport(dimension, from, to);
    if (viewport != null) {
      api.setAxisViewport(dimension, viewport);
    }
  };

  const invalidateTapCandidate = () => {
    tapCandidate = null;
  };

  const regionAt = (clientX: number, clientY: number, target: EventTarget | null): TouchRegion => {
    const region = api.pointerRegion(clientX, clientY, target);
    if (region === 'plot' || region === 'xAxis' || region === 'yAxis') {
      return region;
    }
    return 'outside';
  };

  const pinchAxisFor = (region: TouchRegion): ZoomDimension | 'both' => {
    if (region === 'xAxis') {
      return 'x';
    }
    if (region === 'yAxis') {
      return 'y';
    }
    return 'both';
  };

  const buildSelectionRect = (currentPixels: { x: number; y: number }) => {
    const offset = api.getOffset();
    const { axis } = getConfig();
    const start = anchorPixels;
    if (start == null) {
      return null;
    }
    let x = Math.min(start.x, currentPixels.x);
    let y = Math.min(start.y, currentPixels.y);
    let width = Math.abs(currentPixels.x - start.x);
    let height = Math.abs(currentPixels.y - start.y);
    if (offset != null) {
      if (!axisIncludes(axis, 'x')) {
        x = offset.left;
        width = offset.width;
      }
      if (!axisIncludes(axis, 'y')) {
        y = offset.top;
        height = offset.height;
      }
    }
    return { x, y, width, height };
  };

  const emitTouchSelection = (endClient: Pt) => {
    const { onTouchSelectRegion, axis } = getConfig();
    if (anchor == null || onTouchSelectRegion == null) {
      return;
    }
    const to = api.plotFractions(endClient.clientX, endClient.clientY);
    if (to == null) {
      return;
    }
    const selection: ZoomSelection = {};
    const vx =
      Math.abs(to.x - anchor.x) > 0.01 && axisIncludes(axis, 'x') ? api.selectionToViewport('x', anchor.x, to.x) : null;
    const vy =
      Math.abs(to.y - anchor.y) > 0.01 && axisIncludes(axis, 'y') ? api.selectionToViewport('y', anchor.y, to.y) : null;
    if (vx != null) {
      selection.x = vx;
    }
    if (vy != null) {
      selection.y = vy;
    }
    if (selection.x != null || selection.y != null) {
      onTouchSelectRegion(selection);
    }
  };

  const zoomIntoTouchSelection = (endClient: Pt) => {
    if (anchor == null) {
      return;
    }
    const to = api.plotFractions(endClient.clientX, endClient.clientY);
    if (to == null) {
      return;
    }
    const { axis } = getConfig();
    if (Math.abs(to.x - anchor.x) > 0.01 && axisIncludes(axis, 'x')) {
      selectInto('x', anchor.x, to.x);
    }
    if (Math.abs(to.y - anchor.y) > 0.01 && axisIncludes(axis, 'y')) {
      selectInto('y', anchor.y, to.y);
    }
  };

  const onTouchStart = (event: TouchEvent) => {
    const options = getConfig();
    if (isInteractiveZoomTarget(event.target)) {
      invalidateTapCandidate();
      clearState();
      return;
    }
    const { touches } = event;

    if (touches.length >= 2) {
      invalidateTapCandidate();
      clearState();
      const a = touches[0];
      const b = touches[1];
      if (a == null || b == null) {
        return;
      }
      const m = midpoint(a, b);
      const region = regionAt(m.clientX, m.clientY, event.target);
      if (
        options.touchPinch === false ||
        region === 'outside' ||
        ((region === 'xAxis' || region === 'yAxis') && !options.axisInteractions)
      ) {
        return;
      }
      // Suppress the browser's native pinch-zoom only after the touch has been accepted.
      if (event.cancelable) {
        event.preventDefault();
      }
      pinchAxis = pinchAxisFor(region);
      initialDistance = distance(a, b);
      zoomDistance = initialDistance;
      zooming = false;
      lastMid = m;
      mode = 'pinch';
      return;
    }

    const t = touches[0];
    if (t == null) {
      invalidateTapCandidate();
      clearState();
      return;
    }
    const position = { clientX: t.clientX, clientY: t.clientY };
    const region = regionAt(t.clientX, t.clientY, event.target);
    if (region === 'outside') {
      invalidateTapCandidate();
      clearState();
      return;
    }
    if (region === 'xAxis' || region === 'yAxis') {
      invalidateTapCandidate();
      clearState();
      if (options.axisInteractions && options.pan && options.touchAxisPan !== false) {
        mode = 'axisPan';
        panAxis = region === 'xAxis' ? 'x' : 'y';
        lastAxis = position;
        if (event.cancelable) {
          event.preventDefault();
        }
      }
      return;
    }

    // On the plot a single finger either stays with the tooltip/cursor, or pans when requested.
    // In both modes a plain tap is left alone so it can update the tooltip/cursor at that position.
    const now = Date.now();
    const candidate = tapCandidate;
    const isDoubleTap =
      candidate != null &&
      now - candidate.endedAt <= DOUBLE_TAP_MS &&
      distance(candidate.position, position) <= DOUBLE_TAP_MAX_DISTANCE;
    invalidateTapCandidate();
    clearState();
    tapStart = position;
    if (isDoubleTap) {
      mode = 'doubleTapPending';
      anchor = api.plotFractions(t.clientX, t.clientY);
      anchorPixels = api.plotPixels(t.clientX, t.clientY);
      doubleTapStart = position;
      lastDragClient = position;
      lastDragY = t.clientY;
      if (event.cancelable) {
        event.preventDefault();
      }
      return;
    }
    if (options.touchDrag === 'pan' && options.pan) {
      mode = 'plotPan';
      plotPanStart = position;
      lastPlotPan = position;
      plotPanEngaged = false;
    } else {
      mode = 'plotTap';
    }
  };

  const onTouchMove = (event: TouchEvent) => {
    const { touches } = event;

    if (mode === 'pinch' && touches.length >= 2) {
      invalidateTapCandidate();
      if (event.cancelable) {
        event.preventDefault();
      }
      const a = touches[0];
      const b = touches[1];
      if (a == null || b == null) {
        return;
      }
      const d = distance(a, b);
      const m = midpoint(a, b);

      const threshold = getConfig().pinchThreshold;
      if (!zooming && Math.abs(d - initialDistance) > threshold) {
        zooming = true;
        // Start zooming from the edge of the dead zone so there is no jump when it engages.
        zoomDistance = initialDistance + Math.sign(d - initialDistance) * threshold;
      }
      if (zooming && zoomDistance > 0 && d > 0) {
        const fractions = api.plotFractions(m.clientX, m.clientY);
        if (fractions != null) {
          const factor = d / zoomDistance;
          if (pinchAxis === 'both' || pinchAxis === 'x') {
            zoomBy('x', factor, fractions.x);
          }
          if (pinchAxis === 'both' || pinchAxis === 'y') {
            zoomBy('y', factor, fractions.y);
          }
        }
        zoomDistance = d;
      }

      if (lastMid != null) {
        if (pinchAxis === 'both' || pinchAxis === 'x') {
          panByPixels('x', m.clientX - lastMid.clientX);
        }
        if (pinchAxis === 'both' || pinchAxis === 'y') {
          panByPixels('y', m.clientY - lastMid.clientY);
        }
        api.refreshPointer(m.clientX, m.clientY);
      }
      lastMid = m;
      return;
    }

    if (mode === 'axisPan' && touches.length === 1 && panAxis != null && lastAxis != null) {
      invalidateTapCandidate();
      const t = touches[0];
      if (t == null) {
        return;
      }
      if (event.cancelable) {
        event.preventDefault();
      }
      const dx = t.clientX - lastAxis.clientX;
      const dy = t.clientY - lastAxis.clientY;
      if (panAxis === 'x') {
        panByPixels('x', dx);
        api.refreshPointer();
      } else if (panAxis === 'y') {
        panByPixels('y', dy);
        api.refreshPointer();
      }
      lastAxis = { clientX: t.clientX, clientY: t.clientY };
      return;
    }

    if (mode === 'plotTap' && touches.length === 1 && tapStart != null) {
      const t = touches[0];
      if (t != null && distance(tapStart, t) >= SINGLE_TOUCH_PAN_TOLERANCE) {
        invalidateTapCandidate();
        mode = 'none';
        tapStart = null;
      }
      return;
    }

    if (mode === 'plotPan' && touches.length === 1 && plotPanStart != null && lastPlotPan != null) {
      const t = touches[0];
      if (t == null) {
        return;
      }
      const totalDx = t.clientX - plotPanStart.clientX;
      const totalDy = t.clientY - plotPanStart.clientY;
      if (!plotPanEngaged && Math.hypot(totalDx, totalDy) < SINGLE_TOUCH_PAN_TOLERANCE) {
        return;
      }
      invalidateTapCandidate();
      plotPanEngaged = true;
      if (event.cancelable) {
        event.preventDefault();
      }
      const dx = t.clientX - lastPlotPan.clientX;
      const dy = t.clientY - lastPlotPan.clientY;
      panByPixels('x', dx);
      panByPixels('y', dy);
      api.refreshPointer();
      lastPlotPan = { clientX: t.clientX, clientY: t.clientY };
      return;
    }

    if ((mode === 'doubleTapPending' || mode === 'doubleTapDrag') && touches.length === 1) {
      const t = touches[0];
      if (t == null) {
        return;
      }
      if (
        mode === 'doubleTapPending' &&
        doubleTapStart != null &&
        distance(doubleTapStart, t) < DOUBLE_TAP_MOVE_TOLERANCE
      ) {
        return;
      }
      const doubleTapDrag = getConfig().touchDoubleTapDrag;
      if (doubleTapDrag === 'none') {
        // Double-tap-drag is disabled: abandon the gesture entirely, so the move neither zooms nor
        // counts as a plain double-tap when the finger lifts.
        mode = 'none';
        return;
      }
      mode = 'doubleTapDrag';
      if (event.cancelable) {
        event.preventDefault();
      }
      lastDragClient = { clientX: t.clientX, clientY: t.clientY };
      if (doubleTapDrag === 'selectCallback' || doubleTapDrag === 'selectZoom') {
        const pixels = api.plotPixels(t.clientX, t.clientY);
        const rect = pixels == null ? null : buildSelectionRect(pixels);
        api.setSelection(rect);
        return;
      }
      const dy = t.clientY - lastDragY;
      lastDragY = t.clientY;
      // Drag up (dy < 0) zooms in, drag down zooms out.
      const factor = 1 - dy * DRAG_ZOOM_SENSITIVITY;
      if (anchor != null && factor > 0) {
        zoomBy('x', factor, anchor.x);
        zoomBy('y', factor, anchor.y);
        api.refreshPointer(t.clientX, t.clientY);
      }
    }
  };

  const onTouchEnd = (event: TouchEvent) => {
    const completedTapPosition =
      event.touches.length === 0 && tapStart != null && (mode === 'plotTap' || (mode === 'plotPan' && !plotPanEngaged))
        ? tapStart
        : null;
    if (mode === 'doubleTapDrag' && lastDragClient != null) {
      const { touchDoubleTapDrag } = getConfig();
      if (touchDoubleTapDrag === 'selectCallback') {
        emitTouchSelection(lastDragClient);
      } else if (touchDoubleTapDrag === 'selectZoom') {
        zoomIntoTouchSelection(lastDragClient);
        emitTouchSelection(lastDragClient);
        api.refreshPointer(lastDragClient.clientX, lastDragClient.clientY);
      }
      api.setSelection(null);
    }
    if (mode === 'doubleTapPending' && getConfig().doubleClickReset) {
      // Released without dragging -> plain double-tap -> reset.
      api.reset(getConfig().axis);
    }
    // event.touches is authoritative: reconcile state with however many fingers actually remain.
    if (event.touches.length === 0) {
      clearState();
      if (completedTapPosition != null) {
        tapCandidate = { endedAt: Date.now(), position: completedTapPosition };
      }
    } else if (event.touches.length < 2 && mode === 'pinch') {
      mode = 'none';
      lastMid = null;
      zooming = false;
    }
  };

  const onTouchCancel = () => {
    invalidateTapCandidate();
    clearState();
  };

  api.element.addEventListener('touchstart', onTouchStart, { passive: false });
  api.element.addEventListener('touchmove', onTouchMove, { passive: false });
  api.element.addEventListener('touchend', onTouchEnd);
  api.element.addEventListener('touchcancel', onTouchCancel);
  return () => {
    api.element.removeEventListener('touchstart', onTouchStart);
    api.element.removeEventListener('touchmove', onTouchMove);
    api.element.removeEventListener('touchend', onTouchEnd);
    api.element.removeEventListener('touchcancel', onTouchCancel);
  };
};
