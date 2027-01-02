import * as React from 'react';
import { useMemo } from 'react';
import { resolveDefaultProps } from '../../util/resolveDefaultProps';
import { DEFAULT_MAX_ZOOM, DEFAULT_ZOOM_FACTOR } from '../../util/zoom/zoomActions';
import { useZoomGesture, useZoomGestureRegistration, ZoomAxisIds } from './useZoomApi';
import type { AxisId } from '../../state/cartesianAxisSlice';
import { defaultZoomWheelBindings, installWheelGesture, ZoomWheelBindings } from './wheelGesture';
import type { ChartRegion, ZoomWheelGestureSettings } from './zoomGestureSettings';
import { defaultZoomRegions, useZoomGestureComponent } from './zoomGestureComponent';

/**
 * Props for {@link ZoomWheel}.
 *
 * @experimental
 * @public
 */
export type ZoomWheelProps = {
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
  /** Fraction of the visible window panned per pixel of wheel delta. @defaultValue 0.0015 */
  panStep?: number;
  /**
   * Where these gestures may start: over the plot, or over the band of the x or y axis around it.
   * Over an axis they change only that axis; the `axis` of a binding can limit them further.
   * Add `'brush'` for the wheel over a `Brush`, which then changes only the axis of the Brush.
   * Drags there always move the Brush itself.
   * Elsewhere the input is left to the page. @defaultValue ["plot","xAxis","yAxis"]
   */
  regions?: ReadonlyArray<ChartRegion>;
  /**
   * The bindings of every action of this gesture; an empty list disables that action. Defaults to
   * `defaultZoomWheelBindings`.
   */
  bindings?: ZoomWheelBindings;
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
 * The defaults of {@link ZoomWheel}.
 */
export const zoomWheelDefaultProps = {
  maxZoom: DEFAULT_MAX_ZOOM,
  zoomFactor: DEFAULT_ZOOM_FACTOR,
  panStep: 0.0015,
  regions: defaultZoomRegions,
  bindings: defaultZoomWheelBindings,
  xAxisId: 0,
  yAxisId: 0,
} as const satisfies Partial<ZoomWheelProps>;

function WheelGesture({ settings, xAxisId, yAxisId }: { settings: ZoomWheelGestureSettings } & ZoomAxisIds): null {
  const axisIds = { xAxisId, yAxisId };
  useZoomGesture(installWheelGesture, settings, axisIds);
  useZoomGestureRegistration('wheel', settings, axisIds);
  return null;
}

/**
 * Wheel and trackpad zoom and pan for a cartesian chart, and nothing else. Add it as a child of the
 * chart. It is the wheel gesture of {@link ZoomAndPan} on its own: use it instead of `ZoomAndPan`
 * to bundle only the gestures your chart uses, next to `ZoomPointer`, `ZoomKeyboard` or `ZoomTouch`.
 *
 * By default Ctrl or Cmd + wheel, or a trackpad pinch, zooms around the pointer, and Shift + wheel
 * pans. An unmodified wheel scrolls the page.
 *
 * With a matching Ctrl or Cmd binding, including a trackpad pinch, the page never scrolls or zooms
 * over the chart, also at a zoom limit. Without those keys the page scrolls where the viewport
 * cannot change, for example when panning past an edge.
 *
 * A `Brush` in the same chart shows and changes the same viewport, and zooms in up to `maxZoom`. The
 * value axis then keeps the domain of all the data while zoomed, as with `ZoomAndPan`.
 *
 * @experimental
 * @public
 */
export function ZoomWheel(outsideProps: ZoomWheelProps) {
  const { maxZoom, zoomFactor, panStep, regions, bindings, xAxisId, yAxisId } = resolveDefaultProps(
    outsideProps,
    zoomWheelDefaultProps,
  );
  const enabled = useZoomGestureComponent({ maxZoom, xAxisId, yAxisId });
  const settings = useMemo(
    (): ZoomWheelGestureSettings => ({
      maxZoom,
      regions,
      zoomFactor,
      panStep,
      bindings,
    }),
    [maxZoom, regions, zoomFactor, panStep, bindings],
  );
  if (!enabled) {
    return null;
  }
  return <WheelGesture settings={settings} xAxisId={xAxisId} yAxisId={yAxisId} />;
}
