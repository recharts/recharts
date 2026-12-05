import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import { AxisViewport } from '../../util/zoom/viewport';

/**
 * A drag-to-zoom selection rectangle, in chart-wrapper pixel coordinates.
 */
export type SelectionRect = { x: number; y: number; width: number; height: number };

/**
 * Which region of the chart a pointer is over: the plot area, one of the axis bands around it, a
 * zoom scrollbar, or outside the chart entirely. Lets gestures scope themselves (e.g. wheel over the
 * x-axis zooms x).
 */
export type PointerRegion = 'plot' | 'xAxis' | 'yAxis' | 'xScrollbar' | 'yScrollbar' | 'outside';

/**
 * The single surface every zoom gesture module talks to. {@link useZoomApi} builds it; the gesture
 * modules stay thin DOM-only code and never touch Redux, refs or the zoom maths directly.
 *
 * Every method acts on one dimension unconditionally. Which dimensions a gesture may change is that
 * gesture's own configuration (see {@link ZoomAxis}), not the api's.
 */
export type ZoomGestureApi = {
  /** The chart wrapper element gestures attach their listeners to. */
  element: HTMLElement;
  /** Plot area position and size, or undefined before it is measured. */
  getOffset: () => { left: number; top: number; width: number; height: number } | undefined;
  /**
   * Maps a pointer's client coordinates to fractions `0..1` of the visible window, per dimension, in
   * the direction of the axis domain (so on a normal value y axis, the bottom of the plot is `0`).
   * Returns null when the plot is not measured yet.
   */
  plotFractions: (clientX: number, clientY: number) => { x: number; y: number } | null;
  /** Maps a pointer's client coordinates to wrapper-relative pixels, clamped to the plot area. */
  plotPixels: (clientX: number, clientY: number) => { x: number; y: number } | null;
  /** Which region (plot / axis band / scrollbar / outside) the pointer is over. */
  pointerRegion: (clientX: number, clientY: number, target?: EventTarget | null) => PointerRegion;
  /**
   * Zoom one dimension by `factor` (>1 in) around `plotFocus`, a {@link plotFractions} value.
   * Returns whether the viewport changed; it does not at a zoom limit.
   */
  zoomBy: (dimension: ZoomDimension, factor: number, plotFocus: number) => boolean;
  /**
   * Pan one dimension by `delta`, a fraction of the visible window. Positive moves the visible window
   * toward the right (x) or the bottom (y) of the screen, whatever the axis orientation, so gestures
   * never need to know whether an axis is reversed. Returns whether the viewport changed; it does not
   * when the window is already at that edge.
   */
  panBy: (dimension: ZoomDimension, delta: number) => boolean;
  /**
   * The viewport that selecting `[from, to]` ({@link plotFractions} values) would zoom one dimension
   * to, respecting the zoom limits. Apply it with {@link setAxisViewport}, or report it.
   */
  selectionToViewport: (dimension: ZoomDimension, from: number, to: number) => AxisViewport | null;
  /** Replace the viewport of one dimension. */
  setAxisViewport: (dimension: ZoomDimension, viewport: AxisViewport) => void;
  /** Reset the given dimensions to the most zoomed-out viewport the limits allow. */
  reset: (axis: ZoomAxis) => void;
  /**
   * Refresh the active tooltip after a zoom change, at the given pointer position, or at the active
   * tooltip's own position when called without one (e.g. after a pan with no pointer event).
   */
  refreshPointer: (clientX?: number, clientY?: number) => void;
  /** Clear hover when a gesture takes ownership of the pointer. */
  clearPointerTooltip: () => void;
  /** Show or clear the drag selection rectangle. */
  setSelection: (rect: SelectionRect | null) => void;
};

/**
 * A gesture installer attaches its DOM listeners and returns a cleanup function. Installing a gesture
 * is what enables it; its configuration is read through `getConfig` at event time, so changing it does
 * not interrupt a gesture in progress.
 */
export type ZoomGestureInstaller<Config> = (api: ZoomGestureApi, getConfig: () => Config) => () => void;

/** Whether a gesture configured for `axis` may change `dimension`. */
export function axisIncludes(axis: ZoomAxis, dimension: ZoomDimension): boolean {
  return axis === 'xy' || axis === dimension;
}

/**
 * The dimensions that are in both `a` and `b`, or `null` when they have none in common. A gesture
 * uses it to stay within the chart's `zoomAxis`.
 */
export function intersectZoomAxes(a: ZoomAxis, b: ZoomAxis): ZoomAxis | null {
  if (a === 'xy') {
    return b;
  }
  return b === 'xy' || a === b ? a : null;
}

/**
 * Attribute that marks a zoom scrollbar element; its value is the dimension it scrolls (`x` / `y`).
 */
export const ZOOM_SCROLLBAR_ATTR = 'data-recharts-zoom-scrollbar';

const INTERACTIVE_ZOOM_TARGET_SELECTOR = [
  'a[href]',
  'button',
  'input',
  'select',
  'textarea',
  'summary',
  '[contenteditable=""]',
  '[contenteditable="true"]',
  '[role="button"]',
  '[role="link"]',
  '[role="textbox"]',
  '[role="checkbox"]',
  '[role="radio"]',
  '[role="switch"]',
  '[role="menuitem"]',
  '[role="slider"]',
  '[role="scrollbar"]',
  `[${ZOOM_SCROLLBAR_ATTR}]`,
  '[data-recharts-zoom-interaction-island]',
].join(', ');

/**
 * Whether an event target is (inside) an interactive element that keeps its native pointer and wheel
 * behavior, such as a button rendered in the chart or a zoom scrollbar.
 */
export function isInteractiveZoomTarget(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest(INTERACTIVE_ZOOM_TARGET_SELECTOR) != null;
}

const penPanTouches = new WeakSet<TouchEvent>();

/** iPadOS can report an Apple Pencil stroke through both Pointer Events and Touch Events. */
export function getSingleStylusTouch(event: TouchEvent): Touch | undefined {
  const touch = event.touches[0];
  if (event.touches.length === 1 && touch != null && 'touchType' in touch && touch.touchType === 'stylus') {
    return touch;
  }
  return undefined;
}

export function consumePenPanTouch(event: TouchEvent): void {
  penPanTouches.add(event);
  event.preventDefault();
}

export function isPenPanTouch(event: TouchEvent): boolean {
  return penPanTouches.has(event);
}
