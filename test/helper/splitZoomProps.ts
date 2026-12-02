import type { ComponentProps } from 'react';
import type { LineChart, ZoomAndPanProps } from '../../src';

/** The zoom props of a chart, as opposed to the gesture props of `<ZoomAndPan />`. */
export type ZoomChartProps = Pick<
  ComponentProps<typeof LineChart>,
  'zoomViewport' | 'defaultZoomViewport' | 'onZoomViewportChange' | 'zoomLimits' | 'zoomAxis'
>;

/** Lets a test describe its zoom setup in one object, and hand each half to the element that owns it. */
export function splitZoomProps({
  zoomViewport,
  defaultZoomViewport,
  onZoomViewportChange,
  zoomLimits,
  zoomAxis,
  ...gestureProps
}: ZoomChartProps & ZoomAndPanProps): { chartProps: ZoomChartProps; gestureProps: ZoomAndPanProps } {
  return {
    chartProps: { zoomViewport, defaultZoomViewport, onZoomViewportChange, zoomLimits, zoomAxis },
    gestureProps,
  };
}
