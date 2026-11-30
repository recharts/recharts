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
 */
export type PlaceTooltipIndex = (index: TooltipIndex) => TooltipIndexPlacement | undefined;

/**
 * Whether a tooltip coordinate lies inside the plot area. Both axes can be zoomed, so both are checked:
 * a Scatter point can leave the plot along either axis. Items without their own position, such as
 * Line or Bar, sit in the vertical middle of the plot, so for them only the tooltip axis matters.
 * A point without a coordinate, and every point of a chart that is not cartesian, counts as inside.
 */
export function isTooltipCoordinateInPlotArea(
  coordinate: Coordinate | PolarCoordinate | undefined,
  layout: LayoutType,
  offset: ChartOffsetInternal,
): boolean {
  if (coordinate == null || (layout !== 'horizontal' && layout !== 'vertical')) {
    return true;
  }
  return (
    coordinate.x >= offset.left - EDGE_TOLERANCE &&
    coordinate.x <= offset.left + offset.width + EDGE_TOLERANCE &&
    coordinate.y >= offset.top - EDGE_TOLERANCE &&
    coordinate.y <= offset.top + offset.height + EDGE_TOLERANCE
  );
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
  return index => {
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
    return { inView: isTooltipCoordinateInPlotArea(coordinate, layout, offset), coordinate };
  };
};
