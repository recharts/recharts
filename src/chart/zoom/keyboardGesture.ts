import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import { axisIncludes, isInteractiveZoomTarget, ZoomGestureInstaller } from './ZoomGestureApi';

export type KeyboardGestureConfig = {
  /** Which dimensions the keys may change. */
  axis: ZoomAxis;
  /** Zoom factor per key press; `1.15` zooms in by 15%. Must be greater than 1. */
  step: number;
  /** Fraction of the visible window panned per arrow key press. */
  panStep: number;
};

/** Screen direction of each arrow: which dimension it pans, and which way. */
const ARROWS: Readonly<Record<string, { dimension: ZoomDimension; sign: 1 | -1 }>> = {
  ArrowLeft: { dimension: 'x', sign: -1 },
  ArrowRight: { dimension: 'x', sign: 1 },
  ArrowUp: { dimension: 'y', sign: -1 },
  ArrowDown: { dimension: 'y', sign: 1 },
};

/**
 * Keyboard zoom and pan while the chart has focus:
 * - `+` / `=` zoom in and `-` / `_` zoom out, around the middle of the plot,
 * - `0` resets,
 * - Shift + arrow keys pan.
 *
 * Plain arrow keys stay with the accessibility layer, which moves the tooltip. A key this gesture
 * handles has its default prevented, which also tells the accessibility layer to leave it alone.
 * Ctrl / Cmd + `+`, `-` and `0` are the browser's own zoom shortcuts and are never taken.
 */
export const installKeyboardGesture: ZoomGestureInstaller<KeyboardGestureConfig> = (api, getConfig) => {
  const zoomEnabled = (factor: number) => {
    const { axis } = getConfig();
    (['x', 'y'] as const).filter(d => axisIncludes(axis, d)).forEach(d => api.zoomBy(d, factor, 0.5));
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }
    if (isInteractiveZoomTarget(event.target)) {
      return;
    }
    const { axis, step, panStep } = getConfig();
    const arrow = ARROWS[event.key];
    if (arrow != null) {
      if (!event.shiftKey || !axisIncludes(axis, arrow.dimension)) {
        return;
      }
      api.panBy(arrow.dimension, arrow.sign * panStep);
    } else if (event.key === '+' || event.key === '=') {
      zoomEnabled(step);
    } else if (event.key === '-' || event.key === '_') {
      zoomEnabled(1 / step);
    } else if (event.key === '0') {
      api.reset(axis);
    } else {
      return;
    }
    event.preventDefault();
  };

  api.element.addEventListener('keydown', onKeyDown);
  return () => api.element.removeEventListener('keydown', onKeyDown);
};
