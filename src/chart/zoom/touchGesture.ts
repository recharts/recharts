import { isPenPanTouch } from '../../state/touchEventsMiddleware';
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
import { DEFAULT_MAX_ZOOM, DEFAULT_ZOOM_FACTOR } from '../../util/zoom/zoomActions';
import {
  dimensionsToAxis,
  getSelectionRect,
  isDragRegion,
  panWithDrag,
  regionDimensions,
  regionOfAxis,
} from './dragGesture';
import type { ChartRegion } from './zoomGestureSettings';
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
 * A touch that zooms the dimensions of its `axis`: a two-finger pinch, or dragging up and down after
 * a double-tap.
 *
 * @experimental
 * @public
 */
export type ZoomTouchZoomBinding = ZoomModifierBinding &
  ZoomAxisBinding & {
    kind: 'twoFingers' | 'doubleTapDrag';
  };

/**
 * A touch that pans the dimensions of its `axis`: moving two fingers, dragging one finger, or
 * dragging after a double-tap.
 *
 * @experimental
 * @public
 */
export type ZoomTouchPanBinding = ZoomModifierBinding &
  ZoomAxisBinding &
  (
    | { kind: 'twoFingers' | 'doubleTapDrag' }
    | {
        kind: 'oneFingerDrag';
        /**
         * Where the drag may start, within the `regions` of the gesture. Omit it to allow all of them.
         * No drag starts on a `Brush`.
         */
        regions?: ReadonlyArray<Exclude<ChartRegion, 'brush'>>;
      }
  );

/**
 * A touch that selects a part of the plot to zoom into: a drag after a double-tap. The selection
 * spans the full plot in the dimension that its `axis` leaves out.
 *
 * @experimental
 * @public
 */
export type ZoomTouchSelectBinding = ZoomModifierBinding &
  ZoomAxisBinding & {
    kind: 'doubleTapDrag';
  };

/**
 * A double-tap that zooms or resets the dimensions of its `axis`.
 *
 * @experimental
 * @public
 */
export type ZoomTouchTapBinding = ZoomModifierBinding &
  ZoomAxisBinding & {
    kind: 'doubleTap';
  };

/**
 * Touch inputs for zoom actions. Every action lists its bindings; an empty list disables it. To
 * change one action and keep the others, spread {@link defaultZoomTouchBindings}. Two fingers can
 * zoom and pan at the same time; any other touch does one action, so bind it to only one. Touch
 * events do not reliably expose AltGraph separately from Control and Alt, so other modifiers are more
 * portable for touch bindings.
 *
 * @experimental
 * @public
 */
export type ZoomTouchBindings = {
  zoom: ReadonlyArray<ZoomTouchZoomBinding>;
  pan: ReadonlyArray<ZoomTouchPanBinding>;
  select: ReadonlyArray<ZoomTouchSelectBinding>;
  zoomIn: ReadonlyArray<ZoomTouchTapBinding>;
  zoomOut: ReadonlyArray<ZoomTouchTapBinding>;
  reset: ReadonlyArray<ZoomTouchTapBinding>;
};

/**
 * Default touch bindings for {@link ZoomAndPan}.
 *
 * @experimental
 * @public
 */
export const defaultZoomTouchBindings = {
  zoom: [{ kind: 'twoFingers' }, { kind: 'doubleTapDrag' }],
  pan: [{ kind: 'twoFingers' }, { kind: 'oneFingerDrag', regions: ['xAxis', 'yAxis'] }],
  select: [],
  zoomIn: [],
  zoomOut: [],
  reset: [{ kind: 'doubleTap' }],
} as const satisfies ZoomTouchBindings;

export type TouchGestureConfig = {
  /** Deepest zoom-in, as a zoom factor: `25` shows a 25th of the axis. */
  maxZoom: number;
  /**
   * Where a touch gesture may start. On the plot, gestures change every dimension of their binding's
   * `axis`; on an axis band, a one-finger drag pans that axis and a pinch zooms only that axis. On a
   * Brush only a double-tap is handled, because the Brush starts its own drag with the first finger.
   */
  regions: ReadonlyArray<ChartRegion>;
  /** For `select`: report the selected window here instead of zooming into it. */
  onSelect?: (selection: ZoomViewport) => void;
  /** Finger spread (px) before a pinch starts zooming, so small two-finger moves stay a pure pan. */
  pinchThreshold: number;
  /** The touch bindings of each action. */
  bindings: ZoomTouchBindings;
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

type TouchBinding = ZoomTouchZoomBinding | ZoomTouchPanBinding | ZoomTouchSelectBinding | ZoomTouchTapBinding;

function allowsRegion(binding: TouchBinding, region: ChartRegion): boolean {
  return (
    binding.kind !== 'oneFingerDrag' ||
    binding.regions == null ||
    binding.regions.some(allowedRegion => allowedRegion === region)
  );
}

/** Picks the one of `actions` that a touch of this `kind` runs, and its binding. */
function chooseTouchBinding<Action extends keyof ZoomTouchBindings>(
  event: TouchEvent,
  bindings: ZoomTouchBindings,
  kind: TouchBinding['kind'],
  actions: ReadonlyArray<Action>,
  region: ChartRegion,
): ZoomBindingMatch<Action, TouchBinding> | 'conflict' | null {
  const candidates = actions.flatMap(action => {
    const actionBindings: ReadonlyArray<TouchBinding> = bindings[action];
    return actionBindings
      .filter(
        binding =>
          binding.kind === kind && allowsRegion(binding, region) && matchesZoomModifiers(event, binding.modifiers),
      )
      .map(binding => ({ action, binding }));
  });
  return chooseZoomBinding(candidates, sameBindingAxis);
}

type TouchGeometry = Pick<
  ZoomGestureGeometry,
  'getOffset' | 'chartPixels' | 'plotFractions' | 'plotPixels' | 'pointerRegion' | 'brushAxis'
>;

/**
 * The touch gesture's decisions, with its state between events. `step` decides what a touch event
 * does; `end` forgets any touch in progress, as when the gesture is uninstalled.
 */
export type TouchGestureMachine = {
  step: (event: Event, config: TouchGestureConfig, geometry: TouchGeometry, claimed?: boolean) => ZoomGestureStep;
  end: () => ZoomGestureStep;
};

/**
 * Creates the touch gesture's decisions. They use `event.touches` as the single source of truth, so
 * a missed touchend can never leave a phantom finger stuck:
 * - two fingers: pinch to zoom and drag to pan; over an axis band only that axis changes,
 * - one finger on an axis band: pan that axis,
 * - one finger on the plot: left to the tooltip and the page unless a pan binding is supplied,
 * - double-tap on the plot or an axis band: reset, and double-tap then drag: zoom or select,
 * - on a Brush only a double-tap, for the axis of the Brush.
 *
 * A touch is only claimed (its default prevented) once it starts a gesture the config enables, so
 * the page keeps scrolling everywhere else. Double-taps are timed by `event.timeStamp`.
 */
export function createTouchGestureMachine(): TouchGestureMachine {
  let mode: 'none' | 'axisPan' | 'tap' | 'plotPan' | 'pinch' | 'doubleTapPending' | 'doubleTapDrag' = 'none';
  // one-finger axis / plot pan
  let panDimensions: ReadonlyArray<ZoomDimension> = [];
  let lastPan: Pt | null = null;
  let tapStart: Pt | null = null;
  let tapRegion: ChartRegion | null = null;
  let plotPanEngaged = false;
  let axisPanMoved = false;
  // double-tap / double-tap-drag
  let tapCandidate: { endedAt: number; position: Pt; region: ChartRegion } | null = null;
  let doubleTapStart: Pt | null = null;
  let anchor: { x: number; y: number } | null = null;
  let anchorPixels: { x: number; y: number } | null = null;
  let lastDragClient: Pt | null = null;
  let lastDragY = 0;
  let doubleTapAction: 'zoomIn' | 'zoomOut' | 'reset' | null = null;
  let doubleTapDimensions: ReadonlyArray<ZoomDimension> = [];
  let doubleTapDragAction: 'zoom' | 'pan' | 'select' | null = null;
  let doubleTapDragDimensions: ReadonlyArray<ZoomDimension> = [];
  // pinch
  let pinchZoomDimensions: ReadonlyArray<ZoomDimension> = [];
  let pinchPanDimensions: ReadonlyArray<ZoomDimension> = [];
  let initialDistance = 0;
  let zoomDistance = 0;
  let zooming = false;
  let lastMid: Pt | null = null;
  // What the current step works with.
  let step = emptyZoomGestureStep();
  let config: TouchGestureConfig = {
    maxZoom: DEFAULT_MAX_ZOOM,
    regions: [],
    pinchThreshold: 0,
    bindings: defaultZoomTouchBindings,
  };

  /** Turns a conflict into a warning that names the input. */
  const withoutConflict = <Match>(match: Match | 'conflict', input: string): Match | null => {
    if (match === 'conflict') {
      step.effects.push({ type: 'conflict', input });
      return null;
    }
    return match;
  };

  const claim = (): void => {
    step.effects.push({ type: 'preventDefault' });
  };

  const clearState = (): void => {
    mode = 'none';
    panDimensions = [];
    lastPan = null;
    tapStart = null;
    tapRegion = null;
    plotPanEngaged = false;
    axisPanMoved = false;
    doubleTapStart = null;
    anchor = null;
    anchorPixels = null;
    lastDragClient = null;
    doubleTapAction = null;
    doubleTapDimensions = [];
    doubleTapDragAction = null;
    doubleTapDragDimensions = [];
    pinchZoomDimensions = [];
    pinchPanDimensions = [];
    lastMid = null;
    zooming = false;
    initialDistance = 0;
    zoomDistance = 0;
    step.effects.push({ type: 'selection', rect: null });
  };

  const regionAt = (g: TouchGeometry, at: Pt, target: EventTarget | null): ChartRegion | null => {
    const region = g.pointerRegion(at.clientX, at.clientY, target);
    return region !== 'outside' && config.regions.includes(region) ? region : null;
  };

  /** Reports the gesture a touch is currently running, if any. */
  const matchActiveGesture = (): void => {
    if (mode === 'pinch') {
      if (pinchZoomDimensions.length > 0) {
        step.matches.push('touch.zoom');
      }
      if (pinchPanDimensions.length > 0) {
        step.matches.push('touch.pan');
      }
    } else if (mode === 'axisPan' || (mode === 'plotPan' && plotPanEngaged)) {
      step.matches.push('touch.pan');
    } else if (mode === 'doubleTapDrag' && doubleTapDragAction != null) {
      step.matches.push(`touch.${doubleTapDragAction}`);
    }
  };

  const startPinch = (g: TouchGeometry, event: TouchEvent, a: Pt, b: Pt): void => {
    const m = midpoint(a, b);
    const region = regionAt(g, m, event.target);
    if (region == null || !isDragRegion(region)) {
      return;
    }
    // Two fingers zoom and pan at once, so these actions do not compete. A conflict in either stops both.
    const zoom = chooseTouchBinding(event, config.bindings, 'twoFingers', ['zoom'], region);
    const pan = chooseTouchBinding(event, config.bindings, 'twoFingers', ['pan'], region);
    if (zoom === 'conflict' || pan === 'conflict') {
      step.effects.push({ type: 'conflict', input: 'two-finger touch' });
      return;
    }
    const zoomDimensions = zoom == null ? [] : regionDimensions(region, bindingAxis(zoom.binding));
    const panDimensionsOfPinch = pan == null ? [] : regionDimensions(region, bindingAxis(pan.binding));
    if (zoomDimensions.length === 0 && panDimensionsOfPinch.length === 0) {
      return;
    }
    // Suppress the browser's native pinch-zoom only after the touch has been accepted.
    claim();
    mode = 'pinch';
    pinchZoomDimensions = zoomDimensions;
    pinchPanDimensions = panDimensionsOfPinch;
    initialDistance = distance(a, b);
    zoomDistance = initialDistance;
    zooming = false;
    lastMid = m;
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
    const { touches } = event;
    const a = touches[0];
    const b = touches[1];
    const region = a == null ? null : regionAt(g, a, event.target);
    if (isInteractiveZoomTarget(event.target, region ?? undefined)) {
      tapCandidate = null;
      clearState();
      return;
    }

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
    if (region == null) {
      return;
    }
    const isBrush = region === 'brush';
    const axisRegion = regionOfAxis(region, g);
    const { bindings } = config;
    const oneFinger = isBrush
      ? null
      : withoutConflict(chooseTouchBinding(event, bindings, 'oneFingerDrag', ['pan'], region), 'one-finger drag');
    const tap = withoutConflict(
      chooseTouchBinding(event, bindings, 'doubleTap', ['zoomIn', 'zoomOut', 'reset'], region),
      'double-tap',
    );
    const tapDrag = isBrush
      ? null
      : withoutConflict(
          chooseTouchBinding(event, bindings, 'doubleTapDrag', ['zoom', 'pan', 'select'], region),
          'double-tap drag',
        );
    const tapDimensions = tap == null ? [] : regionDimensions(axisRegion, bindingAxis(tap.binding));
    const tapDragDimensions = tapDrag == null ? [] : regionDimensions(axisRegion, bindingAxis(tapDrag.binding));
    const isDoubleTap =
      (tapDimensions.length > 0 || tapDragDimensions.length > 0) &&
      candidate != null &&
      candidate.region === region &&
      event.timeStamp - candidate.endedAt <= DOUBLE_TAP_MS &&
      distance(candidate.position, position) <= DOUBLE_TAP_MAX_DISTANCE;
    if (isDoubleTap) {
      mode = 'doubleTapPending';
      anchor = g.plotFractions(a.clientX, a.clientY, event.target);
      anchorPixels = g.plotPixels(a.clientX, a.clientY);
      doubleTapStart = position;
      tapRegion = region;
      lastDragClient = position;
      lastDragY = a.clientY;
      doubleTapAction = tap != null && tapDimensions.length > 0 ? tap.action : null;
      doubleTapDimensions = tapDimensions;
      doubleTapDragAction = tapDrag != null && tapDragDimensions.length > 0 ? tapDrag.action : null;
      doubleTapDragDimensions = tapDragDimensions;
      claim();
      return;
    }
    if (region !== 'plot') {
      if (oneFinger != null) {
        panDimensions = regionDimensions(axisRegion, bindingAxis(oneFinger.binding));
        if (panDimensions.length > 0) {
          mode = 'axisPan';
          lastPan = position;
          tapStart = position;
          tapRegion = region;
          axisPanMoved = false;
          step.matches.push('touch.pan');
          claim();
          return;
        }
      }
      if (tapDimensions.length > 0 || tapDragDimensions.length > 0) {
        mode = 'tap';
        tapStart = position;
        tapRegion = region;
      }
      return;
    }

    // On the plot a single finger stays with the tooltip/cursor, or pans when requested. In both
    // modes a plain tap is left alone so it can update the tooltip/cursor at that position.
    tapStart = position;
    tapRegion = region;
    if (oneFinger != null) {
      panDimensions = regionDimensions('plot', bindingAxis(oneFinger.binding));
      mode = 'plotPan';
      lastPan = position;
      plotPanEngaged = false;
    } else {
      mode = 'tap';
    }
  };

  const movePinch = (g: TouchGeometry, a: Pt, b: Pt): void => {
    claim();
    matchActiveGesture();
    const d = distance(a, b);
    const m = midpoint(a, b);
    const { pinchThreshold } = config;
    if (pinchZoomDimensions.length > 0 && !zooming && Math.abs(d - initialDistance) > pinchThreshold) {
      zooming = true;
      // Start zooming from the edge of the dead zone so there is no jump when it engages.
      zoomDistance = initialDistance + Math.sign(d - initialDistance) * pinchThreshold;
    }
    if (zooming && zoomDistance > 0 && d > 0) {
      const fractions = g.plotFractions(m.clientX, m.clientY);
      if (fractions != null) {
        const factor = d / zoomDistance;
        pinchZoomDimensions.forEach(dimension =>
          step.effects.push({ type: 'zoom', dimension, factor, at: fractions[dimension] }),
        );
      }
      zoomDistance = d;
    }
    if (pinchPanDimensions.length > 0 && lastMid != null) {
      step.effects.push(...panWithDrag(g, pinchPanDimensions, lastMid, m));
    }
    if (zooming || (pinchPanDimensions.length > 0 && lastMid != null)) {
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
    step.matches.push(`touch.${action}`);
    claim();
    const previous = lastDragClient;
    lastDragClient = { clientX: t.clientX, clientY: t.clientY };
    if (action === 'select') {
      const pixels = g.plotPixels(t.clientX, t.clientY);
      step.effects.push({
        type: 'selection',
        rect:
          pixels == null || anchorPixels == null
            ? null
            : getSelectionRect(g, doubleTapDragDimensions, anchorPixels, pixels),
      });
      return;
    }
    if (action === 'pan') {
      if (previous != null) {
        step.effects.push(...panWithDrag(g, doubleTapDragDimensions, previous, t), {
          type: 'refreshPointer',
        });
      }
      return;
    }
    const dy = t.clientY - lastDragY;
    lastDragY = t.clientY;
    // Drag up (dy < 0) zooms in, drag down zooms out.
    const factor = 1 - dy * DRAG_ZOOM_SENSITIVITY;
    const focus = anchor;
    if (focus != null && factor > 0) {
      doubleTapDragDimensions.forEach(dimension =>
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
    if (mode === 'tap' && tapStart != null) {
      if (distance(tapStart, a) >= SINGLE_TOUCH_PAN_TOLERANCE) {
        // A drag, not a tap: leave it to the tooltip and the page.
        mode = 'none';
        tapStart = null;
        tapRegion = null;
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
      if (mode === 'axisPan' && !axisPanMoved && tapStart != null) {
        if (distance(tapStart, a) >= SINGLE_TOUCH_PAN_TOLERANCE) {
          axisPanMoved = true;
        }
      }
      claim();
      step.matches.push('touch.pan');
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
      fingersLeft === 0 &&
      tapStart != null &&
      tapRegion != null &&
      (mode === 'tap' || (mode === 'plotPan' && !plotPanEngaged) || (mode === 'axisPan' && !axisPanMoved))
        ? { position: tapStart, region: tapRegion }
        : null;
    if (mode === 'doubleTapDrag' && lastDragClient != null && doubleTapDragAction === 'select') {
      const end = lastDragClient;
      const from = anchor;
      const to = g.plotFractions(end.clientX, end.clientY);
      if (from != null && to != null) {
        step.effects.push({ type: 'commitSelection', dimensions: doubleTapDragDimensions, from, to });
        if (config.onSelect == null) {
          step.effects.push({ type: 'refreshPointer', clientX: end.clientX, clientY: end.clientY });
        }
      }
    }
    if (mode === 'doubleTapPending' && doubleTapAction != null) {
      // Released without dragging: a plain double-tap.
      if (doubleTapAction === 'reset') {
        const resetAxis = dimensionsToAxis(doubleTapDimensions);
        if (resetAxis != null) {
          step.matches.push('touch.reset');
          step.effects.push({ type: 'reset', axis: resetAxis });
        }
      } else if (anchor != null && doubleTapDimensions.length > 0) {
        step.matches.push(`touch.${doubleTapAction}`);
        const zoomFactor = config.zoomFactor ?? DEFAULT_ZOOM_FACTOR;
        const factor = doubleTapAction === 'zoomIn' ? zoomFactor : 1 / zoomFactor;
        const focus = anchor;
        doubleTapDimensions.forEach(dimension =>
          step.effects.push({ type: 'zoom', dimension, factor, at: focus[dimension] }),
        );
      }
      if (tapRegion === 'brush') {
        step.effects.push({ type: 'refreshPointer' });
      } else if (doubleTapStart != null) {
        step.effects.push({ type: 'refreshPointer', clientX: doubleTapStart.clientX, clientY: doubleTapStart.clientY });
      }
    }
    // event.touches is authoritative: reconcile state with however many fingers actually remain.
    if (fingersLeft === 0) {
      clearState();
      if (completedTap != null) {
        tapCandidate = { endedAt: event.timeStamp, position: completedTap.position, region: completedTap.region };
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

  /** The pointer gesture pans with this touch: only a pen that has not moved can still be tapping. */
  const onPenPanTouch = (event: TouchEvent): void => {
    const a = event.touches[0];
    const start = doubleTapStart ?? tapStart;
    const canBeTap =
      event.type === 'touchmove' &&
      event.touches.length === 1 &&
      a != null &&
      start != null &&
      distance(start, a) < SINGLE_TOUCH_PAN_TOLERANCE;
    if (!canBeTap) {
      tapCandidate = null;
      if (mode !== 'none') {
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
    step: (event, nextConfig, nextGeometry, claimed = false) => {
      step = emptyZoomGestureStep();
      config = nextConfig;
      if (!isTouchEvent(event)) {
        return step;
      }
      if (isPenPanTouch(event)) {
        onPenPanTouch(event);
        return step;
      }
      switch (event.type) {
        case 'touchstart':
          onTouchStart(nextGeometry, event);
          break;
        case 'touchmove':
          onTouchMove(nextGeometry, event);
          // A selection that lost its preview cannot commit on release, even if the winner unmounts.
          if (claimed && step.matches.includes('touch.select')) {
            clearState();
          }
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
  const owner = createZoomGestureOwner(api.element);
  // Elements a touch started on, also listened to directly: see `trackTarget`.
  let targetListeners: AbortController | null = null;
  const trackedTargets = new Set<EventTarget>();
  // A touch event reaches both a tracked target and, by bubbling, the chart element. Handle it once.
  const handledEvents = new WeakSet<Event>();

  const onCapture = (event: Event): void => {
    owner.resetClaim(event);
    handledEvents.delete(event);
  };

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
    const step = machine.step(event, config, api, owner.isClaimedByAnother(event));
    if (event.type === 'touchcancel' || (event.type === 'touchend' && event.touches.length === 0)) {
      untrackTargets();
    }
    applyZoomGestureEffects(api, event, step, { owner, onSelect: config.onSelect });
  };

  const listenForUpdates = (target: EventTarget, signal: AbortSignal): void => {
    for (const type of ['touchmove', 'touchend', 'touchcancel']) {
      target.addEventListener(type, onCapture, { capture: true, passive: true, signal });
      target.addEventListener(type, onEvent, { passive: false, signal });
    }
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
    listenForUpdates(target, targetListeners.signal);
  };

  const onTouchStart = (event: TouchEvent): void => {
    trackTarget(event.target);
    onEvent(event);
  };

  const listeners = new AbortController();
  const { signal } = listeners;
  api.element.addEventListener('touchstart', onCapture, { capture: true, passive: true, signal });
  api.element.addEventListener('touchstart', onTouchStart, { passive: false, signal });
  listenForUpdates(api.element, signal);
  return () => {
    listeners.abort();
    untrackTargets();
    applyZoomGestureEffects(api, new Event('touchcancel'), machine.end(), { owner });
  };
};
