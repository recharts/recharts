import * as React from 'react';
import { useMemo } from 'react';
import { resolveDefaultProps } from '../../util/resolveDefaultProps';
import { DEFAULT_MAX_ZOOM, DEFAULT_ZOOM_FACTOR } from '../../util/zoom/zoomActions';
import {
  defaultZoomKeyboardBindings,
  KeyboardGestureConfig,
  useKeyboardGesture,
  ZoomKeyboardBindings,
} from './keyboardGesture';
import { useZoomGestureEnabled } from './zoomGestureComponent';

/**
 * Props for {@link ZoomKeyboard}.
 *
 * @experimental
 * @public
 */
export type ZoomKeyboardProps = {
  /**
   * How far these gestures zoom in, as a zoom factor: `25` shows a 25th of the axis. A viewport
   * already zoomed in deeper, for example by `useZoom` with a higher limit, is not pulled back out.
   * @defaultValue 25
   */
  maxZoom?: number;
  /**
   * The multiplier of one wheel notch, keyboard step, or click or double-tap zoom: `1.15` zooms in
   * by 15%. Smaller wheel deltas, as from a trackpad, zoom proportionally less. It does not change
   * the default of `useZoom().zoomIn()`. @defaultValue 1.15
   */
  zoomFactor?: number;
  /** Fraction of the visible window panned per pan key press. @defaultValue 0.1 */
  panStep?: number;
  /**
   * The bindings of every action of this gesture; an empty list disables that action. Defaults to
   * `defaultZoomKeyboardBindings`.
   */
  bindings?: ZoomKeyboardBindings;
};

/**
 * The defaults of {@link ZoomKeyboard}.
 */
export const zoomKeyboardDefaultProps = {
  maxZoom: DEFAULT_MAX_ZOOM,
  zoomFactor: DEFAULT_ZOOM_FACTOR,
  panStep: 0.1,
  bindings: defaultZoomKeyboardBindings,
} as const satisfies Partial<ZoomKeyboardProps>;

function KeyboardGesture({ config }: { config: KeyboardGestureConfig }): null {
  useKeyboardGesture(config);
  return null;
}

/**
 * Keyboard zoom and pan for a cartesian chart, while the chart has focus, and nothing else. Add it
 * as a child of the chart. It also puts the chart in the tab order unless it has an explicit
 * tabIndex. It is the keyboard gesture of {@link ZoomAndPan} on its own: use it instead of
 * `ZoomAndPan` to bundle only the gestures your chart uses, next to `ZoomWheel`, `ZoomPointer` or
 * `ZoomTouch`.
 *
 * By default `+` / `-` zoom, Shift + arrow keys pan, and `0` resets. Plain arrow keys stay with the
 * accessibility layer.
 *
 * Unlike `ZoomAndPan`, it does not turn a `Brush` into an overview of the zoom viewport.
 *
 * @experimental
 * @public
 */
export function ZoomKeyboard(outsideProps: ZoomKeyboardProps) {
  const { maxZoom, zoomFactor, panStep, bindings } = resolveDefaultProps(outsideProps, zoomKeyboardDefaultProps);
  const enabled = useZoomGestureEnabled();
  const config = useMemo(
    (): KeyboardGestureConfig => ({ maxZoom, zoomFactor, panStep, bindings }),
    [maxZoom, zoomFactor, panStep, bindings],
  );
  if (!enabled) {
    return null;
  }
  return <KeyboardGesture config={config} />;
}
