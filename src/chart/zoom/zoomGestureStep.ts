/**
 * What every zoom gesture's step function shares. A step decides what one input event does: which
 * binding it matches and which changes it makes. It reads the chart only through
 * {@link ZoomGestureGeometry} and changes nothing itself; the gesture installers apply its effects
 * with {@link applyZoomGestureEffects}. Keeping the decisions in steps lets other code replay events
 * through the very same logic the installed gestures run.
 */
import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import { ZoomViewport } from '../../util/zoom/viewport';
import { commitSelection } from './dragGesture';
import { SelectionRect, ZoomGestureApi, ZoomGestureOwner } from './ZoomGestureApi';

/** The read-only part of {@link ZoomGestureApi} that steps decide with. */
export type ZoomGestureGeometry = Pick<
  ZoomGestureApi,
  'element' | 'getOffset' | 'plotFractions' | 'plotPixels' | 'pointerRegion'
>;

/**
 * A `ZoomAndPan` binding an input event matched, named by its input and action: for example
 * `'wheel.zoom'` for Ctrl + wheel, or `'touch.doubleTap.reset'`. A match does not necessarily change
 * the viewport: a zoom may already be at its limit, for example.
 *
 * @experimental
 * @public
 */
export type ZoomGestureMatch =
  | `pointer.${'pan' | 'select' | 'reset' | 'zoomIn' | 'zoomOut'}`
  | `wheel.${'pan' | 'zoom'}`
  | `keyboard.${'panLeft' | 'panRight' | 'panUp' | 'panDown' | 'reset' | 'zoomIn' | 'zoomOut'}`
  | `touch.twoFingers.${'pan' | 'zoom'}`
  | 'touch.oneFingerDrag.pan'
  | `touch.doubleTap.${'reset' | 'zoomIn' | 'zoomOut'}`
  | `touch.doubleTapDrag.${'pan' | 'zoom' | 'select'}`;

/** One change a step decided on. Applied in order. */
export type ZoomGestureEffect =
  /** Claim the event: cancel its default action. */
  | { type: 'preventDefault' }
  | { type: 'zoom'; dimension: ZoomDimension; factor: number; at: number }
  /** `ifChanged`: only when an earlier zoom or pan of the same step changed the viewport. */
  | { type: 'pan'; dimension: ZoomDimension; delta: number; ifChanged?: boolean }
  | { type: 'reset'; axis: ZoomAxis }
  /** Move the tooltip to a position, or keep it on its data point without one. */
  | { type: 'refreshPointer'; clientX?: number; clientY?: number }
  | { type: 'selection'; rect: SelectionRect | null }
  /** Zoom into, or report, the selection between two plot fraction points. */
  | {
      type: 'commitSelection';
      dimensions: ReadonlyArray<ZoomDimension>;
      from: { x: number; y: number };
      to: { x: number; y: number };
    }
  /** Bindings of the same priority disagree for this input, so nothing else happens. */
  | { type: 'conflict'; input: string };

/** What a step decided for one event. */
export type ZoomGestureStep = {
  matches: ZoomGestureMatch[];
  effects: ZoomGestureEffect[];
};

export function emptyZoomGestureStep(): ZoomGestureStep {
  return { matches: [], effects: [] };
}

/** Whether an effect changes the viewport or the selection, as opposed to only claiming the event. */
function isAction(effect: ZoomGestureEffect): boolean {
  switch (effect.type) {
    case 'zoom':
    case 'pan':
    case 'reset':
    case 'commitSelection':
      return true;
    case 'selection':
      return effect.rect != null;
    default:
      return false;
  }
}

/**
 * The gesture that acts on each input event. The listeners of every installed gesture receive the
 * event, and without this two gestures bound to the same input would both act on it: one wheel notch
 * would zoom twice. Listeners run in the order they were added, so the gesture installed first wins,
 * as in `selectZoomGestureSettings`.
 */
const eventOwners = new WeakMap<Event, ZoomGestureOwner>();

/** Start a new dispatch, even if the caller reused the same Event object. */
export function resetZoomGestureClaim(event: Event): void {
  eventOwners.delete(event);
}

/** Whether a zoom gesture other than `owner` already acted on `event`. */
export function isClaimedByAnotherZoomGesture(event: Event, owner: ZoomGestureOwner): boolean {
  const claimedBy = eventOwners.get(event);
  return claimedBy != null && claimedBy !== owner;
}

/**
 * Claims `event` for `owner` when the step acts on it. Returns false, after warning, when another
 * gesture already acted on it.
 */
function claimEvent(event: Event, step: ZoomGestureStep, owner: ZoomGestureOwner): boolean {
  if (step.matches.length === 0 && !step.effects.some(isAction)) {
    return true;
  }
  if (isClaimedByAnotherZoomGesture(event, owner)) {
    owner.warnDuplicate(step.matches.length > 0 ? step.matches.join(', ') : event.type);
    return false;
  }
  eventOwners.set(event, owner);
  return true;
}

/**
 * Applies the effects of a step to the chart. If another gesture claimed the event, this gesture
 * can still clear its own selection overlay.
 * Returns whether a zoom or pan changed the viewport.
 */
export function applyZoomGestureEffects(
  api: ZoomGestureApi,
  event: Event,
  step: ZoomGestureStep,
  { owner, onSelect }: { owner: ZoomGestureOwner; onSelect?: (selection: ZoomViewport) => void },
): boolean {
  if (!claimEvent(event, step, owner)) {
    if (step.effects.some(effect => effect.type === 'selection' && effect.rect == null)) {
      api.setSelection(null);
    }
    return false;
  }
  let changed = false;
  step.effects.forEach(effect => {
    switch (effect.type) {
      case 'preventDefault':
        if (event.cancelable) {
          event.preventDefault();
        }
        break;
      case 'zoom':
        changed = api.zoomBy(effect.dimension, effect.factor, effect.at) || changed;
        break;
      case 'pan':
        if (!effect.ifChanged || changed) {
          changed = api.panBy(effect.dimension, effect.delta) || changed;
        }
        break;
      case 'reset':
        api.reset(effect.axis);
        break;
      case 'refreshPointer':
        if (effect.clientX == null || effect.clientY == null) {
          api.refreshPointer();
        } else {
          api.refreshPointer(effect.clientX, effect.clientY);
        }
        break;
      case 'selection':
        api.setSelection(effect.rect);
        break;
      case 'commitSelection':
        commitSelection(api, effect.dimensions, effect.from, effect.to, onSelect);
        break;
      case 'conflict':
        owner.warnConflict(effect.input);
        break;
      default:
    }
  });
  return changed;
}
