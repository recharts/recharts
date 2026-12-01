import {
  ChartOffsetInternal,
  Coordinate,
  LayoutType,
  PolarCoordinate,
  PolarViewBoxRequired,
  TickItem,
} from '../../../util/types';
import { TooltipIndex, TooltipPayloadConfiguration } from '../../tooltipSlice';
import { combineCoordinateForDefaultIndex } from './combineCoordinateForDefaultIndex';

/**
 * Zoom stretches the axis range, so a point outside the zoomed window keeps a valid coordinate that
 * lies outside the plot area. Allows for rounding at the plot edges.
 */
const EDGE_TOLERANCE = 1e-6;

export type TooltipIndexPlacement = {
  /** `false` when the point has been zoomed or panned out of the plot area. */
  inView: boolean;
  /** Where the tooltip sits for this point in the current zoom, or `undefined` when unknown. */
  coordinate: Coordinate | PolarCoordinate | undefined;
};

/**
 * Places a tooltip index in the current zoom, or returns `undefined` when the chart is not zoomed
 * and every interaction can keep the coordinate it was given.
 *
 * With a `pointer` coordinate, as a synced tooltip has, a cartesian placement of an item without its
 * own point positions keeps the pointer's position across the tooltip axis and moves only along it.
 */
export type PlaceTooltipIndex = (index: TooltipIndex, pointer?: Coordinate) => TooltipIndexPlacement | undefined;

/**
 * Whether a tooltip coordinate lies inside the plot area.
 *
 * Both axes can be zoomed, so a point that has its own position, like a Scatter point, is checked on
 * both: it can leave the plot along either axis. Items without their own position, like Line or Bar,
 * get a coordinate whose cross-axis value is a placeholder that is not tied to the plot, so for them
 * only the tooltip axis is checked.
 *
 * A point without a coordinate, and every point of a chart that is not cartesian, counts as inside.
 */
export function isTooltipCoordinateInPlotArea(
  coordinate: Coordinate | PolarCoordinate | undefined,
  layout: LayoutType,
  offset: ChartOffsetInternal,
  hasOwnPosition: boolean,
): boolean {
  if (coordinate == null || (layout !== 'horizontal' && layout !== 'vertical')) {
    return true;
  }
  const xInPlot =
    coordinate.x >= offset.left - EDGE_TOLERANCE && coordinate.x <= offset.left + offset.width + EDGE_TOLERANCE;
  const yInPlot =
    coordinate.y >= offset.top - EDGE_TOLERANCE && coordinate.y <= offset.top + offset.height + EDGE_TOLERANCE;
  if (hasOwnPosition) {
    return xInPlot && yInPlot;
  }
  return layout === 'horizontal' ? xInPlot : yInPlot;
}

/**
 * One shared instance, so selectors that depend on placement do not recompute while not zoomed.
 */
const placeWithoutZoom: PlaceTooltipIndex = () => undefined;

export const combinePlaceTooltipIndex = (
  width: number,
  height: number,
  layout: LayoutType,
  offset: ChartOffsetInternal,
  tooltipTicks: ReadonlyArray<TickItem> | undefined,
  tooltipConfigurations: ReadonlyArray<TooltipPayloadConfiguration>,
  polarViewBox: PolarViewBoxRequired | undefined,
  isZoomed: boolean,
): PlaceTooltipIndex => {
  if (!isZoomed) {
    return placeWithoutZoom;
  }
  return (index, pointer) => {
    const coordinate = combineCoordinateForDefaultIndex(
      width,
      height,
      layout,
      offset,
      tooltipTicks,
      index,
      tooltipConfigurations,
      polarViewBox,
    );
    const hasOwnPosition = index != null && tooltipConfigurations[0]?.getPosition(index) != null;
    const inView = isTooltipCoordinateInPlotArea(coordinate, layout, offset, hasOwnPosition);
    // A point with its own position keeps it. Otherwise the cross-axis value is only a placeholder,
    // so a pointer's position across the tooltip axis takes its place.
    if (pointer == null || coordinate == null || hasOwnPosition) {
      return { inView, coordinate };
    }
    if (layout === 'horizontal') {
      return { inView, coordinate: { x: coordinate.x, y: pointer.y } };
    }
    if (layout === 'vertical') {
      return { inView, coordinate: { x: pointer.x, y: coordinate.y } };
    }
    return { inView, coordinate };
  };
};
