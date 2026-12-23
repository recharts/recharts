import { RechartsRootState } from '../store';
import { selectChartLayout } from '../../context/chartLayoutContext';
import { LayoutType } from '../../util/types';

/**
 * angle, radius, X, Y, and Z axes all have domain and range and scale and associated settings
 */
export type AllAxisTypes = 'xAxis' | 'yAxis' | 'zAxis' | 'radiusAxis' | 'angleAxis';

/**
 * Z axis is never displayed and so it lacks ticks and tick settings.
 */
export type RenderableAxisType = 'xAxis' | 'yAxis' | 'angleAxis' | 'radiusAxis';

/**
 * The axis type that holds the categories of the chart layout:
 * the axis opposite to the value axis.
 */
export function getCategoryAxisType(layout: LayoutType): RenderableAxisType {
  if (layout === 'horizontal') {
    return 'xAxis';
  }

  if (layout === 'vertical') {
    return 'yAxis';
  }

  if (layout === 'centric') {
    return 'angleAxis';
  }

  return 'radiusAxis';
}

export const selectTooltipAxisType = (state: RechartsRootState): RenderableAxisType =>
  getCategoryAxisType(selectChartLayout(state));
