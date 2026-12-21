import { createSelector } from 'reselect';
import { RechartsRootState } from '../store';
import {
  AxisRange,
  combineAllAppliedValues,
  combineAreasDomain,
  combineAxisDomain,
  combineAxisDomainWithNiceTicks,
  combineCategoricalDomain,
  combineDisplayedData,
  combineDomainOfAllAppliedNumericalValuesIncludingErrorValues,
  combineDomainOfStackGroups,
  combineDotsDomain,
  combineDuplicateDomain,
  combineGraphicalItemsData,
  combineGraphicalItemsSettings,
  combineLinesDomain,
  combineNiceTicks,
  combineNumericalDomain,
  combineStackGroups,
  filterGraphicalNotStackedItems,
  filterReferenceElements,
  getDomainDefinition,
  itemAxisPredicate,
  mergeDomains,
  RenderableAxisSettings,
  selectAllErrorBarSettings,
  selectAxisRange,
  selectHasBar,
  selectReferenceAreas,
  selectReferenceDots,
  selectReferenceLines,
  selectTooltipAxis,
  selectTooltipAxisDataKey,
} from './axisSelectors';
import { selectChartLayout } from '../../context/chartLayoutContext';
import { isCategoricalAxis, StackId } from '../../util/ChartUtils';
import {
  AxisDomain,
  CategoricalDomain,
  CategoricalDomainItem,
  Coordinate,
  RechartsScaleType,
  DataKey,
  LayoutType,
  NumberDomain,
  TickItem,
  TooltipEventType,
} from '../../util/types';
import { AppliedChartData, ChartData } from '../chartDataSlice';
import { selectChartDataWithIndexes, selectChartDataSliceWithIndexes } from './dataSelectors';
import { GraphicalItemSettings } from '../graphicalItemsSlice';
import { ReferenceAreaSettings, ReferenceDotSettings, ReferenceLineSettings } from '../referenceElementsSlice';
import { selectChartName, selectReverseStackOrder, selectStackOffsetType } from './rootPropsSelectors';
import { isNotNil } from '../../util/DataUtils';
import { combineAxisRangeWithReverse } from './combiners/combineAxisRangeWithReverse';
import { applyViewportToRange, FULL_VIEWPORT, isFullViewport } from '../../util/zoom/viewport';
import { TooltipIndex, TooltipInteractionState, TooltipPayload, TooltipSettingsState } from '../tooltipSlice';

import {
  combineTooltipEventType,
  selectDefaultTooltipEventType,
  selectValidateTooltipEventTypes,
} from './selectTooltipEventType';

import { combineActiveLabel } from './combiners/combineActiveLabel';

import { selectTooltipSettings } from './selectTooltipSettings';

import { combineTooltipInteractionState } from './combiners/combineTooltipInteractionState';
import { combineActiveTooltipIndex } from './combiners/combineActiveTooltipIndex';
import { selectPolarViewBox } from './polarAxisSelectors';
import { combineCoordinateForDefaultIndex } from './combiners/combineCoordinateForDefaultIndex';
import { combinePlaceTooltipIndex, PlaceTooltipIndex } from './combiners/combinePlaceTooltipIndex';
import { selectIsZoomed } from './zoomSelectors';
import { selectChartHeight, selectChartWidth } from './containerSelectors';
import { selectChartOffsetInternal } from './selectChartOffsetInternal';
import { combineTooltipPayloadConfigurations } from './combiners/combineTooltipPayloadConfigurations';
import { selectTooltipPayloadSearcher } from './selectTooltipPayloadSearcher';
import { selectTooltipState } from './selectTooltipState';

import { combineTooltipPayload } from './combiners/combineTooltipPayload';
import { StackGroup } from '../../util/stacks/stackTypes';
import { selectTooltipAxisId } from './selectTooltipAxisId';
import { RenderableAxisType, selectTooltipAxisType } from './selectTooltipAxisType';
import { combineDisplayedStackedData, DisplayedStackedData } from './combiners/combineDisplayedStackedData';
import { isStackedGraphicalItem, type StackedGraphicalItem } from '../types/StackedGraphicalItem';
import { numericalDomainSpecifiedWithoutRequiringData } from '../../util/isDomainSpecifiedByUser';
import { numberDomainEqualityCheck } from './numberDomainEqualityCheck';
import { emptyArraysAreEqualCheck } from './arrayEqualityCheck';
import { ActiveLabel } from '../../synchronisation/types';
import { RechartsScale, rechartsScaleFactory } from '../../util/scale/RechartsScale';
import { isWellBehavedNumber } from '../../util/isWellBehavedNumber';
import { combineRealScaleType } from './combiners/combineRealScaleType';
import { combineConfiguredScale } from './combiners/combineConfiguredScale';
import { CustomScaleDefinition } from '../../util/scale/CustomScaleDefinition';
import { selectAllUnfilteredGraphicalItems } from './graphicalItemSelectors';

export { selectAllUnfilteredGraphicalItems } from './graphicalItemSelectors';

export const selectTooltipAxisRealScaleType: (state: RechartsRootState) => RechartsScaleType | undefined =
  /* @__PURE__ */ createSelector([selectTooltipAxis, selectHasBar, selectChartName], combineRealScaleType);

const selectTooltipAxisPredicate = /* @__PURE__ */ createSelector(
  [selectTooltipAxisType, selectTooltipAxisId],
  itemAxisPredicate,
);

/**
 * Tooltip never displays inside the Brush panorama, so the panorama graphical items are left out.
 */
const selectAllGraphicalItemsOutsidePanorama = /* @__PURE__ */ createSelector(
  [selectAllUnfilteredGraphicalItems],
  items => items.filter(item => !('isPanorama' in item && item.isPanorama)),
);

export const selectAllGraphicalItemsSettings: (state: RechartsRootState) => ReadonlyArray<GraphicalItemSettings> =
  /* @__PURE__ */ createSelector(
    [selectAllGraphicalItemsOutsidePanorama, selectTooltipAxis, selectTooltipAxisPredicate],
    combineGraphicalItemsSettings,
    {
      memoizeOptions: {
        resultEqualityCheck: emptyArraysAreEqualCheck,
      },
    },
  );

const selectAllStackedGraphicalItemsSettings: (state: RechartsRootState) => ReadonlyArray<StackedGraphicalItem> =
  /* @__PURE__ */ createSelector(
    [selectAllGraphicalItemsSettings],
    (graphicalItems: ReadonlyArray<GraphicalItemSettings>): ReadonlyArray<StackedGraphicalItem> =>
      graphicalItems.filter(isStackedGraphicalItem),
  );

export const selectTooltipGraphicalItemsData = /* @__PURE__ */ createSelector(
  [selectAllGraphicalItemsSettings],
  combineGraphicalItemsData,
  {
    memoizeOptions: {
      resultEqualityCheck: emptyArraysAreEqualCheck,
    },
  },
);

const selectAnyTooltipItemUsesChartData: (state: RechartsRootState) => boolean = /* @__PURE__ */ createSelector(
  [selectAllGraphicalItemsSettings],
  items => items.some(item => !item.data),
);

/**
 * Data for tooltip always use the data with indexes set by a Brush,
 * and never accept the isPanorama flag:
 * because Tooltip never displays inside the panorama anyway
 * so we don't need to worry what would happen there.
 */
export const selectTooltipDisplayedData: (state: RechartsRootState) => ChartData = /* @__PURE__ */ createSelector(
  [selectTooltipGraphicalItemsData, selectChartDataWithIndexes],
  combineDisplayedData,
);

const selectTooltipStackedData: (state: RechartsRootState) => DisplayedStackedData = /* @__PURE__ */ createSelector(
  [selectAllStackedGraphicalItemsSettings, selectChartDataWithIndexes, selectTooltipAxis],
  combineDisplayedStackedData,
);

const selectAllTooltipAppliedValues: (state: RechartsRootState) => AppliedChartData = /* @__PURE__ */ createSelector(
  [
    selectTooltipDisplayedData,
    selectTooltipAxis,
    selectAllGraphicalItemsSettings,
    selectChartDataWithIndexes,
    selectAnyTooltipItemUsesChartData,
    selectTooltipGraphicalItemsData,
    selectChartLayout,
    selectTooltipAxisType,
  ],
  combineAllAppliedValues,
);

const selectTooltipAxisDomainDefinition: (state: RechartsRootState) => AxisDomain | undefined =
  /* @__PURE__ */ createSelector([selectTooltipAxis], getDomainDefinition);

const selectTooltipDataOverflow: (state: RechartsRootState) => boolean = /* @__PURE__ */ createSelector(
  [selectTooltipAxis],
  axisSettings => axisSettings.allowDataOverflow,
);

const selectTooltipDomainFromUserPreferences: (state: RechartsRootState) => NumberDomain | undefined =
  /* @__PURE__ */ createSelector(
    [selectTooltipAxisDomainDefinition, selectTooltipDataOverflow],
    numericalDomainSpecifiedWithoutRequiringData,
  );

const selectAllStackedGraphicalItems: (state: RechartsRootState) => ReadonlyArray<StackedGraphicalItem> =
  /* @__PURE__ */ createSelector(
    [selectAllGraphicalItemsSettings],
    (graphicalItems: ReadonlyArray<GraphicalItemSettings>) => graphicalItems.filter(isStackedGraphicalItem),
  );

const selectTooltipStackGroups: (state: RechartsRootState) => Record<StackId, StackGroup> =
  /* @__PURE__ */ createSelector(
    [selectTooltipStackedData, selectAllStackedGraphicalItems, selectStackOffsetType, selectReverseStackOrder],
    combineStackGroups,
  );

const selectTooltipDomainOfStackGroups: (state: RechartsRootState) => NumberDomain | undefined =
  /* @__PURE__ */ createSelector(
    [
      selectTooltipStackGroups,
      selectChartDataWithIndexes,
      selectTooltipAxisType,
      selectTooltipDomainFromUserPreferences,
      selectAllErrorBarSettings,
    ],
    combineDomainOfStackGroups,
  );

const selectTooltipItemsSettingsExceptStacked: (state: RechartsRootState) => ReadonlyArray<GraphicalItemSettings> =
  /* @__PURE__ */ createSelector([selectAllGraphicalItemsSettings], filterGraphicalNotStackedItems);

const selectDomainOfAllAppliedNumericalValuesIncludingErrorValues: (
  state: RechartsRootState,
) => NumberDomain | undefined = /* @__PURE__ */ createSelector(
  [
    selectTooltipDisplayedData,
    selectTooltipAxis,
    selectTooltipItemsSettingsExceptStacked,
    selectAllErrorBarSettings,
    selectTooltipAxisType,
    selectChartDataSliceWithIndexes,
    selectChartLayout,
  ],
  combineDomainOfAllAppliedNumericalValuesIncludingErrorValues,
  {
    memoizeOptions: {
      resultEqualityCheck: numberDomainEqualityCheck,
    },
  },
);

const selectReferenceDotsByTooltipAxis: (state: RechartsRootState) => ReadonlyArray<ReferenceDotSettings> | undefined =
  /* @__PURE__ */ createSelector(
    [selectReferenceDots, selectTooltipAxisType, selectTooltipAxisId],
    filterReferenceElements,
  );

const selectTooltipReferenceDotsDomain: (state: RechartsRootState) => NumberDomain | undefined =
  /* @__PURE__ */ createSelector([selectReferenceDotsByTooltipAxis, selectTooltipAxisType], combineDotsDomain);

const selectReferenceAreasByTooltipAxis: (
  state: RechartsRootState,
) => ReadonlyArray<ReferenceAreaSettings> | undefined = /* @__PURE__ */ createSelector(
  [selectReferenceAreas, selectTooltipAxisType, selectTooltipAxisId],
  filterReferenceElements,
);

const selectTooltipReferenceAreasDomain: (state: RechartsRootState) => NumberDomain | undefined =
  /* @__PURE__ */ createSelector([selectReferenceAreasByTooltipAxis, selectTooltipAxisType], combineAreasDomain);

const selectReferenceLinesByTooltipAxis: (
  state: RechartsRootState,
) => ReadonlyArray<ReferenceLineSettings> | undefined = /* @__PURE__ */ createSelector(
  [selectReferenceLines, selectTooltipAxisType, selectTooltipAxisId],
  filterReferenceElements,
);

const selectTooltipReferenceLinesDomain: (state: RechartsRootState) => NumberDomain | undefined =
  /* @__PURE__ */ createSelector([selectReferenceLinesByTooltipAxis, selectTooltipAxisType], combineLinesDomain);

const selectTooltipReferenceElementsDomain: (state: RechartsRootState) => NumberDomain | undefined =
  /* @__PURE__ */ createSelector(
    [selectTooltipReferenceDotsDomain, selectTooltipReferenceLinesDomain, selectTooltipReferenceAreasDomain],
    mergeDomains,
  );

const selectTooltipNumericalDomain: (state: RechartsRootState) => NumberDomain | undefined =
  /* @__PURE__ */ createSelector(
    [
      selectTooltipAxis,
      selectTooltipAxisDomainDefinition,
      selectTooltipDomainFromUserPreferences,
      selectTooltipDomainOfStackGroups,
      selectDomainOfAllAppliedNumericalValuesIncludingErrorValues,
      selectTooltipReferenceElementsDomain,
      selectChartLayout,
      selectTooltipAxisType,
    ],
    combineNumericalDomain,
  );

export const selectTooltipAxisDomain: (state: RechartsRootState) => NumberDomain | CategoricalDomain | undefined =
  /* @__PURE__ */ createSelector(
    [
      selectTooltipAxis,
      selectChartLayout,
      selectTooltipDisplayedData,
      selectAllTooltipAppliedValues,
      selectStackOffsetType,
      selectTooltipAxisType,
      selectTooltipNumericalDomain,
    ],
    combineAxisDomain,
  );

const selectTooltipNiceTicks: (state: RechartsRootState) => ReadonlyArray<number> | undefined =
  /* @__PURE__ */ createSelector(
    [selectTooltipAxisDomain, selectTooltipAxis, selectTooltipAxisRealScaleType],
    combineNiceTicks,
  );

export const selectTooltipAxisDomainIncludingNiceTicks: (
  state: RechartsRootState,
) => NumberDomain | CategoricalDomain | undefined = /* @__PURE__ */ createSelector(
  [selectTooltipAxis, selectTooltipAxisDomain, selectTooltipNiceTicks, selectTooltipAxisType],
  combineAxisDomainWithNiceTicks,
);

const selectTooltipAxisRange = (state: RechartsRootState): AxisRange | undefined => {
  const axisType = selectTooltipAxisType(state);
  const axisId = selectTooltipAxisId(state);
  const isPanorama = false; // Tooltip never displays in panorama so this is safe to assume
  return selectAxisRange(state, axisType, axisId, isPanorama);
};

export const selectTooltipAxisRangeWithReverse: (state: RechartsRootState) => AxisRange | undefined =
  /* @__PURE__ */ createSelector([selectTooltipAxis, selectTooltipAxisRange], combineAxisRangeWithReverse);

/**
 * Same as {@link selectTooltipAxisRangeWithReverse} but with the current zoom viewport applied, so
 * the tooltip's scale, ticks and cursor stay aligned with the zoomed data. Only the tooltip's own
 * (index) axis is zoomed; the range is returned unchanged when not zoomed.
 */
const selectTooltipZoomedAxisRangeWithReverse: (state: RechartsRootState) => AxisRange | undefined =
  /* @__PURE__ */ createSelector(
    [selectTooltipAxisRangeWithReverse, selectTooltipAxisType, (state: RechartsRootState) => state.zoom.viewport],
    (range, axisType, zoom) => {
      if (range == null) {
        return range;
      }
      let viewport = FULL_VIEWPORT;
      if (axisType === 'xAxis') {
        viewport = zoom.x;
      } else if (axisType === 'yAxis') {
        viewport = zoom.y;
      }
      return isFullViewport(viewport) ? range : applyViewportToRange(range, viewport);
    },
  );

const selectTooltipConfiguredScale: (state: RechartsRootState) => CustomScaleDefinition | undefined =
  /* @__PURE__ */ createSelector(
    [
      selectTooltipAxis,
      selectTooltipAxisRealScaleType,
      selectTooltipAxisDomainIncludingNiceTicks,
      selectTooltipZoomedAxisRangeWithReverse,
    ],
    combineConfiguredScale,
  );

export const selectTooltipAxisScale: (state: RechartsRootState) => RechartsScale | undefined =
  /* @__PURE__ */ createSelector([selectTooltipConfiguredScale], rechartsScaleFactory);

const selectTooltipDuplicateDomain: (state: RechartsRootState) => ReadonlyArray<unknown> | undefined =
  /* @__PURE__ */ createSelector(
    [selectChartLayout, selectAllTooltipAppliedValues, selectTooltipAxis, selectTooltipAxisType],
    combineDuplicateDomain,
  );

export const selectTooltipCategoricalDomain: (state: RechartsRootState) => ReadonlyArray<unknown> | undefined =
  /* @__PURE__ */ createSelector(
    [selectChartLayout, selectAllTooltipAppliedValues, selectTooltipAxis, selectTooltipAxisType],
    combineCategoricalDomain,
  );

const combineTicksOfTooltipAxis = (
  layout: LayoutType,
  axis: RenderableAxisSettings,
  realScaleType: string | undefined,
  scale: RechartsScale | undefined,
  range: AxisRange | undefined,
  duplicateDomain: ReadonlyArray<unknown> | undefined,
  categoricalDomain: ReadonlyArray<unknown> | undefined,
  axisType: RenderableAxisType,
): ReadonlyArray<TickItem> | undefined => {
  if (!axis) {
    return undefined;
  }
  const { type } = axis;

  const isCategorical = isCategoricalAxis(layout, axisType);

  if (!scale) {
    return undefined;
  }

  const offsetForBand = realScaleType === 'scaleBand' && scale.bandwidth ? scale.bandwidth() / 2 : 2;
  let offset = type === 'category' && scale.bandwidth ? scale.bandwidth() / offsetForBand : 0;

  if (axisType === 'angleAxis' && range != null && range?.length >= 2) {
    offset = range[0] > range[1] ? 2 * offset : 0;
  }

  // When axis is a categorical axis, but the type of axis is number or the scale of axis is not "auto"
  if (isCategorical && categoricalDomain) {
    return categoricalDomain
      .map((entry: unknown, index: number): TickItem | null => {
        const scaled = scale.map(entry);
        if (!isWellBehavedNumber(scaled)) {
          return null;
        }
        return {
          coordinate: scaled + offset,
          value: entry,
          index,
          offset,
        };
      })
      .filter(isNotNil);
  }

  // When axis has duplicated text, serial numbers are used to generate scale
  return scale
    .domain()
    .map((entry: CategoricalDomainItem, index: number): TickItem | null => {
      const scaled = scale.map(entry);
      if (!isWellBehavedNumber(scaled)) {
        return null;
      }
      return {
        coordinate: scaled + offset,
        // @ts-expect-error can't use Date as an index
        value: duplicateDomain ? duplicateDomain[entry] : entry,
        index,
        offset,
      };
    })
    .filter(isNotNil);
};

/**
 * Of on four almost identical implementations of tick generation.
 * The four horsemen of tick generation are:
 * - {@link selectTooltipAxisTicks}
 * - {@link combineAxisTicks}
 * - {@link getTicksOfAxis}.
 * - {@link combineGraphicalItemTicks}
 */
export const selectTooltipAxisTicks: (state: RechartsRootState) => ReadonlyArray<TickItem> | undefined =
  /* @__PURE__ */ createSelector(
    [
      selectChartLayout,
      selectTooltipAxis,
      selectTooltipAxisRealScaleType,
      selectTooltipAxisScale,
      selectTooltipAxisRangeWithReverse,
      selectTooltipDuplicateDomain,
      selectTooltipCategoricalDomain,
      selectTooltipAxisType,
    ],
    combineTicksOfTooltipAxis,
  );

const selectTooltipEventType: (state: RechartsRootState) => TooltipEventType | undefined =
  /* @__PURE__ */ createSelector(
    [selectDefaultTooltipEventType, selectValidateTooltipEventTypes, selectTooltipSettings],
    (defaultTooltipEventType, validateTooltipEventType, settings: TooltipSettingsState) =>
      combineTooltipEventType(settings.shared, defaultTooltipEventType, validateTooltipEventType),
  );

const selectTooltipTrigger = (state: RechartsRootState) => state.tooltip.settings.trigger;

const selectDefaultIndex: (state: RechartsRootState) => TooltipIndex | undefined = state =>
  state.tooltip.settings.defaultIndex;

const selectTooltipPayloadConfigurations = /* @__PURE__ */ createSelector(
  [selectTooltipState, selectTooltipEventType, selectTooltipTrigger, selectDefaultIndex],
  combineTooltipPayloadConfigurations,
);

/**
 * Places any tooltip index in the current zoom: where its tooltip sits and whether its point is in
 * view. Returns `undefined` for every index while the chart is not zoomed.
 */
export const selectPlaceTooltipIndex: (state: RechartsRootState) => PlaceTooltipIndex = /* @__PURE__ */ createSelector(
  [
    selectChartWidth,
    selectChartHeight,
    selectChartLayout,
    selectChartOffsetInternal,
    selectTooltipAxisTicks,
    selectTooltipPayloadConfigurations,
    selectPolarViewBox,
    selectIsZoomed,
  ],
  combinePlaceTooltipIndex,
);

const selectTooltipInteractionState: (state: RechartsRootState) => TooltipInteractionState | undefined =
  /* @__PURE__ */ createSelector(
    [selectTooltipState, selectTooltipEventType, selectTooltipTrigger, selectDefaultIndex, selectPlaceTooltipIndex],
    combineTooltipInteractionState,
  );

export const selectActiveTooltipIndex: (state: RechartsRootState) => TooltipIndex | null =
  /* @__PURE__ */ createSelector(
    [selectTooltipInteractionState, selectTooltipDisplayedData, selectTooltipAxisDataKey, selectTooltipAxisDomain],
    combineActiveTooltipIndex,
  );

export const selectActiveLabel: (state: RechartsRootState) => ActiveLabel = /* @__PURE__ */ createSelector(
  [selectTooltipAxisTicks, selectActiveTooltipIndex],
  combineActiveLabel,
);

export const selectActiveTooltipDataKey: (state: RechartsRootState) => DataKey<any> | undefined =
  /* @__PURE__ */ createSelector(
    [selectTooltipInteractionState],
    (tooltipInteraction: TooltipInteractionState | undefined): DataKey<any> | undefined => {
      if (!tooltipInteraction) {
        return undefined;
      }

      return tooltipInteraction.dataKey;
    },
  );

export const selectActiveTooltipGraphicalItemId: (state: RechartsRootState) => string | undefined =
  /* @__PURE__ */ createSelector(
    [selectTooltipInteractionState],
    (tooltipInteraction: TooltipInteractionState | undefined): string | undefined => {
      if (!tooltipInteraction) {
        return undefined;
      }

      return tooltipInteraction.graphicalItemId;
    },
  );

const selectTooltipCoordinateForDefaultIndex: (state: RechartsRootState) => Coordinate | undefined =
  /* @__PURE__ */ createSelector(
    [
      selectChartWidth,
      selectChartHeight,
      selectChartLayout,
      selectChartOffsetInternal,
      selectTooltipAxisTicks,
      selectDefaultIndex,
      selectTooltipPayloadConfigurations,
      selectPolarViewBox,
    ],
    combineCoordinateForDefaultIndex,
  );

/**
 * The active tooltip's coordinate recomputed from its index against the current (zoomed) ticks, so it
 * tracks the data point as the chart zooms/pans, independent of where the pointer is.
 */
const selectActiveTooltipCoordinateFromIndex: (state: RechartsRootState) => Coordinate | undefined =
  /* @__PURE__ */ createSelector(
    [
      selectChartWidth,
      selectChartHeight,
      selectChartLayout,
      selectChartOffsetInternal,
      selectTooltipAxisTicks,
      selectActiveTooltipIndex,
      selectTooltipPayloadConfigurations,
      selectPolarViewBox,
    ],
    (width, height, layout, offset, ticks, activeIndex, configurations, polarViewBox) =>
      combineCoordinateForDefaultIndex(
        width,
        height,
        layout,
        offset,
        ticks,
        activeIndex ?? undefined,
        configurations,
        polarViewBox,
      ),
  );

export const selectActiveTooltipCoordinate: (state: RechartsRootState) => Coordinate | undefined =
  /* @__PURE__ */ createSelector(
    [
      selectTooltipInteractionState,
      selectTooltipCoordinateForDefaultIndex,
      selectActiveTooltipCoordinateFromIndex,
      selectChartLayout,
      selectIsZoomed,
    ],
    (
      tooltipInteractionState: TooltipInteractionState | undefined,
      defaultIndexCoordinate: Coordinate | undefined,
      activeIndexCoordinate: Coordinate | undefined,
      layout: LayoutType,
      isZoomed: boolean,
    ): Coordinate | undefined => {
      const stored = tooltipInteractionState?.coordinate;
      /*
       * While zoomed/panned, the stored pixel coordinate goes stale as the data moves under the chart -
       * panning from an axis, or dragging off the chart, never refreshes it, so the cursor
       * would freeze. Follow the active data point along the zoomed axis using its live index
       * coordinate. Cartesian layouts keep the pointer's perpendicular position when available;
       * polar x/y components must remain paired as one point.
       */
      if (isZoomed && activeIndexCoordinate != null) {
        if (stored != null && (layout === 'horizontal' || layout === 'vertical')) {
          return layout === 'horizontal'
            ? { x: activeIndexCoordinate.x, y: stored.y }
            : { x: stored.x, y: activeIndexCoordinate.y };
        }
        return activeIndexCoordinate;
      }
      if (stored) {
        return stored;
      }
      return defaultIndexCoordinate;
    },
  );

export const selectIsTooltipActive: (state: RechartsRootState) => boolean = /* @__PURE__ */ createSelector(
  [selectTooltipInteractionState],
  (tooltipInteractionState: TooltipInteractionState | undefined): boolean => tooltipInteractionState?.active ?? false,
);

export const selectActiveTooltipPayload: (state: RechartsRootState) => TooltipPayload | undefined =
  /* @__PURE__ */ createSelector(
    [
      selectTooltipPayloadConfigurations,
      selectActiveTooltipIndex,
      selectChartDataWithIndexes,
      selectTooltipAxisDataKey,
      selectActiveLabel,
      selectTooltipPayloadSearcher,
      selectTooltipEventType,
    ],
    combineTooltipPayload,
  );

export const selectActiveTooltipDataPoints = /* @__PURE__ */ createSelector([selectActiveTooltipPayload], payload => {
  if (payload == null) {
    return undefined;
  }
  const dataPoints = payload.map(p => p.payload).filter(p => p != null);
  return Array.from(new Set(dataPoints));
});
