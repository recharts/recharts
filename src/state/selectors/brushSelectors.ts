import { createSelector } from 'reselect';
import { RechartsRootState } from '../store';
import { selectChartOffsetInternal } from './selectChartOffsetInternal';
import { selectMargin } from './containerSelectors';
import { isNumber } from '../../util/DataUtils';
import { selectBrushSettings } from '../brushSlice';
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
    [selectBrushSettings, selectChartOffsetInternal, selectMargin],
    (brushSettings, offset, margin): BrushDimensions => ({
      height: brushSettings.height,
      x: isNumber(brushSettings.x) ? brushSettings.x : offset.left,
      y: isNumber(brushSettings.y)
        ? brushSettings.y
        : offset.top + offset.height + offset.brushBottom - (margin?.bottom || 0),
      width: isNumber(brushSettings.width) ? brushSettings.width : offset.width,
    }),
  );
