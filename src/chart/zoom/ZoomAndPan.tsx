import * as React from 'react';
import { CSSProperties, useMemo, useRef } from 'react';
import { useIsPanorama } from '../../context/PanoramaContext';
import { useAppSelector } from '../../state/hooks';
import { selectIsZoomSupported } from '../../state/selectors/zoomSelectors';
import { resolveDefaultProps } from '../../util/resolveDefaultProps';
import { ZoomViewport } from '../../util/zoom/viewport';
import { DEFAULT_MAX_ZOOM, DEFAULT_ZOOM_FACTOR } from '../../util/zoom/zoomActions';
import type { ZoomGestureKind } from '../../state/zoomSlice';
import { ZoomGestureInstaller } from './ZoomGestureApi';
import { useZoomGesture, useZoomGestureRegistration } from './useZoomApi';
import { defaultZoomWheelBindings, installWheelGesture, ZoomWheelBindings } from './wheelGesture';
import {
  defaultZoomPointerBindings,
  DragRegion,
  installPointerGesture,
  PointerGestureState,
  ZoomPointerBindings,
} from './pointerGesture';
import { DoubleClickGestureConfig, installDoubleClickGesture } from './doubleClickGesture';
import { doubleClickGestureConfig, pointerGestureConfig } from './zoomGestureConfigs';
import {
  ZoomGestureSettings,
  ZoomPointerGestureSettings,
  ZoomTouchGestureSettings,
  ZoomWheelGestureSettings,
} from './zoomGestureSettings';
import {
  defaultZoomKeyboardBindings,
  KeyboardGestureConfig,
  useKeyboardGesture,
  ZoomKeyboardBindings,
} from './keyboardGesture';
import { defaultZoomTouchBindings, installTouchGesture, TouchGestureConfig, ZoomTouchBindings } from './touchGesture';
import { SelectionOverlay } from './SelectionOverlay';
import { useRegisterZoomAnimation } from '../../animation/zoomAnimationRegistry';
import { zoomAwareAnimation } from '../../animation/zoomAwareAnimation';
import { useRegisterBrushZoom } from '../../cartesian/brushZoomRegistry';
import { useId } from '../../util/useId';
import { BrushZoomEditor } from './brushZoomEditor';

/**
 * Props for {@link ZoomAndPan}: which gestures are on and how they behave. The viewport itself is
 * read and changed with `useZoom`.
 *
 * @experimental
 * @public
 */
export type ZoomAndPanProps = {
  /**
   * How far these gestures zoom in, as a zoom factor: `25` shows a 25th of the axis. A viewport
   * already zoomed in deeper, for example by `useZoom` with a higher limit, is not pulled back out.
   * @defaultValue 25
   */
  maxZoom?: number;
  /**
   * Wheel and trackpad zoom and pan: Ctrl or Cmd + wheel, or a trackpad pinch, zooms around the
   * pointer, Shift + wheel pans x, and Ctrl or Cmd + Shift + wheel pans y. An unmodified wheel
   * scrolls the page by default.
   *
   * With a matching Ctrl or Cmd binding, including a trackpad pinch, the page never scrolls or
   * zooms over the chart, also at a zoom limit. Without those keys the page scrolls where the
   * viewport cannot change, for example when panning past an edge; a continuous scroll that reaches
   * such a limit stays with the chart until it pauses.
   * `true` uses `defaultZoomWheelBindings`. Pass an object to replace them: it lists the bindings
   * of every action, and an empty list disables that action. @defaultValue true
   */
  wheel?: boolean | ZoomWheelBindings;
  /**
   * The multiplier of one wheel notch, keyboard step, or click or double-tap zoom: `1.15` zooms in
   * by 15%. Smaller wheel deltas, as from a trackpad, zoom proportionally less. It does not change
   * the default of `useZoom().zoomIn()`. @defaultValue 1.15
   */
  zoomFactor?: number;
  /** Fraction of the visible window panned per pixel of wheel delta. @defaultValue 0.0015 */
  wheelPanStep?: number;
  /**
   * Mouse and pen drag, click and double-click bindings. `true` uses `defaultZoomPointerBindings`.
   * Pass an object to replace them: it lists the bindings of every action, and an empty list
   * disables that action. Set to `false` to disable all mouse and pen gestures. @defaultValue true
   */
  pointer?: boolean | ZoomPointerBindings;
  /**
   * Gestures on the axis bands around the plot: wheel over an axis zooms only that axis, and a drag
   * on an axis pans only that axis. @defaultValue true
   */
  axisInteractions?: boolean;
  /**
   * When the chart has focus: `+` / `-` zoom, Shift + arrow keys pan, `0` resets. Plain arrow keys
   * stay with the accessibility layer. Enabling keyboard zoom also puts the chart in the tab order
   * unless it has an explicit tabIndex. `true` uses `defaultZoomKeyboardBindings`. Pass an object to
   * replace them: it lists the bindings of every action, and an empty list disables that action.
   * @defaultValue true
   */
  keyboard?: boolean | ZoomKeyboardBindings;
  /** Fraction of the visible window panned per keyboard pan action. @defaultValue 0.1 */
  keyboardPanStep?: number;
  /**
   * Touch gestures: pinch to zoom, two-finger drag to pan, double-tap to reset, and double-tap then
   * drag to zoom. `true` uses `defaultZoomTouchBindings`. Pass an object to replace them: it lists
   * the bindings of every input, and an empty list disables that input. @defaultValue true
   */
  touch?: boolean | ZoomTouchBindings;
  /**
   * Called with the selected window when a selection ends, from a mouse or pen drag bound to
   * `select` or a touch double-tap-drag bound to `select`. When it is set, the chart reports the
   * selection here instead of zooming into it.
   */
  onSelect?: (selection: ZoomViewport) => void;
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
  maxZoom: DEFAULT_MAX_ZOOM,
  wheel: true,
  zoomFactor: DEFAULT_ZOOM_FACTOR,
  wheelPanStep: 0.0015,
  pointer: true,
  axisInteractions: true,
  keyboard: true,
  keyboardPanStep: 0.1,
  touch: true,
  pinchThreshold: 12,
} as const satisfies Partial<ZoomAndPanProps>;

function Gesture<Config extends { maxZoom: number }, Kind extends ZoomGestureKind>({
  installer,
  config,
  kind,
  settings,
}: {
  installer: ZoomGestureInstaller<Config>;
  config: Config;
  kind: Kind;
  settings: NonNullable<ZoomGestureSettings[Kind]>;
}): null {
  useZoomGesture(installer, config);
  useZoomGestureRegistration(kind, settings);
  return null;
}

/** Part of the pointer gesture, whose settings the pointer drag registers. */
function DoubleClickGesture({ config }: { config: DoubleClickGestureConfig }): null {
  useZoomGesture(installDoubleClickGesture, config);
  return null;
}

function KeyboardGesture({ config }: { config: KeyboardGestureConfig }): null {
  useKeyboardGesture(config);
  return null;
}

function GestureWithSelection<Config extends { maxZoom: number }, Kind extends ZoomGestureKind>({
  installer,
  config,
  kind,
  settings,
  className,
  style,
}: {
  installer: ZoomGestureInstaller<Config>;
  config: Config;
  kind: Kind;
  settings: NonNullable<ZoomGestureSettings[Kind]>;
  className: string | undefined;
  style: CSSProperties | undefined;
}) {
  const selection = useZoomGesture(installer, config);
  useZoomGestureRegistration(kind, settings);
  return <SelectionOverlay selection={selection} className={className} style={style} />;
}

/** The bindings a gesture prop selects: the passed object, or the defaults for `true` and `false`. */
function gestureBindings<Bindings extends object>(prop: boolean | Bindings, defaults: Bindings): Bindings {
  return typeof prop === 'object' ? prop : defaults;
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
 * Each binding says which dimensions it changes with its `axis`. To zoom and pan only one dimension,
 * spread a preset: `<ZoomAndPan {...zoomBindingsX} />`. `maxZoom` limits how far the gestures zoom
 * in. This component only adds the gestures; `useZoom` reads
 * and changes the viewport from your own code, for example to start zoomed in, to react to changes,
 * or to keep the viewport in your app's state.
 *
 * A `Brush` in the same chart becomes an overview of the zoom viewport: it shows all the data, its
 * window follows the viewport, and dragging the window or its travellers pans and zooms the x axis.
 *
 * Polar charts, `FunnelChart`, `Sankey`, `SunburstChart` and `Treemap` cannot be zoomed yet: there
 * this component does nothing, and input such as the mouse wheel is left to the page.
 *
 * A chart can have more than one `ZoomAndPan`, for example one for touch and another for the
 * keyboard, as long as each installs different gestures: switch the others off with props. When two
 * instances install the same gesture, how they behave is not defined.
 *
 * @experimental
 * @public
 */
export function ZoomAndPan(outsideProps: ZoomAndPanProps) {
  const props = resolveDefaultProps(outsideProps, zoomAndPanDefaultProps);
  useRegisterZoomAnimation(zoomAwareAnimation);
  const isPanorama = useIsPanorama();
  const isZoomSupported = useAppSelector(selectIsZoomSupported);
  const brushZoomId = useId();
  useRegisterBrushZoom(
    brushZoomId,
    { Editor: BrushZoomEditor, maxZoom: props.maxZoom },
    isPanorama || !isZoomSupported,
  );
  const { maxZoom, axisInteractions, zoomFactor, wheelPanStep, keyboardPanStep, pinchThreshold, onSelect } = props;
  const wheelBindings = gestureBindings(props.wheel, defaultZoomWheelBindings);
  const keyboardBindings = gestureBindings(props.keyboard, defaultZoomKeyboardBindings);
  const pointerBindings = gestureBindings(props.pointer, defaultZoomPointerBindings);
  const touchBindings = gestureBindings(props.touch, defaultZoomTouchBindings);
  const pointerState = useRef<PointerGestureState>({ lastPointer: null, dragged: false }).current;

  const wheelSettings = useMemo(
    (): ZoomWheelGestureSettings => ({
      maxZoom,
      regions: dragRegions(axisInteractions),
      zoomFactor,
      panStep: wheelPanStep,
      bindings: wheelBindings,
    }),
    [maxZoom, axisInteractions, zoomFactor, wheelPanStep, wheelBindings],
  );
  const pointerSettings = useMemo(
    (): ZoomPointerGestureSettings => ({
      maxZoom,
      regions: dragRegions(axisInteractions),
      zoomFactor,
      bindings: pointerBindings,
    }),
    [maxZoom, axisInteractions, zoomFactor, pointerBindings],
  );
  const pointerConfig = useMemo(
    () => pointerGestureConfig(pointerSettings, pointerState, onSelect),
    [pointerSettings, pointerState, onSelect],
  );
  const doubleClickConfig = useMemo(
    () => doubleClickGestureConfig(pointerSettings, pointerState),
    [pointerSettings, pointerState],
  );
  const keyboard = useMemo(
    (): KeyboardGestureConfig => ({
      maxZoom,
      zoomFactor,
      panStep: keyboardPanStep,
      bindings: keyboardBindings,
    }),
    [maxZoom, zoomFactor, keyboardPanStep, keyboardBindings],
  );
  const touchSettings = useMemo(
    (): ZoomTouchGestureSettings => ({
      maxZoom,
      regions: dragRegions(axisInteractions),
      pinchThreshold,
      zoomFactor,
      bindings: touchBindings,
    }),
    [maxZoom, axisInteractions, pinchThreshold, touchBindings, zoomFactor],
  );
  const touchConfig = useMemo((): TouchGestureConfig => ({ ...touchSettings, onSelect }), [touchSettings, onSelect]);

  if (isPanorama || !isZoomSupported) {
    return null;
  }

  return (
    <>
      {props.wheel && (
        <Gesture installer={installWheelGesture} config={wheelSettings} kind="wheel" settings={wheelSettings} />
      )}
      {props.pointer && (
        <>
          <GestureWithSelection
            installer={installPointerGesture}
            config={pointerConfig}
            kind="pointer"
            settings={pointerSettings}
            className={props.selectionClassName}
            style={props.selectionStyle}
          />
          <DoubleClickGesture config={doubleClickConfig} />
        </>
      )}
      {props.keyboard && <KeyboardGesture config={keyboard} />}
      {props.touch && (
        <GestureWithSelection
          installer={installTouchGesture}
          config={touchConfig}
          kind="touch"
          settings={touchSettings}
          className={props.selectionClassName}
          style={props.selectionStyle}
        />
      )}
    </>
  );
}
