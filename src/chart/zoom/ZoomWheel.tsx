import * as React from 'react';
import { useMemo } from 'react';
import { resolveDefaultProps } from '../../util/resolveDefaultProps';
import { DEFAULT_MAX_ZOOM, DEFAULT_ZOOM_FACTOR } from '../../util/zoom/zoomActions';
import { useZoomGesture, useZoomGestureRegistration } from './useZoomApi';
import { defaultZoomWheelBindings, installWheelGesture, ZoomWheelBindings } from './wheelGesture';
import type { ZoomWheelGestureSettings } from './zoomGestureSettings';
import { gestureRegions, useZoomGestureEnabled } from './zoomGestureComponent';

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
   * Gestures on the axis bands around the plot: wheel over an axis zooms only that axis, and a drag
   * on an axis pans only that axis. @defaultValue true
   */
  axisInteractions?: boolean;
  /**
   * The bindings of every action of this gesture; an empty list disables that action. Defaults to
   * `defaultZoomWheelBindings`.
   */
  bindings?: ZoomWheelBindings;
};

/**
 * The defaults of {@link ZoomWheel}.
 */
export const zoomWheelDefaultProps = {
  maxZoom: DEFAULT_MAX_ZOOM,
  zoomFactor: DEFAULT_ZOOM_FACTOR,
  panStep: 0.0015,
  axisInteractions: true,
  bindings: defaultZoomWheelBindings,
} as const satisfies Partial<ZoomWheelProps>;

function WheelGesture({ settings }: { settings: ZoomWheelGestureSettings }): null {
  useZoomGesture(installWheelGesture, settings);
  useZoomGestureRegistration('wheel', settings);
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
 * Unlike `ZoomAndPan`, it does not turn a `Brush` into an overview of the zoom viewport.
 *
 * @experimental
 * @public
 */
export function ZoomWheel(outsideProps: ZoomWheelProps) {
  const { maxZoom, zoomFactor, panStep, axisInteractions, bindings } = resolveDefaultProps(
    outsideProps,
    zoomWheelDefaultProps,
  );
  const enabled = useZoomGestureEnabled();
  const settings = useMemo(
    (): ZoomWheelGestureSettings => ({
      maxZoom,
      regions: gestureRegions(axisInteractions),
      zoomFactor,
      panStep,
      bindings,
    }),
    [maxZoom, axisInteractions, zoomFactor, panStep, bindings],
  );
  if (!enabled) {
    return null;
  }
  return <WheelGesture settings={settings} />;
}
