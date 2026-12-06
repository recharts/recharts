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
import {
  commitSelection,
  DragRegion,
  getSelectionRect,
  isDragRegion,
  panWithDrag,
  regionDimensions,
} from './dragGesture';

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
 * Default touch bindings for {@link ZoomAndPan}, with its default boolean and touch props.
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
  /**
   * What a one-finger drag on the plot does: leave it to the tooltip and the page (`tooltip`), or pan
   * (`pan`). A tap updates the tooltip either way.
   */
  singleFingerDrag: 'tooltip' | 'pan';
  /** What a double-tap on the plot does. */
  doubleTap: 'reset' | 'none';
  /**
   * What a double-tap, then drag, on the plot does: zoom in and out by dragging up and down (`zoom`,
   * like a maps app), draw a rectangle and zoom into it (`select`), or nothing (`none`).
   */
  doubleTapDrag: 'zoom' | 'select' | 'none';
  /** For `doubleTapDrag: 'select'`: report the selected window here instead of zooming into it. */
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

/**
 * Touch zoom and pan, using `event.touches` as the single source of truth (so a missed touchend can
 * never leave a phantom finger stuck):
 * - two fingers: pinch to zoom and drag to pan; over an axis band only that axis changes,
 * - one finger on an axis band: pan that axis,
 * - one finger on the plot: left to the tooltip and the page unless `singleFingerDrag` is `pan`,
 * - double-tap on the plot: reset, and double-tap then drag: zoom or select.
 *
 * A touch is only claimed (its default prevented) once it starts a gesture this config enables, so
 * the page keeps scrolling everywhere else. Mouse and pen are left to the pointer and wheel gestures.
 */
export const installTouchGesture: ZoomGestureInstaller<TouchGestureConfig> = (api, getConfig) => {
  let mode: 'none' | 'axisPan' | 'plotTap' | 'plotPan' | 'pinch' | 'doubleTapPending' | 'doubleTapDrag' = 'none';
  const warnConflict = createZoomConflictWarner();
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
    api.setSelection(null);
  };

  const regionAt = (clientX: number, clientY: number, target: EventTarget | null): DragRegion | null => {
    const region = api.pointerRegion(clientX, clientY, target);
    return isDragRegion(region) && getConfig().regions.includes(region) ? region : null;
  };

  /** The dimensions a double-tap-drag, which always starts on the plot, may change. */
  const plotDimensions = (): ReadonlyArray<ZoomDimension> => regionDimensions('plot', getConfig().axis);

  const commitDoubleTapSelection = (endClient: Pt): void => {
    const from = anchor;
    const to = api.plotFractions(endClient.clientX, endClient.clientY);
    if (from == null || to == null) {
      return;
    }
    const { onSelect } = getConfig();
    commitSelection(api, plotDimensions(), from, to, onSelect);
    if (onSelect == null) {
      api.refreshPointer(endClient.clientX, endClient.clientY);
    }
  };

  const startPinch = (event: TouchEvent, a: Pt, b: Pt): void => {
    const config = getConfig();
    const binding = twoFingerBinding(
      event,
      config.bindings?.twoFingers ?? defaultZoomTouchBindings.twoFingers,
      warnConflict,
    );
    if (binding == null || ((binding.scale ?? 'none') === 'none' && (binding.translate ?? 'none') === 'none')) {
      return;
    }
    const m = midpoint(a, b);
    const region = regionAt(m.clientX, m.clientY, event.target);
    const dimensions = region == null ? [] : regionDimensions(region, config.axis);
    if (dimensions.length === 0) {
      return;
    }
    // Suppress the browser's native pinch-zoom only after the touch has been accepted.
    if (event.cancelable) {
      event.preventDefault();
    }
    mode = 'pinch';
    pinchDimensions = dimensions;
    initialDistance = distance(a, b);
    zoomDistance = initialDistance;
    zooming = false;
    lastMid = m;
    pinchScale = binding.scale ?? 'none';
    pinchTranslate = binding.translate ?? 'none';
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

  const onTouchStart = (event: TouchEvent): void => {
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
      startPinch(event, a, b);
      return;
    }

    const candidate = tapCandidate;
    tapCandidate = null;
    clearState();
    if (a == null) {
      return;
    }
    const position = { clientX: a.clientX, clientY: a.clientY };
    const region = regionAt(a.clientX, a.clientY, event.target);
    const config = getConfig();
    if (region == null) {
      return;
    }
    const defaultOneFinger: ReadonlyArray<ZoomTouchOneFingerBinding> =
      config.singleFingerDrag === 'pan'
        ? [...defaultZoomTouchBindings.oneFingerDrag, { action: 'pan', region: 'plot' }]
        : defaultZoomTouchBindings.oneFingerDrag;
    const oneFinger = touchBinding(
      event,
      (config.bindings?.oneFingerDrag ?? defaultOneFinger).filter(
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
        if (event.cancelable) {
          event.preventDefault();
        }
      }
      return;
    }

    // On the plot a single finger stays with the tooltip/cursor, or pans when requested. In both
    // modes a plain tap is left alone so it can update the tooltip/cursor at that position.
    tapStart = position;
    const defaultDoubleTap = config.doubleTap === 'reset' ? defaultZoomTouchBindings.doubleTap : [];
    const defaultDoubleTapDrag: ReadonlyArray<ZoomTouchDoubleTapDragBinding> =
      config.doubleTapDrag === 'none' ? [] : [{ action: config.doubleTapDrag }];
    const tap = touchBinding(
      event,
      config.bindings?.doubleTap ?? defaultDoubleTap,
      (first, second) => first.action === second.action,
      'double-tap',
      warnConflict,
    );
    const tapDrag = touchBinding(
      event,
      config.bindings?.doubleTapDrag ?? defaultDoubleTapDrag,
      (first, second) => first.action === second.action,
      'double-tap drag',
      warnConflict,
    );
    const isDoubleTap =
      (tap != null || tapDrag != null) &&
      candidate != null &&
      Date.now() - candidate.endedAt <= DOUBLE_TAP_MS &&
      distance(candidate.position, position) <= DOUBLE_TAP_MAX_DISTANCE;
    if (isDoubleTap) {
      mode = 'doubleTapPending';
      anchor = api.plotFractions(a.clientX, a.clientY);
      anchorPixels = api.plotPixels(a.clientX, a.clientY);
      doubleTapStart = position;
      lastDragClient = position;
      lastDragY = a.clientY;
      doubleTapAction = tap?.action ?? null;
      doubleTapDragAction = tapDrag?.action ?? null;
      if (event.cancelable) {
        event.preventDefault();
      }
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

  const movePinch = (event: TouchEvent, a: Pt, b: Pt): void => {
    if (event.cancelable) {
      event.preventDefault();
    }
    const d = distance(a, b);
    const m = midpoint(a, b);
    const { pinchThreshold } = getConfig();
    if (pinchScale === 'zoom' && !zooming && Math.abs(d - initialDistance) > pinchThreshold) {
      zooming = true;
      // Start zooming from the edge of the dead zone so there is no jump when it engages.
      zoomDistance = initialDistance + Math.sign(d - initialDistance) * pinchThreshold;
    }
    if (zooming && zoomDistance > 0 && d > 0) {
      const fractions = api.plotFractions(m.clientX, m.clientY);
      if (fractions != null) {
        const factor = d / zoomDistance;
        pinchDimensions.forEach(dimension => api.zoomBy(dimension, factor, fractions[dimension]));
      }
      zoomDistance = d;
    }
    if (pinchTranslate === 'pan' && lastMid != null) {
      panWithDrag(api, pinchDimensions, lastMid, m);
    }
    if (zooming || (pinchTranslate === 'pan' && lastMid != null)) {
      // Keep an active tooltip on its data point rather than moving it to the fingers.
      api.refreshPointer();
    }
    lastMid = m;
  };

  const moveDoubleTap = (event: TouchEvent, t: Pt): void => {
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
    if (event.cancelable) {
      event.preventDefault();
    }
    const previous = lastDragClient;
    lastDragClient = { clientX: t.clientX, clientY: t.clientY };
    if (action === 'select') {
      const pixels = api.plotPixels(t.clientX, t.clientY);
      api.setSelection(
        pixels == null || anchorPixels == null ? null : getSelectionRect(api, plotDimensions(), anchorPixels, pixels),
      );
      return;
    }
    if (action === 'pan') {
      if (previous != null) {
        panWithDrag(api, plotDimensions(), previous, t);
        api.refreshPointer();
      }
      return;
    }
    const dy = t.clientY - lastDragY;
    lastDragY = t.clientY;
    // Drag up (dy < 0) zooms in, drag down zooms out.
    const factor = 1 - dy * DRAG_ZOOM_SENSITIVITY;
    const focus = anchor;
    if (focus != null && factor > 0) {
      plotDimensions().forEach(dimension => api.zoomBy(dimension, factor, focus[dimension]));
      api.refreshPointer(t.clientX, t.clientY);
    }
  };

  const onTouchMove = (event: TouchEvent): void => {
    const { touches } = event;
    const a = touches[0];
    const b = touches[1];

    if (mode === 'pinch') {
      if (a != null && b != null) {
        tapCandidate = null;
        movePinch(event, a, b);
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
      if (event.cancelable) {
        event.preventDefault();
      }
      panWithDrag(api, panDimensions, lastPan, a);
      lastPan = { clientX: a.clientX, clientY: a.clientY };
      // The finger may be off the plot (axis band): keep the active tooltip on its data point.
      api.refreshPointer();
      return;
    }
    if (mode === 'doubleTapPending' || mode === 'doubleTapDrag') {
      moveDoubleTap(event, a);
    }
  };

  const onTouchEnd = (event: TouchEvent): void => {
    const fingersLeft = event.touches.length;
    const completedTap =
      fingersLeft === 0 && tapStart != null && (mode === 'plotTap' || (mode === 'plotPan' && !plotPanEngaged))
        ? tapStart
        : null;
    if (mode === 'doubleTapDrag' && lastDragClient != null && doubleTapDragAction === 'select') {
      commitDoubleTapSelection(lastDragClient);
    }
    if (mode === 'doubleTapPending' && doubleTapAction != null) {
      // Released without dragging: a plain double-tap.
      if (doubleTapAction === 'reset') {
        api.reset(getConfig().axis);
      } else if (anchor != null) {
        const zoomFactor = getConfig().zoomFactor ?? DEFAULT_ZOOM_FACTOR;
        const factor = doubleTapAction === 'zoomIn' ? zoomFactor : 1 / zoomFactor;
        const focus = anchor;
        plotDimensions().forEach(dimension => api.zoomBy(dimension, factor, focus[dimension]));
      }
      if (doubleTapStart != null) {
        api.refreshPointer(doubleTapStart.clientX, doubleTapStart.clientY);
      }
    }
    // event.touches is authoritative: reconcile state with however many fingers actually remain.
    if (fingersLeft === 0) {
      untrackTargets();
      clearState();
      if (completedTap != null) {
        tapCandidate = { endedAt: Date.now(), position: completedTap };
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
    untrackTargets();
    tapCandidate = null;
    clearState();
  };

  /** Wraps a handler so it runs once per event, whichever of its listeners sees the event first. */
  const once =
    (handler: (event: TouchEvent) => void) =>
    (event: Event): void => {
      if (!isTouchEvent(event) || handledEvents.has(event)) {
        return;
      }
      handledEvents.add(event);
      handler(event);
    };
  const handleMove = once(onTouchMove);
  const handleEnd = once(onTouchEnd);
  const handleCancel = once(onTouchCancel);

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
    target.addEventListener('touchmove', handleMove, { passive: false, signal });
    target.addEventListener('touchend', handleEnd, { signal });
    target.addEventListener('touchcancel', handleCancel, { signal });
  };

  const handleStart = (event: TouchEvent): void => {
    trackTarget(event.target);
    onTouchStart(event);
  };

  api.element.addEventListener('touchstart', handleStart, { passive: false });
  api.element.addEventListener('touchmove', handleMove, { passive: false });
  api.element.addEventListener('touchend', handleEnd);
  api.element.addEventListener('touchcancel', handleCancel);
  return () => {
    api.element.removeEventListener('touchstart', handleStart);
    api.element.removeEventListener('touchmove', handleMove);
    api.element.removeEventListener('touchend', handleEnd);
    api.element.removeEventListener('touchcancel', handleCancel);
    untrackTargets();
    clearState();
  };
};
