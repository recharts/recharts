import { ZoomDimension } from '../../state/zoomSlice';
import {
  axisIncludes,
  bindingAxis,
  chooseZoomBinding,
  createZoomGestureOwner,
  isInteractiveZoomTarget,
  matchesZoomModifiers,
  ZoomAxisBinding,
  ZoomBindingMatch,
  ZoomGestureInstaller,
  ZoomModifierBinding,
} from './ZoomGestureApi';
import { DragRegion, regionOfAxis } from './dragGesture';
import type { ChartRegion } from './zoomGestureSettings';
import { applyZoomGestureEffects, emptyZoomGestureStep, ZoomGestureGeometry, ZoomGestureStep } from './zoomGestureStep';

/**
 * Wheel input that zooms the dimensions of its `axis` around the pointer.
 *
 * @experimental
 * @public
 */
export type ZoomWheelZoomBinding = ZoomModifierBinding &
  ZoomAxisBinding & {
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
 * Wheel input that pans the dimensions of its `axis`. With `xy` it pans x by the horizontal delta and
 * y by the vertical one, as a trackpad reports them. With `x` or `y`, a binding with modifiers pans
 * that dimension by the larger delta, whichever its direction, so a mouse wheel can pan either
 * dimension depending on the modifiers held; a binding without modifiers pans it only by its own
 * delta, and leaves a scroll in the other direction to the page. Over an axis band it pans only that
 * axis, by the larger delta.
 *
 * @experimental
 * @public
 */
export type ZoomWheelPanBinding = ZoomModifierBinding &
  ZoomAxisBinding & {
    /**
     * Reverse the pan direction. Like {@link ZoomWheelZoomBinding.reverse}, this applies on top of the
     * operating system's scroll direction setting. @defaultValue false
     */
    reverse?: boolean;
  };

/**
 * Wheel inputs for zoom and pan. Every action lists its bindings; an empty list disables it. To
 * change one action and keep the others, spread {@link defaultZoomWheelBindings}.
 *
 * @experimental
 * @public
 */
export type ZoomWheelBindings = {
  zoom: ReadonlyArray<ZoomWheelZoomBinding>;
  pan: ReadonlyArray<ZoomWheelPanBinding>;
};

/**
 * Default wheel bindings for {@link ZoomAndPan}: Ctrl or Cmd + wheel zooms both dimensions, Shift +
 * wheel pans x, and Ctrl or Cmd + Shift + wheel pans y.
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
  /** Deepest zoom-in, as a zoom factor: `25` shows a 25th of the axis. */
  maxZoom: number;
  /** Where the wheel is handled. Elsewhere the page scrolls as usual. */
  regions: ReadonlyArray<ChartRegion>;
  /** Zoom factor per wheel notch; `1.15` zooms in by 15%. Must be greater than 1. */
  zoomFactor: number;
  /** Fraction of the visible window panned per pixel of wheel delta. */
  panStep: number;
  /** The wheel bindings, the same in every configured region. */
  bindings: ZoomWheelBindings;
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
  | { zoom: ReadonlyArray<ZoomDimension>; reverse: boolean }
  | {
      pan: ReadonlyArray<ZoomDimension>;
      reverse: boolean;
      /** Whether a pan of one dimension follows the larger delta, whichever its direction. */
      anyDelta: boolean;
    };

/** A wheel binding with its defaults applied, and whether it needs any modifier. */
type WheelBindingOptions = Required<Omit<ZoomWheelPanBinding, keyof ZoomModifierBinding>> & { hasModifiers: boolean };

function wheelBindingOptions(binding: ZoomWheelZoomBinding | ZoomWheelPanBinding): WheelBindingOptions {
  return {
    axis: bindingAxis(binding),
    reverse: binding.reverse ?? false,
    hasModifiers: (binding.modifiers?.length ?? 0) > 0,
  };
}

type CompiledWheelBinding = ZoomModifierBinding & ZoomBindingMatch<'zoom' | 'pan', WheelBindingOptions>;

function compileWheelBindings(bindings: ZoomWheelBindings): ReadonlyArray<CompiledWheelBinding> {
  return [
    ...bindings.zoom.map(binding => ({
      action: 'zoom' as const,
      binding: wheelBindingOptions(binding),
      modifiers: binding.modifiers,
    })),
    ...bindings.pan.map(binding => ({
      action: 'pan' as const,
      binding: wheelBindingOptions(binding),
      modifiers: binding.modifiers,
    })),
  ];
}

function wheelAction(
  region: DragRegion,
  event: WheelEvent,
  bindings: ReadonlyArray<CompiledWheelBinding>,
): WheelAction | 'conflict' | null {
  const candidates = bindings.filter(binding => matchesZoomModifiers(event, binding.modifiers));
  const selected = chooseZoomBinding(
    candidates,
    (first, second) => first.reverse === second.reverse && first.axis === second.axis,
  );
  if (selected == null || selected === 'conflict') {
    return selected;
  }

  const { axis } = selected.binding;
  const regionDimensions: ReadonlyArray<ZoomDimension> =
    region === 'plot' ? ['x', 'y'] : [region === 'xAxis' ? 'x' : 'y'];
  const dimensions = regionDimensions.filter(d => axisIncludes(axis, d));
  if (selected.action === 'zoom') {
    return { zoom: dimensions, reverse: selected.binding.reverse };
  }
  return {
    pan: dimensions,
    reverse: selected.binding.reverse,
    anyDelta: region !== 'plot' || selected.binding.hasModifiers,
  };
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

const compiledWheelBindings = new WeakMap<ZoomWheelBindings, ReadonlyArray<CompiledWheelBinding>>();

function getCompiledWheelBindings(bindings: ZoomWheelBindings): ReadonlyArray<CompiledWheelBinding> {
  let compiled = compiledWheelBindings.get(bindings);
  if (compiled == null) {
    compiled = compileWheelBindings(bindings);
    compiledWheelBindings.set(bindings, compiled);
  }
  return compiled;
}

/**
 * What a wheel event does. `capture` says whether the installer decides to claim the event by
 * whether its zooms and pans changed the viewport (see {@link installWheelGesture}). `overBrush` says
 * that the pointer is not at a position of the plot, so the tooltip must not move to it.
 */
export type WheelGestureStep = ZoomGestureStep & { capture: boolean; overBrush: boolean };

/**
 * Decides what a wheel event does: the binding it matches, and the zooms or pans that follow.
 */
export function wheelGestureStep(
  event: WheelEvent,
  config: WheelGestureConfig,
  geometry: Pick<ZoomGestureGeometry, 'pointerRegion' | 'plotFractions' | 'brushAxis'>,
): WheelGestureStep {
  const step: WheelGestureStep = { ...emptyZoomGestureStep(), capture: false, overBrush: false };
  // The browser is already scrolling the page with this gesture and ignores preventDefault.
  if (event.type !== 'wheel' || !event.cancelable) {
    return step;
  }
  const { regions, zoomFactor, panStep, bindings } = config;
  const region = geometry.pointerRegion(event.clientX, event.clientY, event.target);
  if (region === 'outside' || !regions.includes(region)) {
    return step;
  }
  if (isInteractiveZoomTarget(event.target, region)) {
    return step;
  }
  const zoomKey = event.ctrlKey || event.metaKey;
  const pixels = wheelPixels(event);
  step.overBrush = region === 'brush';
  const action = wheelAction(regionOfAxis(region, geometry), event, getCompiledWheelBindings(bindings));
  if (action === 'conflict') {
    step.effects.push({ type: 'conflict', input: 'wheel' });
    return step;
  }
  const fractions = geometry.plotFractions(event.clientX, event.clientY, event.target);
  if (action == null || fractions == null) {
    return step;
  }
  const dimensions = 'zoom' in action ? action.zoom : action.pan;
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
  } else if (dimensions.length === 1 && action.anyDelta) {
    const direction = (action.reverse ? -1 : 1) * (step.overBrush ? geometry.brushAxis().panRight : 1);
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
  const owner = createZoomGestureOwner(api.element);

  const onWheel = (event: WheelEvent) => {
    const step = wheelGestureStep(event, getConfig(), api);
    const changed = applyZoomGestureEffects(api, event, step, { owner });
    if (!step.capture || owner.isClaimedByAnother(event)) {
      return;
    }
    const zoomKey = event.ctrlKey || event.metaKey;
    const continuesCapturedScroll = event.timeStamp - lastCaptured < SCROLL_IDLE_TIMEOUT;
    if (!changed && !zoomKey && !continuesCapturedScroll) {
      return;
    }
    lastCaptured = event.timeStamp;
    event.preventDefault();
    if (changed && step.overBrush) {
      api.refreshPointer();
    } else if (changed) {
      api.refreshPointer(event.clientX, event.clientY);
    }
  };

  api.element.addEventListener('wheel', owner.resetClaim, { capture: true, passive: true });
  api.element.addEventListener('wheel', onWheel, { passive: false });
  return () => {
    api.element.removeEventListener('wheel', owner.resetClaim, true);
    api.element.removeEventListener('wheel', onWheel);
  };
};
