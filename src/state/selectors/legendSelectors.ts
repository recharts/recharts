import { createSelector } from 'reselect';
import sortBy from 'es-toolkit/compat/sortBy';
import type { RechartsRootState } from '../store';
import type { LegendSettings } from '../legendSlice';
import type { LegendPayload } from '../../component/DefaultLegendContent';
import type { Size } from '../../util/types';

export const selectLegendSettings = (state: RechartsRootState): LegendSettings => state.legend.settings;

export const selectLegendSize = (state: RechartsRootState): Size => state.legend.size;

const selectAllLegendPayload2DArray = (state: RechartsRootState): ReadonlyArray<ReadonlyArray<LegendPayload>> =>
  state.legend.payload;

export const selectLegendPayload: (state: RechartsRootState) => ReadonlyArray<LegendPayload> = /* @__PURE__ */ createSelector(
  [selectAllLegendPayload2DArray, selectLegendSettings],
  (payloads, { itemSorter }) => {
    const flat = payloads.flat(1);
    return itemSorter ? sortBy(flat, itemSorter) : flat;
  },
);
