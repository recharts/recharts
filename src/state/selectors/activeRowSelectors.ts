import { createSelector } from 'reselect';
import { RechartsRootState } from '../store';
import { ChartData } from '../chartDataSlice';
import { GraphicalItemId } from '../graphicalItemsSlice';
import { TooltipIndex } from '../tooltipSlice';
import { findActiveRowIndex } from '../../util/DataUtils';
import { selectTooltipAxisDataKey } from './axisSelectors';
import { selectChartDataState } from './dataSelectors';
import { selectAllUnfilteredGraphicalItems } from './graphicalItemSelectors';
import { selectActiveLabel, selectActiveTooltipIndex, selectTooltipEventType } from './tooltipSelectors';

/**
 * The data that a graphical item draws: its own, or else the data of the chart.
 */
const selectDataOfGraphicalItem = (state: RechartsRootState, id: GraphicalItemId): ChartData | undefined => {
  const ownData = selectAllUnfilteredGraphicalItems(state).find(item => item.id === id)?.data;
  return ownData != null && ownData.length > 0 ? ownData : selectChartDataState(state).chartData;
};

/**
 * Index of the active row in the data of one graphical item.
 *
 * {@link selectActiveTooltipIndex} means two different things: with an item tooltip it is an index in the data,
 * and with an axis tooltip it is an index in the ticks of the axis. Graphical items that draw one shape for each
 * data row should compare the row index with this selector instead.
 *
 * Returns `null` when nothing is active, and `'-1'` when the item has no row in the active category.
 */
export const selectActiveRowIndex: (state: RechartsRootState, id: GraphicalItemId) => TooltipIndex | null =
  /* @__PURE__ */ createSelector(
    [
      selectActiveTooltipIndex,
      selectTooltipEventType,
      selectActiveLabel,
      selectTooltipAxisDataKey,
      selectDataOfGraphicalItem,
    ],
    (activeIndex, tooltipEventType, activeLabel, axisDataKey, data): TooltipIndex | null => {
      if (
        activeIndex == null ||
        tooltipEventType !== 'axis' ||
        activeLabel == null ||
        axisDataKey == null ||
        data == null
      ) {
        return activeIndex;
      }
      return String(findActiveRowIndex(data, Number(activeIndex), axisDataKey, activeLabel));
    },
  );
