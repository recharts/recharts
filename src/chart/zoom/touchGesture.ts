import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import {
  chooseZoomBinding,
  createZoomConflictWarner,
  isInteractiveZoomTarget,
  matchesZoomModifiers,
  ZoomGestureInstaller,
  ZoomModifierBinding,
} from './ZoomGestureApi';
import { ZoomViewport } from '../../util/zoom/viewport';
import { DEFAULT_ZOOM_FACTOR } from '../../util/zoom/zoomActions';
import { DragRegion, getSelectionRect, isDragRegion, panWithDrag, regionDimensions } from './dragGesture';
import { applyZoomGestureEffects, emptyZoomGestureStep, ZoomGestureGeometry, ZoomGestureStep } from './zoomGestureStep';

const DOUBLE_TAP_MS = 300;
/** Maximum distance (px) between the two tap positions in a double-tap. */
const DOUBLE_TAP_MAX_DISTANCE = 32;
/** Movement (px) after the second tap before it becomes a double-tap-drag rather than a double-tap. */
const DOUBLE_TAP_MOVE_TOLERANCE = 8;
/** Zoom factor change per pixel of vertical drag in the double-tap-drag zoom. */
const DRAG_ZOOM_SENSITIVITY = 0.01;
/** Movement (px) before a one-finger plot touch becomes a pan instead of a tap/tooltip update. */
const SINGLE_TOUCH_PAN_TOLERANCE = 4;

/**
 * Actions for the scale and translation of a two-finger touch. An omitted part does nothing.
 *
 * @experimental
 * @public
 */
export type ZoomTouchTwoFingerBinding = ZoomModifierBinding & {
  scale?: 'zoom' | 'none';
  translate?: 'pan' | 'none';
};

/**
 * A one-finger drag that pans. Omit `region` to allow it on the plot and axis bands.
 *
 * @experimental
 * @public
 */
export type ZoomTouchOneFingerBinding = ZoomModifierBinding & {
  action: 'pan';
  region?: 'plot' | 'axis';
};

/**
 * A double-tap action on the plot.
 *
 * @experimental
 * @public
 */
export type ZoomTouchDoubleTapBinding = ZoomModifierBinding & {
  action: 'reset' | 'zoomIn' | 'zoomOut';
};

/**
 * An action for dragging after a double-tap on the plot.
 *
 * @experimental
 * @public
 */
export type ZoomTouchDoubleTapDragBinding = ZoomModifierBinding & {
  action: 'zoom' | 'pan' | 'select';
};

/**
 * Touch inputs and their actions. A supplied list replaces that input's defaults; an empty list
 * disables it. Omitted inputs retain their defaults. Touch events do not reliably expose AltGraph
 * separately from Control and Alt, so other modifiers are more portable for touch bindings.
 *
 * @experimental
 * @public
 */
export type ZoomTouchBindings = {
  twoFingers?: ReadonlyArray<ZoomTouchTwoFingerBinding>;
  oneFingerDrag?: ReadonlyArray<ZoomTouchOneFingerBinding>;
  doubleTap?: ReadonlyArray<ZoomTouchDoubleTapBinding>;
  doubleTapDrag?: ReadonlyArray<ZoomTouchDoubleTapDragBinding>;
};

/**
 * Default touch bindings for {@link ZoomAndPan}.
 *
 * @experimental
 * @public
 */
export const defaultZoomTouchBindings = {
  twoFingers: [{ scale: 'zoom', translate: 'pan' }],
  oneFingerDrag: [{ action: 'pan', region: 'axis' }],
  doubleTap: [{ action: 'reset' }],
  doubleTapDrag: [{ action: 'zoom' }],
} as const satisfies ZoomTouchBindings;

export type TouchGestureConfig = {
  /** Which dimensions the touch gestures may change. */
  axis: ZoomAxis;
  /**
   * Where a touch gesture may start. On the plot, gestures change every dimension of `axis`; on an
   * axis band, a one-finger drag pans that axis and a pinch zooms only that axis.
   */
  regions: ReadonlyArray<DragRegion>;
  /** For a `doubleTapDrag` selection: report the selected window here instead of zooming into it. */
  onSelect?: (selection: ZoomViewport) => void;
  /** Finger spread (px) before a pinch starts zooming, so small two-finger moves stay a pure pan. */
  pinchThreshold: number;
  /** Per-input overrides of the default touch bindings. */
  bindings?: ZoomTouchBindings;
  /** Zoom factor for a double-tap mapped to zoom in or out. */
  zoomFactor?: number;
};

type Pt = { clientX: number; clientY: number };

function distance(a: Pt, b: Pt): number {
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
}

function midpoint(a: Pt, b: Pt): Pt {
  return { clientX: (a.clientX + b.clientX) / 2, clientY: (a.clientY + b.clientY) / 2 };
}

/** Whether an event carries touches. A guard rather than `instanceof`, which some environments lack. */
function isTouchEvent(event: Event): event is TouchEvent {
  return 'touches' in event;
}

function touchBinding<Binding extends ZoomModifierBinding>(
  event: TouchEvent,
  bindings: ReadonlyArray<Binding>,
  sameAction: (first: Binding, second: Binding) => boolean,
  input: string,
  warnConflict: (input: string) => void,
): Binding | null {
  const candidates = bindings
    .filter(binding => matchesZoomModifiers(event, binding.modifiers))
    .map(binding => ({ action: input, binding, explicit: true }));
  const selected = chooseZoomBinding(candidates, sameAction);
  if (selected === 'conflict') {
    warnConflict(input);
    return null;
  }
  return selected?.binding ?? null;
}

function twoFingerBinding(
  event: TouchEvent,
  bindings: ReadonlyArray<ZoomTouchTwoFingerBinding>,
  warnConflict: (input: string) => void,
): ZoomTouchTwoFingerBinding | null {
  let matched = false;
  let scale: ZoomTouchTwoFingerBinding['scale'], translate: ZoomTouchTwoFingerBinding['translate'];
  for (const binding of bindings) {
    if (!matchesZoomModifiers(event, binding.modifiers)) {
      continue;
    }
    matched = true;
    if (
      (scale != null && binding.scale != null && scale !== binding.scale) ||
      (translate != null && binding.translate != null && translate !== binding.translate)
    ) {
      warnConflict('two-finger touch');
      return null;
    }
    scale = binding.scale ?? scale;
    translate = binding.translate ?? translate;
  }
  return matched ? { scale, translate } : null;
}

type TouchGeometry = Pick<ZoomGestureGeometry, 'getOffset' | 'plotFractions' | 'plotPixels' | 'pointerRegion'>;

/**
 * The touch gesture's decisions, with its state between events. `step` decides what a touch event
 * does; `end` forgets any touch in progress, as when the gesture is uninstalled.
 */
export type TouchGestureMachine = {
  step: (event: Event, config: TouchGestureConfig, geometry: TouchGeometry) => ZoomGestureStep;
  end: () => ZoomGestureStep;
};

/**
 * Creates the touch gesture's decisions. They use `event.touches` as the single source of truth, so
 * a missed touchend can never leave a phantom finger stuck:
 * - two fingers: pinch to zoom and drag to pan; over an axis band only that axis changes,
 * - one finger on an axis band: pan that axis,
 * - one finger on the plot: left to the tooltip and the page unless a pan binding is supplied,
 * - double-tap on the plot: reset, and double-tap then drag: zoom or select.
 *
 * A touch is only claimed (its default prevented) once it starts a gesture the config enables, so
 * the page keeps scrolling everywhere else. Double-taps are timed by `event.timeStamp`.
 */
export function createTouchGestureMachine(): TouchGestureMachine {
  let mode: 'none' | 'axisPan' | 'plotTap' | 'plotPan' | 'pinch' | 'doubleTapPending' | 'doubleTapDrag' = 'none';
  // one-finger axis / plot pan
  let panDimensions: ReadonlyArray<ZoomDimension> = [];
  let lastPan: Pt | null = null;
  let tapStart: Pt | null = null;
  let plotPanEngaged = false;
  // double-tap / double-tap-drag
  let tapCandidate: { endedAt: number; position: Pt } | null = null;
  let doubleTapStart: Pt | null = null;
  let anchor: { x: number; y: number } | null = null;
  let anchorPixels: { x: number; y: number } | null = null;
  let lastDragClient: Pt | null = null;
  let lastDragY = 0;
  let doubleTapAction: ZoomTouchDoubleTapBinding['action'] | null = null;
  let doubleTapDragAction: ZoomTouchDoubleTapDragBinding['action'] | null = null;
  // pinch
  let pinchDimensions: ReadonlyArray<ZoomDimension> = [];
  let initialDistance = 0;
  let zoomDistance = 0;
  let zooming = false;
  let lastMid: Pt | null = null;
  let pinchScale: 'zoom' | 'none' = 'none';
  let pinchTranslate: 'pan' | 'none' = 'none';
  // What the current step works with.
  let step = emptyZoomGestureStep();
  let config: TouchGestureConfig = { axis: 'xy', regions: [], pinchThreshold: 0 };

  const warnConflict = (input: string): void => {
    step.effects.push({ type: 'conflict', input });
  };

  const claim = (): void => {
    step.effects.push({ type: 'preventDefault' });
  };

  const clearState = (): void => {
    mode = 'none';
    panDimensions = [];
    lastPan = null;
    tapStart = null;
    plotPanEngaged = false;
    doubleTapStart = null;
    anchor = null;
    anchorPixels = null;
    lastDragClient = null;
    doubleTapAction = null;
    doubleTapDragAction = null;
    pinchDimensions = [];
    lastMid = null;
    zooming = false;
    initialDistance = 0;
    zoomDistance = 0;
    pinchScale = 'none';
    pinchTranslate = 'none';
    step.effects.push({ type: 'selection', rect: null });
  };

  const regionAt = (g: TouchGeometry, at: Pt, target: EventTarget | null): DragRegion | null => {
    const region = g.pointerRegion(at.clientX, at.clientY, target);
    return isDragRegion(region) && config.regions.includes(region) ? region : null;
  };

  /** The dimensions a double-tap-drag, which always starts on the plot, may change. */
  const plotDimensions = (): ReadonlyArray<ZoomDimension> => regionDimensions('plot', config.axis);

  /** Reports the gesture a touch is currently running, if any. */
  const matchActiveGesture = (): void => {
    if (mode === 'pinch') {
      if (pinchScale === 'zoom') {
        step.matches.push('touch.twoFingers.zoom');
      }
      if (pinchTranslate === 'pan') {
        step.matches.push('touch.twoFingers.pan');
      }
    } else if (mode === 'axisPan' || (mode === 'plotPan' && plotPanEngaged)) {
      step.matches.push('touch.oneFingerDrag.pan');
    } else if (mode === 'doubleTapDrag' && doubleTapDragAction != null) {
      step.matches.push(`touch.doubleTapDrag.${doubleTapDragAction}`);
    }
  };

  const startPinch = (g: TouchGeometry, event: TouchEvent, a: Pt, b: Pt): void => {
    const binding = twoFingerBinding(
      event,
      config.bindings?.twoFingers ?? defaultZoomTouchBindings.twoFingers,
      warnConflict,
    );
    if (binding == null || ((binding.scale ?? 'none') === 'none' && (binding.translate ?? 'none') === 'none')) {
      return;
    }
    const m = midpoint(a, b);
    const region = regionAt(g, m, event.target);
    const dimensions = region == null ? [] : regionDimensions(region, config.axis);
    if (dimensions.length === 0) {
      return;
    }
    // Suppress the browser's native pinch-zoom only after the touch has been accepted.
    claim();
    mode = 'pinch';
    pinchDimensions = dimensions;
    initialDistance = distance(a, b);
    zoomDistance = initialDistance;
    zooming = false;
    lastMid = m;
    pinchScale = binding.scale ?? 'none';
    pinchTranslate = binding.translate ?? 'none';
    matchActiveGesture();
  };

  /** Restarts the pinch from the current pair, so a change of fingers neither zooms nor pans by itself. */
  const rebaselinePinch = (a: Pt, b: Pt): void => {
    const d = distance(a, b);
    if (!zooming) {
      initialDistance = d;
    }
    zoomDistance = d;
    lastMid = midpoint(a, b);
  };

  const onTouchStart = (g: TouchGeometry, event: TouchEvent): void => {
    if (isInteractiveZoomTarget(event.target)) {
      tapCandidate = null;
      clearState();
      return;
    }
    const { touches } = event;
    const a = touches[0];
    const b = touches[1];

    if (a != null && b != null) {
      tapCandidate = null;
      clearState();
      startPinch(g, event, a, b);
      return;
    }

    const candidate = tapCandidate;
    tapCandidate = null;
    clearState();
    if (a == null) {
      return;
    }
    const position = { clientX: a.clientX, clientY: a.clientY };
    const region = regionAt(g, position, event.target);
    if (region == null) {
      return;
    }
    const oneFingerBindings: ReadonlyArray<ZoomTouchOneFingerBinding> =
      config.bindings?.oneFingerDrag ?? defaultZoomTouchBindings.oneFingerDrag;
    const oneFinger = touchBinding(
      event,
      oneFingerBindings.filter(
        binding => binding.region == null || (binding.region === 'plot' ? region === 'plot' : region !== 'plot'),
      ),
      () => true,
      'one-finger drag',
      warnConflict,
    );
    if (region !== 'plot') {
      if (oneFinger == null) {
        return;
      }
      panDimensions = regionDimensions(region, config.axis);
      if (panDimensions.length > 0) {
        mode = 'axisPan';
        lastPan = position;
        step.matches.push('touch.oneFingerDrag.pan');
        claim();
      }
      return;
    }

    // On the plot a single finger stays with the tooltip/cursor, or pans when requested. In both
    // modes a plain tap is left alone so it can update the tooltip/cursor at that position.
    tapStart = position;
    const tap = touchBinding(
      event,
      config.bindings?.doubleTap ?? defaultZoomTouchBindings.doubleTap,
      (first, second) => first.action === second.action,
      'double-tap',
      warnConflict,
    );
    const tapDrag = touchBinding(
      event,
      config.bindings?.doubleTapDrag ?? defaultZoomTouchBindings.doubleTapDrag,
      (first, second) => first.action === second.action,
      'double-tap drag',
      warnConflict,
    );
    const isDoubleTap =
      (tap != null || tapDrag != null) &&
      candidate != null &&
      event.timeStamp - candidate.endedAt <= DOUBLE_TAP_MS &&
      distance(candidate.position, position) <= DOUBLE_TAP_MAX_DISTANCE;
    if (isDoubleTap) {
      mode = 'doubleTapPending';
      anchor = g.plotFractions(a.clientX, a.clientY);
      anchorPixels = g.plotPixels(a.clientX, a.clientY);
      doubleTapStart = position;
      lastDragClient = position;
      lastDragY = a.clientY;
      doubleTapAction = tap?.action ?? null;
      doubleTapDragAction = tapDrag?.action ?? null;
      claim();
      return;
    }
    if (oneFinger != null) {
      panDimensions = regionDimensions('plot', config.axis);
      mode = 'plotPan';
      lastPan = position;
      plotPanEngaged = false;
    } else {
      mode = 'plotTap';
    }
  };

  const movePinch = (g: TouchGeometry, a: Pt, b: Pt): void => {
    claim();
    matchActiveGesture();
    const d = distance(a, b);
    const m = midpoint(a, b);
    const { pinchThreshold } = config;
    if (pinchScale === 'zoom' && !zooming && Math.abs(d - initialDistance) > pinchThreshold) {
      zooming = true;
      // Start zooming from the edge of the dead zone so there is no jump when it engages.
      zoomDistance = initialDistance + Math.sign(d - initialDistance) * pinchThreshold;
    }
    if (zooming && zoomDistance > 0 && d > 0) {
      const fractions = g.plotFractions(m.clientX, m.clientY);
      if (fractions != null) {
        const factor = d / zoomDistance;
        pinchDimensions.forEach(dimension =>
          step.effects.push({ type: 'zoom', dimension, factor, at: fractions[dimension] }),
        );
      }
      zoomDistance = d;
    }
    if (pinchTranslate === 'pan' && lastMid != null) {
      step.effects.push(...panWithDrag(g, pinchDimensions, lastMid, m));
    }
    if (zooming || (pinchTranslate === 'pan' && lastMid != null)) {
      // Keep an active tooltip on its data point rather than moving it to the fingers.
      step.effects.push({ type: 'refreshPointer' });
    }
    lastMid = m;
  };

  const moveDoubleTap = (g: TouchGeometry, t: Pt): void => {
    if (
      mode === 'doubleTapPending' &&
      doubleTapStart != null &&
      distance(doubleTapStart, t) < DOUBLE_TAP_MOVE_TOLERANCE
    ) {
      return;
    }
    const action = doubleTapDragAction;
    if (action == null) {
      // Abandon the gesture, so the move neither zooms nor counts as a double-tap when the finger lifts.
      mode = 'none';
      return;
    }
    mode = 'doubleTapDrag';
    step.matches.push(`touch.doubleTapDrag.${action}`);
    claim();
    const previous = lastDragClient;
    lastDragClient = { clientX: t.clientX, clientY: t.clientY };
    if (action === 'select') {
      const pixels = g.plotPixels(t.clientX, t.clientY);
      step.effects.push({
        type: 'selection',
        rect:
          pixels == null || anchorPixels == null ? null : getSelectionRect(g, plotDimensions(), anchorPixels, pixels),
      });
      return;
    }
    if (action === 'pan') {
      if (previous != null) {
        step.effects.push(...panWithDrag(g, plotDimensions(), previous, t), { type: 'refreshPointer' });
      }
      return;
    }
    const dy = t.clientY - lastDragY;
    lastDragY = t.clientY;
    // Drag up (dy < 0) zooms in, drag down zooms out.
    const factor = 1 - dy * DRAG_ZOOM_SENSITIVITY;
    const focus = anchor;
    if (focus != null && factor > 0) {
      plotDimensions().forEach(dimension =>
        step.effects.push({ type: 'zoom', dimension, factor, at: focus[dimension] }),
      );
      step.effects.push({ type: 'refreshPointer', clientX: t.clientX, clientY: t.clientY });
    }
  };

  const onTouchMove = (g: TouchGeometry, event: TouchEvent): void => {
    const { touches } = event;
    const a = touches[0];
    const b = touches[1];

    if (mode === 'pinch') {
      if (a != null && b != null) {
        tapCandidate = null;
        movePinch(g, a, b);
      } else {
        // A finger lifted without its touchend: the pinch is over, and the remaining finger starts
        // nothing new, as on that touchend.
        clearState();
      }
      return;
    }
    if (a == null || touches.length !== 1) {
      return;
    }
    if (mode === 'plotTap' && tapStart != null) {
      if (distance(tapStart, a) >= SINGLE_TOUCH_PAN_TOLERANCE) {
        // A drag, not a tap: leave it to the tooltip and the page.
        mode = 'none';
        tapStart = null;
      }
      return;
    }
    if ((mode === 'axisPan' || mode === 'plotPan') && lastPan != null) {
      if (mode === 'plotPan' && !plotPanEngaged && tapStart != null) {
        if (distance(tapStart, a) < SINGLE_TOUCH_PAN_TOLERANCE) {
          return;
        }
        plotPanEngaged = true;
      }
      claim();
      step.matches.push('touch.oneFingerDrag.pan');
      step.effects.push(...panWithDrag(g, panDimensions, lastPan, a));
      lastPan = { clientX: a.clientX, clientY: a.clientY };
      // The finger may be off the plot (axis band): keep the active tooltip on its data point.
      step.effects.push({ type: 'refreshPointer' });
      return;
    }
    if (mode === 'doubleTapPending' || mode === 'doubleTapDrag') {
      moveDoubleTap(g, a);
    }
  };

  const onTouchEnd = (g: TouchGeometry, event: TouchEvent): void => {
    const fingersLeft = event.touches.length;
    matchActiveGesture();
    const completedTap =
      fingersLeft === 0 && tapStart != null && (mode === 'plotTap' || (mode === 'plotPan' && !plotPanEngaged))
        ? tapStart
        : null;
    if (mode === 'doubleTapDrag' && lastDragClient != null && doubleTapDragAction === 'select') {
      const end = lastDragClient;
      const from = anchor;
      const to = g.plotFractions(end.clientX, end.clientY);
      if (from != null && to != null) {
        step.effects.push({ type: 'commitSelection', dimensions: plotDimensions(), from, to });
        if (config.onSelect == null) {
          step.effects.push({ type: 'refreshPointer', clientX: end.clientX, clientY: end.clientY });
        }
      }
    }
    if (mode === 'doubleTapPending' && doubleTapAction != null) {
      // Released without dragging: a plain double-tap.
      step.matches.push(`touch.doubleTap.${doubleTapAction}`);
      if (doubleTapAction === 'reset') {
        step.effects.push({ type: 'reset', axis: config.axis });
      } else if (anchor != null) {
        const zoomFactor = config.zoomFactor ?? DEFAULT_ZOOM_FACTOR;
        const factor = doubleTapAction === 'zoomIn' ? zoomFactor : 1 / zoomFactor;
        const focus = anchor;
        plotDimensions().forEach(dimension =>
          step.effects.push({ type: 'zoom', dimension, factor, at: focus[dimension] }),
        );
      }
      if (doubleTapStart != null) {
        step.effects.push({ type: 'refreshPointer', clientX: doubleTapStart.clientX, clientY: doubleTapStart.clientY });
      }
    }
    // event.touches is authoritative: reconcile state with however many fingers actually remain.
    if (fingersLeft === 0) {
      clearState();
      if (completedTap != null) {
        tapCandidate = { endedAt: event.timeStamp, position: completedTap };
      }
    } else if (mode === 'pinch') {
      const a = event.touches[0];
      const b = event.touches[1];
      if (a != null && b != null) {
        // A third finger lifted, or one of the pair did and the third took its place.
        rebaselinePinch(a, b);
      } else {
        // Lifting one finger of a pinch ends it; the remaining finger starts nothing new.
        clearState();
      }
    }
  };

  const onTouchCancel = (): void => {
    matchActiveGesture();
    tapCandidate = null;
    clearState();
  };

  return {
    step: (event, nextConfig, nextGeometry) => {
      step = emptyZoomGestureStep();
      config = nextConfig;
      if (!isTouchEvent(event)) {
        return step;
      }
      switch (event.type) {
        case 'touchstart':
          onTouchStart(nextGeometry, event);
          break;
        case 'touchmove':
          onTouchMove(nextGeometry, event);
          break;
        case 'touchend':
          onTouchEnd(nextGeometry, event);
          break;
        case 'touchcancel':
          onTouchCancel();
          break;
        default:
      }
      return step;
    },
    end: () => {
      step = emptyZoomGestureStep();
      tapCandidate = null;
      clearState();
      return step;
    },
  };
}

/**
 * Touch zoom and pan; {@link createTouchGestureMachine} decides what each event does. Mouse and pen
 * are left to the pointer and wheel gestures.
 */
export const installTouchGesture: ZoomGestureInstaller<TouchGestureConfig> = (api, getConfig) => {
  const machine = createTouchGestureMachine();
  const warnConflict = createZoomConflictWarner();
  // Elements a touch started on, also listened to directly: see `trackTarget`.
  let targetListeners: AbortController | null = null;
  const trackedTargets = new Set<EventTarget>();
  // A touch event reaches both a tracked target and, by bubbling, the chart element. Handle it once.
  const handledEvents = new WeakSet<Event>();

  const untrackTargets = (): void => {
    targetListeners?.abort();
    targetListeners = null;
    trackedTargets.clear();
  };

  const onEvent = (event: Event): void => {
    if (!isTouchEvent(event) || handledEvents.has(event)) {
      return;
    }
    handledEvents.add(event);
    const config = getConfig();
    const step = machine.step(event, config, api);
    if (event.type === 'touchcancel' || (event.type === 'touchend' && event.touches.length === 0)) {
      untrackTargets();
    }
    applyZoomGestureEffects(api, event, step.effects, { warnConflict, onSelect: config.onSelect });
  };

  /*
   * Touch events keep going to the element a touch started on, even after it leaves the document.
   * Zooming re-renders axis ticks, so a touch that starts on a tick label can lose its target mid
   * gesture, and the events of a detached target no longer bubble to the chart element. Listening on
   * the target itself keeps the gesture alive until every finger lifts.
   */
  const trackTarget = (target: EventTarget | null): void => {
    if (target == null || target === api.element || trackedTargets.has(target)) {
      return;
    }
    if (targetListeners == null) {
      targetListeners = new AbortController();
    }
    trackedTargets.add(target);
    const { signal } = targetListeners;
    target.addEventListener('touchmove', onEvent, { passive: false, signal });
    target.addEventListener('touchend', onEvent, { signal });
    target.addEventListener('touchcancel', onEvent, { signal });
  };

  const onTouchStart = (event: TouchEvent): void => {
    trackTarget(event.target);
    onEvent(event);
  };

  api.element.addEventListener('touchstart', onTouchStart, { passive: false });
  api.element.addEventListener('touchmove', onEvent, { passive: false });
  api.element.addEventListener('touchend', onEvent);
  api.element.addEventListener('touchcancel', onEvent);
  return () => {
    api.element.removeEventListener('touchstart', onTouchStart);
    api.element.removeEventListener('touchmove', onEvent);
    api.element.removeEventListener('touchend', onEvent);
    api.element.removeEventListener('touchcancel', onEvent);
    untrackTargets();
    applyZoomGestureEffects(api, new Event('touchcancel'), machine.end().effects, { warnConflict });
  };
};
