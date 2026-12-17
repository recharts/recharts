import { RechartsRootState } from '../store';
import { GraphicalItemTooltipActionPayload, TooltipPayloadConfiguration } from '../tooltipSlice';
import { ChartOffsetInternal, LayoutType, RelativePointer } from '../../util/types';
import { selectChartOffsetInternal } from './selectChartOffsetInternal';
import { selectChartLayout } from '../../context/chartLayoutContext';
import { isTooltipCoordinateInPlotArea } from './combiners/combinePlaceTooltipIndex';

/**
 * Finds the data point closest to the pointer, in pixels, among the graphical items that report
 * where they draw their data points. Points further than `activationRadius` are ignored,
 * and so are points outside the plot area, because they are clipped or zoomed out of view.
 *
 * When two points are equally close, the one drawn later wins, because it is drawn on top.
 *
 * @returns the tooltip action payload for the closest point, or undefined if there is none within the radius
 */
export function combineClosestDataPoint(
  tooltipPayloadConfigurations: ReadonlyArray<TooltipPayloadConfiguration>,
  chartPointer: RelativePointer,
  activationRadius: number,
  layout: LayoutType,
  offset: ChartOffsetInternal,
): GraphicalItemTooltipActionPayload | undefined {
  let closest: GraphicalItemTooltipActionPayload | undefined;
  let closestDistance = activationRadius;
  tooltipPayloadConfigurations.forEach(({ dataPointPositions, settings }) => {
    if (dataPointPositions == null || settings.hide || settings.type === 'none') {
      return;
    }
    dataPointPositions.forEach((position, index) => {
      if (position == null || !isTooltipCoordinateInPlotArea(position, layout, offset, true)) {
        return;
      }
      const distance = Math.hypot(position.x - chartPointer.relativeX, position.y - chartPointer.relativeY);
      if (distance <= closestDistance) {
        closestDistance = distance;
        closest = {
          activeIndex: String(index),
          activeDataKey: settings.dataKey,
          activeCoordinate: position,
          activeGraphicalItemId: settings.graphicalItemId,
        };
      }
    });
  });
  return closest;
}

export function selectClosestDataPoint(
  state: RechartsRootState,
  chartPointer: RelativePointer,
): GraphicalItemTooltipActionPayload | undefined {
  return combineClosestDataPoint(
    state.tooltip.tooltipItemPayloads,
    chartPointer,
    state.tooltip.settings.activationRadius,
    selectChartLayout(state),
    selectChartOffsetInternal(state),
  );
}
