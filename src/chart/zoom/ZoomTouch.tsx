import * as React from 'react';
import { CSSProperties, useMemo } from 'react';
import { resolveDefaultProps } from '../../util/resolveDefaultProps';
import { DEFAULT_MAX_ZOOM, DEFAULT_ZOOM_FACTOR } from '../../util/zoom/zoomActions';
import type { ZoomViewport } from '../../util/zoom/viewport';
import { useZoomGesture, useZoomGestureRegistration, ZoomAxisIds } from './useZoomApi';
import type { AxisId } from '../../state/cartesianAxisSlice';
import { defaultZoomTouchBindings, installTouchGesture, TouchGestureConfig, ZoomTouchBindings } from './touchGesture';
import type { ChartRegion, ZoomTouchGestureSettings } from './zoomGestureSettings';
import { SelectionOverlay } from './SelectionOverlay';
import { defaultZoomRegions, useZoomGestureComponent } from './zoomGestureComponent';

/**
 * Props for {@link ZoomTouch}.
 *
 * @experimental
 * @public
 */
export type ZoomTouchProps = {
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
   * Add `'brush'` for a double-tap over a `Brush`, which then changes only the axis of the Brush.
   * Drags there always move the Brush itself, and a pinch there is not supported.
   * Elsewhere the input is left to the page. @defaultValue ["plot","xAxis","yAxis"]
   */
  regions?: ReadonlyArray<ChartRegion>;
  /** Finger spread (px) before a pinch starts zooming, so small two-finger moves stay a pure pan. @defaultValue 12 */
  pinchThreshold?: number;
  /**
   * The bindings of every action of this gesture; an empty list disables that action. Defaults to
   * `defaultZoomTouchBindings`.
   */
  bindings?: ZoomTouchBindings;
  /**
   * Called with the selected window when a selection ends, from a mouse or pen drag bound to
   * `select` or a touch double-tap-drag bound to `select`. When it is set, the chart reports the
   * selection here instead of zooming into it.
   */
  onSelect?: (selection: ZoomViewport) => void;
  /** Class added to the selection rectangle, next to the stable `recharts-zoom-selection` class. */
  selectionClassName?: string;
  /** Inline style of the selection rectangle. It wins over the theme. */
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
 * The defaults of {@link ZoomTouch}.
 */
export const zoomTouchDefaultProps = {
  maxZoom: DEFAULT_MAX_ZOOM,
  zoomFactor: DEFAULT_ZOOM_FACTOR,
  regions: defaultZoomRegions,
  pinchThreshold: 12,
  bindings: defaultZoomTouchBindings,
  xAxisId: 0,
  yAxisId: 0,
} as const satisfies Partial<ZoomTouchProps>;

function TouchGesture({
  settings,
  config,
  xAxisId,
  yAxisId,
  className,
  style,
}: {
  settings: ZoomTouchGestureSettings;
  config: TouchGestureConfig;
  className: string | undefined;
  style: CSSProperties | undefined;
} & ZoomAxisIds) {
  const axisIds = { xAxisId, yAxisId };
  const selection = useZoomGesture(installTouchGesture, config, axisIds);
  useZoomGestureRegistration('touch', settings, axisIds);
  return <SelectionOverlay selection={selection} className={className} style={style} />;
}

/**
 * Touch zoom and pan for a cartesian chart, and nothing else: pinch, two-finger drag, double-tap and
 * double-tap then drag. Add it as a child of the chart. It is the touch gesture of {@link ZoomAndPan}
 * on its own: use it instead of `ZoomAndPan` to bundle only the gestures your chart uses, next to
 * `ZoomWheel`, `ZoomPointer` or `ZoomKeyboard`.
 *
 * By default a pinch zooms, a two-finger drag pans, a double-tap resets, and a double-tap then drag
 * zooms. One finger on the plot stays with the tooltip and page scrolling.
 *
 * A `Brush` in the same chart shows and changes the same viewport, and zooms in up to `maxZoom`. The
 * value axis then keeps the domain of all the data while zoomed, as with `ZoomAndPan`.
 *
 * @experimental
 * @public
 */
export function ZoomTouch(outsideProps: ZoomTouchProps) {
  const props = resolveDefaultProps(outsideProps, zoomTouchDefaultProps);
  const { maxZoom, zoomFactor, regions, pinchThreshold, bindings, onSelect, xAxisId, yAxisId } = props;
  const enabled = useZoomGestureComponent({ maxZoom, xAxisId, yAxisId });
  const settings = useMemo(
    (): ZoomTouchGestureSettings => ({
      maxZoom,
      regions,
      pinchThreshold,
      zoomFactor,
      bindings,
    }),
    [maxZoom, regions, pinchThreshold, zoomFactor, bindings],
  );
  const config = useMemo((): TouchGestureConfig => ({ ...settings, onSelect }), [settings, onSelect]);
  if (!enabled) {
    return null;
  }
  return (
    <TouchGesture
      settings={settings}
      config={config}
      xAxisId={xAxisId}
      yAxisId={yAxisId}
      className={props.selectionClassName}
      style={props.selectionStyle}
    />
  );
}
