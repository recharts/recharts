import { consumePenPanTouch } from '../../state/touchEventsMiddleware';
import { ZoomDimension } from '../../state/zoomSlice';
import {
  bindingAxis,
  chooseZoomBinding,
  createZoomGestureOwner,
  isInteractiveZoomTarget,
  matchesZoomModifiers,
  sameBindingAxis,
  ZoomAxisBinding,
  ZoomBindingMatch,
  ZoomGestureInstaller,
  ZoomModifierBinding,
} from './ZoomGestureApi';
import { ZoomViewport } from '../../util/zoom/viewport';
import { DragRegion, getSelectionRect, isDragRegion, panWithDrag, regionDimensions } from './dragGesture';
import { DEFAULT_MAX_ZOOM } from '../../util/zoom/zoomActions';
import type { ChartRegion } from './zoomGestureSettings';
import { applyZoomGestureEffects, emptyZoomGestureStep, ZoomGestureGeometry, ZoomGestureStep } from './zoomGestureStep';

export type { DragRegion };

/** Maximum pointer movement in CSS pixels that can still count as a click. */
export const CLICK_MOVEMENT_TOLERANCE = 4;

/**
 * A primary-button drag from a mouse or pen. Omit `pointerType` to accept either. A pan follows the
 * pointer in the dimensions of `axis`; a selection spans the full plot in the other dimension.
 *
 * @experimental
 * @public
 */
export type ZoomPointerDragBinding = ZoomModifierBinding &
  ZoomAxisBinding & {
    kind: 'drag';
    pointerType?: 'mouse' | 'pen';
  };

/**
 * A primary-button click or native double-click from a mouse or pen. Omit `pointerType` to accept
 * either, including events for which the browser does not report the pointer type. It zooms or
 * resets the dimensions of `axis`.
 *
 * @experimental
 * @public
 */
export type ZoomPointerClickBinding = ZoomModifierBinding &
  ZoomAxisBinding & {
    kind: 'click' | 'dblclick';
    pointerType?: 'mouse' | 'pen';
  };

/**
 * Mouse and pen inputs for zoom actions. Every action lists its bindings; an empty list disables
 * it. To change one action and keep the others, spread {@link defaultZoomPointerBindings}. Click actions are ignored if the pointer
 * moves more than 4 CSS pixels from its press position. An unbound press does not prevent another
 * pointer from starting a drag, which remains owned by that pointer until it ends.
 *
 * @experimental
 * @public
 */
export type ZoomPointerBindings = {
  pan: ReadonlyArray<ZoomPointerDragBinding>;
  select: ReadonlyArray<ZoomPointerDragBinding>;
  zoomIn: ReadonlyArray<ZoomPointerClickBinding>;
  zoomOut: ReadonlyArray<ZoomPointerClickBinding>;
  reset: ReadonlyArray<ZoomPointerClickBinding>;
};

/**
 * Default mouse and pen bindings for {@link ZoomAndPan}.
 *
 * @experimental
 * @public
 */
export const defaultZoomPointerBindings = {
  pan: [{ kind: 'drag' }],
  select: [{ kind: 'drag', modifiers: ['Shift'] }],
  zoomIn: [],
  zoomOut: [],
  reset: [{ kind: 'dblclick' }],
} as const satisfies ZoomPointerBindings;

export type PointerGestureState = {
  lastPointer: {
    pointerType: string;
    target: EventTarget | null;
    clientX: number;
    clientY: number;
    /**
     * When the press was released, or when it started while it is still down. A click or dblclick
     * follows the release, however long the button was held.
     */
    timeStamp: number;
    trusted: boolean;
  } | null;
  dragged: boolean;
};

export type PointerGestureConfig = {
  /** Deepest zoom-in, as a zoom factor: `25` shows a 25th of the axis. */
  maxZoom: number;
  /**
   * Where a drag may start. A drag on the plot changes every dimension of its binding's `axis`; a
   * drag on an axis band changes only that axis. No drag starts on a Brush: it moves its own window.
   */
  regions: ReadonlyArray<ChartRegion>;
  /** For `select`: report the selected window here instead of zooming into it. */
  onSelect?: (selection: ZoomViewport) => void;
  /** Shared with the click gesture so a drag does not also trigger a click action. */
  pointerState?: PointerGestureState;
  bindings: ZoomPointerBindings;
};

type DragInput = Pick<PointerEvent, 'clientX' | 'clientY' | 'target' | 'pointerType'> &
  Parameters<typeof matchesZoomModifiers>[0];

function dragAction(
  event: DragInput,
  config: PointerGestureConfig,
): ZoomBindingMatch<'pan' | 'select', ZoomPointerDragBinding> | 'conflict' | null {
  const { bindings } = config;
  const candidates: Array<ZoomBindingMatch<'pan' | 'select', ZoomPointerDragBinding>> = [];
  (['pan', 'select'] as const).forEach(action => {
    bindings[action].forEach(binding => {
      if (
        (binding.pointerType == null || binding.pointerType === event.pointerType) &&
        matchesZoomModifiers(event, binding.modifiers)
      ) {
        candidates.push({ action, binding });
      }
    });
  });
  return chooseZoomBinding(candidates, sameBindingAxis);
}

type DragStart = {
  action: 'pan' | 'select';
  dimensions: ReadonlyArray<ZoomDimension>;
  startPixels: { x: number; y: number };
};

function getDragStart(
  event: DragInput,
  config: PointerGestureConfig,
  geometry: PointerGeometry,
): DragStart | 'conflict' | null {
  if (event.pointerType === 'touch' || isInteractiveZoomTarget(event.target)) {
    return null;
  }
  const region = geometry.pointerRegion(event.clientX, event.clientY, event.target);
  if (!isDragRegion(region) || !config.regions.includes(region)) {
    return null;
  }
  const selected = dragAction(event, config);
  if (selected == null || selected === 'conflict') {
    return selected;
  }
  const dimensions = regionDimensions(region, bindingAxis(selected.binding));
  if (dimensions.length === 0) {
    return null;
  }
  const startPixels = geometry.plotPixels(event.clientX, event.clientY);
  return startPixels == null ? null : { action: selected.action, dimensions, startPixels };
}

type Drag = DragStart & {
  pointerId: number;
  /** Whether a pen pans, so its touch and mouse events must not move the tooltip or the page. */
  penPan: boolean;
  lastX: number;
  lastY: number;
};

type PointerPress = {
  pointerId: number;
  pointer: NonNullable<PointerGestureState['lastPointer']>;
  dragged: boolean;
};

type PointerGeometry = Pick<
  ZoomGestureGeometry,
  'getOffset' | 'chartPixels' | 'plotFractions' | 'plotPixels' | 'pointerRegion'
>;

type PointerGestureStep = ZoomGestureStep & {
  /** The pointer whose release ended a drag beyond the click tolerance. */
  suppressClickFor?: number;
};

/** Only WebKit reports `touchType`, which is also where a pen sends touch events that need claiming. */
function isStylusTouch(touch: Touch): boolean {
  return 'touchType' in touch && touch.touchType === 'stylus';
}

function isTouchEvent(event: Event): event is TouchEvent {
  return 'touches' in event;
}

function isPointerEvent(event: Event): event is PointerEvent {
  return 'pointerId' in event;
}

/**
 * The pointer gesture's decisions, with its state between events: the pointers pressed on the chart,
 * and the drag one of them is running. Unbound presses are tracked independently; an active drag is
 * exclusive.
 */
export type PointerGestureMachine = {
  /**
   * Decides what a pointer event, or the window losing focus (`blur`), does to a mouse or pen drag,
   * and updates the pointer state shared with the click gesture. Touch is left to the touch gesture.
   */
  step: (event: Event, config: PointerGestureConfig, geometry: PointerGeometry) => PointerGestureStep;
  /** Drop a rejected drag while tracking the press for the click gesture. */
  rejectDrag: () => void;
  /** Ends every press, as when the gesture is uninstalled, and forgets the shared pointer state. */
  end: (config: PointerGestureConfig) => ZoomGestureStep;
  /** Whether a press is tracked, so pointer events off the chart matter. */
  isPressed: () => boolean;
  /** The drag in progress, or `null`. */
  activeDrag: () => Pick<Drag, 'action' | 'penPan'> | null;
};

export function createPointerGestureMachine(): PointerGestureMachine {
  let drag: Drag | null = null;
  const presses = new Map<number, PointerPress>();
  let lastPointerId: number | null = null;
  let step: PointerGestureStep = emptyZoomGestureStep();
  let config: PointerGestureConfig = {
    maxZoom: DEFAULT_MAX_ZOOM,
    regions: [],
    bindings: defaultZoomPointerBindings,
  };

  const endPress = (pointerId: number): void => {
    if (!presses.has(pointerId)) {
      return;
    }
    if (drag?.pointerId === pointerId) {
      if (drag.action === 'select') {
        step.effects.push({ type: 'selection', rect: null });
      }
      drag = null;
    }
    presses.delete(pointerId);
  };

  const updatePointerState = (press: PointerPress): void => {
    const { pointerState } = config;
    if (pointerState != null) {
      pointerState.lastPointer = press.pointer;
      pointerState.dragged = press.dragged;
      lastPointerId = press.pointerId;
    }
  };

  const recordMovement = (event: PointerEvent): void => {
    const press = presses.get(event.pointerId);
    if (
      press != null &&
      !press.dragged &&
      Math.hypot(event.clientX - press.pointer.clientX, event.clientY - press.pointer.clientY) >
        CLICK_MOVEMENT_TOLERANCE
    ) {
      press.dragged = true;
      const { pointerState } = config;
      if (pointerState != null && lastPointerId === press.pointerId) {
        pointerState.dragged = true;
      }
    }
  };

  const onPointerDown = (event: PointerEvent, geometry: PointerGeometry): void => {
    // The pointer that started a drag stays in charge until it ends.
    if (drag != null || event.button !== 0) {
      return;
    }
    endPress(event.pointerId);
    const { pointerState } = config;
    const press: PointerPress = {
      pointerId: event.pointerId,
      pointer: {
        pointerType: event.pointerType,
        target: event.target,
        clientX: event.clientX,
        clientY: event.clientY,
        timeStamp: event.timeStamp,
        trusted: event.isTrusted,
      },
      dragged: false,
    };
    if (pointerState != null) {
      updatePointerState(press);
      presses.set(press.pointerId, press);
    }
    const start = getDragStart(event, config, geometry);
    if (start === 'conflict') {
      step.effects.push({ type: 'conflict', input: 'pointer drag' });
      return;
    }
    if (start == null) {
      return;
    }
    const { action, dimensions, startPixels } = start;
    const penPan = action === 'pan' && event.pointerType === 'pen';
    presses.set(press.pointerId, press);
    drag = { ...start, pointerId: event.pointerId, penPan, lastX: event.clientX, lastY: event.clientY };
    step.matches.push(`pointer.${action}`);
    if (action === 'select') {
      step.effects.push({ type: 'selection', rect: getSelectionRect(geometry, dimensions, startPixels, startPixels) });
    }
  };

  const onPointerMove = (event: PointerEvent, geometry: PointerGeometry): void => {
    const press = presses.get(event.pointerId);
    if (press == null) {
      return;
    }
    /*
     * No button is pressed any more, but no pointerup came: the browser lost the release, as some do
     * when it happens off the chart. End the drag like a canceled one, committing nothing, because
     * where it ended is unknown; otherwise it would keep panning and keep text unselectable.
     */
    if (event.buttons === 0) {
      endPress(event.pointerId);
      return;
    }
    const wasDragged = press.dragged;
    recordMovement(event);
    if (drag == null || drag.pointerId !== event.pointerId) {
      return;
    }
    step.matches.push(`pointer.${drag.action}`);
    if (drag.action === 'pan') {
      step.effects.push(...panWithDrag(geometry, drag.dimensions, { clientX: drag.lastX, clientY: drag.lastY }, event));
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      if (!drag.penPan || !press.dragged) {
        // A pan only moves the view: keep the active tooltip on its data point, not under the pointer.
        step.effects.push({ type: 'refreshPointer' });
      } else if (!wasDragged) {
        // Hide the tooltip once the pen drags, and not on its press: a tap leaves the tooltip alone.
        step.effects.push({ type: 'clearPointerTooltip' });
      }
      return;
    }
    const pixels = geometry.plotPixels(event.clientX, event.clientY);
    if (pixels != null) {
      step.effects.push({
        type: 'selection',
        rect: getSelectionRect(geometry, drag.dimensions, drag.startPixels, pixels),
      });
    }
  };

  const onPointerUp = (event: PointerEvent, geometry: PointerGeometry): void => {
    const press = presses.get(event.pointerId);
    if (press == null) {
      return;
    }
    recordMovement(event);
    press.pointer = { ...press.pointer, timeStamp: event.timeStamp };
    updatePointerState(press);
    const ending = drag?.pointerId === event.pointerId ? drag : null;
    if (ending != null) {
      step.matches.push(`pointer.${ending.action}`);
      if (press.dragged) {
        step.suppressClickFor = event.pointerId;
      }
    }
    const isSelect = ending?.action === 'select';
    if (ending != null && isSelect) {
      const from = geometry.plotFractions(press.pointer.clientX, press.pointer.clientY);
      const to = geometry.plotFractions(event.clientX, event.clientY);
      if (from != null && to != null) {
        step.effects.push({ type: 'commitSelection', dimensions: ending.dimensions, from, to });
      }
    }
    endPress(event.pointerId);
    if (isSelect) {
      step.effects.push({ type: 'refreshPointer', clientX: event.clientX, clientY: event.clientY });
    }
  };

  return {
    step: (event, nextConfig, geometry) => {
      step = emptyZoomGestureStep();
      config = nextConfig;
      if (event.type === 'blur') {
        // Presses whose release the window will never see end; a drag keeps going until its pointer ends.
        for (const pointerId of presses.keys()) {
          if (drag?.pointerId !== pointerId) {
            endPress(pointerId);
          }
        }
        return step;
      }
      if (!isPointerEvent(event)) {
        return step;
      }
      switch (event.type) {
        case 'pointerdown':
          onPointerDown(event, geometry);
          break;
        case 'pointermove':
          onPointerMove(event, geometry);
          break;
        case 'pointerup':
          onPointerUp(event, geometry);
          break;
        case 'pointercancel':
          // A canceled drag (the browser took over the gesture, the window lost focus, ...) commits nothing.
          if (drag?.pointerId === event.pointerId) {
            step.matches.push(`pointer.${drag.action}`);
          }
          endPress(event.pointerId);
          break;
        default:
      }
      return step;
    },
    rejectDrag: () => {
      drag = null;
    },
    end: nextConfig => {
      step = emptyZoomGestureStep();
      config = nextConfig;
      for (const pointerId of presses.keys()) {
        endPress(pointerId);
      }
      const { pointerState } = config;
      if (pointerState != null) {
        pointerState.lastPointer = null;
        pointerState.dragged = false;
      }
      return step;
    },
    isPressed: () => presses.size > 0,
    activeDrag: () => drag,
  };
}

/**
 * Mouse and pen drag on the plot or an axis band: pan the view, or select a region to zoom into.
 * {@link createPointerGestureMachine} decides what each event does. Move and up are tracked on `window` while
 * a press or drag is active, so they keep working when the pointer leaves the chart.
 */
export const installPointerGesture: ZoomGestureInstaller<PointerGestureConfig> = (api, getConfig) => {
  const machine = createPointerGestureMachine();
  let tracking: AbortController | null = null;
  let dragTracking: { drag: object; controller: AbortController } | null = null;
  let clearClickSuppression: (() => void) | undefined;
  const owner = createZoomGestureOwner(api.element);

  /*
   * The browser can send a click after a drag. Catch it on the wrapper in capture, before it
   * reaches the item or React's delegated onClick handlers. onSelect can uninstall the gesture
   * before that click arrives, so keep these listeners until the click, a new press or the next task.
   */
  const suppressClick = (pointerId: number): void => {
    clearClickSuppression?.();
    const onClick = (event: MouseEvent) => {
      // Keyboard activation has no click count. Some browsers send a plain MouseEvent.
      if (event.detail === 0 || (isPointerEvent(event) && event.pointerId !== pointerId)) {
        return;
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      clearClickSuppression?.();
    };
    const timer = setTimeout(() => clearClickSuppression?.(), 0);
    clearClickSuppression = function clear() {
      clearTimeout(timer);
      api.element.removeEventListener('click', onClick, true);
      api.element.removeEventListener('pointerdown', clear, true);
      clearClickSuppression = undefined;
    };
    api.element.addEventListener('click', onClick, true);
    api.element.addEventListener('pointerdown', clearClickSuppression, true);
  };

  /*
   * Dragging across the chart would otherwise select the text it passes over, such as the axis tick
   * labels. The browser starts that selection as a default action of the press that started the drag,
   * so cancel it for as long as the drag lasts.
   */
  const onSelectStart = (event: Event) => {
    event.preventDefault();
  };

  /*
   * The browser follows each pointermove with a mousemove, which the chart turns into a tooltip move.
   * During a pan, mark it as handled so the chart leaves the tooltip alone.
   */
  const onPanMouseMove = (event: MouseEvent) => {
    event.preventDefault();
  };

  /*
   * A pen that leaves the chart and returns while it pans would show the tooltip again. React derives
   * mouseenter from the mouseover of the chart, or from the mouseout of the element the pen came from.
   */
  const onPenMouseBoundary = (event: MouseEvent) => {
    const entered = event.type === 'mouseover' ? event.target : event.relatedTarget;
    if (entered instanceof Node && api.element.contains(entered)) {
      event.preventDefault();
    }
  };

  const onEvent = (event: Event) => {
    const config = getConfig();
    const step = machine.step(event, config, api);
    const rejected = step.matches.length > 0 && owner.isClaimedByAnother(event);
    if (!rejected && step.suppressClickFor != null) {
      suppressClick(step.suppressClickFor);
    }
    applyZoomGestureEffects(api, event, step, { owner, onSelect: config.onSelect });
    if (rejected) {
      machine.rejectDrag();
    }
    // eslint-disable-next-line @typescript-eslint/no-use-before-define
    syncListeners();
  };

  /** Listens on `window` while a press is tracked, and for the drag-only events while a drag runs. */
  const syncListeners = () => {
    const drag = machine.activeDrag();
    if (dragTracking != null && dragTracking.drag !== drag) {
      dragTracking.controller.abort();
      dragTracking = null;
    }
    if (!machine.isPressed() && tracking != null) {
      tracking.abort();
      tracking = null;
    } else if (machine.isPressed() && tracking == null) {
      tracking = new AbortController();
      const { signal } = tracking;
      for (const type of ['pointermove', 'pointerup', 'pointercancel', 'blur']) {
        window.addEventListener(type, owner.resetClaim, { capture: true, signal });
        window.addEventListener(type, onEvent, { signal });
      }
    }
    if (drag != null && dragTracking == null) {
      dragTracking = { drag, controller: new AbortController() };
      const { signal } = dragTracking.controller;
      window.addEventListener('selectstart', onSelectStart, { signal });
      if (drag.action === 'pan') {
        api.element.addEventListener('mousemove', onPanMouseMove, { signal });
      }
      if (drag.penPan) {
        window.addEventListener('mouseover', onPenMouseBoundary, { capture: true, signal });
        window.addEventListener('mouseout', onPenMouseBoundary, { capture: true, signal });
      }
    }
  };

  const stylusTouchOptions = { capture: true, passive: false };
  let stylusTargets = new AbortController();

  /*
   * Panning re-renders the axis ticks, and the moves of a touch that started on a removed tick label no
   * longer pass through the chart element. Listen on the target too. The touch gesture does the same,
   * but only as the touchstart bubbles, so this listener runs first.
   */
  const trackStylusTarget = (event: TouchEvent): void => {
    if (event.touches.length === 1) {
      stylusTargets.abort();
      stylusTargets = new AbortController();
    }
    if (event.target !== api.element) {
      const { signal } = stylusTargets;
      // eslint-disable-next-line @typescript-eslint/no-use-before-define
      event.target?.addEventListener('touchmove', onStylusTouch, { ...stylusTouchOptions, signal });
    }
  };

  /*
   * iPadOS reports an Apple Pencil stroke through both Pointer Events and Touch Events. While the pen
   * pans, claim its touch moves, so that neither the page, the touch gesture nor the tooltip follows
   * them. The press of a lone pen is not claimed: it can still become a tap or a double-tap.
   */
  const onStylusTouch = (event: Event): void => {
    if (!isTouchEvent(event) || !Array.from(event.touches).some(isStylusTouch)) {
      return;
    }
    const isStart = event.type === 'touchstart';
    if (isStart) {
      trackStylusTarget(event);
    }
    if (isStart && event.touches.length === 1) {
      return;
    }
    const drag = machine.activeDrag();
    if (drag?.penPan) {
      consumePenPanTouch(event);
      return;
    }
    // A pen next to a resting finger would start a pinch, and touchstart can arrive before pointerdown.
    const stylus = isStart && drag == null ? Array.from(event.changedTouches).find(isStylusTouch) : undefined;
    if (stylus == null) {
      return;
    }
    const start = getDragStart(
      {
        clientX: stylus.clientX,
        clientY: stylus.clientY,
        pointerType: 'pen',
        target: event.target,
        ctrlKey: event.ctrlKey,
        altKey: event.altKey,
        metaKey: event.metaKey,
        shiftKey: event.shiftKey,
      },
      getConfig(),
      api,
    );
    if (start != null && start !== 'conflict' && start.action === 'pan') {
      consumePenPanTouch(event);
    }
  };

  // Claim the stylus touch before the touch gesture and React's tooltip handler receive it.
  api.element.addEventListener('touchstart', onStylusTouch, stylusTouchOptions);
  api.element.addEventListener('touchmove', onStylusTouch, stylusTouchOptions);
  api.element.addEventListener('pointerdown', owner.resetClaim, true);
  api.element.addEventListener('pointerdown', onEvent);
  return () => {
    api.element.removeEventListener('touchstart', onStylusTouch, stylusTouchOptions);
    api.element.removeEventListener('touchmove', onStylusTouch, stylusTouchOptions);
    stylusTargets.abort();
    api.element.removeEventListener('pointerdown', owner.resetClaim, true);
    api.element.removeEventListener('pointerdown', onEvent);
    // Only clears a selection in progress; the event is not read.
    applyZoomGestureEffects(api, new Event('pointercancel'), machine.end(getConfig()), { owner });
    syncListeners();
  };
};
