import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import {
  axisIncludes,
  chooseZoomBinding,
  createZoomConflictWarner,
  isInteractiveZoomTarget,
  matchesZoomModifiers,
  PointerRegion,
  ZoomBindingMatch,
  ZoomGestureInstaller,
  ZoomModifierBinding,
} from './ZoomGestureApi';
import { applyZoomGestureEffects, emptyZoomGestureStep, ZoomGestureGeometry, ZoomGestureStep } from './zoomGestureStep';

export type WheelRegion = Exclude<PointerRegion, 'outside'>;

/**
 * Wheel input that zooms.
 *
 * @experimental
 * @public
 */
export type ZoomWheelZoomBinding = ZoomModifierBinding & {
  /**
   * Reverse the zoom direction: positive wheel deltas zoom in instead of out. When bound to Ctrl +
   * wheel, this also reverses trackpad pinch zoom.
   *
   * The direction follows the wheel deltas the browser reports, which already include the
   * operating system's scroll direction setting, such as natural scrolling on macOS. This setting
   * reverses the direction once more, independently of that one. @defaultValue false
   */
  reverse?: boolean;
};

/**
 * Wheel input that pans. See `axis` for which dimensions it pans.
 *
 * @experimental
 * @public
 */
export type ZoomWheelPanBinding = ZoomModifierBinding & {
  /**
   * Panned dimensions on the plot:
   * - `xy` pans x by the horizontal delta and y by the vertical delta.
   * - `auto` pans only the dimension of the larger delta: a mostly vertical scroll pans y, a mostly
   *   horizontal one pans x.
   * - `x` or `y` pans only that dimension, by the larger delta, whichever its direction.
   *
   * Axis bands pan their own dimension, whatever this is. @defaultValue 'xy'
   */
  axis?: ZoomAxis | 'auto';
  /**
   * Reverse the pan direction. Like {@link ZoomWheelZoomBinding.reverse}, this applies on top of the
   * operating system's scroll direction setting. @defaultValue false
   */
  reverse?: boolean;
};

/**
 * Wheel inputs for zoom and pan. A supplied list replaces that action's defaults; an empty list
 * disables it. Omitted actions retain their defaults.
 *
 * @experimental
 * @public
 */
export type ZoomWheelBindings = {
  zoom?: ReadonlyArray<ZoomWheelZoomBinding>;
  pan?: ReadonlyArray<ZoomWheelPanBinding>;
};

/**
 * Default wheel bindings for {@link ZoomAndPan}.
 *
 * @experimental
 * @public
 */
export const defaultZoomWheelBindings = {
  zoom: [{ modifiers: ['Control'] }, { modifiers: ['Meta'] }],
  pan: [
    { modifiers: ['Shift'], axis: 'x' },
    { modifiers: ['Control', 'Shift'], axis: 'y' },
    { modifiers: ['Meta', 'Shift'], axis: 'y' },
  ],
} as const satisfies ZoomWheelBindings;

export type WheelGestureConfig = {
  /** Which dimensions the wheel may change. */
  axis: ZoomAxis;
  /** Where the wheel is handled. Elsewhere the page scrolls as usual. */
  regions: ReadonlyArray<WheelRegion>;
  /** Zoom factor per wheel notch; `1.15` zooms in by 15%. Must be greater than 1. */
  zoomFactor: number;
  /** Fraction of the visible window panned per pixel of wheel delta. */
  panStep: number;
  /** Per-action overrides apply to every configured region; omitted actions retain that region's defaults. */
  bindings?: ZoomWheelBindings;
};

/** Wheel delta, in pixels, that browsers on Windows report for one mouse wheel notch. */
const PIXELS_PER_NOTCH = 100;
/** A notch is three lines where a browser reports the delta in lines. */
const PIXELS_PER_LINE = PIXELS_PER_NOTCH / 3;
/** Browsers report a pinch as a delta of about 100 per unit of the natural logarithm of its scale. */
const PIXELS_PER_PINCH_E_FOLD = 100;
/**
 * Wheel events closer together than this (ms) belong to one continuous scroll, e.g. a trackpad swipe
 * with its momentum, or a spinning mouse wheel.
 */
const SCROLL_IDLE_TIMEOUT = 200;

type WheelAction =
  { zoom: ReadonlyArray<ZoomDimension>; reverse: boolean } | { pan: ReadonlyArray<ZoomDimension>; reverse: boolean };

/** A wheel binding with its defaults applied. Zoom bindings carry `axis: 'xy'`, which they ignore. */
type WheelBindingOptions = Required<Omit<ZoomWheelPanBinding, keyof ZoomModifierBinding>>;

type CompiledWheelBinding = ZoomModifierBinding & ZoomBindingMatch<'zoom' | 'pan', WheelBindingOptions>;

function compileWheelBindings(bindings: ZoomWheelBindings | undefined): ReadonlyArray<CompiledWheelBinding> {
  const zoom = bindings?.zoom;
  const pan = bindings?.pan;
  const zoomBindings: ReadonlyArray<ZoomWheelZoomBinding> = zoom ?? defaultZoomWheelBindings.zoom;
  const panBindings: ReadonlyArray<ZoomWheelPanBinding> = pan ?? defaultZoomWheelBindings.pan;
  return [
    ...zoomBindings.map(binding => ({
      action: 'zoom' as const,
      binding: { axis: 'xy' as const, reverse: binding.reverse ?? false },
      modifiers: binding.modifiers,
      explicit: zoom != null,
    })),
    ...panBindings.map(binding => ({
      action: 'pan' as const,
      binding: { axis: binding.axis ?? 'xy', reverse: binding.reverse ?? false },
      modifiers: binding.modifiers,
      explicit: pan != null,
    })),
  ];
}

function wheelAction(
  region: WheelRegion,
  event: WheelEvent,
  dominant: ZoomDimension,
  bindings: ReadonlyArray<CompiledWheelBinding>,
): WheelAction | 'conflict' | null {
  const candidates = bindings.filter(binding => matchesZoomModifiers(event, binding.modifiers));
  const selected = chooseZoomBinding(
    candidates,
    (first, second) => first.axis === second.axis && first.reverse === second.reverse,
  );
  if (selected == null || selected === 'conflict') {
    return selected;
  }

  const dimensions: ReadonlyArray<ZoomDimension> = region === 'plot' ? ['x', 'y'] : [region === 'xAxis' ? 'x' : 'y'];
  if (selected.action === 'zoom') {
    return { zoom: dimensions, reverse: selected.binding.reverse };
  }
  const panAxis = selected.binding.axis;
  const panDimensions = region !== 'plot' || panAxis === 'xy' ? dimensions : [panAxis === 'auto' ? dominant : panAxis];
  return { pan: panDimensions, reverse: selected.binding.reverse };
}

/** The deltas of an event in pixels, and the dimension of the larger one. */
function wheelPixels(event: WheelEvent): { x: number; y: number; dominant: ZoomDimension } {
  // Firefox reports lines only to code that reads `deltaMode` before the deltas, so read it first.
  const { deltaMode } = event;
  let unit = 1;
  if (deltaMode === WheelEvent.DOM_DELTA_LINE) {
    unit = PIXELS_PER_LINE;
  } else if (deltaMode === WheelEvent.DOM_DELTA_PAGE) {
    // Sent when the system scrolls a page at a time; one notch is then one page.
    unit = PIXELS_PER_NOTCH;
  }
  const x = event.deltaX * unit;
  const y = event.deltaY * unit;
  return { x, y, dominant: Math.abs(y) >= Math.abs(x) ? 'y' : 'x' };
}

/**
 * The zoom factor of one event, in proportion to its delta so that the many small events of a
 * trackpad add up to what a few large ones do. No single event zooms by more than `notchFactor`.
 *
 * A pinch has its own proportion: its deltas are small and encode the finger scale, so following
 * them keeps the zoom under the fingers. A delta of a whole notch, or one in lines or pages, is
 * Ctrl + mouse wheel instead.
 */
function wheelZoomFactor(pixels: number, pinch: boolean, notchFactor: number): number {
  const isPinch = pinch && Math.abs(pixels) < PIXELS_PER_NOTCH;
  const exponent = isPinch ? -pixels / (PIXELS_PER_PINCH_E_FOLD * Math.log(notchFactor)) : -pixels / PIXELS_PER_NOTCH;
  return notchFactor ** Math.min(Math.max(exponent, -1), 1);
}

const defaultCompiledWheelBindings = compileWheelBindings(undefined);
const compiledWheelBindings = new WeakMap<ZoomWheelBindings, ReadonlyArray<CompiledWheelBinding>>();

function getCompiledWheelBindings(bindings: ZoomWheelBindings | undefined): ReadonlyArray<CompiledWheelBinding> {
  if (bindings == null) {
    return defaultCompiledWheelBindings;
  }
  let compiled = compiledWheelBindings.get(bindings);
  if (compiled == null) {
    compiled = compileWheelBindings(bindings);
    compiledWheelBindings.set(bindings, compiled);
  }
  return compiled;
}

/**
 * What a wheel event does. `capture` says whether the installer decides to claim the event by
 * whether its zooms and pans changed the viewport (see {@link installWheelGesture}).
 */
export type WheelGestureStep = ZoomGestureStep & { capture: boolean };

/**
 * Decides what a wheel event does: the binding it matches, and the zooms or pans that follow.
 */
export function wheelGestureStep(
  event: WheelEvent,
  config: WheelGestureConfig,
  geometry: Pick<ZoomGestureGeometry, 'pointerRegion' | 'plotFractions'>,
): WheelGestureStep {
  const step: WheelGestureStep = { ...emptyZoomGestureStep(), capture: false };
  // The browser is already scrolling the page with this gesture and ignores preventDefault.
  if (event.type !== 'wheel' || !event.cancelable) {
    return step;
  }
  const { axis, regions, zoomFactor, panStep, bindings } = config;
  const region = geometry.pointerRegion(event.clientX, event.clientY, event.target);
  if (region === 'outside' || !regions.includes(region)) {
    return step;
  }
  if (isInteractiveZoomTarget(event.target)) {
    return step;
  }
  const zoomKey = event.ctrlKey || event.metaKey;
  const pixels = wheelPixels(event);
  const action = wheelAction(region, event, pixels.dominant, getCompiledWheelBindings(bindings));
  if (action === 'conflict') {
    step.effects.push({ type: 'conflict', input: 'wheel' });
    return step;
  }
  const fractions = geometry.plotFractions(event.clientX, event.clientY);
  if (action == null || fractions == null) {
    return step;
  }
  const dimensions = ('zoom' in action ? action.zoom : action.pan).filter(d => axisIncludes(axis, d));
  if (dimensions.length === 0) {
    // With Ctrl or Cmd the reader addresses the chart; the browser would zoom or scroll the page instead.
    if (zoomKey) {
      step.effects.push({ type: 'preventDefault' });
    }
    return step;
  }
  step.matches.push('zoom' in action ? 'wheel.zoom' : 'wheel.pan');
  // Trackpads can report a horizontal-only swipe (deltaY === 0), and some platforms turn Shift + wheel
  // into deltaX, so the dominant delta decides the zoom direction and a one-dimensional pan.
  const delta = pixels[pixels.dominant];
  if (delta === 0) {
    return step;
  }
  step.capture = true;
  if ('zoom' in action) {
    const pinch = event.ctrlKey && !event.shiftKey && event.deltaMode === WheelEvent.DOM_DELTA_PIXEL;
    const zoomDelta = action.reverse ? -delta : delta;
    const factor = wheelZoomFactor(zoomDelta, pinch, zoomFactor);
    dimensions.forEach(dimension => step.effects.push({ type: 'zoom', dimension, factor, at: fractions[dimension] }));
  } else if (action.pan.length === 1) {
    const direction = action.reverse ? -1 : 1;
    dimensions.forEach(dimension => step.effects.push({ type: 'pan', dimension, delta: direction * delta * panStep }));
  } else if (dimensions.includes(pixels.dominant)) {
    // A two-dimensional pan follows both deltas, but only where the larger one can move: the small
    // sideways drift of a vertical swipe must not keep the page from scrolling.
    const direction = action.reverse ? -1 : 1;
    step.effects.push({ type: 'pan', dimension: pixels.dominant, delta: direction * delta * panStep });
    dimensions
      .filter(d => d !== pixels.dominant)
      .forEach(dimension =>
        step.effects.push({ type: 'pan', dimension, delta: direction * pixels[dimension] * panStep, ifChanged: true }),
      );
  }
  return step;
}

/**
 * Wheel / trackpad zoom and pan. By default only Ctrl/Cmd + wheel, a trackpad pinch and Shift + wheel
 * are handled; a plain wheel scrolls the page. {@link wheelGestureStep} decides what each event does.
 *
 * An event with Ctrl or Cmd is always cancelled over a handled region, so that the page neither
 * scrolls nor zooms. Without those keys, `preventDefault` is called only where the viewport changes:
 * at a limit the page scrolls, except for the rest of a continuous scroll that was changing the
 * viewport (so the page does not lurch the moment the limit is reached). That depends on the
 * viewport, so it is decided here, when the step's zooms and pans are applied.
 *
 * A pinch arrives as `wheel` events with `ctrlKey` set, indistinguishable from Ctrl + wheel. A
 * two-finger drag on a trackpad is indistinguishable from a plain wheel.
 */
export const installWheelGesture: ZoomGestureInstaller<WheelGestureConfig> = (api, getConfig) => {
  let lastCaptured = -Infinity;
  const warnConflict = createZoomConflictWarner();

  const onWheel = (event: WheelEvent) => {
    const step = wheelGestureStep(event, getConfig(), api);
    const changed = applyZoomGestureEffects(api, event, step.effects, { warnConflict });
    if (!step.capture) {
      return;
    }
    const zoomKey = event.ctrlKey || event.metaKey;
    const continuesCapturedScroll = event.timeStamp - lastCaptured < SCROLL_IDLE_TIMEOUT;
    if (!changed && !zoomKey && !continuesCapturedScroll) {
      return;
    }
    lastCaptured = event.timeStamp;
    event.preventDefault();
    if (changed) {
      api.refreshPointer(event.clientX, event.clientY);
    }
  };

  api.element.addEventListener('wheel', onWheel, { passive: false });
  return () => api.element.removeEventListener('wheel', onWheel);
};
