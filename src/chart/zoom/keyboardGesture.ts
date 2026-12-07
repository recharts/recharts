import { useEffect, useMemo } from 'react';
import { useId } from '../../util/useId';
import { useAppDispatch } from '../../state/hooks';
import { useTooltipPortal } from '../../context/tooltipPortalContext';
import { useIsPanorama } from '../../context/PanoramaContext';
import { setKeyboardShortcutsForGesture } from '../../state/zoomSettingsSlice';
import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import {
  axisIncludes,
  chooseZoomBinding,
  createZoomConflictWarner,
  isInteractiveZoomTarget,
  matchesZoomModifiers,
  sameZoomModifiers,
  SelectionRect,
  ZoomBindingMatch,
  ZoomGestureInstaller,
  ZoomGestureModifier,
  ZoomModifierBinding,
} from './ZoomGestureApi';
import { useZoomGesture } from './useZoomApi';

/**
 * A keyboard input matched against `KeyboardEvent.key`.
 *
 * `ariaKey` is the non-modifier key to advertise when it differs from `key`, for example `=` for
 * `Shift` + `+` on a US keyboard. Set it to `null` to omit this binding from `aria-keyshortcuts`.
 * A printable key with Shift, Alt or AltGraph is not advertised unless `ariaKey` is supplied,
 * because its physical key depends on the keyboard layout.
 *
 * @experimental
 * @public
 */
export type ZoomKeyBinding = ZoomModifierBinding & {
  key: string;
  ariaKey?: string | null;
};

/**
 * Actions available to keyboard zoom bindings.
 *
 * @experimental
 * @public
 */
export type ZoomKeyboardAction = 'zoomIn' | 'zoomOut' | 'reset' | 'panLeft' | 'panRight' | 'panUp' | 'panDown';

/**
 * Keyboard inputs for each zoom action. A supplied list replaces that action's defaults; an empty
 * list disables it. Omitted actions retain their defaults.
 *
 * @experimental
 * @public
 */
export type ZoomKeyboardBindings = Partial<Record<ZoomKeyboardAction, ReadonlyArray<ZoomKeyBinding>>>;

/**
 * Default keyboard bindings for {@link ZoomAndPan}. Spread an action's list to add alternatives
 * without losing its defaults.
 *
 * @experimental
 * @public
 */
export const defaultZoomKeyboardBindings = {
  zoomIn: [
    { key: '+' },
    { key: '+', modifiers: ['Shift'], ariaKey: null },
    { key: '=' },
    { key: '=', modifiers: ['Shift'], ariaKey: null },
  ],
  zoomOut: [
    { key: '-' },
    { key: '-', modifiers: ['Shift'], ariaKey: null },
    { key: '_' },
    { key: '_', modifiers: ['Shift'], ariaKey: null },
  ],
  reset: [{ key: '0' }, { key: '0', modifiers: ['Shift'], ariaKey: null }],
  panLeft: [{ key: 'ArrowLeft', modifiers: ['Shift'] }],
  panRight: [{ key: 'ArrowRight', modifiers: ['Shift'] }],
  panUp: [{ key: 'ArrowUp', modifiers: ['Shift'] }],
  panDown: [{ key: 'ArrowDown', modifiers: ['Shift'] }],
} as const satisfies ZoomKeyboardBindings;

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
  /** Per-action overrides of the default keyboard bindings. */
  bindings?: ZoomKeyboardBindings;
};

const KEYBOARD_ACTIONS: ReadonlyArray<ZoomKeyboardAction> = [
  'zoomIn',
  'zoomOut',
  'reset',
  'panLeft',
  'panRight',
  'panUp',
  'panDown',
];

/** Screen direction of each pan action. */
const PAN_ACTIONS: Partial<Record<ZoomKeyboardAction, { dimension: ZoomDimension; sign: 1 | -1 }>> = {
  panLeft: { dimension: 'x', sign: -1 },
  panRight: { dimension: 'x', sign: 1 },
  panUp: { dimension: 'y', sign: -1 },
  panDown: { dimension: 'y', sign: 1 },
};

function keyboardCandidates(
  axis: ZoomAxis,
  bindings: ZoomKeyboardBindings | undefined,
): ReadonlyArray<ZoomBindingMatch<ZoomKeyboardAction, ZoomKeyBinding>> {
  return KEYBOARD_ACTIONS.flatMap(action => {
    const pan = PAN_ACTIONS[action];
    if (pan != null && !axisIncludes(axis, pan.dimension)) {
      return [];
    }
    const override = bindings?.[action];
    return (override ?? defaultZoomKeyboardBindings[action]).map(binding => ({
      action,
      binding,
      explicit: override != null,
    }));
  });
}

const ARIA_MODIFIER_ORDER: ReadonlyArray<ZoomGestureModifier> = ['Control', 'Alt', 'AltGraph', 'Shift', 'Meta'];

function ariaShortcut(binding: ZoomKeyBinding): string | null {
  const modifiers = binding.modifiers ?? [];
  if (binding.ariaKey === null) {
    return null;
  }
  if (
    binding.ariaKey === undefined &&
    binding.key.length === 1 &&
    (modifiers.includes('Shift') || modifiers.includes('Alt') || modifiers.includes('AltGraph'))
  ) {
    return null;
  }
  const key = binding.ariaKey ?? binding.key;
  if (key.length === 0) {
    return null;
  }
  let ariaKey = key;
  if (key === '+') {
    ariaKey = 'Plus';
  } else if (key === ' ') {
    ariaKey = 'Space';
  }
  return [...ARIA_MODIFIER_ORDER.filter(modifier => modifiers.includes(modifier)), ariaKey].join('+');
}

/**
 * The representable, effective keyboard shortcuts for the configured axis. Bindings whose physical
 * key is unknown and bindings in conflict are omitted rather than advertised inaccurately.
 */
export function getKeyboardGestureKeyShortcuts(axis: ZoomAxis, bindings?: ZoomKeyboardBindings): string {
  const candidates = keyboardCandidates(axis, bindings);
  const shortcuts = new Set<string>();
  candidates.forEach(candidate => {
    const matching = candidates.filter(
      other =>
        other.binding.key === candidate.binding.key &&
        sameZoomModifiers(other.binding.modifiers, candidate.binding.modifiers),
    );
    const selected = chooseZoomBinding(matching, () => true);
    if (
      selected == null ||
      selected === 'conflict' ||
      selected.action !== candidate.action ||
      (selected.explicit && !candidate.explicit)
    ) {
      return;
    }
    const shortcut = ariaShortcut(candidate.binding);
    if (shortcut != null) {
      shortcuts.add(shortcut);
    }
  });
  return [...shortcuts].join(' ');
}

/**
 * Keyboard zoom and pan while the chart has focus. A handled key has its default prevented, which
 * also tells the accessibility layer to leave it alone. Browser shortcuts are left alone by default.
 */
export const installKeyboardGesture: ZoomGestureInstaller<KeyboardGestureConfig> = (api, getConfig) => {
  const warnConflict = createZoomConflictWarner();
  const zoomEnabled = (factor: number) => {
    const { axis } = getConfig();
    (['x', 'y'] as const).filter(d => axisIncludes(axis, d)).forEach(d => api.zoomBy(d, factor, 0.5));
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.isComposing) {
      return;
    }
    const { target } = event;
    if (
      isInteractiveZoomTarget(target) ||
      (target !== api.element &&
        !(target instanceof Element && target.matches('svg.recharts-surface') && target.parentElement === api.element))
    ) {
      return;
    }
    const { axis, zoomFactor, panStep, bindings } = getConfig();
    const matching = keyboardCandidates(axis, bindings).filter(
      candidate => candidate.binding.key === event.key && matchesZoomModifiers(event, candidate.binding.modifiers),
    );
    const selected = chooseZoomBinding(matching, () => true);
    if (selected === 'conflict') {
      warnConflict(`keyboard ${event.key}`);
      return;
    }
    if (selected == null) {
      return;
    }
    const pan = PAN_ACTIONS[selected.action];
    if (pan != null) {
      api.panBy(pan.dimension, pan.sign * panStep);
    } else if (selected.action === 'zoomIn') {
      zoomEnabled(zoomFactor);
    } else if (selected.action === 'zoomOut') {
      zoomEnabled(1 / zoomFactor);
    } else if (selected.action === 'reset') {
      api.reset(axis);
    }
    event.preventDefault();
  };

  api.element.addEventListener('keydown', onKeyDown);
  return () => api.element.removeEventListener('keydown', onKeyDown);
};

/**
 * Installs the keyboard gesture for as long as the calling component is mounted, and registers
 * its shortcuts (see {@link getKeyboardGestureKeyShortcuts}) so the chart surface can advertise
 * them with `aria-keyshortcuts`. Unmounting removes this gesture's registration. The gesture
 * and registration are inert on the Brush panorama.
 *
 * This is the install site consumers should use instead of calling
 * `useZoomGesture(installKeyboardGesture, config)` directly: the bare installer attaches the
 * listeners but leaves the shortcuts undiscoverable.
 */
export function useKeyboardGesture(config: KeyboardGestureConfig): SelectionRect | null {
  const selection = useZoomGesture(installKeyboardGesture, config);
  const dispatch = useAppDispatch();
  const id = useId();
  const element = useTooltipPortal();
  const isPanorama = useIsPanorama();
  const keyShortcuts = useMemo(
    () => getKeyboardGestureKeyShortcuts(config.axis, config.bindings),
    [config.axis, config.bindings],
  );

  useEffect(() => {
    if (element == null || isPanorama) {
      return undefined;
    }
    dispatch(setKeyboardShortcutsForGesture({ id, shortcuts: keyShortcuts }));
    return () => {
      dispatch(setKeyboardShortcutsForGesture({ id, shortcuts: null }));
    };
  }, [dispatch, element, id, isPanorama, keyShortcuts]);

  return selection;
}
