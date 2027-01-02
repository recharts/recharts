import { LegendPayload } from '../component/DefaultLegendContent';
import type { LegendItemSorter } from '../component/Legend';
import { useAppSelector } from '../state/hooks';
import { selectLegendPayload } from '../state/selectors/legendSelectors';

/**
 * Use this hook in Legend, or anywhere else where you want to read the current Legend items.
 * @param itemSorter how to sort the items; `null` keeps them unsorted. Sorts by `value` by default.
 * @return all Legend items ready to be rendered
 */
export function useLegendPayload(itemSorter?: LegendItemSorter | null): ReadonlyArray<LegendPayload> | undefined {
  return useAppSelector(state => selectLegendPayload(state, itemSorter));
}
