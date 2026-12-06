/**
 * Zoom viewport math.
 *
 * This module is the pure, dependency-free foundation of the cartesian zoom/pan feature.
 * It has no knowledge of React, Redux, d3 or the DOM - it only manipulates a normalized
 * description of "how much of an axis is currently visible".
 *
 * Keeping the maths isolated here means it can be unit tested exhaustively and reused by
 * the Redux slice, the (future) interaction layer and the axis selectors without any of
 * them depending on each other.
 */

/**
 * The viewport of a single axis: its visible window, expressed as fractions in `[0, 1]` measured along
 * the axis domain. `{ start: 0, end: 1 }` is the whole axis (not zoomed). `start` and `end` are
 * positions, not zoom factors: a window of width `0.25` is a zoom factor of `4`.
 *
 * Fractions, rather than pixels, stay correct when the chart resizes, and work the same for linear,
 * band and point scales.
 *
 * The type does not guarantee a valid window. Input from outside goes through {@link clampViewport},
 * so the viewports the chart stores and returns are within `[0, 1]`, ordered, and not empty.
 *
 * @experimental
 * @public
 */
export type AxisViewport = {
  start: number;
  end: number;
};

/**
 * The zoom viewport: the visible window of each axis. Omitting a dimension means it is not zoomed.
 *
 * @experimental
 * @public
 */
export type ZoomViewport = { x?: AxisViewport; y?: AxisViewport };

/**
 * An inclusive range in the chart-level `data` array.
 *
 * @experimental
 * @public
 */
export type ZoomDataIndexRange = {
  startIndex: number;
  endIndex: number;
};

/**
 * The visible values and optional contiguous data indexes for one axis.
 *
 * Continuous scales report the two visible domain boundaries. Categorical scales report every
 * category whose band intersects the plot; a partially visible category is included. `domain` is
 * undefined when the scale cannot map the visible plot boundaries back to data values.
 *
 * `indexRange` addresses the original chart-level `data` array, including when a Brush narrows the
 * displayed data. It is undefined when the chart-level data cannot be mapped to this axis or the
 * visible data entries are not one contiguous range.
 *
 * @experimental
 * @public
 */
export type ZoomAxisDetails = {
  axisId: string | number;
  domain: ReadonlyArray<unknown> | undefined;
  indexRange: ZoomDataIndexRange | undefined;
};

/**
 * Data-space details for the current zoom viewport, with one entry per configured Cartesian axis.
 *
 * @experimental
 * @public
 */
export type ZoomViewportDetails = {
  xAxes: ReadonlyArray<ZoomAxisDetails>;
  yAxes: ReadonlyArray<ZoomAxisDetails>;
};

/**
 * The default viewport: the whole axis is visible, i.e. no zoom and no pan.
 */
export const FULL_VIEWPORT: AxisViewport = { start: 0, end: 1 };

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

const EPSILON = 1e-9;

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
 * The visible fraction of the axis, i.e. `end - start`.
 * A width of `1` means the whole axis is visible; smaller values mean a deeper zoom.
 */
export function getViewportWidth(viewport: AxisViewport): number {
  return viewport.end - viewport.start;
}

/**
 * Returns `true` when the viewport covers (approximately) the whole axis,
 * i.e. when the axis is not zoomed at all.
 */
export function isFullViewport(viewport: AxisViewport): boolean {
  return viewport.start <= EPSILON && viewport.end >= 1 - EPSILON;
}

/**
 * Returns `true` when two viewports are equal within a small tolerance. Used to break controlled
 * vs internal-state update loops where floating-point drift would otherwise make them differ.
 */
export function viewportsEqual(a: AxisViewport, b: AxisViewport): boolean {
  return Math.abs(a.start - b.start) < 1e-6 && Math.abs(a.end - b.end) < 1e-6;
}

/**
 * Normalizes an arbitrary, possibly invalid, viewport into a valid one:
 * - both ratios are clamped into `[0, 1]`,
 * - the start is guaranteed to be before the end (they are swapped if reversed),
 * - the width is guaranteed to be at least {@link MIN_VIEWPORT_WIDTH}.
 *
 * Every public helper and every reducer runs its result through this function so the rest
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

/**
 * Turns a viewport into the axis pixel range a scale should map into so that the visible window
 * fills the plotting area.
 *
 * Instead of changing the scale's *domain*, we **stretch its output _range_**: the full domain is
 * still mapped, but across a wider, shifted pixel interval so that only the `[start, end]`
 * slice lands inside the original range. Everything outside is hidden by the chart's clip path. This
 * is what makes zoom work the same way for linear, time and band scales, and keeps every renderer
 * untouched (they all just ask the scale for positions).
 *
 * The transform is the identity for the full viewport, so an un-zoomed axis is left byte-for-byte
 * unchanged. It works for both ascending and descending ranges (e.g. reversed or vertical axes).
 *
 * @param range    the un-zoomed axis range `[a, b]` (a maps to the domain start, b to the domain end)
 * @param viewport the visible window
 * @returns the stretched range to feed the scale
 */
export function applyViewportToRange(range: readonly [number, number], viewport: AxisViewport): [number, number] {
  const width = getViewportWidth(viewport);
  if (isFullViewport(viewport) || width <= 0) {
    return [range[0], range[1]];
  }
  const [a, b] = range;
  const span = b - a;
  const stretchedSpan = span / width;
  const start = a - viewport.start * stretchedSpan;
  return [start, start + stretchedSpan];
}
