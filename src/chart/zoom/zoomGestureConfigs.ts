import { ZoomViewport } from '../../util/zoom/viewport';
import { DoubleClickGestureConfig } from './doubleClickGesture';
import { PointerGestureConfig, PointerGestureState } from './pointerGesture';
import { ZoomPointerGestureSettings } from './zoomGestureSettings';

/**
 * The configs of the gestures behind the `pointer` settings. `ZoomAndPan` installs gestures with
 * them, and the gesture matcher replays events with them, so both decide alike.
 */
export function pointerGestureConfig(
  settings: ZoomPointerGestureSettings,
  pointerState: PointerGestureState,
  onSelect?: (selection: ZoomViewport) => void,
): PointerGestureConfig {
  return {
    axis: settings.axis,
    maxZoom: settings.maxZoom,
    regions: settings.regions,
    // A selection is a window of the plot, so it always starts there.
    selectRegions: ['plot'],
    bindings: settings.bindings,
    pointerState,
    onSelect,
  };
}

export function doubleClickGestureConfig(
  settings: ZoomPointerGestureSettings,
  pointerState: PointerGestureState,
): DoubleClickGestureConfig {
  return {
    axis: settings.axis,
    maxZoom: settings.maxZoom,
    zoomFactor: settings.zoomFactor,
    bindings: settings.bindings,
    pointerState,
  };
}
