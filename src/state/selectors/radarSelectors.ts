import { createSelector } from 'reselect';
import { RechartsRootState } from '../store';
import { AngleAxisForRadar, computeRadarPoints, RadarComposedData, RadiusAxisForRadar } from '../../polar/Radar';
import { AxisRange, BaseAxisWithScale } from './axisSelectors';
import { selectPolarAxisScale, selectPolarAxisTicks } from './polarScaleSelectors';
import {
  selectAngleAxis,
  selectAngleAxisRangeWithReversed,
  selectPolarViewBox,
  selectRadiusAxis,
} from './polarAxisSelectors';
import { AxisId } from '../cartesianAxisSlice';
import { selectChartDataState } from './dataSelectors';
import { ChartDataState } from '../chartDataSlice';
import { DataKey, LayoutType, PolarViewBoxRequired, TickItem } from '../../util/types';
import { selectChartLayout } from '../../context/chartLayoutContext';
import { getBandSizeOfAxis, isCategoricalAxis } from '../../util/ChartUtils';
import { AngleAxisSettings, RadiusAxisSettings } from '../polarAxisSlice';
import { selectUnfilteredPolarItems } from './polarSelectors';
import { GraphicalItemId } from '../graphicalItemsSlice';
import { RechartsScale } from '../../util/scale/RechartsScale';
import type { PanoramaId } from '../../context/PanoramaContext';

const selectRadiusAxisScale = (state: RechartsRootState, radiusAxisId: AxisId): RechartsScale | undefined =>
  selectPolarAxisScale(state, 'radiusAxis', radiusAxisId);

const selectRadiusAxisForRadar: (state: RechartsRootState, radiusAxisId: AxisId) => RadiusAxisForRadar | undefined =
  /* @__PURE__ */ createSelector(
    [selectRadiusAxisScale],
    (scale: RechartsScale | undefined): RadiusAxisForRadar | undefined => {
      if (scale == null) {
        return undefined;
      }
      return { scale };
    },
  );

export const selectRadiusAxisForBandSize: (
  state: RechartsRootState,
  radiusAxisId: AxisId,
) => BaseAxisWithScale | undefined = /* @__PURE__ */ createSelector(
  [selectRadiusAxis, selectRadiusAxisScale],
  (axisSettings: RadiusAxisSettings | undefined, scale: RechartsScale | undefined): BaseAxisWithScale | undefined => {
    if (axisSettings == null || scale == null) {
      return undefined;
    }
    return {
      ...axisSettings,
      scale,
    };
  },
);

const selectRadiusAxisTicks = (
  state: RechartsRootState,
  radiusAxisId: AxisId,
  _angleAxisId: AxisId,
  isPanorama: PanoramaId,
): ReadonlyArray<TickItem> | undefined => {
  return selectPolarAxisTicks(state, 'radiusAxis', radiusAxisId, isPanorama);
};

const selectAngleAxisForRadar = (
  state: RechartsRootState,
  _radiusAxisId: AxisId,
  angleAxisId: AxisId,
): AngleAxisSettings => selectAngleAxis(state, angleAxisId);

const selectPolarAxisScaleForRadar = (
  state: RechartsRootState,
  _radiusAxisId: AxisId,
  angleAxisId: AxisId,
): RechartsScale | undefined => selectPolarAxisScale(state, 'angleAxis', angleAxisId);

export const selectAngleAxisForBandSize: (
  state: RechartsRootState,
  _radiusAxisId: AxisId,
  angleAxisId: AxisId,
) => BaseAxisWithScale | undefined = /* @__PURE__ */ createSelector(
  [selectAngleAxisForRadar, selectPolarAxisScaleForRadar],
  (axisSettings: AngleAxisSettings, scale: RechartsScale | undefined): BaseAxisWithScale | undefined => {
    if (axisSettings == null || scale == null) {
      return undefined;
    }
    return {
      ...axisSettings,
      scale,
    };
  },
);

const selectAngleAxisTicks = (
  state: RechartsRootState,
  _radiusAxisId: AxisId,
  angleAxisId: AxisId,
  isPanorama: PanoramaId,
): ReadonlyArray<TickItem> | undefined => {
  return selectPolarAxisTicks(state, 'angleAxis', angleAxisId, isPanorama);
};

const selectAngleAxisRangeForRadar = (
  state: RechartsRootState,
  _radiusAxisId: AxisId,
  angleAxisId: AxisId,
): AxisRange | undefined => selectAngleAxisRangeWithReversed(state, angleAxisId);

export const selectAngleAxisWithScaleAndViewport: (
  state: RechartsRootState,
  _radiusAxisId: AxisId,
  angleAxisId: AxisId,
) => AngleAxisForRadar | undefined = /* @__PURE__ */ createSelector(
  [selectAngleAxisForRadar, selectPolarAxisScaleForRadar, selectPolarViewBox, selectAngleAxisRangeForRadar],
  (
    axisOptions: AngleAxisSettings,
    scale: RechartsScale | undefined,
    polarViewBox: PolarViewBoxRequired | undefined,
    range: AxisRange | undefined,
  ): AngleAxisForRadar | undefined => {
    if (polarViewBox == null || scale == null || range == null) {
      return undefined;
    }
    return {
      scale,
      type: axisOptions.type,
      dataKey: axisOptions.dataKey,
      cx: polarViewBox.cx,
      cy: polarViewBox.cy,
      range,
    };
  },
);

const pickId = (
  _state: RechartsRootState,
  _radiusAxisId: AxisId,
  _angleAxisId: AxisId,
  _isPanorama: PanoramaId,
  radarId: GraphicalItemId,
): GraphicalItemId => radarId;

const selectBandSizeOfAxis: (
  state: RechartsRootState,
  radiusAxisId: AxisId,
  angleAxisId: AxisId,
  isPanorama: PanoramaId,
  radarId: GraphicalItemId,
) => number | undefined = /* @__PURE__ */ createSelector(
  [
    selectChartLayout,
    selectRadiusAxisForBandSize,
    selectRadiusAxisTicks,
    selectAngleAxisForBandSize,
    selectAngleAxisTicks,
  ],
  (
    layout: LayoutType,
    radiusAxis: BaseAxisWithScale | undefined,
    radiusAxisTicks: ReadonlyArray<TickItem> | undefined,
    angleAxis: BaseAxisWithScale | undefined,
    angleAxisTicks: ReadonlyArray<TickItem> | undefined,
  ) => {
    if (isCategoricalAxis(layout, 'radiusAxis')) {
      return getBandSizeOfAxis(radiusAxis, radiusAxisTicks, false);
    }
    return getBandSizeOfAxis(angleAxis, angleAxisTicks, false);
  },
);

const selectSynchronisedRadarDataKey: (
  state: RechartsRootState,
  _radiusAxisId: AxisId,
  _angleAxisId: AxisId,
  _isPanorama: PanoramaId,
  radarId: GraphicalItemId,
) => DataKey<unknown> | undefined = /* @__PURE__ */ createSelector(
  [selectUnfilteredPolarItems, pickId],
  (graphicalItems, radarId) => {
    if (graphicalItems == null) {
      return undefined;
    }
    // Find the radar item with the given radarId
    const pgis = graphicalItems.find(item => item.type === 'radar' && radarId === item.id);
    // If found, return its dataKey
    return pgis?.dataKey;
  },
);

export const selectRadarPoints: (
  state: RechartsRootState,
  radiusAxisId: AxisId,
  angleAxisId: AxisId,
  isPanorama: PanoramaId,
  radarId: GraphicalItemId,
) => RadarComposedData | undefined = /* @__PURE__ */ createSelector(
  [
    selectRadiusAxisForRadar,
    selectAngleAxisWithScaleAndViewport,
    selectChartDataState,
    selectSynchronisedRadarDataKey,
    selectBandSizeOfAxis,
  ],
  (
    radiusAxis: RadiusAxisForRadar | undefined,
    angleAxis: AngleAxisForRadar | undefined,
    { chartData }: ChartDataState,
    dataKey: DataKey<unknown> | undefined,
    bandSize: number | undefined,
  ): RadarComposedData | undefined => {
    if (radiusAxis == null || angleAxis == null || chartData == null || bandSize == null || dataKey == null) {
      return undefined;
    }
    return computeRadarPoints({
      radiusAxis,
      angleAxis,
      displayedData: chartData,
      dataKey,
      bandSize,
    });
  },
);
