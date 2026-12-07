import { useEffect, useMemo } from 'react';
import { useAppDispatch } from '../../state/hooks';
import { useIsPanorama } from '../../context/PanoramaContext';
import { setKeyboardShortcuts } from '../../state/zoomSettingsSlice';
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
import { useZoomGesture, useZoomGestureRegistration } from './useZoomApi';
import { applyZoomGestureEffects, emptyZoomGestureStep, ZoomGestureGeometry, ZoomGestureStep } from './zoomGestureStep';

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
 * Decides what a keydown does: the binding it matches and the zoom or pan that follows. A handled
 * key has its default prevented, which also tells the accessibility layer to leave it alone. Keys
 * aimed at interactive elements, or at anything but the chart, are left alone.
 */
export function keyboardGestureStep(
  event: KeyboardEvent,
  config: KeyboardGestureConfig,
  geometry: Pick<ZoomGestureGeometry, 'element'>,
): ZoomGestureStep {
  const step = emptyZoomGestureStep();
  if (event.type !== 'keydown' || event.defaultPrevented || event.isComposing) {
    return step;
  }
  const { target } = event;
  if (
    isInteractiveZoomTarget(target) ||
    (target !== geometry.element &&
      !(
        target instanceof Element &&
        target.matches('svg.recharts-surface') &&
        target.parentElement === geometry.element
      ))
  ) {
    return step;
  }
  const { axis, zoomFactor, panStep, bindings } = config;
  const matching = keyboardCandidates(axis, bindings).filter(
    candidate => candidate.binding.key === event.key && matchesZoomModifiers(event, candidate.binding.modifiers),
  );
  const selected = chooseZoomBinding(matching, () => true);
  if (selected === 'conflict') {
    step.effects.push({ type: 'conflict', input: `keyboard ${event.key}` });
    return step;
  }
  if (selected == null) {
    return step;
  }
  step.matches.push(`keyboard.${selected.action}`);
  const pan = PAN_ACTIONS[selected.action];
  const zoom = (factor: number) =>
    (['x', 'y'] as const)
      .filter(dimension => axisIncludes(axis, dimension))
      .forEach(dimension => step.effects.push({ type: 'zoom', dimension, factor, at: 0.5 }));
  if (pan != null) {
    step.effects.push({ type: 'pan', dimension: pan.dimension, delta: pan.sign * panStep });
  } else if (selected.action === 'zoomIn') {
    zoom(zoomFactor);
  } else if (selected.action === 'zoomOut') {
    zoom(1 / zoomFactor);
  } else if (selected.action === 'reset') {
    step.effects.push({ type: 'reset', axis });
  }
  step.effects.push({ type: 'preventDefault' });
  return step;
}

/**
 * Keyboard zoom and pan while the chart has focus. See {@link keyboardGestureStep}. Browser
 * shortcuts are left alone by default.
 */
export const installKeyboardGesture: ZoomGestureInstaller<KeyboardGestureConfig> = (api, getConfig) => {
  const warnConflict = createZoomConflictWarner();
  const onKeyDown = (event: KeyboardEvent) => {
    const { effects } = keyboardGestureStep(event, getConfig(), api);
    applyZoomGestureEffects(api, event, effects, { warnConflict });
  };

  api.element.addEventListener('keydown', onKeyDown);
  return () => api.element.removeEventListener('keydown', onKeyDown);
};

/**
 * Installs the keyboard gesture for as long as the calling component is mounted, and registers
 * its settings and its shortcuts (see {@link getKeyboardGestureKeyShortcuts}) so the chart surface
 * can advertise them with `aria-keyshortcuts`. The registration is removed again when the gesture
 * unmounts, so the attribute disappears with it. Inert on the Brush panorama, like the gesture itself.
 *
 * This is the install site consumers should use instead of calling
 * `useZoomGesture(installKeyboardGesture, config)` directly: the bare installer attaches the
 * listeners but leaves the shortcuts undiscoverable. `config` should be memoized.
 */
export function useKeyboardGesture(config: KeyboardGestureConfig): SelectionRect | null {
  const selection = useZoomGesture(installKeyboardGesture, config);
  useZoomGestureRegistration('keyboard', config);
  const dispatch = useAppDispatch();
  const isPanorama = useIsPanorama();
  const keyShortcuts = useMemo(
    () => getKeyboardGestureKeyShortcuts(config.axis, config.bindings),
    [config.axis, config.bindings],
  );

  useEffect(() => {
    if (isPanorama) {
      return undefined;
    }
    dispatch(setKeyboardShortcuts(keyShortcuts));
    return () => {
      dispatch(setKeyboardShortcuts(null));
    };
  }, [dispatch, isPanorama, keyShortcuts]);

  return selection;
}
