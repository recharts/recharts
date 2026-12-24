import {
  AxisType,
  CartesianLayout,
  ChartOffsetInternal,
  LayoutType,
  PolarCoordinate,
  PolarLayout,
  PolarViewBoxRequired,
  RelativePointer,
  TickItem,
} from '../../../util/types';
import { ActiveTooltipProps } from '../../tooltipSlice';
import { AxisRange } from '../axisSelectors';
import {
  calculateActiveTickIndex,
  getActiveCartesianCoordinate,
  getActivePolarCoordinate,
  isInCartesianRange,
} from '../../../util/getActiveCoordinate';
import { inRangeOfSector } from '../../../util/PolarUtils';
import { calculateCartesianTooltipPos, calculatePolarTooltipPos } from '../../../util/ChartUtils';

const combineActiveCartesianProps = (
  chartEvent: RelativePointer | undefined,
  layout: CartesianLayout,
  axisType: AxisType | undefined,
  axisRange: AxisRange | undefined,
  tooltipTicks: ReadonlyArray<TickItem> | undefined,
  orderedTicks: ReadonlyArray<TickItem> | undefined,
  offset: ChartOffsetInternal,
): ActiveTooltipProps | undefined => {
  if (!chartEvent || !axisType || !axisRange || !tooltipTicks) {
    return undefined;
  }
  if (!isInCartesianRange(chartEvent, offset)) {
    return undefined;
  }
  const pos: number | undefined = calculateCartesianTooltipPos(chartEvent, layout);
  const activeIndex = calculateActiveTickIndex(pos, orderedTicks, tooltipTicks, axisType, axisRange);
  const activeCoordinate = getActiveCartesianCoordinate(layout, tooltipTicks, activeIndex, chartEvent);
  return { activeIndex: String(activeIndex), activeCoordinate };
};

const combineActivePolarProps = (
  chartEvent: RelativePointer | undefined,
  layout: PolarLayout,
  polarViewBox: PolarViewBoxRequired | undefined,
  axisType: AxisType | undefined,
  axisRange: AxisRange | undefined,
  tooltipTicks: ReadonlyArray<TickItem> | undefined,
  orderedTicks: ReadonlyArray<TickItem> | undefined,
): ActiveTooltipProps | undefined => {
  if (!chartEvent || !axisType || !axisRange || !tooltipTicks || !polarViewBox) {
    return undefined;
  }
  const rangeObj = inRangeOfSector(chartEvent, polarViewBox);
  if (!rangeObj) {
    return undefined;
  }
  const pos: number | undefined = calculatePolarTooltipPos(rangeObj, layout);
  const activeIndex = calculateActiveTickIndex(pos, orderedTicks, tooltipTicks, axisType, axisRange);
  const activeCoordinate: PolarCoordinate = getActivePolarCoordinate(layout, tooltipTicks, activeIndex, rangeObj);
  return { activeIndex: String(activeIndex), activeCoordinate };
};
export function combineActiveIndexOutsideRange(
  chartEvent: RelativePointer | undefined,
  layout: LayoutType | undefined,
  axisType: AxisType | undefined,
  axisRange: AxisRange | undefined,
  tooltipTicks: ReadonlyArray<TickItem> | undefined,
  orderedTicks: ReadonlyArray<TickItem> | undefined,
): string | null {
  if (
    !chartEvent ||
    !axisType ||
    !axisRange ||
    !tooltipTicks?.length ||
    (layout !== 'horizontal' && layout !== 'vertical')
  ) {
    return null;
  }
  const pos = calculateCartesianTooltipPos(chartEvent, layout);
  const activeIndex = calculateActiveTickIndex(pos, orderedTicks, tooltipTicks, axisType, axisRange);
  return String(activeIndex);
}
export const combineActiveProps = (
  chartEvent: RelativePointer | undefined,
  layout: CartesianLayout | PolarLayout | undefined,
  polarViewBox: PolarViewBoxRequired | undefined,
  axisType: AxisType | undefined,
  axisRange: AxisRange | undefined,
  tooltipTicks: ReadonlyArray<TickItem> | undefined,
  orderedTicks: ReadonlyArray<TickItem> | undefined,
  offset: ChartOffsetInternal,
): ActiveTooltipProps | undefined => {
  if (!chartEvent || !layout || !axisType || !axisRange || !tooltipTicks?.length) {
    return undefined;
  }
  if (layout === 'horizontal' || layout === 'vertical') {
    return combineActiveCartesianProps(chartEvent, layout, axisType, axisRange, tooltipTicks, orderedTicks, offset);
  }
  return combineActivePolarProps(chartEvent, layout, polarViewBox, axisType, axisRange, tooltipTicks, orderedTicks);
};
