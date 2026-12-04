import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import {
  axisIncludes,
  isInteractiveZoomTarget,
  PointerRegion,
  SelectionRect,
  ZoomGestureInstaller,
} from './ZoomGestureApi';
import { ZoomViewport } from '../../util/zoom/viewport';

/** Minimum drag length (as a fraction of the visible window) before a selection counts. */
const MIN_SELECT_FRACTION = 0.01;

const DIMENSIONS: ReadonlyArray<ZoomDimension> = ['x', 'y'];

export type DragRegion = Extract<PointerRegion, 'plot' | 'xAxis' | 'yAxis'>;

function isDragRegion(region: PointerRegion): region is DragRegion {
  return region === 'plot' || region === 'xAxis' || region === 'yAxis';
}

/** The dimensions a drag that starts in `region` may change: an axis band drags only its own axis. */
function dragDimensions(region: DragRegion, axis: ZoomAxis): ReadonlyArray<ZoomDimension> {
  const candidates: ReadonlyArray<ZoomDimension> = region === 'plot' ? DIMENSIONS : [region === 'xAxis' ? 'x' : 'y'];
  return candidates.filter(dimension => axisIncludes(axis, dimension));
}

export type PointerGestureConfig = {
  /** Which dimensions the drag may change. */
  axis: ZoomAxis;
  /**
   * Where a drag may start. A drag on the plot changes every dimension of `axis`; a drag on an axis
   * band changes only that axis.
   */
  regions: ReadonlyArray<DragRegion>;
  /** `pan` moves the view with the pointer; `select` draws a rectangle and zooms into it. */
  action: 'pan' | 'select';
  /**
   * Which drag starts the gesture: a plain drag (`none`) or a Shift + drag (`shift`). A plain-drag
   * gesture ignores Shift + drags, so a pan and a select gesture can be installed side by side.
   */
  modifier: 'none' | 'shift';
  /** For `select`: report the selected window here instead of zooming into it. */
  onSelect?: (selection: ZoomViewport) => void;
};

type Drag = {
  pointerId: number;
  action: 'pan' | 'select';
  /** Whether the drag started on the plot, where the pointer position can refresh the tooltip. */
  onPlot: boolean;
  dimensions: ReadonlyArray<ZoomDimension>;
  lastX: number;
  lastY: number;
  startX: number;
  startY: number;
  startPixels: { x: number; y: number };
  /** Removes the `window` listeners that track this drag. */
  tracking: AbortController;
};

/**
 * Mouse and pen drag on the plot or an axis band: pan the view, or select a region to zoom into. Touch is left to the touch
 * gesture. Move and up are tracked on `window` while a drag is active, so it keeps working when the
 * pointer leaves the chart.
 */
export const installPointerGesture: ZoomGestureInstaller<PointerGestureConfig> = (api, getConfig) => {
  let drag: Drag | null = null;

  const selectionRect = (
    dimensions: ReadonlyArray<ZoomDimension>,
    start: { x: number; y: number },
    current: { x: number; y: number },
  ): SelectionRect => {
    const offset = api.getOffset();
    const rect = {
      x: Math.min(start.x, current.x),
      y: Math.min(start.y, current.y),
      width: Math.abs(current.x - start.x),
      height: Math.abs(current.y - start.y),
    };
    // A selection constrained to one dimension spans the full extent of the other.
    if (offset != null && !dimensions.includes('x')) {
      rect.x = offset.left;
      rect.width = offset.width;
    }
    if (offset != null && !dimensions.includes('y')) {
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
    const { onSelect } = getConfig();
    // Only a dimension that was actually dragged counts, so a horizontal selection in `xy` mode does
    // not collapse the y axis to maximum zoom.
    const selection: ZoomViewport = {};
    DIMENSIONS.forEach(dimension => {
      if (drag?.dimensions.includes(dimension) && Math.abs(to[dimension] - from[dimension]) > MIN_SELECT_FRACTION) {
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

  const onPointerMove = (event: PointerEvent) => {
    if (drag == null || event.pointerId !== drag.pointerId) {
      return;
    }
    /*
     * No button is pressed any more, but no pointerup came: the browser lost the release, as some do
     * when it happens off the chart. End the drag like a canceled one, committing nothing, because
     * where it ended is unknown; otherwise it would keep panning and keep text unselectable.
     */
    if (event.buttons === 0) {
      endDrag();
      return;
    }
    if (drag.action === 'pan') {
      const offset = api.getOffset();
      if (offset != null && offset.width > 0 && offset.height > 0) {
        // The content follows the pointer, so the view moves the opposite way.
        if (drag.dimensions.includes('x')) {
          api.panBy('x', -(event.clientX - drag.lastX) / offset.width);
        }
        if (drag.dimensions.includes('y')) {
          api.panBy('y', -(event.clientY - drag.lastY) / offset.height);
        }
      }
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      if (drag.onPlot) {
        api.refreshPointer(event.clientX, event.clientY);
      } else {
        // Over an axis band the pointer is off the plot: keep the active tooltip on its data point.
        api.refreshPointer();
      }
      return;
    }
    const pixels = api.plotPixels(event.clientX, event.clientY);
    if (pixels != null) {
      api.setSelection(selectionRect(drag.dimensions, drag.startPixels, pixels));
    }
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

  /*
   * Dragging across the chart would otherwise select the text it passes over, such as the axis tick
   * labels. The browser starts that selection as a default action of the press that started the drag,
   * so cancel it for as long as the drag lasts.
   */
  const onSelectStart = (event: Event) => {
    event.preventDefault();
  };

  const onPointerDown = (event: PointerEvent) => {
    // The pointer that started a drag stays in charge until it ends.
    if (drag != null || event.button !== 0 || event.pointerType === 'touch') {
      return;
    }
    if (isInteractiveZoomTarget(event.target)) {
      return;
    }
    const { action, modifier, axis, regions } = getConfig();
    const region = api.pointerRegion(event.clientX, event.clientY, event.target);
    if (!isDragRegion(region) || !regions.includes(region) || event.shiftKey !== (modifier === 'shift')) {
      return;
    }
    const dimensions = dragDimensions(region, axis);
    if (dimensions.length === 0) {
      return;
    }
    const startPixels = api.plotPixels(event.clientX, event.clientY);
    if (startPixels == null) {
      return;
    }
    drag = {
      pointerId: event.pointerId,
      action,
      onPlot: region === 'plot',
      dimensions,
      lastX: event.clientX,
      lastY: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
      startPixels,
      tracking: new AbortController(),
    };
    if (action === 'select') {
      api.setSelection(selectionRect(dimensions, startPixels, startPixels));
    }
    const { signal } = drag.tracking;
    window.addEventListener('pointermove', onPointerMove, { signal });
    window.addEventListener('pointerup', onPointerUp, { signal });
    window.addEventListener('pointercancel', onPointerCancel, { signal });
    window.addEventListener('selectstart', onSelectStart, { signal });
  };

  api.element.addEventListener('pointerdown', onPointerDown);
  return () => {
    api.element.removeEventListener('pointerdown', onPointerDown);
    endDrag();
  };
};
