import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import { AxisViewport } from '../../util/zoom/viewport';
import { warn } from '../../util/LogUtils';

/**
 * A modifier used in a zoom gesture binding. Modifiers match exactly, regardless of their order.
 *
 * The names are the modifier key values of the UI Events specification, as browsers report them
 * through `getModifierState`: https://www.w3.org/TR/uievents-key/#keys-modifier
 *
 * - `Control`: the Ctrl key, on every operating system.
 * - `Alt`: the Alt key; on macOS, the Option (⌥) key.
 * - `Meta`: on macOS, the Command (⌘) key; on Windows, the Windows (⊞) key.
 * - `Shift`: the Shift key.
 * - `AltGraph`: the AltGr key of many keyboard layouts outside the US, usually the right Alt key.
 *   When an event reports AltGraph, the browser's accompanying Control and Alt flags are treated as
 *   part of AltGraph rather than separate modifiers.
 *
 * @experimental
 * @public
 */
export type ZoomGestureModifier = 'Shift' | 'Control' | 'Alt' | 'Meta' | 'AltGraph';

/**
 * Modifiers required by a zoom gesture. Omission or an empty array means no modifiers.
 *
 * @experimental
 * @public
 */
export type ZoomModifierBinding = {
  modifiers?: ReadonlyArray<ZoomGestureModifier>;
};

type ModifierEvent = {
  shiftKey: boolean;
  ctrlKey: boolean;
  altKey: boolean;
  metaKey: boolean;
  getModifierState?: (key: string) => boolean;
};

const MODIFIERS: ReadonlyArray<ZoomGestureModifier> = ['Control', 'Alt', 'AltGraph', 'Shift', 'Meta'];

/** AltGraph can also set Ctrl and Alt in browser events; those flags are not separate modifiers. */
export function matchesZoomModifiers(
  event: ModifierEvent,
  modifiers: ReadonlyArray<ZoomGestureModifier> = [],
): boolean {
  const altGraph = event.getModifierState?.('AltGraph') ?? false;
  return (
    modifiers.includes('Shift') === Boolean(event.shiftKey) &&
    modifiers.includes('Control') === (Boolean(event.ctrlKey) && !altGraph) &&
    modifiers.includes('Alt') === (Boolean(event.altKey) && !altGraph) &&
    modifiers.includes('Meta') === Boolean(event.metaKey) &&
    modifiers.includes('AltGraph') === altGraph
  );
}

export function sameZoomModifiers(
  first: ReadonlyArray<ZoomGestureModifier> = [],
  second: ReadonlyArray<ZoomGestureModifier> = [],
): boolean {
  return MODIFIERS.every(modifier => first.includes(modifier) === second.includes(modifier));
}

/**
 * Which dimensions of the viewport a zoom gesture binding changes. Over an axis band the binding
 * changes only that axis, and does nothing when `axis` leaves it out.
 *
 * @experimental
 * @public
 */
export type ZoomAxisBinding = {
  /** @defaultValue 'xy' */
  axis?: ZoomAxis;
};

/** The axis of a binding, with its default applied. */
export function bindingAxis(binding: ZoomAxisBinding): ZoomAxis {
  return binding.axis ?? 'xy';
}

/** Whether two bindings change the same dimensions. */
export function sameBindingAxis(first: ZoomAxisBinding, second: ZoomAxisBinding): boolean {
  return bindingAxis(first) === bindingAxis(second);
}

export type ZoomBindingMatch<Action extends string, Binding> = {
  action: Action;
  binding: Binding;
};

/**
 * Picks the binding an input runs. Ambiguous bindings are not handled, rather than running two
 * actions or making the result depend on listener order.
 */
export function chooseZoomBinding<Action extends string, Binding>(
  candidates: ReadonlyArray<ZoomBindingMatch<Action, Binding>>,
  sameAction: (first: Binding, second: Binding) => boolean,
): ZoomBindingMatch<Action, Binding> | 'conflict' | null {
  const first = candidates[0];
  if (first == null) {
    return null;
  }
  if (
    candidates.some(candidate => candidate.action !== first.action || !sameAction(first.binding, candidate.binding))
  ) {
    return 'conflict';
  }
  return first;
}

/**
 * One installed gesture, as the effects it applies know it: input events are claimed in its name,
 * and it warns once per input for its lifetime.
 */
export type ZoomGestureOwner = {
  claim: (event: Event) => void;
  isClaimedByAnother: (event: Event) => boolean;
  /** Run in capture before the gesture listeners compete during bubbling, including on redispatch. */
  resetClaim: (event: Event) => void;
  /** Its own bindings disagree for this input. */
  warnConflict: (input: string) => void;
  /** Another gesture already handled this input. */
  warnDuplicate: (input: string) => void;
};

// A bubbling event can reach multiple charts. Only gestures on the same wrapper compete.
const ownersByChart = new WeakMap<HTMLElement, WeakMap<Event, ZoomGestureOwner>>();

export function createZoomGestureOwner(element: HTMLElement): ZoomGestureOwner {
  let claims = ownersByChart.get(element);
  if (claims == null) {
    claims = new WeakMap();
    ownersByChart.set(element, claims);
  }
  const warned = new Set<string>();
  const warnOnce = (key: string, format: string, input: string): void => {
    if (!warned.has(key)) {
      warned.add(key);
      warn(false, format, input);
    }
  };
  const owner: ZoomGestureOwner = {
    claim: event => claims.set(event, owner),
    isClaimedByAnother: event => {
      const claimedBy = claims.get(event);
      return claimedBy != null && claimedBy !== owner;
    },
    resetClaim: event => claims.delete(event),
    warnConflict: input =>
      warnOnce(`conflict ${input}`, 'Conflicting zoom gesture bindings for %s; no action was performed.', input),
    warnDuplicate: input =>
      warnOnce(
        `duplicate ${input}`,
        'Two zoom gestures handle %s; only the one installed first acts on it. Switch it off on the other.',
        input,
      ),
  };
  return owner;
}

/**
 * A drag-to-zoom selection rectangle, in chart-wrapper pixel coordinates.
 */
export type SelectionRect = { x: number; y: number; width: number; height: number };

/**
 * Which region of the chart a pointer is over: a Brush, the plot area, one of the axis bands around it,
 * or outside the chart entirely. Lets gestures scope themselves (e.g. wheel over the x-axis zooms x).
 */
export type PointerRegion = 'plot' | 'xAxis' | 'yAxis' | 'brush' | 'outside';

/**
 * The single surface every zoom gesture module talks to. {@link useZoomApi} builds it; the gesture
 * modules stay thin DOM-only code and never touch Redux, refs or the zoom maths directly.
 *
 * Every method acts on one dimension unconditionally. Which dimensions a gesture may change is that
 * gesture's own configuration (see {@link ZoomAxis}), not the api's.
 */
export type ZoomGestureApi = {
  /** The chart wrapper element gestures attach their listeners to. */
  element: HTMLElement;
  /** Plot area position and size, or undefined before it is measured. */
  getOffset: () => { left: number; top: number; width: number; height: number } | undefined;
  /**
   * Maps a pointer's client coordinates to wrapper-relative pixels. Like {@link getOffset}, these are
   * the chart's own pixels: a CSS `transform: scale` on the chart is divided out, as in
   * `getRelativeCoordinate`, but without rounding.
   */
  chartPixels: (clientX: number, clientY: number) => { x: number; y: number };
  /**
   * Maps a pointer's client coordinates to fractions `0..1` of the visible window, per dimension, in
   * the direction of the axis domain (so on a normal value y axis, the bottom of the plot is `0`).
   * Returns null when the plot is not measured yet.
   *
   * A Brush shows the whole axis, so with a `target` inside one, the fraction along its axis is where
   * the position under the pointer is in the visible window, or the nearest edge of that window.
   */
  plotFractions: (clientX: number, clientY: number, target?: EventTarget | null) => { x: number; y: number } | null;
  /** Maps a pointer's client coordinates to wrapper-relative pixels, clamped to the plot area. */
  plotPixels: (clientX: number, clientY: number) => { x: number; y: number } | null;
  /** Which region (Brush / plot / axis band / outside) the pointer is over. */
  pointerRegion: (clientX: number, clientY: number, target?: EventTarget | null) => PointerRegion;
  /**
   * The axis band that a Brush acts for, and the sign of the {@link panBy} delta that moves the window of
   * the Brush to the right, when the gesture has the same axis as the Brush. They differ from the axis
   * itself only in a vertical chart with a flipped y axis: the Brush is not parallel to that axis, and
   * always starts at its left end.
   */
  brushAxis: () => { region: 'xAxis' | 'yAxis'; panRight: 1 | -1 };
  /**
   * Zoom one dimension by `factor` (>1 in) around `plotFocus`, a {@link plotFractions} value.
   * Returns whether the viewport changed; it does not at a zoom limit.
   */
  zoomBy: (dimension: ZoomDimension, factor: number, plotFocus: number) => boolean;
  /**
   * Pan one dimension by `delta`, a fraction of the visible window. Positive moves the visible window
   * toward the right (x) or the bottom (y) of the screen, whatever the axis orientation, so gestures
   * never need to know whether an axis is reversed. Returns whether the viewport changed; it does not
   * when the window is already at that edge.
   */
  panBy: (dimension: ZoomDimension, delta: number) => boolean;
  /**
   * The viewport that selecting `[from, to]` ({@link plotFractions} values) would zoom one dimension
   * to, respecting the zoom limits. Apply it with {@link setAxisViewport}, or report it.
   */
  selectionToViewport: (dimension: ZoomDimension, from: number, to: number) => AxisViewport | null;
  /** Replace the viewport of one dimension. */
  setAxisViewport: (dimension: ZoomDimension, viewport: AxisViewport) => void;
  /** Reset the given dimensions to the most zoomed-out viewport the limits allow. */
  reset: (axis: ZoomAxis) => void;
  /**
   * Refresh the active tooltip after a zoom change, at the given pointer position, or at the active
   * tooltip's own position when called without one (e.g. after a pan with no pointer event).
   */
  refreshPointer: (clientX?: number, clientY?: number) => void;
  /** Clear hover when a gesture takes ownership of the pointer. */
  clearPointerTooltip: () => void;
  /** Show or clear the drag selection rectangle. */
  setSelection: (rect: SelectionRect | null) => void;
};

/**
 * A gesture installer attaches its DOM listeners and returns a cleanup function. Installing a gesture
 * is what enables it; its configuration is read through `getConfig` at event time, so changing it does
 * not interrupt a gesture in progress.
 */
export type ZoomGestureInstaller<Config> = (api: ZoomGestureApi, getConfig: () => Config) => () => void;

/** Whether a binding with `axis` may change `dimension`. */
export function axisIncludes(axis: ZoomAxis, dimension: ZoomDimension): boolean {
  return axis === 'xy' || axis === dimension;
}

const INTERACTIVE_ZOOM_TARGET_SELECTOR = [
  'a[href]',
  'button',
  'input',
  'select',
  'textarea',
  'summary',
  '[contenteditable=""]',
  '[contenteditable="true"]',
  '[role="button"]',
  '[role="link"]',
  '[role="textbox"]',
  '[role="checkbox"]',
  '[role="radio"]',
  '[role="switch"]',
  '[role="menuitem"]',
  '[role="slider"]',
  '[role="scrollbar"]',
  '[data-recharts-zoom-interaction-island]',
].join(', ');

/**
 * Whether an event target is (inside) an interactive element that keeps its native pointer and wheel
 * behavior, such as a button rendered in the chart. The data attribute is a public behavior hook for custom
 * interactive elements; it is experimental while zoom and pan is experimental.
 * In the `brush` region the Brush itself and its
 * travellers, which are sliders, do not count: they are that region. What surrounds the Brush still does.
 */
export function isInteractiveZoomTarget(target: EventTarget | null, region?: PointerRegion): boolean {
  let interactive = target instanceof Element ? target.closest(INTERACTIVE_ZOOM_TARGET_SELECTOR) : null;
  while (region === 'brush' && interactive?.matches('.recharts-brush, .recharts-brush-traveller')) {
    interactive = interactive.parentElement?.closest(INTERACTIVE_ZOOM_TARGET_SELECTOR) ?? null;
  }
  return interactive != null;
}
