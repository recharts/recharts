import { useEffect, useMemo } from 'react';
import { useAppDispatch } from '../../state/hooks';
import { useTooltipPortal } from '../../context/tooltipPortalContext';
import { useIsPanorama } from '../../context/PanoramaContext';
import { setKeyboardShortcuts } from '../../state/zoomSettingsSlice';
import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import { axisIncludes, isInteractiveZoomTarget, SelectionRect, ZoomGestureInstaller } from './ZoomGestureApi';
import { useZoomGesture } from './useZoomApi';

/**
 * The keyboard shortcuts of `ZoomAndPan`, per action. Each action takes a list of shortcuts, and any
 * of them triggers it. A shortcut is written the way `aria-keyshortcuts` writes one: optional
 * modifiers (`Alt`, `Control`, `Meta`, `Shift`), then a {@link KeyboardEvent.key} value, joined with
 * `+`, for example `Alt+Plus` or `Shift+ArrowLeft`. Write the plus key as `Plus` and the space bar
 * as `Space`, because `+` is the separator.
 *
 * Alt, Control and Meta must be held exactly as the shortcut says. Shift must be held when the
 * shortcut names it. When it does not, Shift is ignored for a single character, because some
 * layouts need Shift to type it (`+` on a US keyboard), and must be up for a named key like
 * `ArrowLeft`.
 *
 * An action left out, or set to `undefined`, keeps its default, and an empty list turns it off.
 *
 * @experimental
 * @public
 */
export type ZoomKeyboardShortcuts = {
  /** @defaultValue ['Plus', '='] */
  zoomIn?: ReadonlyArray<string>;
  /** @defaultValue ['-', '_'] */
  zoomOut?: ReadonlyArray<string>;
  /** @defaultValue ['0'] */
  reset?: ReadonlyArray<string>;
  /** @defaultValue ['Shift+ArrowLeft'] */
  panLeft?: ReadonlyArray<string>;
  /** @defaultValue ['Shift+ArrowRight'] */
  panRight?: ReadonlyArray<string>;
  /** @defaultValue ['Shift+ArrowUp'] */
  panUp?: ReadonlyArray<string>;
  /** @defaultValue ['Shift+ArrowDown'] */
  panDown?: ReadonlyArray<string>;
};

export const defaultZoomKeyboardShortcuts: Required<ZoomKeyboardShortcuts> = {
  zoomIn: ['Plus', '='],
  zoomOut: ['-', '_'],
  reset: ['0'],
  panLeft: ['Shift+ArrowLeft'],
  panRight: ['Shift+ArrowRight'],
  panUp: ['Shift+ArrowUp'],
  panDown: ['Shift+ArrowDown'],
};

export type KeyboardGestureConfig = {
  /**
   * Which dimensions the keys may change. It also decides which pan keys the chart surface
   * advertises with `aria-keyshortcuts` (see {@link getKeyboardGestureKeyShortcuts}).
   */
  axis: ZoomAxis;
  /** Zoom factor per key press; `1.15` zooms in by 15%. Must be greater than 1. */
  zoomFactor: number;
  /** Fraction of the visible window panned per pan key press. */
  panStep: number;
  /** The keys of each action. Actions left out use {@link defaultZoomKeyboardShortcuts}. */
  shortcuts?: ZoomKeyboardShortcuts;
};

type PanAction = 'panLeft' | 'panRight' | 'panUp' | 'panDown';

/** Screen direction of each pan action: which dimension it pans, and which way. */
const PAN_ACTIONS: ReadonlyArray<{ action: PanAction; dimension: ZoomDimension; sign: 1 | -1 }> = [
  { action: 'panLeft', dimension: 'x', sign: -1 },
  { action: 'panRight', dimension: 'x', sign: 1 },
  { action: 'panUp', dimension: 'y', sign: -1 },
  { action: 'panDown', dimension: 'y', sign: 1 },
];

const MODIFIERS: ReadonlySet<string> = new Set(['Alt', 'Control', 'Meta', 'Shift']);

/** Key names that `aria-keyshortcuts` spells differently from {@link KeyboardEvent.key}. */
const KEY_NAMES: Readonly<Record<string, string>> = { Plus: '+', Space: ' ' };

type ParsedShortcut = { key: string; modifiers: ReadonlySet<string> };

/** Splits a shortcut like `Alt+Plus` into its key and modifiers, or `null` when it is malformed. */
function parseShortcut(shortcut: string): ParsedShortcut | null {
  const parts = shortcut.split('+');
  const name = parts.pop();
  if (
    name == null ||
    name === '' ||
    MODIFIERS.has(name) ||
    /\s/.test(name) ||
    parts.some(part => !MODIFIERS.has(part))
  ) {
    return null;
  }
  return { key: KEY_NAMES[name] ?? name, modifiers: new Set(parts) };
}

function matchesShortcut(event: KeyboardEvent, shortcut: string): boolean {
  const parsed = parseShortcut(shortcut);
  if (parsed == null || event.key !== parsed.key) {
    return false;
  }
  const { modifiers } = parsed;
  if (
    event.altKey !== modifiers.has('Alt') ||
    event.ctrlKey !== modifiers.has('Control') ||
    event.metaKey !== modifiers.has('Meta')
  ) {
    return false;
  }
  if (modifiers.has('Shift')) {
    return event.shiftKey;
  }
  return parsed.key.length === 1 || !event.shiftKey;
}

function resolveShortcuts(shortcuts: ZoomKeyboardShortcuts | undefined): Required<ZoomKeyboardShortcuts> {
  const defaults = defaultZoomKeyboardShortcuts;
  return {
    zoomIn: shortcuts?.zoomIn ?? defaults.zoomIn,
    zoomOut: shortcuts?.zoomOut ?? defaults.zoomOut,
    reset: shortcuts?.reset ?? defaults.reset,
    panLeft: shortcuts?.panLeft ?? defaults.panLeft,
    panRight: shortcuts?.panRight ?? defaults.panRight,
    panUp: shortcuts?.panUp ?? defaults.panUp,
    panDown: shortcuts?.panDown ?? defaults.panDown,
  };
}

/**
 * The `aria-keyshortcuts` value describing the shortcuts this gesture installs, for the given
 * configured axis and shortcuts. It lists exactly the keys the gesture handles: the zoom in, zoom
 * out and reset shortcuts, then the pan shortcuts of the configured dimensions only (`x` the left
 * and right ones, `y` the up and down ones, `xy` all four). Malformed shortcuts never match a key,
 * so they are left out.
 *
 * The shortcuts are already written in `aria-keyshortcuts` syntax, with {@link KeyboardEvent.key}
 * names rather than localized text, so it does not conflict with Recharts not hardcoding strings.
 * That is also why the plus key is spelled `Plus`: `+` is the separator inside `aria-keyshortcuts`,
 * and the WAI-ARIA spec sanctions `Plus` for a plus sign (the same reason the space bar is
 * spelled `Space`).
 */
export function getKeyboardGestureKeyShortcuts(axis: ZoomAxis, shortcuts?: ZoomKeyboardShortcuts): string {
  const resolved = resolveShortcuts(shortcuts);
  const panShortcuts = PAN_ACTIONS.filter(({ dimension }) => axisIncludes(axis, dimension)).flatMap(
    ({ action }) => resolved[action],
  );
  return [...resolved.zoomIn, ...resolved.zoomOut, ...resolved.reset, ...panShortcuts]
    .filter(shortcut => parseShortcut(shortcut) != null)
    .join(' ');
}

/**
 * Keyboard zoom and pan while the chart has focus. By default:
 * - `+` / `=` zoom in and `-` / `_` zoom out, around the middle of the plot,
 * - `0` resets,
 * - Shift + arrow keys pan.
 *
 * The keys are configurable with `shortcuts` (see {@link ZoomKeyboardShortcuts}). Plain arrow keys
 * stay with the accessibility layer unless a shortcut takes them. A key this gesture handles has its
 * default prevented, which also tells the accessibility layer to leave it alone. The defaults leave
 * Ctrl / Cmd + `+`, `-` and `0` alone, because those are the browser's own zoom shortcuts.
 */
export const installKeyboardGesture: ZoomGestureInstaller<KeyboardGestureConfig> = (api, getConfig) => {
  const zoomEnabled = (factor: number) => {
    const { axis } = getConfig();
    (['x', 'y'] as const).filter(d => axisIncludes(axis, d)).forEach(d => api.zoomBy(d, factor, 0.5));
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.defaultPrevented || isInteractiveZoomTarget(event.target)) {
      return;
    }
    const { axis, zoomFactor, panStep, shortcuts } = getConfig();
    const resolved = resolveShortcuts(shortcuts);
    const triggers = (action: keyof ZoomKeyboardShortcuts): boolean =>
      resolved[action].some(shortcut => matchesShortcut(event, shortcut));
    if (triggers('zoomIn')) {
      zoomEnabled(zoomFactor);
    } else if (triggers('zoomOut')) {
      zoomEnabled(1 / zoomFactor);
    } else if (triggers('reset')) {
      api.reset(axis);
    } else {
      const pan = PAN_ACTIONS.find(({ action, dimension }) => axisIncludes(axis, dimension) && triggers(action));
      if (pan == null) {
        return;
      }
      api.panBy(pan.dimension, pan.sign * panStep);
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
  const keyShortcuts = useMemo(
    () => getKeyboardGestureKeyShortcuts(config.axis, config.shortcuts),
    [config.axis, config.shortcuts],
  );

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
