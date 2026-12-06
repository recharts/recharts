import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import {
  chooseZoomBinding,
  createZoomConflictWarner,
  isInteractiveZoomTarget,
  matchesZoomModifiers,
  ZoomBindingMatch,
  ZoomGestureInstaller,
  ZoomModifierBinding,
} from './ZoomGestureApi';
import { ZoomViewport } from '../../util/zoom/viewport';
import {
  commitSelection,
  DragRegion,
  getSelectionRect,
  isDragRegion,
  panWithDrag,
  regionDimensions,
} from './dragGesture';

export type { DragRegion };

/** Maximum pointer movement in CSS pixels that can still count as a click. */
export const CLICK_MOVEMENT_TOLERANCE = 4;

/**
 * A primary-button drag from a mouse or pen. Omit `pointerType` to accept either.
 *
 * @experimental
 * @public
 */
export type ZoomPointerDragBinding = ZoomModifierBinding & {
  kind: 'drag';
  pointerType?: 'mouse' | 'pen';
};

/**
 * A primary-button click or native double-click from a mouse or pen. Omit `pointerType` to accept
 * either, including events for which the browser does not report the pointer type.
 *
 * @experimental
 * @public
 */
export type ZoomPointerClickBinding = ZoomModifierBinding & {
  kind: 'click' | 'dblclick';
  pointerType?: 'mouse' | 'pen';
};

/**
 * Mouse and pen inputs for zoom actions. A supplied list replaces that action's defaults; an empty
 * list disables it. Omitted actions retain their defaults. Click actions are ignored if the pointer
 * moves more than 4 CSS pixels from its press position. An unbound press does not prevent another
 * pointer from starting a drag, which remains owned by that pointer until it ends.
 *
 * @experimental
 * @public
 */
export type ZoomPointerBindings = {
  pan?: ReadonlyArray<ZoomPointerDragBinding>;
  select?: ReadonlyArray<ZoomPointerDragBinding>;
  zoomIn?: ReadonlyArray<ZoomPointerClickBinding>;
  zoomOut?: ReadonlyArray<ZoomPointerClickBinding>;
  reset?: ReadonlyArray<ZoomPointerClickBinding>;
};

/**
 * Default mouse and pen bindings for {@link ZoomAndPan}, with its default boolean props.
 *
 * @experimental
 * @public
 */
export const defaultZoomPointerBindings = {
  pan: [{ kind: 'drag' }],
  select: [{ kind: 'drag', modifiers: ['Shift'] }],
  zoomIn: [],
  zoomOut: [],
  reset: [{ kind: 'dblclick' }],
} as const satisfies ZoomPointerBindings;

type PointerAction = keyof ZoomPointerBindings;

export type ResolvedPointerBindings = {
  pan: ReadonlyArray<ZoomPointerDragBinding>;
  select: ReadonlyArray<ZoomPointerDragBinding>;
  zoomIn: ReadonlyArray<ZoomPointerClickBinding>;
  zoomOut: ReadonlyArray<ZoomPointerClickBinding>;
  reset: ReadonlyArray<ZoomPointerClickBinding>;
  explicit: Partial<Record<PointerAction, boolean>>;
};

export function resolvePointerBindings(
  bindings: ZoomPointerBindings | undefined,
  pan: boolean,
  dragToZoom: boolean,
  doubleClickReset: boolean,
): ResolvedPointerBindings {
  let defaultSelect: ReadonlyArray<ZoomPointerDragBinding> = [];
  if (dragToZoom) {
    defaultSelect = pan ? defaultZoomPointerBindings.select : [{ kind: 'drag' }];
  }
  return {
    pan: bindings?.pan ?? (pan ? defaultZoomPointerBindings.pan : []),
    select: bindings?.select ?? defaultSelect,
    zoomIn: bindings?.zoomIn ?? defaultZoomPointerBindings.zoomIn,
    zoomOut: bindings?.zoomOut ?? defaultZoomPointerBindings.zoomOut,
    reset: bindings?.reset ?? (doubleClickReset ? defaultZoomPointerBindings.reset : []),
    explicit: {
      pan: bindings?.pan != null,
      select: bindings?.select != null,
      zoomIn: bindings?.zoomIn != null,
      zoomOut: bindings?.zoomOut != null,
      reset: bindings?.reset != null,
    },
  };
}

export type PointerGestureState = {
  lastPointer: {
    pointerType: string;
    target: EventTarget | null;
    clientX: number;
    clientY: number;
    timeStamp: number;
    trusted: boolean;
  } | null;
  dragged: boolean;
};

export type PointerGestureConfig = {
  /** Which dimensions the drag may change. */
  axis: ZoomAxis;
  /**
   * Where a drag may start. A drag on the plot changes every dimension of `axis`; a drag on an axis
   * band changes only that axis.
   */
  regions: ReadonlyArray<DragRegion>;
  /** Where selection may start; defaults to `regions`. */
  selectRegions?: ReadonlyArray<DragRegion>;
  /** For `select`: report the selected window here instead of zooming into it. */
  onSelect?: (selection: ZoomViewport) => void;
  /** Shared with the click gesture so a drag does not also trigger a click action. */
  pointerState?: PointerGestureState;
  bindings: ResolvedPointerBindings;
};

function dragAction(
  event: PointerEvent,
  region: DragRegion,
  config: PointerGestureConfig,
): 'pan' | 'select' | 'conflict' | null {
  const { bindings } = config;
  const candidates: Array<ZoomBindingMatch<'pan' | 'select', ZoomPointerDragBinding>> = [];
  (['pan', 'select'] as const).forEach(action => {
    if (action === 'select' && !(config.selectRegions ?? config.regions).includes(region)) {
      return;
    }
    bindings[action].forEach(binding => {
      if (
        (binding.pointerType == null || binding.pointerType === event.pointerType) &&
        matchesZoomModifiers(event, binding.modifiers)
      ) {
        candidates.push({ action, binding, explicit: bindings.explicit[action] ?? false });
      }
    });
  });
  const selected = chooseZoomBinding(candidates, () => true);
  return selected == null || selected === 'conflict' ? selected : selected.action;
}

type Drag = {
  pointerId: number;
  action: 'pan' | 'select';
  dimensions: ReadonlyArray<ZoomDimension>;
  lastX: number;
  lastY: number;
  startPixels: { x: number; y: number };
  tracking: AbortController;
};

type PointerPress = {
  pointerId: number;
  pointer: NonNullable<PointerGestureState['lastPointer']>;
  dragged: boolean;
};

/**
 * Mouse and pen drag on the plot or an axis band: pan the view, or select a region to zoom into. Touch is left to the touch
 * gesture. Move and up are tracked on `window` while a press or drag is active, so they keep working
 * when the pointer leaves the chart. Unbound presses are tracked independently; an active drag is exclusive.
 */
export const installPointerGesture: ZoomGestureInstaller<PointerGestureConfig> = (api, getConfig) => {
  let drag: Drag | null = null;
  const presses = new Map<number, PointerPress>();
  let tracking: AbortController | null = null;
  let lastPointerId: number | null = null;
  const warnConflict = createZoomConflictWarner();

  const commitDragSelection = (endX: number, endY: number) => {
    if (drag == null) {
      return;
    }
    const press = presses.get(drag.pointerId);
    if (press == null) {
      return;
    }
    const from = api.plotFractions(press.pointer.clientX, press.pointer.clientY);
    const to = api.plotFractions(endX, endY);
    if (from == null || to == null) {
      return;
    }
    commitSelection(api, drag.dimensions, from, to, getConfig().onSelect);
  };

  const endPress = (pointerId: number) => {
    if (!presses.has(pointerId)) {
      return;
    }
    if (drag?.pointerId === pointerId) {
      if (drag.action === 'select') {
        api.setSelection(null);
      }
      drag.tracking.abort();
      drag = null;
    }
    presses.delete(pointerId);
    if (presses.size === 0) {
      tracking?.abort();
      tracking = null;
    }
  };

  const updatePointerState = (press: PointerPress) => {
    const { pointerState } = getConfig();
    if (pointerState != null) {
      pointerState.lastPointer = press.pointer;
      pointerState.dragged = press.dragged;
      lastPointerId = press.pointerId;
    }
  };

  const recordMovement = (event: PointerEvent) => {
    const press = presses.get(event.pointerId);
    if (
      press != null &&
      !press.dragged &&
      Math.hypot(event.clientX - press.pointer.clientX, event.clientY - press.pointer.clientY) >
        CLICK_MOVEMENT_TOLERANCE
    ) {
      press.dragged = true;
      const { pointerState } = getConfig();
      if (pointerState != null && lastPointerId === press.pointerId) {
        pointerState.dragged = true;
      }
    }
  };

  const onPointerMove = (event: PointerEvent) => {
    const press = presses.get(event.pointerId);
    if (press == null) {
      return;
    }
    /*
     * No button is pressed any more, but no pointerup came: the browser lost the release, as some do
     * when it happens off the chart. End the drag like a canceled one, committing nothing, because
     * where it ended is unknown; otherwise it would keep panning and keep text unselectable.
     */
    if (event.buttons === 0) {
      endPress(event.pointerId);
      return;
    }
    recordMovement(event);
    if (drag == null || drag.pointerId !== event.pointerId) {
      return;
    }
    if (drag.action === 'pan') {
      panWithDrag(api, drag.dimensions, { clientX: drag.lastX, clientY: drag.lastY }, event);
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      // A pan only moves the view: keep the active tooltip on its data point, not under the pointer.
      api.refreshPointer();
      return;
    }
    const pixels = api.plotPixels(event.clientX, event.clientY);
    if (pixels != null) {
      api.setSelection(getSelectionRect(api, drag.dimensions, drag.startPixels, pixels));
    }
  };

  const onPointerUp = (event: PointerEvent) => {
    const press = presses.get(event.pointerId);
    if (press == null) {
      return;
    }
    recordMovement(event);
    updatePointerState(press);
    const isSelect = drag?.pointerId === event.pointerId && drag.action === 'select';
    if (isSelect) {
      commitDragSelection(event.clientX, event.clientY);
    }
    endPress(event.pointerId);
    if (isSelect) {
      api.refreshPointer(event.clientX, event.clientY);
    }
  };

  // A canceled drag (the browser took over the gesture, the window lost focus, ...) commits nothing.
  const onPointerCancel = (event: PointerEvent) => {
    endPress(event.pointerId);
  };

  const onWindowBlur = () => {
    for (const pointerId of presses.keys()) {
      if (drag?.pointerId !== pointerId) {
        endPress(pointerId);
      }
    }
  };

  /*
   * Dragging across the chart would otherwise select the text it passes over, such as the axis tick
   * labels. The browser starts that selection as a default action of the press that started the drag,
   * so cancel it for as long as the drag lasts.
   */
  const onSelectStart = (event: Event) => {
    event.preventDefault();
  };

  /*
   * The browser follows each pointermove with a mousemove, which the chart turns into a tooltip move.
   * During a pan, mark it as handled so the chart leaves the tooltip alone.
   */
  const onPanMouseMove = (event: MouseEvent) => {
    event.preventDefault();
  };

  const trackPress = (press: PointerPress) => {
    presses.set(press.pointerId, press);
    if (tracking != null) {
      return;
    }
    tracking = new AbortController();
    const { signal } = tracking;
    window.addEventListener('pointermove', onPointerMove, { signal });
    window.addEventListener('pointerup', onPointerUp, { signal });
    window.addEventListener('pointercancel', onPointerCancel, { signal });
    window.addEventListener('blur', onWindowBlur, { signal });
  };

  const onPointerDown = (event: PointerEvent) => {
    // The pointer that started a drag stays in charge until it ends.
    if (drag != null || event.button !== 0) {
      return;
    }
    endPress(event.pointerId);
    const config = getConfig();
    const { pointerState } = config;
    const press: PointerPress = {
      pointerId: event.pointerId,
      pointer: {
        pointerType: event.pointerType,
        target: event.target,
        clientX: event.clientX,
        clientY: event.clientY,
        timeStamp: event.timeStamp,
        trusted: event.isTrusted,
      },
      dragged: false,
    };
    if (pointerState != null) {
      updatePointerState(press);
      trackPress(press);
    }
    if (event.pointerType === 'touch') {
      return;
    }
    if (isInteractiveZoomTarget(event.target)) {
      return;
    }
    const { axis, regions } = config;
    const region = api.pointerRegion(event.clientX, event.clientY, event.target);
    if (!isDragRegion(region) || !regions.includes(region)) {
      return;
    }
    const action = dragAction(event, region, config);
    if (action === 'conflict') {
      warnConflict('pointer drag');
      return;
    }
    if (action == null) {
      return;
    }
    const dimensions = regionDimensions(region, axis);
    if (dimensions.length === 0) {
      return;
    }
    const startPixels = api.plotPixels(event.clientX, event.clientY);
    if (startPixels == null) {
      return;
    }
    if (pointerState == null) {
      trackPress(press);
    }
    const dragTracking = new AbortController();
    drag = {
      pointerId: event.pointerId,
      action,
      dimensions,
      lastX: event.clientX,
      lastY: event.clientY,
      startPixels,
      tracking: dragTracking,
    };
    if (action === 'select') {
      api.setSelection(getSelectionRect(api, dimensions, startPixels, startPixels));
    }
    const { signal } = dragTracking;
    window.addEventListener('selectstart', onSelectStart, { signal });
    if (action === 'pan') {
      api.element.addEventListener('mousemove', onPanMouseMove, { signal });
    }
  };

  api.element.addEventListener('pointerdown', onPointerDown);
  return () => {
    api.element.removeEventListener('pointerdown', onPointerDown);
    for (const pointerId of presses.keys()) {
      endPress(pointerId);
    }
    const { pointerState } = getConfig();
    if (pointerState != null) {
      pointerState.lastPointer = null;
      pointerState.dragged = false;
    }
  };
};
