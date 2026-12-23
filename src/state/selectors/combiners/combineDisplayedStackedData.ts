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
type StackedRowOrders = ReadonlyMap<StackSeriesIdentifier | undefined, ReadonlyArray<number>>;
const rowOrders = new WeakMap<DisplayedStackedData, StackedRowOrders>();
export const getStackedRowOrders = (data: DisplayedStackedData) => rowOrders.get(data);
export function combineDisplayedStackedData(
  stackedItems: ReadonlyArray<DisplayedStackedItem>,
  { chartData = [] }: ChartDataState,
): DisplayedStackedData {
  const rows: Array<DisplayedStackedDataPoint> = [];
  const rowsByAxis = new Map<StackedCategoryAxis, Map<string | number, number>>();
  const orders: Map<StackSeriesIdentifier | undefined, ReadonlyArray<number>> = new Map();
  stackedItems.forEach(({ item, categoryAxis }) => {
    // If there is no data on the individual item then we use the root chart data
    const resolvedData = item.data ?? chartData;
    if (resolvedData == null || resolvedData.length === 0) {
      // if that doesn't work then we skip this item
      return;
    }
    const stackIdentifier = getStackSeriesIdentifier(item);
    const rowsByKey = rowsByAxis.get(categoryAxis) ?? new Map<string | number, number>();
    rowsByAxis.set(categoryAxis, rowsByKey);
    const categoryDataKey = categoryAxis.allowDuplicatedCategory ? undefined : categoryAxis.dataKey;
    const occurrences = new Map<string, number>();
    const rowIndices: Array<number> = [];
    resolvedData.forEach((entry, index) => {
      let key: string | number = index;
      if (categoryDataKey != null) {
        const categoryValue = String(getValueByDataKey(entry, categoryDataKey, null));
        const occurrence = occurrences.get(categoryValue) ?? 0;
        occurrences.set(categoryValue, occurrence + 1);
        key = `${occurrence}:${categoryValue}`;
      }
      const slot = rowsByKey.get(key) ?? rowsByKey.size;
      rowsByKey.set(key, slot);
      const row = (rows[slot] ??= {});
      Object.assign(row, { [stackIdentifier]: getValueByDataKey(entry, item.dataKey, 0) });
      rowIndices.push(slot);
    });
    if (rowIndices.some((slot, rowIndex) => slot !== rowIndex)) {
      orders.set(stackIdentifier, rowIndices);
    }
  });
  rowOrders.set(rows, orders);
  return rows;
}
