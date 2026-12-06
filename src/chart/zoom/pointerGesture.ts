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
 * list disables it. Omitted actions retain their defaults.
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
  startX: number;
  startY: number;
  startPixels: { x: number; y: number };
  /** Removes the `window` listeners that track this drag. */
  tracking: AbortController;
};

/**
 * Mouse and pen drag on the plot or an axis band: pan the view, or select a region to zoom into. Touch is left to the touch
 * gesture. Move and up are tracked on `window` while a drag is active, so it keeps working when the
 * pointer leaves the chart.
 */
export const installPointerGesture: ZoomGestureInstaller<PointerGestureConfig> = (api, getConfig) => {
  let drag: Drag | null = null;
  const warnConflict = createZoomConflictWarner();

  const commitDragSelection = (endX: number, endY: number) => {
    if (drag == null) {
      return;
    }
    const from = api.plotFractions(drag.startX, drag.startY);
    const to = api.plotFractions(endX, endY);
    if (from == null || to == null) {
      return;
    }
    commitSelection(api, drag.dimensions, from, to, getConfig().onSelect);
  };

  const endDrag = () => {
    if (drag == null) {
      return;
    }
    if (drag.action === 'select') {
      api.setSelection(null);
    }
    drag.tracking.abort();
    drag = null;
  };

  const onPointerMove = (event: PointerEvent) => {
    if (drag == null || event.pointerId !== drag.pointerId) {
      return;
    }
    /*
     * No button is pressed any more, but no pointerup came: the browser lost the release, as some do
     * when it happens off the chart. End the drag like a canceled one, committing nothing, because
     * where it ended is unknown; otherwise it would keep panning and keep text unselectable.
     */
    if (event.buttons === 0) {
      endDrag();
      return;
    }
    const { pointerState } = getConfig();
    if (pointerState != null && (event.clientX !== drag.startX || event.clientY !== drag.startY)) {
      pointerState.dragged = true;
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
    if (drag == null || event.pointerId !== drag.pointerId) {
      return;
    }
    const { pointerState } = getConfig();
    if (pointerState != null && (event.clientX !== drag.startX || event.clientY !== drag.startY)) {
      pointerState.dragged = true;
    }
    const isSelect = drag.action === 'select';
    if (isSelect) {
      commitDragSelection(event.clientX, event.clientY);
    }
    endDrag();
    if (isSelect) {
      api.refreshPointer(event.clientX, event.clientY);
    }
  };

  // A canceled drag (the browser took over the gesture, the window lost focus, ...) commits nothing.
  const onPointerCancel = (event: PointerEvent) => {
    if (drag != null && event.pointerId === drag.pointerId) {
      endDrag();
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

  const onPointerDown = (event: PointerEvent) => {
    // The pointer that started a drag stays in charge until it ends.
    if (drag != null || event.button !== 0) {
      return;
    }
    const config = getConfig();
    const { pointerState } = config;
    if (pointerState != null) {
      pointerState.lastPointer = {
        pointerType: event.pointerType,
        target: event.target,
        clientX: event.clientX,
        clientY: event.clientY,
        timeStamp: event.timeStamp,
        trusted: event.isTrusted,
      };
      pointerState.dragged = false;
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
    drag = {
      pointerId: event.pointerId,
      action,
      dimensions,
      lastX: event.clientX,
      lastY: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
      startPixels,
      tracking: new AbortController(),
    };
    if (action === 'select') {
      api.setSelection(getSelectionRect(api, dimensions, startPixels, startPixels));
    }
    const { signal } = drag.tracking;
    window.addEventListener('pointermove', onPointerMove, { signal });
    window.addEventListener('pointerup', onPointerUp, { signal });
    window.addEventListener('pointercancel', onPointerCancel, { signal });
    window.addEventListener('selectstart', onSelectStart, { signal });
    if (action === 'pan') {
      api.element.addEventListener('mousemove', onPanMouseMove, { signal });
    }
  };

  api.element.addEventListener('pointerdown', onPointerDown);
  return () => {
    api.element.removeEventListener('pointerdown', onPointerDown);
    endDrag();
    const { pointerState } = getConfig();
    if (pointerState != null) {
      pointerState.lastPointer = null;
      pointerState.dragged = false;
    }
  };
};
