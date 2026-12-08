import type { ZoomAxis } from '../../state/zoomSlice';
import type { ZoomWheelBindings } from './wheelGesture';
import type { ZoomPointerBindings } from './pointerGesture';
import type { ZoomKeyboardBindings } from './keyboardGesture';
import type { ZoomTouchBindings } from './touchGesture';

/**
 * Where a zoom gesture may start: on the plot area, or on the band of the x or y axis around it.
 *
 * @experimental
 * @public
 */
export type ZoomGestureRegion = 'plot' | 'xAxis' | 'yAxis';

/**
 * The settings of the installed wheel and trackpad gesture.
 *
 * @experimental
 * @public
 */
export type ZoomWheelGestureSettings = {
  /** Which dimensions the wheel may change. */
  axis: ZoomAxis;
  /** Deepest zoom-in, as a zoom factor: `25` shows a 25th of the axis. */
  maxZoom: number;
  /** Where the wheel is handled. Elsewhere the page scrolls as usual. */
  regions: ReadonlyArray<ZoomGestureRegion>;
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
  /** Which dimensions drags and clicks may change. */
  axis: ZoomAxis;
  /** Deepest zoom-in, as a zoom factor: `25` shows a 25th of the axis. */
  maxZoom: number;
  /** Where a drag may start. */
  regions: ReadonlyArray<ZoomGestureRegion>;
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
  /** Which dimensions the keys may change. */
  axis: ZoomAxis;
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
  /** Which dimensions the touch gestures may change. */
  axis: ZoomAxis;
  /** Deepest zoom-in, as a zoom factor: `25` shows a 25th of the axis. */
  maxZoom: number;
  /** Where a touch gesture may start. */
  regions: ReadonlyArray<ZoomGestureRegion>;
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
