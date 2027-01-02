import { createSelector } from 'reselect';
import { RechartsRootState } from '../store';
import { selectChartOffsetInternal } from './selectChartOffsetInternal';
import { selectChartHeight, selectChartWidth, selectMargin } from './containerSelectors';
import { isNumber } from '../../util/DataUtils';
import { selectBrushSettings } from '../brushSlice';
import { getBrushDefaultSize } from '../../cartesian/getBrushDefaultSize';
import type { PanoramaId } from '../../context/PanoramaContext';

export { selectBrushSettings };

export type BrushDimensions = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export const selectBrushDimensions: (state: RechartsRootState, brushId: PanoramaId) => BrushDimensions =
  /* @__PURE__ */ createSelector(
    [selectBrushSettings, selectChartOffsetInternal, selectMargin, selectChartWidth, selectChartHeight],
    (brushSettings, offset, margin, chartWidth, chartHeight): BrushDimensions => {
      const { width, height } = getBrushDefaultSize({
        axis: 'x',
        position: 'bottom',
        offset: 0,
        plotSize: { width: offset.width, height: offset.height },
        chartSize: {
          width: Math.max(chartWidth - (margin?.left || 0) - (margin?.right || 0), 0),
          height: Math.max(chartHeight - (margin?.top || 0) - (margin?.bottom || 0), 0),
        },
        width: brushSettings.width,
        height: brushSettings.height,
      });
      return {
        height,
        x: isNumber(brushSettings.x) ? brushSettings.x : offset.left,
        y: isNumber(brushSettings.y)
          ? brushSettings.y
          : offset.top + offset.height + offset.brushBottom - (margin?.bottom || 0),
        width,
      };
    },
  );
