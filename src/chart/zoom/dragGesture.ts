/**
 * What the drag gestures (pointer and touch) share. Internal to the zoom gesture modules.
 */
import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import { ZoomViewport } from '../../util/zoom/viewport';
import { axisIncludes, PointerRegion, SelectionRect, ZoomGestureApi } from './ZoomGestureApi';
import type { ChartRegion } from './zoomGestureSettings';

/** Minimum drag length (as a fraction of the visible window) before a selection counts. */
const MIN_SELECT_FRACTION = 0.01;

const DIMENSIONS: ReadonlyArray<ZoomDimension> = ['x', 'y'];

/** A region a drag may start in. */
export type DragRegion = Extract<PointerRegion, 'plot' | 'xAxis' | 'yAxis'>;

export function isDragRegion(region: PointerRegion): region is DragRegion {
  return region === 'plot' || region === 'xAxis' || region === 'yAxis';
}

/** The region whose dimensions a gesture changes: a Brush acts like the band of the axis it moves. */
export function regionOfAxis(region: ChartRegion, geometry: Pick<ZoomGestureApi, 'brushAxis'>): DragRegion {
  return region === 'brush' ? geometry.brushAxis().region : region;
}

/** The dimensions a gesture that starts in `region` may change: an axis band changes only its own axis. */
export function regionDimensions(region: DragRegion, axis: ZoomAxis): ReadonlyArray<ZoomDimension> {
  const candidates: ReadonlyArray<ZoomDimension> = region === 'plot' ? DIMENSIONS : [region === 'xAxis' ? 'x' : 'y'];
  return candidates.filter(dimension => axisIncludes(axis, dimension));
}

/** The axis covering `dimensions`, or `null` when none are selected. */
export function dimensionsToAxis(dimensions: ReadonlyArray<ZoomDimension>): ZoomAxis | null {
  const hasX = dimensions.includes('x');
  const hasY = dimensions.includes('y');
  if (hasX && hasY) {
    return 'xy';
  }
  if (hasX) {
    return 'x';
  }
  if (hasY) {
    return 'y';
  }
  return null;
}

/**
 * The pans that make the content follow a finger or mouse that moved from `from` to `to`, in client
 * coordinates.
 */
export function panWithDrag(
  geometry: Pick<ZoomGestureApi, 'getOffset' | 'chartPixels'>,
  dimensions: ReadonlyArray<ZoomDimension>,
  from: { clientX: number; clientY: number },
  to: { clientX: number; clientY: number },
): Array<{ type: 'pan'; dimension: ZoomDimension; delta: number }> {
  const offset = geometry.getOffset();
  if (offset == null || offset.width <= 0 || offset.height <= 0) {
    return [];
  }
  // In chart pixels, like the plot size, so the content keeps up with the pointer on a scaled chart.
  const a = geometry.chartPixels(from.clientX, from.clientY);
  const b = geometry.chartPixels(to.clientX, to.clientY);
  // The content follows the drag, so the view moves the opposite way.
  const pans: Array<{ type: 'pan'; dimension: ZoomDimension; delta: number }> = [];
  if (dimensions.includes('x')) {
    pans.push({ type: 'pan', dimension: 'x', delta: -(b.x - a.x) / offset.width });
  }
  if (dimensions.includes('y')) {
    pans.push({ type: 'pan', dimension: 'y', delta: -(b.y - a.y) / offset.height });
  }
  return pans;
}

/** The rectangle to draw for a selection of `dimensions` between two {@link ZoomGestureApi.plotPixels} points. */
export function getSelectionRect(
  geometry: Pick<ZoomGestureApi, 'getOffset'>,
  dimensions: ReadonlyArray<ZoomDimension>,
  start: { x: number; y: number },
  current: { x: number; y: number },
): SelectionRect {
  const offset = geometry.getOffset();
  const rect: SelectionRect = {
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
}

/**
 * Zooms into the selection between two {@link ZoomGestureApi.plotFractions} points, or reports it to
 * `onSelect` when given. Only `dimensions` that were actually dragged along count, so a horizontal
 * selection in `xy` mode does not collapse the y axis to maximum zoom.
 *
 * Does not refresh the tooltip: each gesture decides when to do that.
 */
export function commitSelection(
  api: ZoomGestureApi,
  dimensions: ReadonlyArray<ZoomDimension>,
  from: { x: number; y: number },
  to: { x: number; y: number },
  onSelect: ((selection: ZoomViewport) => void) | undefined,
): void {
  const selection: ZoomViewport = {};
  dimensions.forEach(dimension => {
    if (Math.abs(to[dimension] - from[dimension]) > MIN_SELECT_FRACTION) {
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
  dimensions.forEach(dimension => {
    const viewport = selection[dimension];
    if (viewport != null) {
      api.setAxisViewport(dimension, viewport);
    }
  });
}
