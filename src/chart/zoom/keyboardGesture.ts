import { useEffect, useMemo } from 'react';
import { useAppDispatch } from '../../state/hooks';
import { useTooltipPortal } from '../../context/tooltipPortalContext';
import { useIsPanorama } from '../../context/PanoramaContext';
import { setKeyboardShortcuts } from '../../state/zoomSettingsSlice';
import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import { axisIncludes, isInteractiveZoomTarget, SelectionRect, ZoomGestureInstaller } from './ZoomGestureApi';
import { useZoomGesture } from './useZoomApi';

export type KeyboardGestureConfig = {
  /**
   * Which dimensions the keys may change. It also decides which pan keys the chart surface
   * advertises with `aria-keyshortcuts` (see {@link getKeyboardGestureKeyShortcuts}).
   */
  axis: ZoomAxis;
  /** Zoom factor per key press; `1.15` zooms in by 15%. Must be greater than 1. */
  zoomFactor: number;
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
 * The `aria-keyshortcuts` value describing the shortcuts this gesture installs, for the given
 * configured axis. It lists exactly the keys the gesture handles: `+` / `=` zoom in, `-` / `_`
 * zoom out, `0` resets, and Shift + arrow keys pan the configured dimensions.
 *
 * The value holds {@link KeyboardEvent.key} names, not localized text, so it does not conflict
 * with Recharts not hardcoding strings. Two spellings are special:
 *
 * - the plus key is spelled `Plus`: `+` is the separator inside `aria-keyshortcuts`, so a bare
 *   `+` would be parsed as a chord delimiter, and the WAI-ARIA spec sanctions `Plus` for a plus
 *   sign (the same reason the space bar is spelled `Space`);
 * - the pan keys are only the arrows of the configured dimensions: `x` lists the horizontal
 *   arrows, `y` the vertical ones, `xy` all four.
 */
export function getKeyboardGestureKeyShortcuts(axis: ZoomAxis): string {
  const panShortcuts: Array<string> = [
    ...(axisIncludes(axis, 'x') ? ['Shift+ArrowLeft', 'Shift+ArrowRight'] : []),
    ...(axisIncludes(axis, 'y') ? ['Shift+ArrowUp', 'Shift+ArrowDown'] : []),
  ];
  return ['Plus', '=', '-', '_', '0', ...panShortcuts].join(' ');
}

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
    const { axis, zoomFactor, panStep } = getConfig();
    const arrow = ARROWS[event.key];
    if (arrow != null) {
      if (!event.shiftKey || !axisIncludes(axis, arrow.dimension)) {
        return;
      }
      api.panBy(arrow.dimension, arrow.sign * panStep);
    } else if (event.key === '+' || event.key === '=') {
      zoomEnabled(zoomFactor);
    } else if (event.key === '-' || event.key === '_') {
      zoomEnabled(1 / zoomFactor);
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

/**
 * Installs the keyboard gesture for as long as the calling component is mounted, and registers
 * its shortcuts (see {@link getKeyboardGestureKeyShortcuts}) so the chart surface can advertise
 * them with `aria-keyshortcuts`. The registration is removed again when the gesture unmounts, so
 * the attribute disappears with it. Inert on the Brush panorama, like the gesture itself.
 *
 * This is the install site consumers should use instead of calling
 * `useZoomGesture(installKeyboardGesture, config)` directly: the bare installer attaches the
 * listeners but leaves the shortcuts undiscoverable.
 */
export function useKeyboardGesture(config: KeyboardGestureConfig): SelectionRect | null {
  const selection = useZoomGesture(installKeyboardGesture, config);
  const dispatch = useAppDispatch();
  const element = useTooltipPortal();
  const isPanorama = useIsPanorama();
  const keyShortcuts = useMemo(() => getKeyboardGestureKeyShortcuts(config.axis), [config.axis]);

  useEffect(() => {
    if (element == null || isPanorama) {
      return undefined;
    }
    dispatch(setKeyboardShortcuts(keyShortcuts));
    return () => {
      dispatch(setKeyboardShortcuts(null));
    };
  }, [dispatch, element, isPanorama, keyShortcuts]);

  return selection;
}
