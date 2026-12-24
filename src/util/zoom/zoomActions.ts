import { AxisViewport, getViewportWidth } from './viewport';
import { clampViewport, panViewport, zoomViewportAround } from './viewportMath';

/**
 * Pure zoom "actions": given the current viewport of one axis and a gesture, compute the next
 * viewport. These hold all the zoom maths so the gesture modules (wheel, pointer, keyboard, ...)
 * stay thin DOM-only wrappers and the maths can be unit tested in isolation.
 *
 * `plotFocus` / `plotFraction` arguments are positions as a fraction `0..1` of the *visible* window
 * (e.g. the pointer's position across the plotting area), which is what the DOM layer can measure.
 */

/**
 * The deepest zoom-in of a zoom control that does not set its own `maxZoom`: `25` shows a 25th of
 * the axis.
 */
export const DEFAULT_MAX_ZOOM = 25;

/**
 * The zoom factor of one zoom step: a wheel notch, a key press, or `useZoom().zoomIn()`.
 */
export const DEFAULT_ZOOM_FACTOR = 1.15;

/**
 * Zooms one axis by `factor` (>1 in, <1 out) keeping the point at `plotFocus` visually fixed.
 * The factor is clamped so the result neither zooms in past `maxZoom` nor out past the full axis.
 *
 * A viewport that is already zoomed in deeper than `maxZoom`, for example by another control with
 * a higher limit, is left as it is by a zoom in: the limit stops this control, it does not pull the
 * viewport back out.
 */
export function zoomDimension(current: AxisViewport, factor: number, plotFocus: number, maxZoom: number): AxisViewport {
  const width = getViewportWidth(current);
  // plotFocus is a fraction of the visible window; map it to an absolute axis fraction.
  const absoluteFocus = current.start + plotFocus * width;
  const minWidth = 1 / maxZoom;
  const deepestFactor = Math.max(1, width / minWidth);
  const clampedFactor = Math.min(Math.max(factor, width), deepestFactor);
  return zoomViewportAround(current, clampedFactor, absoluteFocus);
}

/**
 * Pans one axis by `deltaPlotFraction`, a fraction of the *visible* window
 * (e.g. dragging by half the plot width is `0.5`). Positive moves towards the end of the axis.
 */
export function panDimension(current: AxisViewport, deltaPlotFraction: number): AxisViewport {
  return panViewport(current, deltaPlotFraction * getViewportWidth(current));
}

/**
 * Widens one axis viewport to at least `1 / maxZoom`, keeping its centre (shifted only as needed
 * to stay inside `[0, 1]`). Use it on viewports that arrive from outside the gesture maths, such as
 * `useZoom().setViewport`, so they obey the same `maxZoom` as the gestures.
 */
export function clampDimensionToMaxZoom(current: AxisViewport, maxZoom: number): AxisViewport {
  const width = getViewportWidth(current);
  const minWidth = 1 / maxZoom;
  const targetWidth = Math.min(Math.max(width, minWidth), 1);
  if (targetWidth === width) {
    return current;
  }
  const center = (current.start + current.end) / 2;
  // shift, never clip, so the window keeps its target width at the axis edges
  const start = Math.min(Math.max(center - targetWidth / 2, 0), 1 - targetWidth);
  return clampViewport({ start, end: start + targetWidth });
}

/**
 * Same clamp, but anchored: whichever edge moved least compared to `previous` stays fixed and only
 * the other edge gives. This is what window editors (brush travellers, minimap resize handles)
 * want - the handle being dragged hits the limit while the opposite edge does not jump around.
 * Near an axis edge the fixed edge is shifted only as needed to keep the window inside `[0, 1]`.
 */
export function clampDimensionToMaxZoomAnchored(
  next: AxisViewport,
  previous: AxisViewport,
  maxZoom: number,
): AxisViewport {
  const width = getViewportWidth(next);
  const minWidth = 1 / maxZoom;
  const targetWidth = Math.min(Math.max(width, minWidth), 1);
  if (targetWidth === width) {
    return next;
  }
  const startMoved = Math.abs(next.start - previous.start);
  const endMoved = Math.abs(next.end - previous.end);
  // shift, never clip, so the window keeps its target width when the anchored edge is near an axis edge
  if (startMoved <= endMoved) {
    const start = Math.min(Math.max(next.start, 0), 1 - targetWidth);
    return clampViewport({ start, end: start + targetWidth });
  }
  const end = Math.max(Math.min(next.end, 1), targetWidth);
  return clampViewport({ start: end - targetWidth, end });
}

/**
 * Zooms one axis into the sub-window between two fractions of the current visible window
 * (drag-to-zoom selection). Order-independent; respects `maxZoom`, but never selects a window
 * wider than the current one, so a selection never zooms out.
 */
export function selectDimension(
  current: AxisViewport,
  fromPlotFraction: number,
  toPlotFraction: number,
  maxZoom: number,
): AxisViewport {
  const width = getViewportWidth(current);
  const lo = Math.min(fromPlotFraction, toPlotFraction);
  const hi = Math.max(fromPlotFraction, toPlotFraction);
  let start = current.start + lo * width;
  let end = current.start + hi * width;

  const minWidth = Math.min(1 / maxZoom, width);
  if (end - start < minWidth) {
    const mid = (start + end) / 2;
    // shift, never clip, so the window keeps `minWidth` when the selection is near an axis edge
    start = Math.min(Math.max(mid - minWidth / 2, 0), 1 - minWidth);
    end = start + minWidth;
  }

  return clampViewport({ start, end });
}
