import type { ZoomWheelBindings } from './wheelGesture';
import type { ZoomPointerBindings } from './pointerGesture';
import type { ZoomKeyboardBindings } from './keyboardGesture';
import type { ZoomTouchBindings } from './touchGesture';

/**
 * Where a zoom gesture may start: on the plot area, on the band of the x or y axis around it, or on a
 * `Brush`. A Brush is not a part of the plot, also when it is placed over it.
 *
 * @experimental
 * @public
 */
export type ChartRegion = 'plot' | 'xAxis' | 'yAxis' | 'brush';

/**
 * The settings of the installed wheel and trackpad gesture.
 *
 * @experimental
 * @public
 */
export type ZoomWheelGestureSettings = {
  /** Deepest zoom-in, as a zoom factor: `25` shows a 25th of the axis. */
  maxZoom: number;
  /** Where the wheel is handled. Elsewhere the page scrolls as usual. */
  regions: ReadonlyArray<ChartRegion>;
  /** Zoom factor per wheel notch. */
  zoomFactor: number;
  /** Fraction of the visible window panned per pixel of wheel delta. */
  panStep: number;
  /**
   * The bindings of each action: those passed to `ZoomAndPan`, or the defaults when it got `true`.
   */
  bindings: ZoomWheelBindings;
};

/**
 * The settings of the installed mouse and pen gestures: drag, click and double-click.
 *
 * @experimental
 * @public
 */
export type ZoomPointerGestureSettings = {
  /** Deepest zoom-in, as a zoom factor: `25` shows a 25th of the axis. */
  maxZoom: number;
  /** Where a drag may start, and where clicks and double-clicks are handled. */
  regions: ReadonlyArray<ChartRegion>;
  /** Zoom factor of a click or double-click zoom. */
  zoomFactor: number;
  /**
   * The bindings of each action: those passed to `ZoomAndPan`, or the defaults when it got `true`.
   */
  bindings: ZoomPointerBindings;
};

/**
 * The settings of the installed keyboard gesture.
 *
 * @experimental
 * @public
 */
export type ZoomKeyboardGestureSettings = {
  /** Deepest zoom-in, as a zoom factor: `25` shows a 25th of the axis. */
  maxZoom: number;
  /** Zoom factor per key press. */
  zoomFactor: number;
  /** Fraction of the visible window panned per key press. */
  panStep: number;
  /**
   * The bindings of each action: those passed to `ZoomAndPan`, or the defaults when it got `true`.
   */
  bindings: ZoomKeyboardBindings;
  /**
   * The `aria-keyshortcuts` value the chart surface advertises for these bindings: the shortcuts
   * that can be written down, separated by spaces. Empty when none of the bindings can be.
   */
  ariaKeyShortcuts: string;
};

/**
 * The settings of the installed touch gestures.
 *
 * @experimental
 * @public
 */
export type ZoomTouchGestureSettings = {
  /** Deepest zoom-in, as a zoom factor: `25` shows a 25th of the axis. */
  maxZoom: number;
  /** Where a touch gesture may start. */
  regions: ReadonlyArray<ChartRegion>;
  /** Finger spread (px) before a pinch starts zooming. */
  pinchThreshold: number;
  /** Zoom factor of a double-tap zoom. */
  zoomFactor: number;
  /**
   * The bindings of each action: those passed to `ZoomAndPan`, or the defaults when it got `true`.
   */
  bindings: ZoomTouchBindings;
};

/**
 * The zoom gestures installed on a chart by `ZoomAndPan`, and how they are bound. A gesture that is
 * switched off, or a chart without `ZoomAndPan`, has `null`.
 *
 * @experimental
 * @public
 */
export type ZoomGestureSettings = {
  wheel: ZoomWheelGestureSettings | null;
  pointer: ZoomPointerGestureSettings | null;
  keyboard: ZoomKeyboardGestureSettings | null;
  touch: ZoomTouchGestureSettings | null;
};
