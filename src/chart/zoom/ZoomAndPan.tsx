import * as React from 'react';
import { CSSProperties, useMemo } from 'react';
import { useIsPanorama } from '../../context/PanoramaContext';
import { ZoomAxis } from '../../state/zoomSlice';
import { DEFAULT_ZOOM_LIMITS } from '../../util/zoom/zoomActions';
import { resolveDefaultProps } from '../../util/resolveDefaultProps';
import { viewportToWindow, ZoomViewport } from '../../util/zoom/ZoomOptions';
import { ZoomGestureInstaller, ZoomSelection } from './ZoomGestureApi';
import { useZoomGesture } from './useZoomApi';
import { installWheelGesture, WheelGestureConfig } from './wheelGesture';
import { DragRegion, installPointerGesture, PointerGestureConfig } from './pointerGesture';
import { DoubleClickGestureConfig, installDoubleClickGesture } from './doubleClickGesture';
import { KeyboardGestureConfig, useKeyboardGesture, ZoomKeyboardShortcuts } from './keyboardGesture';
import { installTouchGesture, TouchGestureConfig } from './touchGesture';
import { SelectionOverlay } from './SelectionOverlay';
import { ZoomStateSync } from './ZoomStateSync';

/**
 * Props for {@link ZoomAndPan}: which gestures are on, how they behave, the zoom limits, and the
 * viewport state.
 *
 * @experimental
 * @public
 */
export type ZoomAndPanProps = {
  /** Which dimensions can be zoomed and panned. @defaultValue 'xy' */
  axis?: ZoomAxis;
  /** Furthest zoom-out: `1` cannot zoom out past the full data. @defaultValue 1 */
  minZoom?: number;
  /** Deepest zoom-in: `25` shows a 25th of the data. @defaultValue 25 */
  maxZoom?: number;
  /** Wheel or trackpad over the plot zooms around the pointer; Shift + wheel pans. @defaultValue true */
  wheel?: boolean;
  /** Zoom factor per wheel notch and per keyboard zoom step. `1.15` zooms in by 15%. @defaultValue 1.15 */
  wheelStep?: number;
  /** Fraction of the visible window panned per unit of Shift + wheel delta. @defaultValue 0.0015 */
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
  /**
   * Controlled viewport. The chart shows exactly this window, and you update it from
   * `onZoomChange`. A dimension left out is shown un-zoomed.
   */
  viewport?: ZoomViewport;
  /** Initial viewport of an uncontrolled chart, applied once on mount. Ignored when `viewport` is set. */
  initialZoom?: ZoomViewport;
  /**
   * Called when the viewport changes, with both dimensions. In controlled mode it receives each
   * proposed viewport; applying `viewport` itself does not call it.
   */
  onZoomChange?: (viewport: Required<ZoomViewport>) => void;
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
  minZoom: DEFAULT_ZOOM_LIMITS.minZoom,
  maxZoom: DEFAULT_ZOOM_LIMITS.maxZoom,
  wheel: true,
  wheelStep: 1.15,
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

function selectionToViewport(selection: ZoomSelection): ZoomViewport {
  const viewport: ZoomViewport = {};
  if (selection.x != null) {
    viewport.x = viewportToWindow(selection.x);
  }
  if (selection.y != null) {
    viewport.y = viewportToWindow(selection.y);
  }
  return viewport;
}

/**
 * Zoom and pan for a cartesian chart, in one component. Add it as a child of the chart to turn on
 * wheel zoom, drag to pan, Shift + drag to zoom into a region, double-click reset, keyboard and
 * touch gestures. Switch gestures off or tune them with props.
 *
 * The viewport can be uncontrolled (optionally with `initialZoom`), or controlled with `viewport`
 * and `onZoomChange`. `useZoom` and `useZoomState` read and change the same viewport
 * from your own controls.
 *
 * @experimental
 * @public
 */
export function ZoomAndPan(outsideProps: ZoomAndPanProps) {
  const props = resolveDefaultProps(outsideProps, zoomAndPanDefaultProps);
  const isPanorama = useIsPanorama();
  const {
    axis,
    axisInteractions,
    wheelStep,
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
      step: wheelStep,
      panStep: wheelPanStep,
    }),
    [axis, axisInteractions, wheelStep, wheelPanStep],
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
    (): KeyboardGestureConfig => ({ axis, step: wheelStep, panStep, shortcuts: keyboardShortcuts }),
    [axis, wheelStep, panStep, keyboardShortcuts],
  );
  const touch = useMemo(
    (): TouchGestureConfig => ({
      axis,
      regions: dragRegions(axisInteractions),
      singleFingerDrag: pan ? touchDrag : 'tooltip',
      doubleTap: doubleClickReset ? 'reset' : 'none',
      doubleTapDrag: touchDoubleTapDrag,
      onSelect: onTouchSelect == null ? undefined : selection => onTouchSelect(selectionToViewport(selection)),
      pinchThreshold,
    }),
    [axis, axisInteractions, pan, touchDrag, doubleClickReset, touchDoubleTapDrag, onTouchSelect, pinchThreshold],
  );

  if (isPanorama) {
    return null;
  }

  return (
    <>
      <ZoomStateSync
        axis={axis}
        minZoom={props.minZoom}
        maxZoom={props.maxZoom}
        viewport={props.viewport}
        initialZoom={props.initialZoom}
        onZoomChange={props.onZoomChange}
      />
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
