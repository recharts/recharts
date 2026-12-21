import { createSelector } from 'reselect';
import { RechartsRootState } from '../store';
import { XAxisSettings, YAxisSettings } from '../cartesianAxisSlice';

export const selectAllXAxes: (state: RechartsRootState) => ReadonlyArray<XAxisSettings> =
  /* @__PURE__ */ createSelector(
    (state: RechartsRootState) => state.cartesianAxis.xAxis,
    (xAxisMap): ReadonlyArray<XAxisSettings> => {
      return Object.values(xAxisMap);
    },
  );

export const selectAllYAxes: (state: RechartsRootState) => ReadonlyArray<YAxisSettings> =
  /* @__PURE__ */ createSelector(
    (state: RechartsRootState) => state.cartesianAxis.yAxis,
    (yAxisMap): ReadonlyArray<YAxisSettings> => {
      return Object.values(yAxisMap);
    },
  );
