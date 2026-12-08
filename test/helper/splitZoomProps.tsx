import * as React from 'react';
import { useLayoutEffect, useRef } from 'react';
import { useZoom } from '../../src';
import type { CartesianZoomProps, ZoomAndPanProps, ZoomViewport } from '../../src';

type AxisWindow = { start: number; end: number };

function axisWindowsEqual(a: AxisWindow, b: AxisWindow): boolean {
  return a.start === b.start && a.end === b.end;
}

function viewportsEqual(a: Required<ZoomViewport>, b: Required<ZoomViewport>): boolean {
  return axisWindowsEqual(a.x, b.x) && axisWindowsEqual(a.y, b.y);
}

export type ZoomViewportProbeProps = {
  /** Set once with `useZoom().setViewport` on mount, the way an app starts a chart zoomed in. */
  initialViewport?: ZoomViewport;
  /** Called from an effect whenever `useZoom().viewport` changes, the way an app follows the viewport. */
  onViewportChange?: (viewport: Required<ZoomViewport>) => void;
  /** Called with the viewport of every render, including the first one. */
  onRender?: (viewport: Required<ZoomViewport>) => void;
};

/**
 * Starts the chart at a viewport and reports viewport changes, using only `useZoom`. Must be rendered
 * inside a chart. This is the pattern the docs recommend in place of viewport chart props.
 */
export function ZoomViewportProbe({ initialViewport, onViewportChange, onRender }: ZoomViewportProbeProps): null {
  const { viewport, setViewport } = useZoom();
  onRender?.(viewport);

  useLayoutEffect(() => {
    if (initialViewport != null) {
      setViewport(initialViewport);
    }
    // Only on mount, like an initial value.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lastReportedRef = useRef(viewport);
  useLayoutEffect(() => {
    if (!viewportsEqual(lastReportedRef.current, viewport)) {
      lastReportedRef.current = viewport;
      onViewportChange?.(viewport);
    }
  }, [viewport, onViewportChange]);

  return null;
}

/** The zoom setup of a test in one object: chart settings, the probe, and the gesture props of `<ZoomAndPan />`. */
export type ZoomTestProps = CartesianZoomProps & ZoomAndPanProps & ZoomViewportProbeProps;

/** Lets a test describe its zoom setup in one object, and hand each part to the element that owns it. */
export function splitZoomProps({
  zoomLimits,
  zoomAxis,
  initialViewport,
  onViewportChange,
  onRender,
  ...gestureProps
}: ZoomTestProps): {
  chartProps: CartesianZoomProps;
  gestureProps: ZoomAndPanProps;
  viewportProbe: React.ReactElement;
} {
  return {
    chartProps: { zoomLimits, zoomAxis },
    gestureProps,
    viewportProbe: (
      <ZoomViewportProbe initialViewport={initialViewport} onViewportChange={onViewportChange} onRender={onRender} />
    ),
  };
}
