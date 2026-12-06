import * as React from 'react';
import { CSSProperties, useMemo, useRef } from 'react';
import { useIsPanorama } from '../../context/PanoramaContext';
import { useAppSelector } from '../../state/hooks';
import { selectIsZoomSupported, selectSharedZoomAxis } from '../../state/selectors/zoomSelectors';
import { ZoomAxis } from '../../state/zoomSlice';
import { resolveDefaultProps } from '../../util/resolveDefaultProps';
import { ZoomViewport } from '../../util/zoom/viewport';
import { DEFAULT_ZOOM_FACTOR } from '../../util/zoom/zoomActions';
import { intersectZoomAxes, ZoomGestureInstaller } from './ZoomGestureApi';
import { useZoomGesture } from './useZoomApi';
import { installWheelGesture, WheelGestureConfig, ZoomWheelBindings } from './wheelGesture';
import {
  DragRegion,
  installPointerGesture,
  PointerGestureConfig,
  PointerGestureState,
  resolvePointerBindings,
  ZoomPointerBindings,
} from './pointerGesture';
import { DoubleClickGestureConfig, installDoubleClickGesture } from './doubleClickGesture';
import { KeyboardGestureConfig, useKeyboardGesture, ZoomKeyboardBindings } from './keyboardGesture';
import { installTouchGesture, TouchGestureConfig, ZoomTouchBindings } from './touchGesture';
import { SelectionOverlay } from './SelectionOverlay';

/**
 * Props for {@link ZoomAndPan}: which gestures are on and how they behave. The zoom limits and the
 * viewport state are chart props.
 *
 * @experimental
 * @public
 */
export type ZoomAndPanProps = {
  /**
   * Which dimensions these gestures zoom and pan. The chart's `zoomAxis` prop restricts them
   * further. @defaultValue 'xy'
   */
  axis?: ZoomAxis;
  /**
   * Wheel and trackpad zoom and pan: Ctrl or Cmd + wheel, or a trackpad pinch, zooms around the
   * pointer, and Shift + wheel pans. See `plainWheel` for the wheel without those keys.
   *
   * With a matching Ctrl or Cmd binding, including a trackpad pinch, the page never scrolls or
   * zooms over the chart, also at a zoom limit. Without those keys the page scrolls where the
   * viewport cannot change, for example when panning past an edge; a continuous scroll that reaches
   * such a limit stays with the chart until it pauses.
   * Pass an object to replace the zoom or pan bindings for that action. Omitted action lists keep
   * their defaults, and an empty list disables that action. @defaultValue true
   */
  wheel?: boolean | ZoomWheelBindings;
  /**
   * What the wheel does without modifiers: leave it to the page (`page`), zoom (`zoom`), or pan
   * (`pan`). A two-finger drag on a trackpad is such a wheel, so `pan` gives pinch to zoom and
   * two-finger drag to pan. A supplied `wheel` action list replaces that action's default, including
   * this setting.
   * @defaultValue 'page'
   */
  plainWheel?: 'page' | 'zoom' | 'pan';
  /**
   * The multiplier of one wheel notch, keyboard step, or click or double-tap zoom: `1.15` zooms in
   * by 15%. Smaller wheel deltas, as from a trackpad, zoom proportionally less. It does not change
   * the default of `useZoom().zoomIn()`. @defaultValue 1.15
   */
  zoomFactor?: number;
  /** Fraction of the visible window panned per pixel of wheel delta. @defaultValue 0.0015 */
  wheelPanStep?: number;
  /** Drag the plot to pan by default. A `pointer.pan` list replaces this setting. @defaultValue true */
  pan?: boolean;
  /**
   * Mouse and pen drag, click and double-click bindings. A supplied action list replaces its
   * default; omitted actions keep their defaults, and an empty list disables that action. Set to
   * `false` to disable all mouse and pen gestures. Explicit lists take precedence over the `pan`,
   * `dragToZoom` and `doubleClickReset` defaults. @defaultValue true
   */
  pointer?: boolean | ZoomPointerBindings;
  /**
   * Gestures on the axis bands around the plot: wheel over an axis zooms only that axis, and a drag
   * on an axis pans only that axis. @defaultValue true
   */
  axisInteractions?: boolean;
  /**
   * Drag a rectangle to zoom into it. With `pan` on, this is Shift + drag; with `pan` off, a plain
   * drag. A `pointer.select` list replaces this setting. @defaultValue true
   */
  dragToZoom?: boolean;
  /**
   * Double-click and double-tap reset the view by default. `pointer.reset` and `touch.doubleTap`
   * lists replace their respective defaults. @defaultValue true
   */
  doubleClickReset?: boolean;
  /**
   * When the chart has focus: `+` / `-` zoom, Shift + arrow keys pan, `0` resets. Plain arrow keys
   * stay with the accessibility layer. Enabling keyboard zoom also puts the chart in the tab order
   * unless it has an explicit tabIndex. Pass an object to replace the bindings for individual
   * actions; omitted action lists keep their defaults, and an empty list disables that action.
   * @defaultValue true
   */
  keyboard?: boolean | ZoomKeyboardBindings;
  /** Fraction of the visible window panned per keyboard pan action. @defaultValue 0.1 */
  panStep?: number;
  /**
   * Touch gestures: pinch to zoom, two-finger drag to pan, double-tap to reset, and double-tap then
   * drag to zoom. Pass an object to replace the bindings for individual inputs; omitted lists keep
   * their defaults, and an empty list disables that input. @defaultValue true
   */
  touch?: boolean | ZoomTouchBindings;
  /**
   * What a one-finger drag on the plot does: leave it to the tooltip and the page (`tooltip`), or
   * pan (`pan`, needs `pan` on). A tap updates the tooltip either way. A `touch.oneFingerDrag` list
   * replaces this default. @defaultValue 'tooltip'
   */
  touchDrag?: 'tooltip' | 'pan';
  /**
   * What double-tap, then drag, does: zoom in and out by dragging up and down (`zoom`), or draw a
   * rectangle and zoom into it (`select`). A `touch.doubleTapDrag` list replaces this default.
   * @defaultValue 'zoom'
   */
  touchDoubleTapDrag?: 'zoom' | 'select';
  /**
   * When double-tap-drag selects: receives the selected window instead of the chart zooming into it.
   */
  onTouchSelect?: (selection: ZoomViewport) => void;
  /** Finger spread (px) before a pinch starts zooming, so small two-finger moves stay a pure pan. @defaultValue 12 */
  pinchThreshold?: number;
  /** Class added to the drag selection rectangle, next to the stable `recharts-zoom-selection` class. */
  selectionClassName?: string;
  /** Inline style of the drag selection rectangle. It wins over the theme. */
  selectionStyle?: CSSProperties;
};

/**
 * The defaults of {@link ZoomAndPan}.
 */
export const zoomAndPanDefaultProps = {
  axis: 'xy',
  wheel: true,
  plainWheel: 'page',
  zoomFactor: DEFAULT_ZOOM_FACTOR,
  wheelPanStep: 0.0015,
  pan: true,
  pointer: true,
  axisInteractions: true,
  dragToZoom: true,
  doubleClickReset: true,
  keyboard: true,
  panStep: 0.1,
  touch: true,
  touchDrag: 'tooltip',
  touchDoubleTapDrag: 'zoom',
  pinchThreshold: 12,
} as const satisfies Partial<ZoomAndPanProps>;

function Gesture<Config>({ installer, config }: { installer: ZoomGestureInstaller<Config>; config: Config }): null {
  useZoomGesture(installer, config);
  return null;
}

function KeyboardGesture({ config }: { config: KeyboardGestureConfig }): null {
  useKeyboardGesture(config);
  return null;
}

function GestureWithSelection<Config>({
  installer,
  config,
  className,
  style,
}: {
  installer: ZoomGestureInstaller<Config>;
  config: Config;
  className: string | undefined;
  style: CSSProperties | undefined;
}) {
  const selection = useZoomGesture(installer, config);
  return <SelectionOverlay selection={selection} className={className} style={style} />;
}

/** Where a drag may start: on the plot, and on the axis bands when axis interactions are on. */
function dragRegions(axisInteractions: boolean): ReadonlyArray<DragRegion> {
  return axisInteractions ? ['plot', 'xAxis', 'yAxis'] : ['plot'];
}

/**
 * Zoom and pan for a cartesian chart, in one component. Add it as a child of the chart to turn on
 * wheel zoom, drag to pan, Shift + drag to zoom into a region, double-click reset, keyboard and
 * touch gestures. Switch gestures off or tune them with props.
 *
 * This component only adds the gestures. The viewport and the limits belong to the chart: set them
 * with the chart props `zoomViewport`, `defaultZoomViewport`, `onZoomViewportChange`, `zoomLimits`
 * and `zoomAxis`. `useZoom` reads and changes the same viewport from your own controls.
 *
 * Polar charts, `FunnelChart`, `Sankey`, `SunburstChart` and `Treemap` cannot be zoomed yet: there
 * this component does nothing, and input such as the mouse wheel is left to the page.
 *
 * @experimental
 * @public
 */
export function ZoomAndPan(outsideProps: ZoomAndPanProps) {
  const props = resolveDefaultProps(outsideProps, zoomAndPanDefaultProps);
  const isPanorama = useIsPanorama();
  const isZoomSupported = useAppSelector(selectIsZoomSupported);
  const chartAxis = useAppSelector(selectSharedZoomAxis) ?? 'xy';
  const gestureAxis = intersectZoomAxes(props.axis, chartAxis);
  // With nothing in common there is no gesture to install; `axis` is then unused.
  const axis = gestureAxis ?? props.axis;
  const {
    axisInteractions,
    plainWheel,
    zoomFactor,
    wheelPanStep,
    pan,
    panStep,
    doubleClickReset,
    touchDrag,
    touchDoubleTapDrag,
    pinchThreshold,
    onTouchSelect,
  } = props;
  const wheelBindings = typeof props.wheel === 'object' && props.wheel != null ? props.wheel : undefined;
  const keyboardBindings = typeof props.keyboard === 'object' && props.keyboard != null ? props.keyboard : undefined;
  const pointerOptions = typeof props.pointer === 'object' && props.pointer != null ? props.pointer : undefined;
  const touchBindings = typeof props.touch === 'object' && props.touch != null ? props.touch : undefined;
  const pointerBindings = useMemo(
    () => resolvePointerBindings(pointerOptions, pan, props.dragToZoom, doubleClickReset),
    [pointerOptions, pan, props.dragToZoom, doubleClickReset],
  );
  const pointerState = useRef<PointerGestureState>({ lastPointer: null, dragged: false }).current;

  const wheel = useMemo(
    (): WheelGestureConfig => ({
      axis,
      regions: axisInteractions ? ['plot', 'xAxis', 'yAxis'] : ['plot'],
      plainWheel,
      zoomFactor,
      panStep: wheelPanStep,
      bindings: wheelBindings,
    }),
    [axis, axisInteractions, plainWheel, zoomFactor, wheelPanStep, wheelBindings],
  );
  const pointer = useMemo(
    (): PointerGestureConfig => ({
      axis,
      regions: dragRegions(axisInteractions),
      selectRegions: ['plot'],
      bindings: pointerBindings,
      pointerState,
    }),
    [axis, axisInteractions, pointerBindings, pointerState],
  );
  const doubleClick = useMemo(
    (): DoubleClickGestureConfig => ({ axis, zoomFactor, bindings: pointerBindings, pointerState }),
    [axis, zoomFactor, pointerBindings, pointerState],
  );
  const keyboard = useMemo(
    (): KeyboardGestureConfig => ({ axis, zoomFactor, panStep, bindings: keyboardBindings }),
    [axis, zoomFactor, panStep, keyboardBindings],
  );
  const touch = useMemo(
    (): TouchGestureConfig => ({
      axis,
      regions: dragRegions(axisInteractions),
      singleFingerDrag: pan ? touchDrag : 'tooltip',
      doubleTap: doubleClickReset ? 'reset' : 'none',
      doubleTapDrag: touchDoubleTapDrag,
      onSelect: onTouchSelect,
      pinchThreshold,
      bindings: touchBindings,
      zoomFactor,
    }),
    [
      axis,
      axisInteractions,
      pan,
      touchDrag,
      doubleClickReset,
      touchDoubleTapDrag,
      onTouchSelect,
      pinchThreshold,
      touchBindings,
      zoomFactor,
    ],
  );

  if (isPanorama || !isZoomSupported || gestureAxis == null) {
    return null;
  }

  return (
    <>
      {props.wheel && <Gesture installer={installWheelGesture} config={wheel} />}
      {props.pointer && (
        <>
          <GestureWithSelection
            installer={installPointerGesture}
            config={pointer}
            className={props.selectionClassName}
            style={props.selectionStyle}
          />
          <Gesture installer={installDoubleClickGesture} config={doubleClick} />
        </>
      )}
      {props.keyboard && <KeyboardGesture config={keyboard} />}
      {props.touch && (
        <GestureWithSelection
          installer={installTouchGesture}
          config={touch}
          className={props.selectionClassName}
          style={props.selectionStyle}
        />
      )}
    </>
  );
}
