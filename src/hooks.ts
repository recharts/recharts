import { useCallback, useMemo, useRef } from 'react';
import { AxisId, defaultAxisId } from './state/cartesianAxisSlice';
import {
  BaseAxisWithScale,
  selectAxisDomain,
  selectAxisInverseScale,
  selectAxisInverseDataSnapScale,
  selectAxisInverseTickSnapScale,
  selectAxisScale,
  selectAxisWithScale,
  selectRenderedTicksOfAxis,
} from './state/selectors/axisSelectors';
import { useAppDispatch, useAppSelector, useAppStateReader } from './state/hooks';
import { usePanoramaId } from './context/PanoramaContext';
import { selectZoom, selectIsZoomed, selectIsZoomSupported } from './state/selectors/zoomSelectors';
import { selectZoomGestureSettings } from './chart/zoom/zoomGestureSelectors';
import type { ZoomGestureSettings } from './chart/zoom/zoomGestureSettings';
import { setZoom, ZoomAxis, ZoomState } from './state/zoomSlice';
import type { RechartsRootState } from './state/store';
import { changedZoomViewport, FULL_VIEWPORT, ZoomViewport } from './util/zoom/viewport';
import { clampViewport } from './util/zoom/viewportMath';
import {
  clampDimensionToMaxZoom,
  DEFAULT_MAX_ZOOM,
  DEFAULT_ZOOM_FACTOR,
  panDimension,
  zoomDimension,
} from './util/zoom/zoomActions';
import { type DataIndexRange, isSameDataIndexes } from './util/zoom/dataIndexViewport';
import { selectVisibleDataRange } from './state/selectors/visibleDataSelectors';
import { axisIncludes } from './chart/zoom/ZoomGestureApi';
import { useRegisterZoomAnimation } from './animation/zoomAnimationRegistry';
import { zoomAwareAnimation } from './animation/zoomAwareAnimation';
import {
  selectActiveLabel,
  selectActiveTooltipCoordinate,
  selectActiveTooltipDataPoints,
  selectIsTooltipActive,
} from './state/selectors/tooltipSelectors';
import { ChartOffset, PlotArea } from './types';
import { selectChartOffset } from './state/selectors/selectChartOffset';
import { selectPlotArea } from './state/selectors/selectPlotArea';
import { CategoricalDomain, Coordinate, NumberDomain, TickItem } from './util/types';
import { ActiveLabel } from './synchronisation/types';
import { BandPosition } from './util/scale/RechartsScale';
import { selectAllXAxes, selectAllYAxes } from './state/selectors/selectAllAxes';
import { arrayContentsAreEqualCheck } from './state/selectors/arrayEqualityCheck';

// Plain functions, not createSelector: a createSelector call at module level stays in bundles that don't use these hooks.
const selectXAxisIds = (state: RechartsRootState): ReadonlyArray<AxisId> => selectAllXAxes(state).map(axis => axis.id);

const selectYAxisIds = (state: RechartsRootState): ReadonlyArray<AxisId> => selectAllYAxes(state).map(axis => axis.id);

const axisIdArraysAreEqual = (
  previous: ReadonlyArray<AxisId> | undefined,
  current: ReadonlyArray<AxisId> | undefined,
): boolean => {
  return (
    previous === current ||
    (previous !== undefined && current !== undefined && arrayContentsAreEqualCheck(previous, current))
  );
};

export const useXAxis = (xAxisId: AxisId): BaseAxisWithScale | undefined => {
  const isPanorama = usePanoramaId();
  return useAppSelector(state => selectAxisWithScale(state, 'xAxis', xAxisId, isPanorama));
};

export const useYAxis = (yAxisId: AxisId): BaseAxisWithScale | undefined => {
  const isPanorama = usePanoramaId();
  return useAppSelector(state => selectAxisWithScale(state, 'yAxis', yAxisId, isPanorama));
};

/**
 * A function that converts data values to pixel coordinates.
 * @param value - The data value to convert (number, string, or category).
 * @param options - Optional configuration for banded scales.
 * @param options.position - Position within a band: 'start', 'middle', or 'end'.
 * @returns The pixel coordinate, or `undefined` if the value is not in the domain.
 * @since 3.8
 * @public
 */
export type ScaleFunction = (value: unknown, options?: { position?: BandPosition }) => number | undefined;

/**
 * A function that converts pixel coordinates back to data values.
 * @param pixelValue - The pixel coordinate to convert.
 * @returns The closest data value in the domain.
 * @since 3.8
 * @public
 */
export type InverseScaleFunction = (pixelValue: number) => unknown;

/**
 * Returns a function to convert data values to pixel coordinates for an {@link XAxis}.
 *
 * This is useful for positioning annotations, custom shapes, or other elements
 * at specific data points on the chart.
 *
 * This hook must be used within a chart context (inside a {@link LineChart}, {@link BarChart}, etc.).
 * Returns `undefined` if used outside a chart context, or if the axes don't exist.
 *
 * @example
 * ```tsx
 * const xScale = useXAxisScale();
 * if (xScale) {
 *   const pixelX = xScale('Page A'); // Returns the pixel x-coordinate for 'Page A'
 * }
 * ```
 *
 * @param xAxisId The `xAxisId` of the XAxis. Defaults to `0` if not provided.
 * @returns A scale function that maps data values to pixel coordinates, or `undefined`.
 * @since 3.8
 * @public
 */
export const useXAxisScale = (xAxisId: AxisId = defaultAxisId): ScaleFunction | undefined => {
  const isPanorama = usePanoramaId();
  const scale = useAppSelector(state => selectAxisScale(state, 'xAxis', xAxisId, isPanorama));
  return scale?.map;
};

/**
 * Returns a function to convert data values to pixel coordinates for a {@link YAxis}.
 *
 * This is useful for positioning annotations, custom shapes, or other elements
 * at specific data points on the chart.
 *
 * This hook must be used within a chart context (inside a {@link LineChart}, {@link BarChart}, etc.).
 * Returns `undefined` if used outside a chart context, or if the axes don't exist.
 *
 * @example
 * ```tsx
 * const yScale = useYAxisScale();
 * if (yScale) {
 *   const pixelY = yScale(1500); // Returns the pixel y-coordinate for value 1500
 * }
 * ```
 *
 * @param yAxisId The `yAxisId` of the YAxis. Defaults to `0` if not provided.
 * @returns A scale function that maps data values to pixel coordinates, or `undefined`.
 * @since 3.8
 * @public
 */
export const useYAxisScale = (yAxisId: AxisId = defaultAxisId): ScaleFunction | undefined => {
  const isPanorama = usePanoramaId();
  const scale = useAppSelector(state => selectAxisScale(state, 'yAxis', yAxisId, isPanorama));
  return scale?.map;
};

/**
 * Returns a function to convert pixel coordinates back to data values for an {@link XAxis}.
 *
 * This is useful for implementing interactions like click-to-add-annotation,
 * drag interactions, or tooltips that need to determine what data point
 * corresponds to a mouse position.
 *
 * For continuous (numerical) scales, returns an interpolated value.
 * For categorical scales, returns the closest category in the domain - which is the same behaviour as {@link useXAxisInverseDataSnapScale}.
 *
 * This hook must be used within a chart context (inside a {@link LineChart}, {@link BarChart}, etc.).
 * Returns `undefined` if used outside a chart context, or if the axes don't exist.
 *
 * @example
 * ```tsx
 * const xInverseScale = useXAxisInverseScale();
 * if (xInverseScale) {
 *   const dataValue = xInverseScale(150); // Returns the data value at pixel x=150
 * }
 * ```
 *
 * @param xAxisId The `xAxisId` of the XAxis. Defaults to `0` if not provided.
 * @returns An inverse scale function that maps pixel coordinates to data values, or `undefined`.
 * @since 3.8
 * @public
 */
export const useXAxisInverseScale = (xAxisId: AxisId = defaultAxisId): InverseScaleFunction | undefined => {
  const isPanorama = usePanoramaId();
  return useAppSelector(state => selectAxisInverseScale(state, 'xAxis', xAxisId, isPanorama));
};

/**
 * Returns a function to convert pixel coordinates back to data values for an {@link XAxis},
 * but snapping to the closest data point.
 *
 * This is similar to {@link useXAxisInverseScale}, but instead of returning the exact data value
 * at the pixel position (interpolation), it returns the value of the closest data point.
 *
 * This is useful for implementing interactions where you want to select the closest data point
 * rather than an exact value or a tick.
 *
 * This hook must be used within a chart context (inside a {@link LineChart}, {@link BarChart}, etc.).
 * Returns `undefined` if used outside a chart context, or if the axes don't exist.
 *
 * @param xAxisId The `xAxisId` of the XAxis. Defaults to `0` if not provided.
 * @returns An inverse scale function that maps pixel coordinates to the closest data value, or `undefined`.
 * @since 3.8
 * @public
 */
export const useXAxisInverseDataSnapScale = (xAxisId: AxisId = defaultAxisId): InverseScaleFunction | undefined => {
  const isPanorama = usePanoramaId();
  return useAppSelector(state => selectAxisInverseDataSnapScale(state, 'xAxis', xAxisId, isPanorama));
};

/**
 * Returns a function to convert pixel coordinates back to data values for an {@link XAxis},
 * but snapping to the closest axis tick.
 *
 * This is similar to {@link useXAxisInverseScale}, but instead of returning the exact data value
 * at the pixel position (interpolation), it returns the value of the closest tick.
 *
 * This is useful for implementing interactions where you want to select the closest tick
 * rather than an exact value or a data point.
 *
 * This hook must be used within a chart context (inside a {@link LineChart}, {@link BarChart}, etc.).
 * Returns `undefined` if used outside a chart context, or if the axes don't exist.
 *
 * @param xAxisId The `xAxisId` of the XAxis. Defaults to `0` if not provided.
 * @returns An inverse scale function that maps pixel coordinates to the closest tick value, or `undefined`.
 * @since 3.8
 * @public
 */
export const useXAxisInverseTickSnapScale = (xAxisId: AxisId = defaultAxisId): InverseScaleFunction | undefined => {
  return useAppSelector(state => selectAxisInverseTickSnapScale(state, 'xAxis', xAxisId));
};

/**
 * Returns a function to convert pixel coordinates back to data values for a {@link YAxis}.
 *
 * This is useful for implementing interactions like click-to-add-annotation,
 * drag interactions, or tooltips that need to determine what data point
 * corresponds to a mouse position.
 *
 * For continuous (numerical) scales, returns an interpolated value.
 * For categorical scales, returns the closest category in the domain - which is the same behaviour as {@link useYAxisInverseDataSnapScale}.
 *
 * This hook must be used within a chart context (inside a {@link LineChart}, {@link BarChart}, etc.).
 * Returns `undefined` if used outside a chart context, or if the axes don't exist.
 *
 * @example
 * ```tsx
 * const yInverseScale = useYAxisInverseScale();
 * if (yInverseScale) {
 *   const dataValue = yInverseScale(200); // Returns the data value at pixel y=200
 * }
 * ```
 *
 * @param yAxisId The `yAxisId` of the YAxis. Defaults to `0` if not provided.
 * @returns An inverse scale function that maps pixel coordinates to data values, or `undefined`.
 * @since 3.8
 * @public
 */
export const useYAxisInverseScale = (yAxisId: AxisId = defaultAxisId): InverseScaleFunction | undefined => {
  const isPanorama = usePanoramaId();
  return useAppSelector(state => selectAxisInverseScale(state, 'yAxis', yAxisId, isPanorama));
};

/**
 * Returns a function to convert pixel coordinates back to data values for a {@link YAxis},
 * but snapping to the closest data point.
 *
 * This is similar to {@link useYAxisInverseScale}, but instead of returning the exact data value
 * at the pixel position (interpolation), it returns the value of the closest data point.
 *
 * This is useful for implementing interactions where you want to select the closest data point
 * rather than an exact value or a tick.
 *
 * This hook must be used within a chart context (inside a {@link LineChart}, {@link BarChart}, etc.).
 * Returns `undefined` if used outside a chart context, or if the axes don't exist.
 *
 * @param yAxisId The `yAxisId` of the YAxis. Defaults to `0` if not provided.
 * @returns An inverse scale function that maps pixel coordinates to the closest data value, or `undefined`.
 * @since 3.8
 * @public
 */
export const useYAxisInverseDataSnapScale = (yAxisId: AxisId = defaultAxisId): InverseScaleFunction | undefined => {
  const isPanorama = usePanoramaId();
  return useAppSelector(state => selectAxisInverseDataSnapScale(state, 'yAxis', yAxisId, isPanorama));
};

/**
 * Returns a function to convert pixel coordinates back to data values for a {@link YAxis},
 * but snapping to the closest axis tick.
 *
 * This is similar to {@link useYAxisInverseScale}, but instead of returning the exact data value
 * at the pixel position (interpolation), it returns the value of the closest tick.
 *
 * This is useful for implementing interactions where you want to select the closest tick
 * rather than an exact value or a data point.
 *
 * This hook must be used within a chart context (inside a {@link LineChart}, {@link BarChart}, etc.).
 * Returns `undefined` if used outside a chart context, or if the axes don't exist.
 *
 * @param yAxisId The `yAxisId` of the YAxis. Defaults to `0` if not provided.
 * @returns An inverse scale function that maps pixel coordinates to the closest tick value, or `undefined`.
 * @since 3.8
 * @public
 */
export const useYAxisInverseTickSnapScale = (yAxisId: AxisId = defaultAxisId): InverseScaleFunction | undefined => {
  return useAppSelector(state => selectAxisInverseTickSnapScale(state, 'yAxis', yAxisId));
};

/**
 * Returns the IDs of all explicitly declared {@link XAxis} elements in the chart.
 *
 * Hidden axes are included. A chart without an XAxis returns an empty array: the implicit default axis is not
 * registered as an element. Axes declared inside a {@link Brush} panorama are also not registered and are omitted.
 * IDs follow JavaScript object enumeration order: array-index IDs are sorted numerically, followed by the other IDs
 * in registration order. Each ID keeps its original number or string type.
 *
 * @example
 * ```tsx
 * const AllXAxisFirstTickLabels = () => {
 *   const xAxisIds = useXAxisIds();
 *   return xAxisIds?.map(id => <FirstTickLabel key={id} xAxisId={id} />);
 * };
 *
 * const FirstTickLabel = ({ xAxisId }: { xAxisId: string | number }) => {
 *   const firstTick = useXAxisTicks(xAxisId)?.[0];
 *   return firstTick ? <text x={firstTick.coordinate}>{firstTick.value}</text> : null;
 * };
 * ```
 *
 * @returns An array of explicitly declared X-axis IDs, or `undefined` outside a chart context.
 * @since 3.12
 * @public
 */
export const useXAxisIds = (): ReadonlyArray<AxisId> | undefined => {
  return useAppSelector(selectXAxisIds, axisIdArraysAreEqual);
};

/**
 * Returns the IDs of all explicitly declared {@link YAxis} elements in the chart.
 *
 * Hidden axes are included. A chart without a YAxis returns an empty array: the implicit default axis is not
 * registered as an element. Axes declared inside a {@link Brush} panorama are also not registered and are omitted.
 * IDs follow JavaScript object enumeration order: array-index IDs are sorted numerically, followed by the other IDs
 * in registration order. Each ID keeps its original number or string type.
 *
 * @example
 * ```tsx
 * const AllYAxisTopTickLabels = () => {
 *   const yAxisIds = useYAxisIds();
 *   return yAxisIds?.map(id => <TopTickLabel key={id} yAxisId={id} />);
 * };
 *
 * const TopTickLabel = ({ yAxisId }: { yAxisId: string | number }) => {
 *   const ticks = useYAxisTicks(yAxisId);
 *   const topTick = [...(ticks ?? [])].sort((a, b) => a.coordinate - b.coordinate)[0];
 *   return topTick ? <text y={topTick.coordinate}>{topTick.value}</text> : null;
 * };
 * ```
 *
 * @returns An array of explicitly declared Y-axis IDs, or `undefined` outside a chart context.
 * @since 3.12
 * @public
 */
export const useYAxisIds = (): ReadonlyArray<AxisId> | undefined => {
  return useAppSelector(selectYAxisIds, axisIdArraysAreEqual);
};

/**
 * Returns the ticks of an {@link XAxis}.
 *
 * This hook is useful for accessing the calculated ticks of an XAxis.
 * The ticks are the same as the ones rendered by the XAxis component.
 *
 * @param xAxisId The `xAxisId` of the XAxis. Defaults to `0` if not provided.
 * @returns An array of ticks, or `undefined` if the axis doesn't exist or hasn't been calculated yet.
 * @since 3.8
 * @public
 */
export const useXAxisTicks = (xAxisId: AxisId = defaultAxisId): ReadonlyArray<TickItem> | undefined => {
  return useAppSelector(state => selectRenderedTicksOfAxis(state, 'xAxis', xAxisId));
};

/**
 * Returns the ticks of a {@link YAxis}.
 *
 * This hook is useful for accessing the calculated ticks of a YAxis.
 * The ticks are the same as the ones rendered by the YAxis component.
 *
 * @param yAxisId The `yAxisId` of the YAxis. Defaults to `0` if not provided.
 * @returns An array of ticks, or `undefined` if the axis doesn't exist or hasn't been calculated yet.
 * @since 3.8
 * @public
 */
export const useYAxisTicks = (yAxisId: AxisId = defaultAxisId): ReadonlyArray<TickItem> | undefined => {
  return useAppSelector(state => selectRenderedTicksOfAxis(state, 'yAxis', yAxisId));
};

/**
 * Data point with x and y values that can be converted to pixel coordinates.
 * The x and y values should be in the same format as your chart data.
 * @since 3.8
 * @public
 */
export type CartesianDataPoint = {
  x: number | string;
  y: number | string;
};

/**
 * Converts a data point (in data coordinates) to pixel coordinates.
 *
 * This hook is useful for positioning annotations, custom shapes, or other elements
 * at specific data points on the chart. It uses the axis scales to convert
 * data values to their corresponding pixel positions within the chart area.
 *
 * This hook must be used within a chart context (inside a {@link LineChart}, {@link BarChart}, etc.).
 * Returns `undefined` if used outside a chart context, or if the axes don't exist, or if the data point
 * cannot be converted (e.g., if the data values are outside the axis domains).
 *
 * This is a convenience hook that combines {@link useXAxisScale} and {@link useYAxisScale} together in a single call.
 *
 * @example
 * ```tsx
 * // Position a marker at data point { x: 'Page C', y: 2500 }
 * const pixelCoords = useCartesianScale({ x: 'Page C', y: 2500 });
 * if (pixelCoords) {
 *   return <circle cx={pixelCoords.x} cy={pixelCoords.y} r={5} fill="red" />;
 * }
 * ```
 *
 * @param dataPoint The data point with x and y values in data coordinates.
 * @param xAxisId The `xAxisId` of the X-axis. Defaults to `0` if not provided.
 * @param yAxisId The `yAxisId` of the Y-axis. Defaults to `0` if not provided.
 * @returns The pixel x,y coordinates, or `undefined` if conversion is not possible.
 * @since 3.8
 * @public
 */
export const useCartesianScale = (
  dataPoint: CartesianDataPoint,
  xAxisId: AxisId = defaultAxisId,
  yAxisId: AxisId = defaultAxisId,
): Coordinate | undefined => {
  const xScale = useXAxisScale(xAxisId);
  const yScale = useYAxisScale(yAxisId);

  if (xScale == null || yScale == null) {
    return undefined;
  }

  const pixelX = xScale(dataPoint.x);
  const pixelY = yScale(dataPoint.y);

  if (pixelX == null || pixelY == null) {
    return undefined;
  }

  return { x: pixelX, y: pixelY };
};

/**
 * Returns the active tooltip label. The label is one of the values from the chart data,
 * and is used to display in the tooltip content.
 *
 * Returns undefined if there is no active user interaction or if used outside a chart context
 *
 * @returns ActiveLabel
 * @since 3.0
 * @public
 */
export const useActiveTooltipLabel = (): ActiveLabel => {
  return useAppSelector(selectActiveLabel);
};

/**
 * Returns the offset of the chart in pixels.
 *
 * Offset defines the blank space between the chart and the plot area.
 * This blank space is occupied by supporting elements like axes, legends, and brushes.
 *
 * The offset includes:
 *
 * - Margins
 * - Width and height of the axes
 * - Width and height of the legend
 * - Brush height
 *
 * If you are interested in the margin alone, use {@link useMargin} instead.
 *
 * The offset is independent of charts position on the page, meaning it does not change as the chart is scrolled or resized.
 *
 * It is also independent of the scale and zoom, meaning that as the user zooms in and out,
 * the numbers will not change as the chart gets visually larger or smaller.
 *
 * This hook must be used within a chart context (inside a `<LineChart>`, `<BarChart>`, etc.).
 * This hook returns `undefined` if used outside a chart context.
 *
 * @returns Offset of the chart in pixels, or undefined if used outside a chart context.
 * @since 3.1
 * @public
 */
export const useOffset = (): ChartOffset | undefined => {
  return useAppSelector(selectChartOffset);
};

/**
 * Plot area is the area where the actual chart data is rendered.
 * This means: bars, lines, scatter points, etc.
 *
 * The plot area is calculated based on the chart dimensions and the offset.
 *
 * Plot area `width` and `height` are the dimensions in pixels;
 * `x` and `y` are the coordinates of the top-left corner of the plot area relative to the chart container.
 *
 * They are also independent of the scale and zoom, meaning that as the user zooms in and out,
 * the plot area dimensions will not change as the chart gets visually larger or smaller.
 *
 * This hook must be used within a chart context (inside a `<LineChart>`, `<BarChart>`, etc.).
 * This hook returns `undefined` if used outside a chart context.
 *
 * @returns Plot area of the chart in pixels, or undefined if used outside a chart context.
 * @since 3.1
 * @public
 */
export const usePlotArea = (): PlotArea | undefined => {
  return useAppSelector(selectPlotArea);
};

/** Whether a zoom change may be written: it is dropped on charts that cannot draw it. */
function acceptsZoom(state: RechartsRootState | undefined): boolean {
  return state == null || selectIsZoomSupported(state);
}

/**
 * Options of {@link useZoom}.
 *
 * @experimental
 * @public
 */
export type UseZoomOptions = {
  /**
   * How far `zoomIn` and `setViewport` zoom in, as a zoom factor: `25` shows a 25th of the axis. A
   * viewport already zoomed in deeper, for example by a gesture with a higher limit, is not pulled
   * back out by `zoomIn`. @defaultValue 25
   */
  maxZoom?: number;
};

/**
 * What {@link useZoom} returns.
 *
 * @experimental
 * @public
 */
export type UseZoomResult = {
  /**
   * The visible window of each axis, as `{ start, end }` fractions in `[0, 1]`. The object stays the same
   * while the viewport does not change, so it can be a dependency of an effect.
   */
  viewport: Required<ZoomViewport>;
  /** Whether either axis is currently zoomed in. */
  isZoomed: boolean;
  /**
   * Change the viewport. Only the axes you pass are written; an omitted axis keeps its current window, so
   * separate controls can drive `x` and `y` without overwriting each other. Use `reset()` to zoom all the
   * way out.
   */
  setViewport: (viewport: ZoomViewport) => void;
  /**
   * Zoom in around the centre. `zoomFactor` is a multiplier greater than `1`; it defaults to `1.15`,
   * the same step as the `zoomFactor` default of `ZoomAndPan`. `axis` picks the dimensions to zoom,
   * both by default.
   */
  zoomIn: (zoomFactor?: number, axis?: ZoomAxis) => void;
  /** Zoom out around the centre. `zoomFactor` and `axis` are the same as in `zoomIn`. */
  zoomOut: (zoomFactor?: number, axis?: ZoomAxis) => void;
  /**
   * Pan by a fraction of the visible window on each axis. Positive moves towards the end of the axis
   * domain. With the default horizontal layout that is right and up; a `reversed` axis flips it, and
   * the y axis of a `layout="vertical"` chart runs downwards. Pass `0` to leave an axis alone.
   */
  pan: (deltaX: number, deltaY: number) => void;
  /** Reset to the full, un-zoomed view. `axis` picks the dimensions to reset, both by default. */
  reset: (axis?: ZoomAxis) => void;
};

/**
 * Read and control the chart's zoom viewport: from your own UI (buttons, a slider, a different gesture
 * library), or from your app's state. Must be used inside a chart.
 *
 * The chart zooms whenever the viewport is not full, so this works on its own, without `ZoomAndPan`
 * (the "bring your own controls" case). Each change says which axes it touches; `maxZoom` limits how
 * far it zooms in.
 *
 * The viewport is not a chart prop; this hook covers what such a prop would do:
 * - To start zoomed in, call `setViewport` once in a `useLayoutEffect` on mount. The first paint shows
 *   the zoomed view.
 * - To react to changes, read `viewport` in an effect. It changes with gestures, with this hook and with
 *   charts synchronised through `syncId`.
 * - To keep the viewport in your app's state, do both: restore it on mount and write it back on change.
 *
 * On polar charts, `FunnelChart`, `Sankey`, `SunburstChart` and `Treemap`, which cannot be zoomed
 * yet, the viewport stays full and changes are ignored.
 *
 * @experimental
 * @public
 */
export const useZoom = (options?: UseZoomOptions): UseZoomResult => {
  // Before anything can zoom: series then animate through zoom instead of with every zoom change.
  useRegisterZoomAnimation(zoomAwareAnimation);
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  const rawZoom = useAppSelector(selectZoom);
  const zoom = useMemo(() => rawZoom ?? { x: FULL_VIEWPORT, y: FULL_VIEWPORT }, [rawZoom]);
  const isZoomed = useAppSelector(selectIsZoomed) ?? false;
  // Read at call time, so the returned functions stay stable when the option changes.
  const maxZoomRef = useRef(DEFAULT_MAX_ZOOM);
  maxZoomRef.current = options?.maxZoom ?? DEFAULT_MAX_ZOOM;

  /*
   * Changes read the viewport from the store at call time, not from the render: two calls in one
   * handler, or a callback kept from an older render, must build on the latest viewport.
   */
  const update = useCallback(
    (next: (latest: ZoomState) => ZoomState) => {
      const state = readState();
      if (!acceptsZoom(state)) {
        return;
      }
      const latest = state == null ? zoom : selectZoom(state);
      // The zoom state stores what it is given: skip a change that would only replace equal viewports.
      const changed = changedZoomViewport(latest, next(latest));
      if (changed != null) {
        dispatch(setZoom(changed));
      }
    },
    [dispatch, readState, zoom],
  );

  const setViewport = useCallback(
    (viewport: ZoomViewport) => {
      const maxZoom = maxZoomRef.current;
      update(latest => ({
        x: viewport.x == null ? latest.x : clampDimensionToMaxZoom(clampViewport(viewport.x), maxZoom),
        y: viewport.y == null ? latest.y : clampDimensionToMaxZoom(clampViewport(viewport.y), maxZoom),
      }));
    },
    [update],
  );

  const zoomByFactor = useCallback(
    (factor: number, axis: ZoomAxis) => {
      const maxZoom = maxZoomRef.current;
      update(latest => ({
        x: axisIncludes(axis, 'x') ? zoomDimension(latest.x, factor, 0.5, maxZoom) : latest.x,
        y: axisIncludes(axis, 'y') ? zoomDimension(latest.y, factor, 0.5, maxZoom) : latest.y,
      }));
    },
    [update],
  );

  const zoomIn = useCallback(
    (factor = DEFAULT_ZOOM_FACTOR, axis: ZoomAxis = 'xy') => zoomByFactor(factor, axis),
    [zoomByFactor],
  );
  const zoomOut = useCallback(
    (factor = DEFAULT_ZOOM_FACTOR, axis: ZoomAxis = 'xy') => zoomByFactor(1 / factor, axis),
    [zoomByFactor],
  );

  const pan = useCallback(
    (deltaX: number, deltaY: number) =>
      update(latest => ({
        x: panDimension(latest.x, deltaX),
        y: panDimension(latest.y, deltaY),
      })),
    [update],
  );

  const reset = useCallback(
    (axis: ZoomAxis = 'xy') =>
      update(latest => ({
        x: axisIncludes(axis, 'x') ? FULL_VIEWPORT : latest.x,
        y: axisIncludes(axis, 'y') ? FULL_VIEWPORT : latest.y,
      })),
    [update],
  );

  // Stable while the viewport is unchanged, so effects that depend on it run only when it changes.
  // A copy, so callers are free to change it: the store itself is frozen.
  const viewport = useMemo(() => ({ x: { ...zoom.x }, y: { ...zoom.y } }), [zoom]);

  return { viewport, isZoomed, setViewport, zoomIn, zoomOut, pan, reset };
};

/**
 * Returns which rows of the chart `data` are visible in the current zoom viewport, as the indexes of the first
 * and the last one, both included. When the chart is not zoomed, that is all of them. Use it, for example, to load
 * more detailed data for the visible range, or to show how many rows are visible.
 *
 * The range follows the zoom however it changes: `ZoomAndPan`, `Brush`, {@link useZoom}, or a chart with the same
 * `syncId`. The component renders again only when the indexes change, not with every step of a zoom or a pan,
 * and the returned object stays the same until then, so it can be a dependency of an effect.
 *
 * Rows are measured along the categorical axis: the x axis, or the y axis in a chart with `layout="vertical"`.
 * - Where the axis has bands, as with a `Bar`, a row counts as visible when any part of its band is.
 * - Otherwise, a row counts when its point is visible. If there is no point in the viewport, both
 *   indexes are of the point nearest to its middle.
 * - If the data is not sorted along the axis, some of the rows between the two indexes can be off-screen.
 *
 * Returns `undefined` when the chart itself has no data, for example when each `<Line data={...}>` brings its own,
 * when none of the rows has a value on the axis, and in charts that cannot be zoomed, such as polar charts.
 *
 * This hook must be used within a chart context (inside a `<LineChart>`, `<BarChart>`, etc.).
 * This hook returns `undefined` if used outside a chart context.
 *
 * @returns Indexes of the first and the last visible row of the chart data, or undefined if there are none.
 * @experimental
 * @public
 */
export const useVisibleDataRange = (): DataIndexRange | undefined => {
  return useAppSelector<DataIndexRange | undefined>(selectVisibleDataRange, isSameDataIndexes);
};

/**
 * Read which zoom gestures `ZoomAndPan` installed on the chart and how they are bound: their axis,
 * regions, factors and bindings: those passed to `ZoomAndPan`, or the defaults, such as
 * `defaultZoomWheelBindings`, for a gesture that is just switched on. A gesture that is switched off is `null`, and so is
 * every gesture of a chart without `ZoomAndPan`, or one that cannot be zoomed.
 *
 * With more than one `ZoomAndPan`, this merges the gestures of all of them. When two instances
 * install the same gesture, this returns the settings of the listener installed first.
 *
 * Use it to document the active gestures next to a chart, or in developer tools.
 *
 * This hook must be used within a chart context (inside a `<LineChart>`, `<BarChart>`, etc.).
 * This hook returns `undefined` if used outside a chart context.
 *
 * @returns The installed zoom gestures, or undefined if used outside a chart context.
 * @experimental
 * @public
 */
export const useZoomGestures = (): ZoomGestureSettings | undefined => {
  return useAppSelector(selectZoomGestureSettings);
};

/**
 * Returns the currently active data points being displayed in the Tooltip.
 * Active means that it is currently visible; this hook will return `undefined` if there is no current interaction.
 *
 * This follows the `<Tooltip />` props, if the Tooltip element is present in the chart.
 * If there is no `<Tooltip />` then this hook will follow the default Tooltip props.
 *
 * Data point is whatever you pass as an input to the chart using the `data={}` prop.
 *
 * This returns an array because a chart can have multiple graphical items in it (multiple Lines for example)
 * and tooltip with `shared={true}` will display all items at the same time.
 *
 * Returns undefined when used outside a chart context.
 *
 * @returns Data points that are currently visible in a Tooltip
 *
 * @since 3.1
 * @public
 */
export const useActiveTooltipDataPoints = <T = unknown>(): ReadonlyArray<T> | undefined => {
  return useAppSelector(selectActiveTooltipDataPoints);
};

/**
 * Returns the calculated domain of an X-axis.
 *
 * The domain can be numerical: `[min, max]`, or categorical: `['a', 'b', 'c']`.
 *
 * The type of the domain is defined by the `type` prop of the XAxis.
 *
 * The values of the domain are calculated based on the data and the `dataKey` of the axis.
 *
 * The domain covers all the data, also when a Brush or zoom shows only a part of it. The exception is the value axis
 * of a chart with a Brush and without zoom gestures: its domain fits the visible data, unless the hook is used
 * inside of the Brush.
 *
 * @param xAxisId The `xAxisId` of the X-axis. Defaults to `0` if not provided.
 * @returns The domain of the X-axis, or `undefined` if it cannot be calculated or if used outside a chart context.
 * @since 3.2
 * @public
 */
export const useXAxisDomain = (xAxisId: AxisId = defaultAxisId): NumberDomain | CategoricalDomain | undefined => {
  const isPanorama = usePanoramaId();
  return useAppSelector(state => selectAxisDomain(state, 'xAxis', xAxisId, isPanorama));
};

/**
 * Returns the calculated domain of a Y-axis.
 *
 * The domain can be numerical: `[min, max]`, or categorical: `['a', 'b', 'c']`.
 *
 * The type of the domain is defined by the `type` prop of the YAxis.
 *
 * The values of the domain are calculated based on the data and the `dataKey` of the axis.
 *
 * The domain covers all the data, also when a Brush or zoom shows only a part of it. The exception is the value axis
 * of a chart with a Brush and without zoom gestures: its domain fits the visible data, unless the hook is used
 * inside of the Brush.
 *
 * @param yAxisId The `yAxisId` of the Y-axis. Defaults to `0` if not provided.
 * @returns The domain of the Y-axis, or `undefined` if it cannot be calculated or if used outside a chart context.
 * @since 3.2
 * @public
 */
export const useYAxisDomain = (yAxisId: AxisId = defaultAxisId): NumberDomain | CategoricalDomain | undefined => {
  const isPanorama = usePanoramaId();
  return useAppSelector(state => selectAxisDomain(state, 'yAxis', yAxisId, isPanorama));
};

/**
 * Returns true if the {@link Tooltip} is currently active (visible).
 *
 * Returns false if the Tooltip is not active or if used outside a chart context.
 *
 * Recharts only allows one Tooltip per chart, so this hook does not take any parameters.
 * Weird things may happen if you have multiple Tooltip components in the same chart so please don't do that.
 *
 * @returns {boolean} True if the Tooltip is active, false otherwise.
 * @since 3.7
 * @public
 */
export const useIsTooltipActive = (): boolean => {
  return useAppSelector(selectIsTooltipActive) ?? false;
};

/**
 * Returns the Cartesian `x` + `y` coordinates of the active {@link Tooltip}.
 *
 * Returns undefined if there is no active user interaction or if used outside a chart context.
 *
 * Recharts only allows one Tooltip per chart, so this hook does not take any parameters.
 * Weird things may happen if you have multiple Tooltip components in the same chart so please don't do that.
 *
 * @returns {Coordinate | undefined} The coordinate of the active Tooltip, or undefined.
 * @since 3.7
 * @public
 */
export const useActiveTooltipCoordinate = (): Coordinate | undefined => {
  const coordinate = useAppSelector(selectActiveTooltipCoordinate);
  if (coordinate == null) {
    return undefined;
  }
  return {
    x: coordinate.x,
    y: coordinate.y,
  };
};
