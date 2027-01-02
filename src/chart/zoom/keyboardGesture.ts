import { useMemo } from 'react';
import { ZoomDimension } from '../../state/zoomSlice';
import {
  axisIncludes,
  bindingAxis,
  chooseZoomBinding,
  createZoomGestureOwner,
  isInteractiveZoomTarget,
  matchesZoomModifiers,
  sameBindingAxis,
  sameZoomModifiers,
  SelectionRect,
  ZoomAxisBinding,
  ZoomBindingMatch,
  ZoomGestureInstaller,
  ZoomGestureModifier,
  ZoomModifierBinding,
} from './ZoomGestureApi';
import { useZoomGesture, useZoomGestureRegistration, ZoomAxisIds } from './useZoomApi';
import type { ZoomKeyboardGestureSettings } from './zoomGestureSettings';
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
 * A keyboard input that zooms or resets the dimensions of its `axis`.
 *
 * @experimental
 * @public
 */
export type ZoomKeyAxisBinding = ZoomKeyBinding & ZoomAxisBinding;

/**
 * Keyboard inputs for each zoom action. Every action lists its bindings; an empty list disables it.
 * To change one action and keep the others, spread {@link defaultZoomKeyboardBindings}. The pan
 * actions name their dimension, so only the zoom and reset bindings take an `axis`.
 *
 * @experimental
 * @public
 */
export type ZoomKeyboardBindings = {
  zoomIn: ReadonlyArray<ZoomKeyAxisBinding>;
  zoomOut: ReadonlyArray<ZoomKeyAxisBinding>;
  reset: ReadonlyArray<ZoomKeyAxisBinding>;
  panLeft: ReadonlyArray<ZoomKeyBinding>;
  panRight: ReadonlyArray<ZoomKeyBinding>;
  panUp: ReadonlyArray<ZoomKeyBinding>;
  panDown: ReadonlyArray<ZoomKeyBinding>;
};

/**
 * Default keyboard bindings for {@link ZoomAndPan}. Spread them to change some actions and keep the
 * others, and spread an action's list to add alternatives without losing its defaults.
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
  /** Deepest zoom-in, as a zoom factor: `25` shows a 25th of the axis. */
  maxZoom: number;
  /** Zoom factor per key press; `1.15` zooms in by 15%. Must be greater than 1. */
  zoomFactor: number;
  /** Fraction of the visible window panned per arrow key press. */
  panStep: number;
  /** The keyboard bindings of each action. */
  bindings: ZoomKeyboardBindings;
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
  bindings: ZoomKeyboardBindings,
): ReadonlyArray<ZoomBindingMatch<ZoomKeyboardAction, ZoomKeyAxisBinding>> {
  return KEYBOARD_ACTIONS.flatMap(action =>
    bindings[action].map((binding: ZoomKeyAxisBinding) => ({ action, binding })),
  );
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
 * The representable, effective keyboard shortcuts of the bindings. Bindings whose physical key is
 * unknown and bindings in conflict are omitted rather than advertised inaccurately.
 */
export function getKeyboardGestureAriaKeyShortcuts(bindings: ZoomKeyboardBindings): string {
  const candidates = keyboardCandidates(bindings);
  const shortcuts = new Set<string>();
  candidates.forEach(candidate => {
    const matching = candidates.filter(
      other =>
        other.binding.key === candidate.binding.key &&
        sameZoomModifiers(other.binding.modifiers, candidate.binding.modifiers),
    );
    const selected = chooseZoomBinding(matching, sameBindingAxis);
    if (selected == null || selected === 'conflict' || selected.action !== candidate.action) {
      return;
    }
    const shortcut = ariaShortcut(candidate.binding);
    if (shortcut != null) {
      shortcuts.add(shortcut);
    }
  });
  return [...shortcuts].join(' ');
}

function keyboardBinding(
  event: KeyboardEvent,
  bindings: ZoomKeyboardBindings,
): ZoomBindingMatch<ZoomKeyboardAction, ZoomKeyAxisBinding> | 'conflict' | null {
  const matching = keyboardCandidates(bindings).filter(
    candidate => candidate.binding.key === event.key && matchesZoomModifiers(event, candidate.binding.modifiers),
  );
  return chooseZoomBinding(matching, sameBindingAxis);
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
  const { zoomFactor, panStep, bindings } = config;
  const selected = keyboardBinding(event, bindings);
  if (selected === 'conflict') {
    step.effects.push({ type: 'conflict', input: `keyboard ${event.key}` });
    return step;
  }
  if (selected == null) {
    return step;
  }
  step.matches.push(`keyboard.${selected.action}`);
  const pan = PAN_ACTIONS[selected.action];
  const axis = bindingAxis(selected.binding);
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
  const owner = createZoomGestureOwner(api.element);
  const onKeyDown = (event: KeyboardEvent) => {
    const config = getConfig();
    /*
     * The step leaves keys whose default is already prevented alone, so a key that another zoom
     * gesture handled never reaches the claim in `applyZoomGestureEffects`. Warn about it here.
     */
    if (owner.isClaimedByAnother(event)) {
      const selected = keyboardBinding(event, config.bindings);
      if (selected != null && selected !== 'conflict') {
        owner.warnDuplicate(`keyboard.${selected.action}`);
      }
      return;
    }
    applyZoomGestureEffects(api, event, keyboardGestureStep(event, config, api), { owner });
  };

  api.element.addEventListener('keydown', owner.resetClaim, true);
  api.element.addEventListener('keydown', onKeyDown);
  return () => {
    api.element.removeEventListener('keydown', owner.resetClaim, true);
    api.element.removeEventListener('keydown', onKeyDown);
  };
};

/**
 * Installs the keyboard gesture for as long as the calling component is mounted, and registers
 * its settings, including its shortcuts (see {@link getKeyboardGestureAriaKeyShortcuts}), so the chart
 * surface can advertise them with `aria-keyshortcuts`. The registration is removed again when the
 * gesture unmounts, so the attribute disappears with it. Inert on the Brush panorama, like the
 * gesture itself.
 *
 * The shortcuts are computed here rather than in the chart surface, so charts without zoom do not
 * bundle the keyboard binding logic.
 *
 * This is the install site consumers should use instead of calling
 * `useZoomGesture(installKeyboardGesture, config, axisIds)` directly: the bare installer attaches the
 * listeners but leaves the shortcuts undiscoverable. `config` should be memoized.
 */
export function useKeyboardGesture(config: KeyboardGestureConfig, axisIds: ZoomAxisIds): SelectionRect | null {
  const selection = useZoomGesture(installKeyboardGesture, config, axisIds);
  const settings = useMemo(
    (): ZoomKeyboardGestureSettings => ({
      ...config,
      ariaKeyShortcuts: getKeyboardGestureAriaKeyShortcuts(config.bindings),
    }),
    [config],
  );
  useZoomGestureRegistration('keyboard', settings, axisIds);
  return selection;
}
