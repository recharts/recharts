import * as React from 'react';
import { useLayoutEffect } from 'react';
import type { CSSProperties } from 'react';
import { createSelector } from 'reselect';
import { uniqBy } from 'es-toolkit';
import { useIsPanorama } from '../../context/PanoramaContext';
import { useAppDispatch, useAppSelector } from '../../state/hooks';
import { removeZoomControl, setZoomControl } from '../../state/zoomSlice';
import { selectIsZoomSupported } from '../../state/selectors/zoomSelectors';
import {
  makeNumber,
  selectAxisDomain,
  selectBaseAxis,
  selectDuplicateDomain,
  selectSortedDataPoints,
  toCategoryKey,
} from '../../state/selectors/axisSelectors';
import { isNotNil } from '../../util/DataUtils';
import { resolveDefaultProps } from '../../util/resolveDefaultProps';
import { ZoomViewport } from '../../util/zoom/viewport';
import { DEFAULT_MAX_ZOOM, DEFAULT_ZOOM_FACTOR } from '../../util/zoom/zoomActions';
import { defaultZoomWheelBindings, ZoomWheelBindings } from './wheelGesture';
import { defaultZoomPointerBindings, ZoomPointerBindings } from './pointerGesture';
import { defaultZoomKeyboardBindings, ZoomKeyboardBindings } from './keyboardGesture';
import { defaultZoomTouchBindings, ZoomTouchBindings } from './touchGesture';
import { useRegisterZoomAnimation } from '../../animation/zoomAnimationRegistry';
import { zoomAwareAnimation } from '../../animation/zoomAwareAnimation';
import { useId } from '../../util/useId';
import { ZoomWheel } from './ZoomWheel';
import { ZoomPointer } from './ZoomPointer';
import { ZoomKeyboard } from './ZoomKeyboard';
import { ZoomTouch } from './ZoomTouch';
import type { AxisId } from '../../state/cartesianAxisSlice';
import type { ZoomControl } from '../../state/zoomSlice';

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
  /**
   * The id of the XAxis whose direction these gestures follow: on a reversed axis, panning to the
   * right moves toward the start of the data. A `Brush` in a horizontal chart follows this axis too. Pass it
   * whenever that XAxis has an `xAxisId` other than the default, even if it is the only one.
   * @defaultValue 0
   */
  xAxisId?: AxisId;
  /**
   * The id of the YAxis whose direction these gestures follow. Pass it whenever that YAxis
   * has a `yAxisId` other than the default, even if it is the only one. A `Brush` in a vertical chart follows it too.
   * @defaultValue 0
   */
  yAxisId?: AxisId;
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
  xAxisId: 0,
  yAxisId: 0,
} as const satisfies Partial<ZoomAndPanProps>;

/** The bindings a gesture prop selects: the passed object, or the defaults for `true` and `false`. */
function gestureBindings<Bindings extends object>(prop: boolean | Bindings, defaults: Bindings): Bindings {
  return typeof prop === 'object' ? prop : defaults;
}

const selectNumberSteps = createSelector([selectSortedDataPoints], points =>
  Array.from(new Set(points?.map(makeNumber).filter(isNotNil))),
);

// The domain can still contain different Date objects for the same tick. Keep the first one for tickFormatter.
const selectUniqueCategories = createSelector([selectAxisDomain], domain =>
  domain == null ? undefined : uniqBy(domain, toCategoryKey),
);

/**
 * Series can have different data at the same index. Use the values on the main axis, which cover
 * the whole data even when zoomed. Only ZoomAndPan supplies this fallback, and only a Brush reads it.
 */
const selectBrushSteps: ZoomControl['selectBrushSteps'] = (state, axisType, axisId) => {
  const axis = selectBaseAxis(state, axisType, axisId);
  if (axis.type === 'number' && axis.dataKey != null) {
    return selectNumberSteps(state, axisType, axisId, false);
  }
  if (axis.type === 'category' && !axis.allowDuplicatedCategory) {
    return selectUniqueCategories(state, axisType, axisId, false);
  }
  // With repeated categories the domain holds serial numbers and the duplicate domain holds their labels.
  return selectDuplicateDomain(state, axisType, axisId, false) ?? selectAxisDomain(state, axisType, axisId, false);
};

/**
 * Registers the control while it is mounted. This keeps the value axis at the domain of all the data while
 * the chart is zoomed, and tells a `Brush` how far to zoom and which axes to follow.
 */
function useRegisterZoomControl(
  { maxZoom, xAxisId, yAxisId }: Omit<ZoomControl, 'selectBrushSteps'>,
  inert: boolean,
): void {
  const id = useId();
  const dispatch = useAppDispatch();
  /*
   * Two effects, so that a change of the settings updates the control without removing it first.
   * Removing it would move this control after the ones that mounted later, and the Brush would follow it.
   */
  useLayoutEffect(() => {
    if (inert) {
      return undefined;
    }
    return () => {
      dispatch(removeZoomControl(id));
    };
  }, [dispatch, id, inert]);
  useLayoutEffect(() => {
    if (!inert) {
      dispatch(setZoomControl({ id, control: { maxZoom, xAxisId, yAxisId, selectBrushSteps } }));
    }
  }, [dispatch, id, maxZoom, xAxisId, yAxisId, inert]);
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
 * A `Brush` in the same chart shows and changes the same viewport, and zooms in up to `maxZoom`. With
 * `ZoomAndPan` the value axis keeps the domain of all the data while zoomed; in a chart with only a
 * `Brush`, the value axis fits the visible data.
 *
 * Polar charts, `FunnelChart`, `Sankey`, `SunburstChart` and `Treemap` cannot be zoomed yet: there
 * this component does nothing, and input such as the mouse wheel is left to the page.
 *
 * A chart can have more than one `ZoomAndPan`, for example one for touch and another for the
 * keyboard, as long as each installs different gestures: switch the others off with props. When two
 * instances install the same gesture, how they behave is not defined.
 *
 * `ZoomAndPan` bundles the code of every gesture, also of those switched off with props. To bundle
 * only the gestures a chart uses, render `ZoomWheel`, `ZoomPointer`, `ZoomKeyboard` or `ZoomTouch`
 * instead: each is one gesture of `ZoomAndPan` on its own, with the same defaults.
 *
 * @experimental
 * @public
 */
export function ZoomAndPan(outsideProps: ZoomAndPanProps) {
  const props = resolveDefaultProps(outsideProps, zoomAndPanDefaultProps);
  useRegisterZoomAnimation(zoomAwareAnimation);
  const { maxZoom, axisInteractions, zoomFactor, onSelect, selectionClassName, selectionStyle, xAxisId, yAxisId } =
    props;
  const isPanorama = useIsPanorama();
  const isZoomSupported = useAppSelector(selectIsZoomSupported);
  useRegisterZoomControl({ maxZoom, xAxisId, yAxisId }, isPanorama || !isZoomSupported);

  return (
    <>
      {props.wheel && (
        <ZoomWheel
          maxZoom={maxZoom}
          xAxisId={xAxisId}
          yAxisId={yAxisId}
          zoomFactor={zoomFactor}
          panStep={props.wheelPanStep}
          axisInteractions={axisInteractions}
          bindings={gestureBindings(props.wheel, defaultZoomWheelBindings)}
        />
      )}
      {props.pointer && (
        <ZoomPointer
          maxZoom={maxZoom}
          xAxisId={xAxisId}
          yAxisId={yAxisId}
          zoomFactor={zoomFactor}
          axisInteractions={axisInteractions}
          bindings={gestureBindings(props.pointer, defaultZoomPointerBindings)}
          onSelect={onSelect}
          selectionClassName={selectionClassName}
          selectionStyle={selectionStyle}
        />
      )}
      {props.keyboard && (
        <ZoomKeyboard
          maxZoom={maxZoom}
          xAxisId={xAxisId}
          yAxisId={yAxisId}
          zoomFactor={zoomFactor}
          panStep={props.keyboardPanStep}
          bindings={gestureBindings(props.keyboard, defaultZoomKeyboardBindings)}
        />
      )}
      {props.touch && (
        <ZoomTouch
          maxZoom={maxZoom}
          xAxisId={xAxisId}
          yAxisId={yAxisId}
          zoomFactor={zoomFactor}
          axisInteractions={axisInteractions}
          pinchThreshold={props.pinchThreshold}
          bindings={gestureBindings(props.touch, defaultZoomTouchBindings)}
          onSelect={onSelect}
          selectionClassName={selectionClassName}
          selectionStyle={selectionStyle}
        />
      )}
    </>
  );
}
