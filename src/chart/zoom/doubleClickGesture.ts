import {
  bindingAxis,
  chooseZoomBinding,
  createZoomGestureOwner,
  isInteractiveZoomTarget,
  matchesZoomModifiers,
  sameBindingAxis,
  ZoomBindingMatch,
  ZoomGestureInstaller,
} from './ZoomGestureApi';
import { dimensionsToAxis, regionDimensions, regionOfAxis } from './dragGesture';
import type { ChartRegion } from './zoomGestureSettings';
import { applyZoomGestureEffects, emptyZoomGestureStep, ZoomGestureGeometry, ZoomGestureStep } from './zoomGestureStep';
import {
  CLICK_MOVEMENT_TOLERANCE,
  PointerGestureState,
  ZoomPointerBindings,
  ZoomPointerClickBinding,
} from './pointerGesture';

export type DoubleClickGestureConfig = {
  /** Deepest zoom-in, as a zoom factor: `25` shows a 25th of the axis. */
  maxZoom: number;
  /** Where a click or double-click is handled. */
  regions: ReadonlyArray<ChartRegion>;
  zoomFactor: number;
  bindings: ZoomPointerBindings;
  pointerState?: PointerGestureState;
};

/**
 * A native dblclick may be a MouseEvent without pointerType. Use the preceding pointerdown only
 * when both events are trusted and their target and coordinates agree. WebKit can also report a
 * touch-generated click as a mouse pointer; a matching touch press identifies it correctly.
 */
export function clickPointerType(
  event: Pick<MouseEvent, 'target' | 'clientX' | 'clientY' | 'timeStamp' | 'isTrusted'> & { pointerType?: unknown },
  state: PointerGestureState | undefined,
): string | undefined {
  const reportedType =
    typeof event.pointerType === 'string' && event.pointerType !== '' ? event.pointerType : undefined;
  if (reportedType != null && reportedType !== 'mouse') {
    return reportedType;
  }
  const pointer = state?.lastPointer;
  if (
    pointer == null ||
    !event.isTrusted ||
    !pointer.trusted ||
    pointer.pointerType === '' ||
    event.timeStamp < pointer.timeStamp ||
    event.timeStamp - pointer.timeStamp > 1000 ||
    Math.hypot(event.clientX - pointer.clientX, event.clientY - pointer.clientY) > CLICK_MOVEMENT_TOLERANCE
  ) {
    return reportedType;
  }
  if (
    pointer.target !== event.target &&
    !(
      pointer.target instanceof Node &&
      event.target instanceof Node &&
      (pointer.target.contains(event.target) || event.target.contains(pointer.target))
    )
  ) {
    return reportedType;
  }
  return reportedType == null || pointer.pointerType === 'touch' ? pointer.pointerType : reportedType;
}

/**
 * Decides what a click or native double-click does under the configured click bindings: a zoom in
 * or out around the pointer, or a reset. Clicks that end a drag, touch clicks and clicks on
 * interactive targets are left alone.
 */
export function doubleClickGestureStep(
  event: MouseEvent,
  config: DoubleClickGestureConfig,
  geometry: Pick<ZoomGestureGeometry, 'pointerRegion' | 'plotFractions' | 'brushAxis'>,
): ZoomGestureStep {
  const step = emptyZoomGestureStep();
  const { regions, zoomFactor, pointerState, bindings } = config;
  if ((event.type !== 'click' && event.type !== 'dblclick') || event.button !== 0 || pointerState?.dragged) {
    return step;
  }
  const region = geometry.pointerRegion(event.clientX, event.clientY, event.target);
  if (region === 'outside' || !regions.includes(region) || isInteractiveZoomTarget(event.target, region)) {
    return step;
  }
  const pointerType = clickPointerType(event, pointerState);
  if (pointerType === 'touch') {
    return step;
  }
  const candidates: Array<ZoomBindingMatch<'zoomIn' | 'zoomOut' | 'reset', ZoomPointerClickBinding>> = [];
  (['zoomIn', 'zoomOut', 'reset'] as const).forEach(action => {
    bindings[action].forEach(binding => {
      if (
        binding.kind === event.type &&
        (binding.pointerType == null || binding.pointerType === pointerType) &&
        matchesZoomModifiers(event, binding.modifiers)
      ) {
        candidates.push({ action, binding });
      }
    });
  });
  const selected = chooseZoomBinding(candidates, sameBindingAxis);
  if (selected === 'conflict') {
    step.effects.push({ type: 'conflict', input: `pointer ${event.type}` });
    return step;
  }
  if (selected == null) {
    return step;
  }
  const dimensions = regionDimensions(regionOfAxis(region, geometry), bindingAxis(selected.binding));
  const resetAxis = dimensionsToAxis(dimensions);
  if (resetAxis == null) {
    return step;
  }
  if (selected.action === 'reset') {
    step.matches.push('pointer.reset');
    step.effects.push({ type: 'reset', axis: resetAxis });
  } else {
    const fractions = geometry.plotFractions(event.clientX, event.clientY, event.target);
    if (fractions == null) {
      return step;
    }
    step.matches.push(`pointer.${selected.action}`);
    const factor = selected.action === 'zoomIn' ? zoomFactor : 1 / zoomFactor;
    dimensions.forEach(dimension => step.effects.push({ type: 'zoom', dimension, factor, at: fractions[dimension] }));
  }
  step.effects.push(
    region === 'brush'
      ? { type: 'refreshPointer' }
      : { type: 'refreshPointer', clientX: event.clientX, clientY: event.clientY },
  );
  return step;
}

/**
 * Configurable mouse and pen clicks, including the default double-click reset. See
 * {@link doubleClickGestureStep}.
 */
export const installDoubleClickGesture: ZoomGestureInstaller<DoubleClickGestureConfig> = (api, getConfig) => {
  const owner = createZoomGestureOwner(api.element);
  const onClick = (event: MouseEvent) => {
    applyZoomGestureEffects(api, event, doubleClickGestureStep(event, getConfig(), api), { owner });
  };

  api.element.addEventListener('click', owner.resetClaim, true);
  api.element.addEventListener('dblclick', owner.resetClaim, true);
  api.element.addEventListener('click', onClick);
  api.element.addEventListener('dblclick', onClick);
  return () => {
    api.element.removeEventListener('click', owner.resetClaim, true);
    api.element.removeEventListener('dblclick', owner.resetClaim, true);
    api.element.removeEventListener('click', onClick);
    api.element.removeEventListener('dblclick', onClick);
  };
};
