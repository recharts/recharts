import { ChartDataState } from '../../chartDataSlice';
import { BaseCartesianAxis } from '../../cartesianAxisSlice';
import { getStackSeriesIdentifier } from '../../../util/stacks/getStackSeriesIdentifier';
import { getValueByDataKey } from '../../../util/ChartUtils';
import { StackSeriesIdentifier } from '../../../util/stacks/stackTypes';
import { DefinitelyStackedGraphicalItem } from '../../types/StackedGraphicalItem';

/**
 * In a stacked chart, each graphical item has its own data. That data could be either:
 * - defined on the chart root, in which case the item gets a unique dataKey
 * - or defined on the item itself, in which case multiple items can share the same dataKey
 *
 * That means we cannot use the dataKey as a unique identifier for the item.
 *
 * This type represents a single data point in a stacked chart, where each key is a series identifier
 * and the value is the numeric value for that series using the numerical axis dataKey.
 */
export type DisplayedStackedDataPoint = Record<StackSeriesIdentifier, number>;

export type DisplayedStackedData = ReadonlyArray<DisplayedStackedDataPoint>;

export type StackedCategoryAxis = Pick<BaseCartesianAxis, 'allowDuplicatedCategory' | 'dataKey'>;

export type DisplayedStackedItem = {
  item: DefinitelyStackedGraphicalItem;
  categoryAxis: StackedCategoryAxis;
};

export function combineDisplayedStackedData(
  stackedItems: ReadonlyArray<DisplayedStackedItem>,
  { chartData = [] }: ChartDataState,
): DisplayedStackedData {
  const sameCategoryAxis = stackedItems.every(({ categoryAxis }) => categoryAxis === stackedItems[0]?.categoryAxis);
  const categoryAxis = sameCategoryAxis ? stackedItems[0]?.categoryAxis : undefined;
  const categoryDataKey =
    categoryAxis != null && !categoryAxis.allowDuplicatedCategory ? categoryAxis.dataKey : undefined;
  const repeatedCategories =
    categoryDataKey != null &&
    stackedItems.some(({ item }) => {
      const values = (item.data ?? chartData).map(entry => String(getValueByDataKey(entry, categoryDataKey, null)));
      return new Set(values).size !== values.length;
    });
  const knownItemsByDataKey = new Map<string | number, DisplayedStackedDataPoint>();
  stackedItems.forEach(({ item }) => {
    // If there is no data on the individual item then we use the root chart data
    const resolvedData = item.data ?? chartData;
    if (resolvedData == null || resolvedData.length === 0) {
      // if that doesn't work then we skip this item
      return;
    }
    const stackIdentifier = getStackSeriesIdentifier(item);
    resolvedData.forEach((entry, index) => {
      const categoryValue =
        categoryDataKey == null || repeatedCategories ? index : String(getValueByDataKey(entry, categoryDataKey, null));
      const numericValue = getValueByDataKey(entry, item.dataKey, 0);
      const curr: DisplayedStackedDataPoint = knownItemsByDataKey.get(categoryValue) ?? {};
      Object.assign(curr, { [stackIdentifier]: numericValue });
      knownItemsByDataKey.set(categoryValue, curr);
    });
  });
  return Array.from(knownItemsByDataKey.values());
}
