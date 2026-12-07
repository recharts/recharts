import { ZoomAxis } from '../../state/zoomSlice';
import {
  chooseZoomBinding,
  createZoomConflictWarner,
  isInteractiveZoomTarget,
  matchesZoomModifiers,
  ZoomBindingMatch,
  ZoomGestureInstaller,
} from './ZoomGestureApi';
import { regionDimensions } from './dragGesture';
import {
  CLICK_MOVEMENT_TOLERANCE,
  PointerGestureState,
  ResolvedPointerBindings,
  ZoomPointerClickBinding,
} from './pointerGesture';

export type DoubleClickGestureConfig = {
  /** Which dimensions clicks may change. */
  axis: ZoomAxis;
  zoomFactor: number;
  bindings: ResolvedPointerBindings;
  pointerState?: PointerGestureState;
};

/**
 * A native dblclick may be a MouseEvent without pointerType. Use the preceding pointerdown only
 * when both events are trusted and their target and coordinates agree. WebKit can also report a
 * touch-generated click as a mouse pointer; a matching touch press identifies it correctly.
 */
export function clickPointerType(
  event: Pick<MouseEvent, 'target' | 'clientX' | 'clientY' | 'timeStamp' | 'isTrusted'> & { pointerType?: unknown },
  state: PointerGestureState | undefined,
): string | undefined {
  const reportedType =
    typeof event.pointerType === 'string' && event.pointerType !== '' ? event.pointerType : undefined;
  if (reportedType != null && reportedType !== 'mouse') {
    return reportedType;
  }
  const pointer = state?.lastPointer;
  if (
    pointer == null ||
    !event.isTrusted ||
    !pointer.trusted ||
    pointer.pointerType === '' ||
    event.timeStamp < pointer.timeStamp ||
    event.timeStamp - pointer.timeStamp > 1000 ||
    Math.hypot(event.clientX - pointer.clientX, event.clientY - pointer.clientY) > CLICK_MOVEMENT_TOLERANCE
  ) {
    return reportedType;
  }
  if (
    pointer.target !== event.target &&
    !(
      pointer.target instanceof Node &&
      event.target instanceof Node &&
      (pointer.target.contains(event.target) || event.target.contains(pointer.target))
    )
  ) {
    return reportedType;
  }
  return reportedType == null || pointer.pointerType === 'touch' ? pointer.pointerType : reportedType;
}

/**
 * Configurable mouse and pen clicks, including the default double-click reset. Interactive targets
 * retain their own behavior.
 */
export const installDoubleClickGesture: ZoomGestureInstaller<DoubleClickGestureConfig> = (api, getConfig) => {
  const warnConflict = createZoomConflictWarner();
  const onClick = (event: MouseEvent) => {
    const { axis, zoomFactor, pointerState, bindings } = getConfig();
    if (event.button !== 0 || pointerState?.dragged) {
      return;
    }
    if (isInteractiveZoomTarget(event.target)) {
      return;
    }
    const region = api.pointerRegion(event.clientX, event.clientY, event.target);
    if (region !== 'plot' && region !== 'xAxis' && region !== 'yAxis') {
      return;
    }
    const pointerType = clickPointerType(event, pointerState);
    if (pointerType === 'touch') {
      return;
    }
    const candidates: Array<ZoomBindingMatch<'zoomIn' | 'zoomOut' | 'reset', ZoomPointerClickBinding>> = [];
    (['zoomIn', 'zoomOut', 'reset'] as const).forEach(action => {
      bindings[action].forEach(binding => {
        if (
          binding.kind === event.type &&
          (binding.pointerType == null || binding.pointerType === pointerType) &&
          matchesZoomModifiers(event, binding.modifiers)
        ) {
          candidates.push({ action, binding, explicit: bindings.explicit[action] ?? false });
        }
      });
    });
    const selected = chooseZoomBinding(candidates, () => true);
    if (selected === 'conflict') {
      warnConflict(`pointer ${event.type}`);
      return;
    }
    if (selected == null) {
      return;
    }
    if (selected.action === 'reset') {
      api.reset(axis);
    } else {
      const fractions = api.plotFractions(event.clientX, event.clientY);
      if (fractions == null) {
        return;
      }
      const dimensions = regionDimensions(region, axis);
      if (dimensions.length === 0) {
        return;
      }
      const factor = selected.action === 'zoomIn' ? zoomFactor : 1 / zoomFactor;
      dimensions.forEach(dimension => api.zoomBy(dimension, factor, fractions[dimension]));
    }
    api.refreshPointer(event.clientX, event.clientY);
  };

  api.element.addEventListener('click', onClick);
  api.element.addEventListener('dblclick', onClick);
  return () => {
    api.element.removeEventListener('click', onClick);
    api.element.removeEventListener('dblclick', onClick);
  };
};
