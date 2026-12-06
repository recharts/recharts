import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import {
  consumePenPanTouch,
  getSingleStylusTouch,
  isInteractiveZoomTarget,
  ZoomGestureInstaller,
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

export type PointerGestureConfig = {
  /** Which dimensions the drag may change. */
  axis: ZoomAxis;
  /**
   * Where a drag may start. A drag on the plot changes every dimension of `axis`; a drag on an axis
   * band changes only that axis.
   */
  regions: ReadonlyArray<DragRegion>;
  /** `pan` moves the view with the pointer; `select` draws a rectangle and zooms into it. */
  action: 'pan' | 'select';
  /**
   * Which drag starts the gesture: a plain drag (`none`) or a Shift + drag (`shift`). A plain-drag
   * gesture ignores Shift + drags, so a pan and a select gesture can be installed side by side.
   */
  modifier: 'none' | 'shift';
  /** For `select`: report the selected window here instead of zooming into it. */
  onSelect?: (selection: ZoomViewport) => void;
};

type Drag = {
  pointerId: number;
  penPan: boolean;
  action: 'pan' | 'select';
  dimensions: ReadonlyArray<ZoomDimension>;
  lastX: number;
  lastY: number;
  startX: number;
  startY: number;
  startPixels: { x: number; y: number };
  /** Removes the listeners that track this drag. */
  tracking: AbortController;
};

/**
 * Mouse and pen drag on the plot or an axis band: pan the view, or select a region to zoom into. Touch is left to the touch
 * gesture. Move and up are tracked on `window` while a drag is active, so it keeps working when the
 * pointer leaves the chart.
 */
export const installPointerGesture: ZoomGestureInstaller<PointerGestureConfig> = (api, getConfig) => {
  let drag: Drag | null = null;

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
    if (drag.action === 'pan') {
      panWithDrag(api, drag.dimensions, { clientX: drag.lastX, clientY: drag.lastY }, event);
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      if (!drag.penPan) {
        // Keep the active tooltip on its data point while the view moves.
        api.refreshPointer();
      }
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

  const getDragStart = (
    event: Pick<PointerEvent, 'clientX' | 'clientY' | 'shiftKey' | 'target'>,
  ): Pick<Drag, 'action' | 'dimensions' | 'startPixels'> | undefined => {
    if (isInteractiveZoomTarget(event.target)) {
      return undefined;
    }
    const { action, modifier, axis, regions } = getConfig();
    const region = api.pointerRegion(event.clientX, event.clientY, event.target);
    if (!isDragRegion(region) || !regions.includes(region) || event.shiftKey !== (modifier === 'shift')) {
      return undefined;
    }
    const dimensions = regionDimensions(region, axis);
    if (dimensions.length === 0) {
      return undefined;
    }
    const startPixels = api.plotPixels(event.clientX, event.clientY);
    if (startPixels == null) {
      return undefined;
    }
    return { action, dimensions, startPixels };
  };

  const onPointerDown = (event: PointerEvent) => {
    // The pointer that started a drag stays in charge until it ends.
    if (drag != null || event.button !== 0 || event.pointerType === 'touch') {
      return;
    }
    const start = getDragStart(event);
    if (start == null) {
      return;
    }
    const penPan = event.pointerType === 'pen' && start.action === 'pan';
    if (penPan) {
      // Cancel compatibility mouse events and clear any hover that preceded the pen press.
      event.preventDefault();
      api.clearPointerTooltip();
    }
    drag = {
      ...start,
      pointerId: event.pointerId,
      penPan,
      lastX: event.clientX,
      lastY: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
      tracking: new AbortController(),
    };
    if (start.action === 'select') {
      api.setSelection(getSelectionRect(api, start.dimensions, start.startPixels, start.startPixels));
    }
    const { signal } = drag.tracking;
    window.addEventListener('pointermove', onPointerMove, { signal });
    window.addEventListener('pointerup', onPointerUp, { signal });
    window.addEventListener('pointercancel', onPointerCancel, { signal });
    window.addEventListener('selectstart', onSelectStart, { signal });
    if (start.action === 'pan') {
      api.element.addEventListener('mousemove', onPanMouseMove, { signal });
    }
  };

  const onStylusTouch = (event: TouchEvent): void => {
    const stylus = getSingleStylusTouch(event);
    if (stylus == null) {
      return;
    }
    // Check the same drag config on touchstart even if the browser has not sent pointerdown yet.
    const startsPenPan =
      event.type === 'touchstart' &&
      drag == null &&
      getDragStart({
        clientX: stylus.clientX,
        clientY: stylus.clientY,
        shiftKey: event.shiftKey,
        target: event.target,
      })?.action === 'pan';
    if (drag?.penPan || startsPenPan) {
      consumePenPanTouch(event);
    }
  };

  // Claim the stylus touch before the touch gesture or React's tooltip handler receives it.
  const stylusTouchOptions = { capture: true, passive: false };
  api.element.addEventListener('touchstart', onStylusTouch, stylusTouchOptions);
  api.element.addEventListener('touchmove', onStylusTouch, stylusTouchOptions);
  api.element.addEventListener('pointerdown', onPointerDown);
  return () => {
    api.element.removeEventListener('touchstart', onStylusTouch, stylusTouchOptions);
    api.element.removeEventListener('touchmove', onStylusTouch, stylusTouchOptions);
    api.element.removeEventListener('pointerdown', onPointerDown);
    endDrag();
  };
};
