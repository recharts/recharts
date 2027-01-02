import * as React from 'react';
import { CSSProperties, useMemo, useRef } from 'react';
import { resolveDefaultProps } from '../../util/resolveDefaultProps';
import { DEFAULT_MAX_ZOOM, DEFAULT_ZOOM_FACTOR } from '../../util/zoom/zoomActions';
import type { ZoomViewport } from '../../util/zoom/viewport';
import { useZoomGesture, useZoomGestureRegistration, ZoomAxisIds } from './useZoomApi';
import type { AxisId } from '../../state/cartesianAxisSlice';
import {
  defaultZoomPointerBindings,
  installPointerGesture,
  PointerGestureConfig,
  PointerGestureState,
  ZoomPointerBindings,
} from './pointerGesture';
import { DoubleClickGestureConfig, installDoubleClickGesture } from './doubleClickGesture';
import { doubleClickGestureConfig, pointerGestureConfig } from './zoomGestureConfigs';
import type { ChartRegion, ZoomPointerGestureSettings } from './zoomGestureSettings';
import { SelectionOverlay } from './SelectionOverlay';
import { defaultZoomRegions, useZoomGestureComponent } from './zoomGestureComponent';

/**
 * Props for {@link ZoomPointer}.
 *
 * @experimental
 * @public
 */
export type ZoomPointerProps = {
  /**
   * How far these gestures zoom in, as a zoom factor: `25` shows a 25th of the axis. A viewport
   * already zoomed in deeper, for example by `useZoom` with a higher limit, is not pulled back out.
   * @defaultValue 25
   */
  maxZoom?: number;
  /**
   * The multiplier of one wheel notch, keyboard step, or click or double-tap zoom: `1.15` zooms in
   * by 15%. Smaller wheel deltas, as from a trackpad, zoom proportionally less. It does not change
   * the default of `useZoom().zoomIn()`. @defaultValue 1.15
   */
  zoomFactor?: number;
  /**
   * Where these gestures may start: over the plot, or over the band of the x or y axis around it.
   * Over an axis they change only that axis; the `axis` of a binding can limit them further.
   * Add `'brush'` for a click and a double-click over a `Brush`, which then change only the axis of the Brush.
   * Drags there always move the Brush itself.
   * Elsewhere the input is left to the page. @defaultValue ["plot","xAxis","yAxis"]
   */
  regions?: ReadonlyArray<ChartRegion>;
  /**
   * The bindings of every action of this gesture; an empty list disables that action. Defaults to
   * `defaultZoomPointerBindings`.
   */
  bindings?: ZoomPointerBindings;
  /**
   * Called with the selected window when a selection ends, from a mouse or pen drag bound to
   * `select` or a touch double-tap-drag bound to `select`. When it is set, the chart reports the
   * selection here instead of zooming into it.
   */
  onSelect?: (selection: ZoomViewport) => void;
  /** Class added to the drag selection rectangle, next to the stable `recharts-zoom-selection` class. */
  selectionClassName?: string;
  /** Inline style of the drag selection rectangle. It wins over the theme. */
  selectionStyle?: CSSProperties;
  /**
   * The id of the XAxis whose direction these gestures follow: on a reversed axis, panning to the
   * right moves toward the start of the data. A `Brush` in a horizontal chart follows this axis too, when every
   * zoom gesture names the same one. When they name different axes, the Brush follows the default axis. Pass it
   * whenever that XAxis has an `xAxisId` other than the default, even if it is the only one.
   * @defaultValue 0
   */
  xAxisId?: AxisId;
  /**
   * The id of the YAxis whose direction these gestures follow. Pass it whenever that YAxis
   * has a `yAxisId` other than the default, even if it is the only one. A `Brush` in a vertical chart follows it too,
   * when every zoom gesture names the same one. When they name different axes, the Brush follows the default axis.
   * @defaultValue 0
   */
  yAxisId?: AxisId;
};

/**
 * The defaults of {@link ZoomPointer}.
 */
export const zoomPointerDefaultProps = {
  maxZoom: DEFAULT_MAX_ZOOM,
  zoomFactor: DEFAULT_ZOOM_FACTOR,
  regions: defaultZoomRegions,
  bindings: defaultZoomPointerBindings,
  xAxisId: 0,
  yAxisId: 0,
} as const satisfies Partial<ZoomPointerProps>;

function PointerGesture({
  settings,
  config,
  doubleClickConfig,
  xAxisId,
  yAxisId,
  className,
  style,
}: {
  settings: ZoomPointerGestureSettings;
  config: PointerGestureConfig;
  doubleClickConfig: DoubleClickGestureConfig;
  className: string | undefined;
  style: CSSProperties | undefined;
} & ZoomAxisIds) {
  const axisIds = { xAxisId, yAxisId };
  const selection = useZoomGesture(installPointerGesture, config, axisIds);
  useZoomGestureRegistration('pointer', settings, axisIds);
  useZoomGesture(installDoubleClickGesture, doubleClickConfig, axisIds);
  return <SelectionOverlay selection={selection} className={className} style={style} />;
}

/**
 * Mouse and pen zoom and pan for a cartesian chart: drag, click and double-click, and nothing else.
 * Add it as a child of the chart. It is the pointer gesture of {@link ZoomAndPan} on its own: use it
 * instead of `ZoomAndPan` to bundle only the gestures your chart uses, next to `ZoomWheel`,
 * `ZoomKeyboard` or `ZoomTouch`.
 *
 * By default a drag pans, Shift + drag zooms into the dragged rectangle, and a double-click resets.
 *
 * A `Brush` in the same chart shows and changes the same viewport, and zooms in up to `maxZoom`. The
 * value axis then keeps the domain of all the data while zoomed, as with `ZoomAndPan`.
 *
 * @experimental
 * @public
 */
export function ZoomPointer(outsideProps: ZoomPointerProps) {
  const props = resolveDefaultProps(outsideProps, zoomPointerDefaultProps);
  const { maxZoom, zoomFactor, regions, bindings, onSelect, xAxisId, yAxisId } = props;
  const enabled = useZoomGestureComponent({ maxZoom, xAxisId, yAxisId });
  // shared by the drag and the double-click, which must tell a double-click from the end of a drag
  const pointerState = useRef<PointerGestureState>({ lastPointer: null, dragged: false }).current;
  const settings = useMemo(
    (): ZoomPointerGestureSettings => ({
      maxZoom,
      regions,
      zoomFactor,
      bindings,
    }),
    [maxZoom, regions, zoomFactor, bindings],
  );
  const config = useMemo(
    () => pointerGestureConfig(settings, pointerState, onSelect),
    [settings, pointerState, onSelect],
  );
  const doubleClickConfig = useMemo(() => doubleClickGestureConfig(settings, pointerState), [settings, pointerState]);
  if (!enabled) {
    return null;
  }
  return (
    <PointerGesture
      settings={settings}
      config={config}
      doubleClickConfig={doubleClickConfig}
      xAxisId={xAxisId}
      yAxisId={yAxisId}
      className={props.selectionClassName}
      style={props.selectionStyle}
    />
  );
}
