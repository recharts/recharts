import { AxisViewport, getViewportWidth } from './viewport';

/**
 * The maths that change a zoom viewport: clamping, panning and zooming.
 *
 * Only the zoom controls (`ZoomAndPan`, `useZoom` and the window editors) import this module, so
 * charts without zoom do not bundle it. The zoom state stores viewports as given: every writer runs
 * its result through {@link clampViewport} first.
 */

/**
 * The smallest width a viewport is allowed to shrink to.
 * This prevents the viewport from collapsing to zero width (which would make the
 * derived zoom factor infinite) when zooming in very far.
 */
export const MIN_VIEWPORT_WIDTH = 1e-4;

/**
 * Whether a pixel range runs from a high to a low coordinate - i.e. the axis' domain minimum sits at
 * the far (bottom / right) edge, and increasing the domain value moves *toward* pixel `0`.
 *
 * True for a normal value y axis: SVG y grows downward, but the domain grows upward, so the range
 * comes out as e.g. `[400, 5]`. False for a normal x axis or a vertical-layout category y axis. Also
 * picks up an explicit `reversed` axis, since callers pass a range already adjusted for it (see
 * `selectAxisRangeWithReverse`).
 *
 * This is a screen-space-vs-domain-space orientation flag, not a data transform: it does not change
 * any values. The zoom api uses it so that gestures can work in screen directions only.
 */
export function isRangeFlipped(range: readonly [number, number] | undefined): boolean {
  if (range == null) {
    return false;
  }
  const [start, end] = range;
  return start > end;
}

/**
 * Clamps a single ratio into the `[0, 1]` range. `NaN` collapses to `0`.
 */
export function clampRatio(ratio: number): number {
  if (Number.isNaN(ratio)) {
    return 0;
  }
  if (ratio < 0) {
    return 0;
  }
  if (ratio > 1) {
    return 1;
  }
  return ratio;
}

/**
 * Normalizes an arbitrary, possibly invalid, viewport into a valid one:
 * - both ratios are clamped into `[0, 1]`,
 * - the start is guaranteed to be before the end (they are swapped if reversed),
 * - the width is guaranteed to be at least {@link MIN_VIEWPORT_WIDTH}.
 *
 * Every helper here, and every control that writes the viewport, runs its result through this function so the rest
 * of the codebase can assume a viewport is always well-formed.
 */
export function clampViewport(viewport: AxisViewport): AxisViewport {
  let start = clampRatio(viewport.start);
  let end = clampRatio(viewport.end);

  if (end < start) {
    [start, end] = [end, start];
  }

  if (end - start < MIN_VIEWPORT_WIDTH) {
    // Expand around the midpoint, then nudge back inside [0, 1] if we ran off an edge.
    const mid = (start + end) / 2;
    start = Math.max(0, mid - MIN_VIEWPORT_WIDTH / 2);
    end = Math.min(1, start + MIN_VIEWPORT_WIDTH);
    start = Math.max(0, end - MIN_VIEWPORT_WIDTH);
  }

  return { start, end };
}

/**
 * Slides the viewport along the axis by `deltaRatio` without changing its width.
 *
 * The window is kept fully inside `[0, 1]`, so panning past either edge simply stops at
 * the edge instead of revealing empty space beyond the axis.
 *
 * @param viewport   the current viewport (assumed valid)
 * @param deltaRatio how far to slide, in axis fractions. Positive moves towards the end.
 */
export function panViewport(viewport: AxisViewport, deltaRatio: number): AxisViewport {
  if (!Number.isFinite(deltaRatio)) {
    return viewport;
  }
  const width = getViewportWidth(viewport);
  const maxStart = Math.max(0, 1 - width);
  const start = Math.max(0, Math.min(maxStart, viewport.start + deltaRatio));
  return clampViewport({ start, end: start + width });
}

/**
 * Zooms the viewport by `factor` while keeping the point at `focusRatio` visually fixed.
 *
 * - `factor > 1` zooms in (the visible width shrinks), `factor < 1` zooms out.
 * - `focusRatio` is an absolute fraction of the axis (`0`..`1`), typically the position of
 *   the mouse cursor. After zooming, the same data point stays under the cursor.
 *
 * The result is clamped so the width never drops below {@link MIN_VIEWPORT_WIDTH} nor grows
 * past the full axis, and so the window stays inside `[0, 1]`.
 */
export function zoomViewportAround(viewport: AxisViewport, factor: number, focusRatio: number): AxisViewport {
  if (!Number.isFinite(factor) || factor <= 0) {
    return viewport;
  }

  const width = getViewportWidth(viewport);
  const newWidth = Math.max(MIN_VIEWPORT_WIDTH, Math.min(1, width / factor));
  const focus = clampRatio(focusRatio);

  // Keep the focus point at the same relative position inside the window.
  const relative = width <= 0 ? 0.5 : (focus - viewport.start) / width;
  const maxStart = Math.max(0, 1 - newWidth);
  const start = Math.max(0, Math.min(maxStart, focus - relative * newWidth));

  return clampViewport({ start, end: start + newWidth });
}
