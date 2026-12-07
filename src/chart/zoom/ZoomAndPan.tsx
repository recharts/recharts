import * as React from 'react';
import { CSSProperties, useMemo } from 'react';
import { useIsPanorama } from '../../context/PanoramaContext';
import { useAppSelector } from '../../state/hooks';
import { selectIsZoomSupported, selectSharedZoomAxis } from '../../state/selectors/zoomSelectors';
import { ZoomAxis } from '../../state/zoomSlice';
import { resolveDefaultProps } from '../../util/resolveDefaultProps';
import { ZoomViewport } from '../../util/zoom/viewport';
import { DEFAULT_ZOOM_FACTOR } from '../../util/zoom/zoomActions';
import { intersectZoomAxes, ZoomGestureInstaller } from './ZoomGestureApi';
import { useZoomGesture } from './useZoomApi';
import { installWheelGesture, WheelGestureConfig } from './wheelGesture';
import { DragRegion, installPointerGesture, PointerGestureConfig } from './pointerGesture';
import { DoubleClickGestureConfig, installDoubleClickGesture } from './doubleClickGesture';
import { KeyboardGestureConfig, useKeyboardGesture, ZoomKeyboardShortcuts } from './keyboardGesture';
import { installTouchGesture, TouchGestureConfig } from './touchGesture';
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
   * With Ctrl or Cmd, and for a pinch, the page never scrolls or zooms over the chart, also at a zoom
   * limit. Without those keys the page scrolls where the viewport cannot change, for example when
   * panning past an edge; a continuous scroll that reaches such a limit stays with the chart until it
   * pauses.
   * @defaultValue true
   */
  wheel?: boolean;
  /**
   * What the wheel does without Ctrl, Cmd or Shift: leave it to the page (`page`), zoom (`zoom`), or
   * pan (`pan`). A two-finger drag on a trackpad is such a wheel, so `pan` gives pinch to zoom and
   * two-finger drag to pan.
   * @defaultValue 'page'
   */
  plainWheel?: 'page' | 'zoom' | 'pan';
  /**
   * The multiplier of one wheel notch and of one keyboard zoom step: `1.15` zooms in by 15%. Smaller
   * wheel deltas, as from a trackpad, zoom proportionally less. It does not change the default of
   * `useZoom().zoomIn()`. @defaultValue 1.15
   */
  zoomFactor?: number;
  /** Fraction of the visible window panned per pixel of wheel delta. @defaultValue 0.0015 */
  wheelPanStep?: number;
  /** Drag the plot to pan. @defaultValue true */
  pan?: boolean;
  /**
   * Gestures on the axis bands around the plot: wheel over an axis zooms only that axis, and a drag
   * on an axis pans only that axis. @defaultValue true
   */
  axisInteractions?: boolean;
  /**
   * Drag a rectangle to zoom into it. With `pan` on, this is Shift + drag; with `pan` off, a plain
   * drag. @defaultValue true
   */
  dragToZoom?: boolean;
  /** Double-click (and double-tap) resets the view. @defaultValue true */
  doubleClickReset?: boolean;
  /**
   * When the chart has focus: `+` / `-` zoom, Shift + arrow keys pan, `0` resets. Change the keys with
   * `keyboardShortcuts`. Plain arrow keys stay with the accessibility layer. Enabling keyboard zoom also puts the chart in the tab order
   * unless it has an explicit tabIndex. @defaultValue true
   */
  keyboard?: boolean;
  /** Fraction of the visible window panned per Shift + arrow key press. @defaultValue 0.1 */
  panStep?: number;
  /**
   * The keys of each keyboard action, written the way `aria-keyshortcuts` writes them, for example
   * `{ zoomIn: ['Alt+Plus'] }` for a layout that needs Alt to type `+`. Actions left out keep their
   * default keys, and an empty list turns an action off. The chart's `aria-keyshortcuts` attribute
   * lists the configured keys.
   */
  keyboardShortcuts?: ZoomKeyboardShortcuts;
  /**
   * Touch gestures: pinch to zoom, two-finger drag to pan, double-tap to reset, and double-tap then
   * drag to zoom. @defaultValue true
   */
  touch?: boolean;
  /**
   * What a one-finger drag on the plot does: leave it to the tooltip and the page (`tooltip`), or
   * pan (`pan`, needs `pan` on). A tap updates the tooltip either way. @defaultValue 'tooltip'
   */
  touchDrag?: 'tooltip' | 'pan';
  /**
   * What double-tap, then drag, does: zoom in and out by dragging up and down (`zoom`), or draw a
   * rectangle and zoom into it (`select`). @defaultValue 'zoom'
   */
  touchDoubleTapDrag?: 'zoom' | 'select';
  /**
   * With `touchDoubleTapDrag="select"`: receives the selected window instead of the chart zooming
   * into it.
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
    keyboardShortcuts,
    doubleClickReset,
    touchDrag,
    touchDoubleTapDrag,
    pinchThreshold,
    onTouchSelect,
  } = props;

  const wheel = useMemo(
    (): WheelGestureConfig => ({
      axis,
      regions: axisInteractions ? ['plot', 'xAxis', 'yAxis'] : ['plot'],
      plainWheel,
      zoomFactor,
      panStep: wheelPanStep,
    }),
    [axis, axisInteractions, plainWheel, zoomFactor, wheelPanStep],
  );
  const dragPan = useMemo(
    (): PointerGestureConfig => ({ axis, regions: dragRegions(axisInteractions), action: 'pan', modifier: 'none' }),
    [axis, axisInteractions],
  );
  const dragToZoom = useMemo(
    (): PointerGestureConfig => ({ axis, regions: ['plot'], action: 'select', modifier: pan ? 'shift' : 'none' }),
    [axis, pan],
  );
  const doubleClick = useMemo((): DoubleClickGestureConfig => ({ axis }), [axis]);
  const keyboard = useMemo(
    (): KeyboardGestureConfig => ({ axis, zoomFactor, panStep, shortcuts: keyboardShortcuts }),
    [axis, zoomFactor, panStep, keyboardShortcuts],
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
    }),
    [axis, axisInteractions, pan, touchDrag, doubleClickReset, touchDoubleTapDrag, onTouchSelect, pinchThreshold],
  );

  if (isPanorama || !isZoomSupported || gestureAxis == null) {
    return null;
  }

  return (
    <>
      {props.wheel && <Gesture installer={installWheelGesture} config={wheel} />}
      {props.pan && <Gesture installer={installPointerGesture} config={dragPan} />}
      {props.dragToZoom && (
        <GestureWithSelection
          installer={installPointerGesture}
          config={dragToZoom}
          className={props.selectionClassName}
          style={props.selectionStyle}
        />
      )}
      {props.doubleClickReset && <Gesture installer={installDoubleClickGesture} config={doubleClick} />}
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
