import { ZoomViewport } from '../../util/zoom/viewport';
import { DoubleClickGestureConfig } from './doubleClickGesture';
import { PointerGestureConfig, PointerGestureState, ResolvedPointerBindings } from './pointerGesture';
import { ZoomPointerGestureSettings } from './zoomGestureSettings';

/**
 * The configs of the gestures behind the `pointer` settings. `ZoomAndPan` installs gestures with
 * them, and the gesture matcher replays events with them, so both decide alike. `bindings` are the
 * resolved `settings.bindings`, passed in so callers can memoize the resolution.
 */
export function pointerGestureConfig(
  settings: ZoomPointerGestureSettings,
  bindings: ResolvedPointerBindings,
  pointerState: PointerGestureState,
  onSelect?: (selection: ZoomViewport) => void,
): PointerGestureConfig {
  return {
    axis: settings.axis,
    regions: settings.regions,
    // A selection is a window of the plot, so it always starts there.
    selectRegions: ['plot'],
    bindings,
    pointerState,
    onSelect,
  };
}

export function doubleClickGestureConfig(
  settings: ZoomPointerGestureSettings,
  bindings: ResolvedPointerBindings,
  pointerState: PointerGestureState,
): DoubleClickGestureConfig {
  return { axis: settings.axis, zoomFactor: settings.zoomFactor, bindings, pointerState };
}
