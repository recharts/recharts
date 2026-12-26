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

export type DisplayedStackedData = {
  /**
   * The rows to stack. Values in one row stack on each other.
   */
  readonly rows: ReadonlyArray<DisplayedStackedDataPoint>;
  /**
   * For each graphical item, the index in `rows` of each of its data entries.
   * The two orders differ when items have their own data and list the categories differently.
   */
  readonly rowIndexes: Readonly<Record<StackSeriesIdentifier, ReadonlyArray<number>>>;
};

/**
 * With `allowDuplicatedCategory={false}`, items stack by category, so that items with their own `data` array
 * stack on each other even if their arrays have a different order or length.
 * When one item has the same category several times, each entry keeps a row of its own:
 * the first entry stacks with the first entries of that category in the other items, the second with the second, and so on.
 *
 * Otherwise, items stack by the index in their data.
 */
export function combineDisplayedStackedData(
  stackedGraphicalItems: ReadonlyArray<DefinitelyStackedGraphicalItem>,
  { chartData = [] }: ChartDataState,
  tooltipAxisSettings: BaseCartesianAxis,
): DisplayedStackedData {
  const { allowDuplicatedCategory, dataKey: tooltipDataKey } = tooltipAxisSettings;
  const stackByIndex = tooltipDataKey == null || allowDuplicatedCategory;

  const rows: Array<DisplayedStackedDataPoint> = [];
  const rowIndexes: Record<StackSeriesIdentifier, ReadonlyArray<number>> = {};
  // The indexes of all rows of each category
  const rowIndexesByCategory = new Map<string, Array<number>>();

  stackedGraphicalItems.forEach(item => {
    // If there is no data on the individual item then we use the root chart data
    const resolvedData = item.data ?? chartData;
    if (resolvedData == null || resolvedData.length === 0) {
      // if that doesn't work then we skip this item
      return;
    }
    const stackIdentifier = getStackSeriesIdentifier(item);
    // How many entries of each category this item had so far
    const occurrences = new Map<string, number>();

    const findRowIndex = (entry: unknown, index: number): number => {
      if (stackByIndex) {
        return index;
      }
      const category = String(getValueByDataKey(entry, tooltipDataKey, null));
      const occurrence = occurrences.get(category) ?? 0;
      occurrences.set(category, occurrence + 1);
      const rowsOfCategory = rowIndexesByCategory.get(category) ?? [];
      rowIndexesByCategory.set(category, rowsOfCategory);
      const rowIndex = rowsOfCategory[occurrence] ?? rows.length;
      rowsOfCategory[occurrence] = rowIndex;
      return rowIndex;
    };

    const rowIndexesOfItem: Array<number> = [];
    // Not `map`, because that skips holes in the data, and then the entries after a hole would read the wrong row.
    for (let index = 0; index < resolvedData.length; index++) {
      const entry = resolvedData[index];
      const rowIndex = findRowIndex(entry, index);
      const row: DisplayedStackedDataPoint = rows[rowIndex] ?? {};
      row[stackIdentifier] = getValueByDataKey(entry, item.dataKey, 0);
      rows[rowIndex] = row;
      rowIndexesOfItem.push(rowIndex);
    }
    rowIndexes[stackIdentifier] = rowIndexesOfItem;
  });
  return { rows, rowIndexes };
}
