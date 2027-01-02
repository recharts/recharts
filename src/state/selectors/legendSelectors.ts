import { createSelector } from 'reselect';
import sortBy from 'es-toolkit/compat/sortBy';
import type { RechartsRootState } from '../store';
import type { LegendRegistration } from '../legendSlice';
import type { LegendPayload } from '../../component/DefaultLegendContent';
import type { LegendItemSorter } from '../../component/Legend';
import type { OffsetHorizontal, OffsetVertical } from '../../util/types';
import { getSpaceForLegends } from '../../util/ChartUtils';

export const selectAllLegends = (state: RechartsRootState): Readonly<Record<string, LegendRegistration>> =>
  state.legend.legends;

const selectLegendSpace: (state: RechartsRootState) => OffsetVertical & OffsetHorizontal = createSelector(
  [selectAllLegends],
  legends => getSpaceForLegends(Object.values(legends)),
);

/*
 * These return numbers so that the chart offset only recalculates when a Legend really needs different space,
 * and not on every Legend update, for example when a Legend registers before it is measured.
 */
export const selectLegendSpaceTop = (state: RechartsRootState): number => selectLegendSpace(state).top;
export const selectLegendSpaceRight = (state: RechartsRootState): number => selectLegendSpace(state).right;
export const selectLegendSpaceBottom = (state: RechartsRootState): number => selectLegendSpace(state).bottom;
export const selectLegendSpaceLeft = (state: RechartsRootState): number => selectLegendSpace(state).left;

const selectAllLegendPayload2DArray = (state: RechartsRootState): ReadonlyArray<ReadonlyArray<LegendPayload>> =>
  state.legend.payload;

const pickItemSorter = (
  _state: RechartsRootState,
  itemSorter: LegendItemSorter | null = 'value',
): LegendItemSorter | null => itemSorter;

/**
 * Each Legend in the chart shows the same items, but every one of them can sort the items in its own way.
 */
export const selectLegendPayload: (
  state: RechartsRootState,
  itemSorter?: LegendItemSorter | null,
) => ReadonlyArray<LegendPayload> = createSelector(
  [selectAllLegendPayload2DArray, pickItemSorter],
  (payloads, itemSorter) => {
    const flat = payloads.flat(1);
    return itemSorter ? sortBy(flat, itemSorter) : flat;
  },
);
