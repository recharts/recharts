import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import {
  axisIncludes,
  isInteractiveZoomTarget,
  SelectionRect,
  ZoomGestureInstaller,
  ZoomSelection,
} from './ZoomGestureApi';

/** Minimum drag length (as a fraction of the visible window) before a selection counts. */
const MIN_SELECT_FRACTION = 0.01;

const DIMENSIONS: ReadonlyArray<ZoomDimension> = ['x', 'y'];

export type PointerGestureConfig = {
  /** Which dimensions the drag may change. */
  axis: ZoomAxis;
  /** `pan` moves the view with the pointer; `select` draws a rectangle and zooms into it. */
  action: 'pan' | 'select';
  /**
   * Which drag starts the gesture: a plain drag (`none`) or a Shift + drag (`shift`). A plain-drag
   * gesture ignores Shift + drags, so a pan and a select gesture can be installed side by side.
   */
  modifier: 'none' | 'shift';
  /** For `select`: report the selected window here instead of zooming into it. */
  onSelect?: (selection: ZoomSelection) => void;
};

type Drag = {
  pointerId: number;
  action: 'pan' | 'select';
  lastX: number;
  lastY: number;
  startX: number;
  startY: number;
  startPixels: { x: number; y: number };
  /** Removes the `window` listeners that track this drag. */
  tracking: AbortController;
};

/**
 * Mouse and pen drag: pan the view, or select a region to zoom into. Touch is left to the touch
 * gesture. Move and up are tracked on `window` while a drag is active, so it keeps working when the
 * pointer leaves the chart.
 */
export const installPointerGesture: ZoomGestureInstaller<PointerGestureConfig> = (api, getConfig) => {
  let drag: Drag | null = null;

  const selectionRect = (start: { x: number; y: number }, current: { x: number; y: number }): SelectionRect => {
    const { axis } = getConfig();
    const offset = api.getOffset();
    const rect = {
      x: Math.min(start.x, current.x),
      y: Math.min(start.y, current.y),
      width: Math.abs(current.x - start.x),
      height: Math.abs(current.y - start.y),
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

  const commitSelection = (endX: number, endY: number) => {
    if (drag == null) {
      return;
    }
    const from = api.plotFractions(drag.startX, drag.startY);
    const to = api.plotFractions(endX, endY);
    if (from == null || to == null) {
      return;
    }
    const { axis, onSelect } = getConfig();
    // Only a dimension that was actually dragged counts, so a horizontal selection in `xy` mode does
    // not collapse the y axis to maximum zoom.
    const selection: ZoomSelection = {};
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
  };

  const onPointerMove = (event: PointerEvent) => {
    if (drag == null || event.pointerId !== drag.pointerId) {
      return;
    }
    if (drag.action === 'pan') {
      const offset = api.getOffset();
      const { axis } = getConfig();
      if (offset != null && offset.width > 0 && offset.height > 0) {
        // The content follows the pointer, so the view moves the opposite way.
        if (axisIncludes(axis, 'x')) {
          api.panBy('x', -(event.clientX - drag.lastX) / offset.width);
        }
        if (axisIncludes(axis, 'y')) {
          api.panBy('y', -(event.clientY - drag.lastY) / offset.height);
        }
      }
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      api.refreshPointer(event.clientX, event.clientY);
      return;
    }
    const pixels = api.plotPixels(event.clientX, event.clientY);
    if (pixels != null) {
      api.setSelection(selectionRect(drag.startPixels, pixels));
    }
  };

  const endDrag = () => {
    if (drag == null) {
      return;
    }
    if (drag.action === 'select') {
      api.setSelection(null);
    }
    drag.tracking.abort();
    drag = null;
  };

  const onPointerUp = (event: PointerEvent) => {
    if (drag == null || event.pointerId !== drag.pointerId) {
      return;
    }
    const isSelect = drag.action === 'select';
    if (isSelect) {
      commitSelection(event.clientX, event.clientY);
    }
    endDrag();
    if (isSelect) {
      api.refreshPointer(event.clientX, event.clientY);
    }
  };

  // A canceled drag (the browser took over the gesture, the window lost focus, ...) commits nothing.
  const onPointerCancel = (event: PointerEvent) => {
    if (drag != null && event.pointerId === drag.pointerId) {
      endDrag();
    }
  };

  const onPointerDown = (event: PointerEvent) => {
    // The pointer that started a drag stays in charge until it ends.
    if (drag != null || event.button !== 0 || event.pointerType === 'touch') {
      return;
    }
    if (isInteractiveZoomTarget(event.target)) {
      return;
    }
    // Axis bands and scrollbars have their own gestures.
    if (api.pointerRegion(event.clientX, event.clientY, event.target) !== 'plot') {
      return;
    }
    const { action, modifier } = getConfig();
    if (event.shiftKey !== (modifier === 'shift')) {
      return;
    }
    const startPixels = api.plotPixels(event.clientX, event.clientY);
    if (startPixels == null) {
      return;
    }
    drag = {
      pointerId: event.pointerId,
      action,
      lastX: event.clientX,
      lastY: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
      startPixels,
      tracking: new AbortController(),
    };
    if (action === 'select') {
      api.setSelection(selectionRect(startPixels, startPixels));
    }
    const { signal } = drag.tracking;
    window.addEventListener('pointermove', onPointerMove, { signal });
    window.addEventListener('pointerup', onPointerUp, { signal });
    window.addEventListener('pointercancel', onPointerCancel, { signal });
  };

  api.element.addEventListener('pointerdown', onPointerDown);
  return () => {
    api.element.removeEventListener('pointerdown', onPointerDown);
    endDrag();
  };
};
