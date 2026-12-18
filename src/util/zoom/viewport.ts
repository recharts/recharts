/**
 * The zoom viewport as every chart sees it: its types, and the little that the axis and tooltip
 * selectors need to draw a zoomed axis.
 *
 * This module is bundled with every chart, so it holds only what rendering needs. The maths that
 * change a viewport (clamping, panning, zooming) are in `viewportMath.ts`, which only the zoom
 * controls import.
 */

/**
 * The viewport of a single axis: its visible window, expressed as fractions in `[0, 1]` measured along
 * the axis domain. `{ start: 0, end: 1 }` is the whole axis (not zoomed). `start` and `end` are
 * positions, not zoom factors: a window of width `0.25` is a zoom factor of `4`.
 *
 * Fractions, rather than pixels, stay correct when the chart resizes, and work the same for linear,
 * band and point scales.
 *
 * The type does not guarantee a valid window. The zoom controls clamp what they write, so the
 * cartesian x and y windows the chart stores and returns are within `[0, 1]`, ordered, and not empty.
 * Other axis types may have different ordering rules.
 *
 * @experimental
 * @public
 */
export type AxisViewport = {
  start: number;
  end: number;
};

/**
 * The zoom viewport: the visible window of each axis type. Omitting a dimension means it is not zoomed.
 * All axes of a type share that dimension's window. The set of axis types can grow.
 *
 * @experimental
 * @public
 */
export type ZoomViewport = { x?: AxisViewport; y?: AxisViewport };

/**
 * The default viewport: the whole axis is visible, i.e. no zoom and no pan.
 */
export const FULL_VIEWPORT: AxisViewport = { start: 0, end: 1 };

const EPSILON = 1e-9;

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
 * Returns `true` when two viewports are equal within a small tolerance. The zoom state stores what it is
 * given, so writers use this to skip a change that would only replace the viewport with an equal one.
 */
export function viewportsEqual(a: AxisViewport, b: AxisViewport): boolean {
  return Math.abs(a.start - b.start) < 1e-6 && Math.abs(a.end - b.end) < 1e-6;
}

/**
 * The viewport to store when `next` is written over `current`, or `null` when nothing changes. A
 * dimension whose viewport is equal keeps its current object, so selectors that read only that
 * dimension do not run again.
 */
export function changedZoomViewport(
  current: Required<ZoomViewport>,
  next: Required<ZoomViewport>,
): Required<ZoomViewport> | null {
  const xEqual = viewportsEqual(current.x, next.x);
  const yEqual = viewportsEqual(current.y, next.y);
  if (xEqual && yEqual) {
    return null;
  }
  return { x: xEqual ? current.x : next.x, y: yEqual ? current.y : next.y };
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
