import { createSelector } from 'reselect';
import sortBy from 'es-toolkit/compat/sortBy';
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
  getCategoryAxisSettings,
  getDomainDefinition,
  itemAxisPredicate,
  mergeDomains,
  RenderableAxisSettings,
  selectAllErrorBarSettings,
  selectAxisRange,
  selectAxisRangeWithReverse,
  selectAxisScale,
  selectCategoricalDomain,
  selectDuplicateDomain,
  selectHasBar,
  selectRealScaleType,
  selectReferenceAreas,
  selectReferenceDots,
  selectReferenceLines,
  selectRenderableAxisSettings,
  selectTooltipAxis,
  selectTooltipAxisDataKey,
} from './axisSelectors';
import { selectPolarAxisTicks } from './polarScaleSelectors';
import { AxisId } from '../cartesianAxisSlice';
import { combineActiveIndexOutsideRange, combineActiveProps } from './combiners/combineActiveProps';
import { selectChartLayout } from '../../context/chartLayoutContext';
import { isCategoricalAxis, StackId } from '../../util/ChartUtils';
import {
  AxisDomain,
  CategoricalDomain,
  CategoricalDomainItem,
  ChartOffsetInternal,
  Coordinate,
  PolarViewBoxRequired,
  RechartsScaleType,
  DataKey,
  LayoutType,
  NumberDomain,
  RelativePointer,
  TickItem,
  TooltipEventType,
} from '../../util/types';
import { isNotNil } from '../../util/DataUtils';
import { isWellBehavedNumber } from '../../util/isWellBehavedNumber';
import { pickAxisType } from './pickAxisType';
import { AppliedChartData, ChartData } from '../chartDataSlice';
import { selectChartDataWithIndexes, selectChartDataSliceWithIndexes } from './dataSelectors';
import { GraphicalItemSettings } from '../graphicalItemsSlice';
import { ReferenceAreaSettings, ReferenceDotSettings, ReferenceLineSettings } from '../referenceElementsSlice';
import { selectChartName, selectReverseStackOrder, selectStackOffsetType } from './rootPropsSelectors';
import { combineAxisRangeWithReverse } from './combiners/combineAxisRangeWithReverse';
import { applyViewportToRange, FULL_VIEWPORT, isFullViewport } from '../../util/zoom/viewport';
import {
  ActiveTooltipProps,
  AxisInteractionState,
  noInteraction,
  TooltipIndex,
  TooltipInteractionState,
  TooltipPayload,
  TooltipSettingsState,
} from '../tooltipSlice';

import {
  combineTooltipEventType,
  selectDefaultTooltipEventType,
  selectValidateTooltipEventTypes,
} from './selectTooltipEventType';

import { combineActiveLabel } from './combiners/combineActiveLabel';

import { selectTooltipSettings } from './selectTooltipSettings';

import { combineTooltipInteractionState, ResolvedAxisInteraction } from './combiners/combineTooltipInteractionState';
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
import {
  combineDisplayedStackedData,
  DisplayedStackedData,
  DisplayedStackedItem,
} from './combiners/combineDisplayedStackedData';
import { isStackedGraphicalItem, type StackedGraphicalItem } from '../types/StackedGraphicalItem';
import { numericalDomainSpecifiedWithoutRequiringData } from '../../util/isDomainSpecifiedByUser';
import { numberDomainEqualityCheck } from './numberDomainEqualityCheck';
import { emptyArraysAreEqualCheck } from './arrayEqualityCheck';
import { ActiveLabel } from '../../synchronisation/types';
import { RechartsScale, rechartsScaleFactory } from '../../util/scale/RechartsScale';
import { combineRealScaleType } from './combiners/combineRealScaleType';
import { combineConfiguredScale } from './combiners/combineConfiguredScale';
import { CustomScaleDefinition } from '../../util/scale/CustomScaleDefinition';
import { selectAllUnfilteredGraphicalItems } from './graphicalItemSelectors';

export { selectAllUnfilteredGraphicalItems } from './graphicalItemSelectors';

export const selectTooltipAxisRealScaleType: (state: RechartsRootState) => RechartsScaleType | undefined =
  createSelector([selectTooltipAxis, selectHasBar, selectChartName], combineRealScaleType);

const selectTooltipAxisPredicate = createSelector([selectTooltipAxisType, selectTooltipAxisId], itemAxisPredicate);

/**
 * Tooltip never displays inside the Brush panorama, so the panorama graphical items are left out.
 */
const selectAllGraphicalItemsOutsidePanorama = createSelector([selectAllUnfilteredGraphicalItems], items =>
  items.filter(item => !('isPanorama' in item && item.isPanorama)),
);

export const selectAllGraphicalItemsSettings: (state: RechartsRootState) => ReadonlyArray<GraphicalItemSettings> =
  createSelector(
    [selectAllGraphicalItemsOutsidePanorama, selectTooltipAxis, selectTooltipAxisPredicate],
    combineGraphicalItemsSettings,
    {
      memoizeOptions: {
        resultEqualityCheck: emptyArraysAreEqualCheck,
      },
    },
  );

const selectAllStackedGraphicalItemsSettings: (state: RechartsRootState) => ReadonlyArray<StackedGraphicalItem> =
  createSelector(
    [selectAllGraphicalItemsSettings],
    (graphicalItems: ReadonlyArray<GraphicalItemSettings>): ReadonlyArray<StackedGraphicalItem> =>
      graphicalItems.filter(isStackedGraphicalItem),
  );

export const selectTooltipGraphicalItemsData = createSelector(
  [selectAllGraphicalItemsSettings],
  combineGraphicalItemsData,
  {
    memoizeOptions: {
      resultEqualityCheck: emptyArraysAreEqualCheck,
    },
  },
);

const selectAnyTooltipItemUsesChartData: (state: RechartsRootState) => boolean = createSelector(
  [selectAllGraphicalItemsSettings],
  items => items.some(item => !item.data),
);

/**
 * Data for tooltip always use the data with indexes set by a Brush,
 * and never accept the isPanorama flag:
 * because Tooltip never displays inside the panorama anyway
 * so we don't need to worry what would happen there.
 */
export const selectTooltipDisplayedData: (state: RechartsRootState) => ChartData = createSelector(
  [selectTooltipGraphicalItemsData, selectChartDataWithIndexes],
  combineDisplayedData,
);

const selectTooltipStackedItemsWithCategoryAxis: (state: RechartsRootState) => ReadonlyArray<DisplayedStackedItem> =
  createSelector(
    [
      selectAllStackedGraphicalItemsSettings,
      selectChartLayout,
      (state: RechartsRootState) => state.cartesianAxis,
      (state: RechartsRootState) => state.polarAxis,
    ],
    (items, layout, cartesianAxis, polarAxis): ReadonlyArray<DisplayedStackedItem> =>
      items.map(item => ({
        item,
        categoryAxis: getCategoryAxisSettings(layout, item, { cartesianAxis, polarAxis }),
      })),
  );

const selectTooltipStackedData: (state: RechartsRootState) => DisplayedStackedData = createSelector(
  [selectTooltipStackedItemsWithCategoryAxis, selectChartDataWithIndexes],
  combineDisplayedStackedData,
);

const selectAllTooltipAppliedValues: (state: RechartsRootState) => AppliedChartData = createSelector(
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

const selectTooltipAxisDomainDefinition: (state: RechartsRootState) => AxisDomain | undefined = createSelector(
  [selectTooltipAxis],
  getDomainDefinition,
);

const selectTooltipDataOverflow: (state: RechartsRootState) => boolean = createSelector(
  [selectTooltipAxis],
  axisSettings => axisSettings.allowDataOverflow,
);

const selectTooltipDomainFromUserPreferences: (state: RechartsRootState) => NumberDomain | undefined = createSelector(
  [selectTooltipAxisDomainDefinition, selectTooltipDataOverflow],
  numericalDomainSpecifiedWithoutRequiringData,
);

const selectAllStackedGraphicalItems: (state: RechartsRootState) => ReadonlyArray<StackedGraphicalItem> =
  createSelector([selectAllGraphicalItemsSettings], (graphicalItems: ReadonlyArray<GraphicalItemSettings>) =>
    graphicalItems.filter(isStackedGraphicalItem),
  );

const selectTooltipStackGroups: (state: RechartsRootState) => Record<StackId, StackGroup> = createSelector(
  [selectTooltipStackedData, selectAllStackedGraphicalItems, selectStackOffsetType, selectReverseStackOrder],
  combineStackGroups,
);

const selectTooltipDomainOfStackGroups: (state: RechartsRootState) => NumberDomain | undefined = createSelector(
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
  createSelector([selectAllGraphicalItemsSettings], filterGraphicalNotStackedItems);

const selectDomainOfAllAppliedNumericalValuesIncludingErrorValues: (
  state: RechartsRootState,
) => NumberDomain | undefined = createSelector(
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
  createSelector([selectReferenceDots, selectTooltipAxisType, selectTooltipAxisId], filterReferenceElements);

const selectTooltipReferenceDotsDomain: (state: RechartsRootState) => NumberDomain | undefined = createSelector(
  [selectReferenceDotsByTooltipAxis, selectTooltipAxisType],
  combineDotsDomain,
);

const selectReferenceAreasByTooltipAxis: (
  state: RechartsRootState,
) => ReadonlyArray<ReferenceAreaSettings> | undefined = createSelector(
  [selectReferenceAreas, selectTooltipAxisType, selectTooltipAxisId],
  filterReferenceElements,
);

const selectTooltipReferenceAreasDomain: (state: RechartsRootState) => NumberDomain | undefined = createSelector(
  [selectReferenceAreasByTooltipAxis, selectTooltipAxisType],
  combineAreasDomain,
);

const selectReferenceLinesByTooltipAxis: (
  state: RechartsRootState,
) => ReadonlyArray<ReferenceLineSettings> | undefined = createSelector(
  [selectReferenceLines, selectTooltipAxisType, selectTooltipAxisId],
  filterReferenceElements,
);

const selectTooltipReferenceLinesDomain: (state: RechartsRootState) => NumberDomain | undefined = createSelector(
  [selectReferenceLinesByTooltipAxis, selectTooltipAxisType],
  combineLinesDomain,
);

const selectTooltipReferenceElementsDomain: (state: RechartsRootState) => NumberDomain | undefined = createSelector(
  [selectTooltipReferenceDotsDomain, selectTooltipReferenceLinesDomain, selectTooltipReferenceAreasDomain],
  mergeDomains,
);

const selectTooltipNumericalDomain: (state: RechartsRootState) => NumberDomain | undefined = createSelector(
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
  createSelector(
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

const selectTooltipNiceTicks: (state: RechartsRootState) => ReadonlyArray<number> | undefined = createSelector(
  [selectTooltipAxisDomain, selectTooltipAxis, selectTooltipAxisRealScaleType],
  combineNiceTicks,
);

export const selectTooltipAxisDomainIncludingNiceTicks: (
  state: RechartsRootState,
) => NumberDomain | CategoricalDomain | undefined = createSelector(
  [selectTooltipAxis, selectTooltipAxisDomain, selectTooltipNiceTicks, selectTooltipAxisType],
  combineAxisDomainWithNiceTicks,
);

const selectTooltipAxisRange = (state: RechartsRootState): AxisRange | undefined => {
  const axisType = selectTooltipAxisType(state);
  const axisId = selectTooltipAxisId(state);
  const isPanorama = false; // Tooltip never displays in panorama so this is safe to assume
  return selectAxisRange(state, axisType, axisId, isPanorama);
};

export const selectTooltipAxisRangeWithReverse: (state: RechartsRootState) => AxisRange | undefined = createSelector(
  [selectTooltipAxis, selectTooltipAxisRange],
  combineAxisRangeWithReverse,
);

/**
 * Same as {@link selectTooltipAxisRangeWithReverse} but with the current zoom viewport applied, so
 * the tooltip's scale, ticks and cursor stay aligned with the zoomed data. Only the tooltip's own
 * (index) axis is zoomed; the range is returned unchanged when not zoomed.
 */
const selectTooltipZoomedAxisRangeWithReverse: (state: RechartsRootState) => AxisRange | undefined = createSelector(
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

const selectTooltipConfiguredScale: (state: RechartsRootState) => CustomScaleDefinition | undefined = createSelector(
  [
    selectTooltipAxis,
    selectTooltipAxisRealScaleType,
    selectTooltipAxisDomainIncludingNiceTicks,
    selectTooltipZoomedAxisRangeWithReverse,
  ],
  combineConfiguredScale,
);

export const selectTooltipAxisScale: (state: RechartsRootState) => RechartsScale | undefined = createSelector(
  [selectTooltipConfiguredScale],
  rechartsScaleFactory,
);

const selectTooltipDuplicateDomain: (state: RechartsRootState) => ReadonlyArray<unknown> | undefined = createSelector(
  [selectChartLayout, selectAllTooltipAppliedValues, selectTooltipAxis, selectTooltipAxisType],
  combineDuplicateDomain,
);

export const selectTooltipCategoricalDomain: (state: RechartsRootState) => ReadonlyArray<unknown> | undefined =
  createSelector(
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
export const selectTooltipAxisTicks: (state: RechartsRootState) => ReadonlyArray<TickItem> | undefined = createSelector(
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

export const selectOrderedTooltipTicks = createSelector(
  selectTooltipAxisTicks,
  (ticks: ReadonlyArray<TickItem> | undefined) => sortBy(ticks, o => o.coordinate),
);

const selectTooltipTicksOfCartesianAxis: (
  state: RechartsRootState,
  axisType: 'xAxis' | 'yAxis',
  axisId: AxisId,
  isPanorama: boolean,
) => ReadonlyArray<TickItem> | undefined = createSelector(
  [
    selectChartLayout,
    selectRenderableAxisSettings,
    selectRealScaleType,
    selectAxisScale,
    selectAxisRangeWithReverse,
    selectDuplicateDomain,
    selectCategoricalDomain,
    pickAxisType,
  ],
  combineTicksOfTooltipAxis,
);

const pickChartPointer = (_state: RechartsRootState, chartPointer: RelativePointer) => chartPointer;

const resolveAxisType = (state: RechartsRootState, axisType?: RenderableAxisType): RenderableAxisType =>
  axisType ?? selectTooltipAxisType(state);

const resolveAxisId = (state: RechartsRootState, _axisType: RenderableAxisType, axisId?: AxisId): AxisId =>
  axisId ?? selectTooltipAxisId(state);

function selectAxisTicksForPointer(
  state: RechartsRootState,
  axisType?: RenderableAxisType,
  axisId?: AxisId,
): ReadonlyArray<TickItem> | undefined {
  if (axisType == null && axisId == null) {
    return selectTooltipAxisTicks(state);
  }
  const resolvedType = resolveAxisType(state, axisType);
  const resolvedId = resolveAxisId(state, resolvedType, axisId);
  switch (resolvedType) {
    case 'xAxis':
    case 'yAxis':
      return selectTooltipTicksOfCartesianAxis(state, resolvedType, resolvedId, false);
    default:
      return selectPolarAxisTicks(state, resolvedType, resolvedId, false);
  }
}

const selectOrderedAxisTicksForPointer = createSelector(
  [selectAxisTicksForPointer],
  (ticks: ReadonlyArray<TickItem> | undefined) => sortBy(ticks, o => o.coordinate),
);

function selectAxisRangeForPointer(
  state: RechartsRootState,
  axisType?: RenderableAxisType,
  axisId?: AxisId,
): AxisRange | undefined {
  if (axisType == null && axisId == null) {
    return selectTooltipAxisRangeWithReverse(state);
  }
  const resolvedType = resolveAxisType(state, axisType);
  return selectAxisRangeWithReverse(state, resolvedType, resolveAxisId(state, resolvedType, axisId), false);
}

export const selectActivePropsFromChartPointer: (
  state: RechartsRootState,
  chartPointer: RelativePointer,
  axisType?: RenderableAxisType,
  axisId?: AxisId,
) => ActiveTooltipProps | undefined = createSelector(
  [
    pickChartPointer,
    selectChartLayout,
    selectPolarViewBox,
    (state: RechartsRootState, _pointer: RelativePointer, axisType?: RenderableAxisType) =>
      resolveAxisType(state, axisType),
    (state: RechartsRootState, _pointer: RelativePointer, axisType?: RenderableAxisType, axisId?: AxisId) =>
      selectAxisRangeForPointer(state, axisType, axisId),
    (state: RechartsRootState, _pointer: RelativePointer, axisType?: RenderableAxisType, axisId?: AxisId) =>
      selectAxisTicksForPointer(state, axisType, axisId),
    (state: RechartsRootState, _pointer: RelativePointer, axisType?: RenderableAxisType, axisId?: AxisId) =>
      selectOrderedAxisTicksForPointer(state, axisType, axisId),
    selectChartOffsetInternal,
  ],
  combineActiveProps,
);

type AxisPointerResolution = {
  activeProps: ActiveTooltipProps | undefined;
  outsideRangeIndex: string | null;
};

const emptyPointerResolution: AxisPointerResolution = { activeProps: undefined, outsideRangeIndex: null };

function combinePointerResolution(
  pointer: RelativePointer | undefined,
  layout: LayoutType,
  polarViewBox: PolarViewBoxRequired | undefined,
  axisType: RenderableAxisType,
  axisRange: AxisRange | undefined,
  ticks: ReadonlyArray<TickItem> | undefined,
  orderedTicks: ReadonlyArray<TickItem> | undefined,
  offset: ChartOffsetInternal,
): AxisPointerResolution {
  if (pointer == null) {
    return emptyPointerResolution;
  }
  const activeProps = combineActiveProps(
    pointer,
    layout,
    polarViewBox,
    axisType,
    axisRange,
    ticks,
    orderedTicks,
    offset,
  );
  return {
    activeProps,
    outsideRangeIndex:
      activeProps == null
        ? combineActiveIndexOutsideRange(pointer, layout, axisType, axisRange, ticks, orderedTicks)
        : null,
  };
}

const selectHoverPointerResolution: (
  state: RechartsRootState,
  axisType?: RenderableAxisType,
  axisId?: AxisId,
) => AxisPointerResolution = createSelector(
  [
    (state: RechartsRootState) => state.tooltip.axisInteraction.hover.pointer,
    selectChartLayout,
    selectPolarViewBox,
    resolveAxisType,
    selectAxisRangeForPointer,
    selectAxisTicksForPointer,
    selectOrderedAxisTicksForPointer,
    selectChartOffsetInternal,
  ],
  combinePointerResolution,
);

const selectClickPointerResolution: (
  state: RechartsRootState,
  axisType?: RenderableAxisType,
  axisId?: AxisId,
) => AxisPointerResolution = createSelector(
  [
    (state: RechartsRootState) => state.tooltip.axisInteraction.click.pointer,
    selectChartLayout,
    selectPolarViewBox,
    resolveAxisType,
    selectAxisRangeForPointer,
    selectAxisTicksForPointer,
    selectOrderedAxisTicksForPointer,
    selectChartOffsetInternal,
  ],
  combinePointerResolution,
);

function resolveAxisInteraction(
  axisInteraction: AxisInteractionState,
  { activeProps, outsideRangeIndex }: AxisPointerResolution,
): TooltipInteractionState {
  if (activeProps != null) {
    return {
      active: axisInteraction.active,
      index: activeProps.activeIndex,
      dataKey: undefined,
      graphicalItemId: undefined,
      coordinate: activeProps.activeCoordinate,
    };
  }
  if (axisInteraction.pointer == null) {
    return noInteraction;
  }
  return {
    active: axisInteraction.active,
    index: outsideRangeIndex,
    dataKey: undefined,
    graphicalItemId: undefined,
    coordinate: axisInteraction.coordinate,
  };
}

export const selectResolvedAxisInteractionState: (
  state: RechartsRootState,
  axisType?: RenderableAxisType,
  axisId?: AxisId,
) => ResolvedAxisInteraction = createSelector(
  [
    (state: RechartsRootState) => state.tooltip.axisInteraction,
    selectHoverPointerResolution,
    selectClickPointerResolution,
  ],
  (axisInteraction, hoverResolution, clickResolution): ResolvedAxisInteraction => ({
    hover: resolveAxisInteraction(axisInteraction.hover, hoverResolution),
    click: resolveAxisInteraction(axisInteraction.click, clickResolution),
  }),
);

const selectTooltipEventType: (state: RechartsRootState) => TooltipEventType | undefined = createSelector(
  [selectDefaultTooltipEventType, selectValidateTooltipEventTypes, selectTooltipSettings],
  (defaultTooltipEventType, validateTooltipEventType, settings: TooltipSettingsState) =>
    combineTooltipEventType(settings.shared, defaultTooltipEventType, validateTooltipEventType),
);

const selectTooltipTrigger = (state: RechartsRootState) => state.tooltip.settings.trigger;

const selectDefaultIndex: (state: RechartsRootState) => TooltipIndex | undefined = state =>
  state.tooltip.settings.defaultIndex;

const selectTooltipPayloadConfigurations = createSelector(
  [selectTooltipState, selectTooltipEventType, selectTooltipTrigger, selectDefaultIndex],
  combineTooltipPayloadConfigurations,
);

/**
 * Places any tooltip index in the current zoom: where its tooltip sits and whether its point is in
 * view. Returns `undefined` for every index while the chart is not zoomed.
 */
export const selectPlaceTooltipIndex: (state: RechartsRootState) => PlaceTooltipIndex = createSelector(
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

const selectTooltipInteractionState: (state: RechartsRootState) => TooltipInteractionState | undefined = createSelector(
  [
    selectTooltipState,
    selectTooltipEventType,
    selectTooltipTrigger,
    selectDefaultIndex,
    selectPlaceTooltipIndex,
    (state: RechartsRootState) => selectResolvedAxisInteractionState(state),
  ],
  combineTooltipInteractionState,
);

export const selectActiveTooltipIndex: (state: RechartsRootState) => TooltipIndex | null = createSelector(
  [selectTooltipInteractionState, selectTooltipDisplayedData, selectTooltipAxisDataKey, selectTooltipAxisDomain],
  combineActiveTooltipIndex,
);

export const selectActiveLabel: (state: RechartsRootState) => ActiveLabel = createSelector(
  [selectTooltipAxisTicks, selectActiveTooltipIndex],
  combineActiveLabel,
);

export const selectActiveTooltipDataKey: (state: RechartsRootState) => DataKey<any> | undefined = createSelector(
  [selectTooltipInteractionState],
  (tooltipInteraction: TooltipInteractionState | undefined): DataKey<any> | undefined => {
    if (!tooltipInteraction) {
      return undefined;
    }

    return tooltipInteraction.dataKey;
  },
);

export const selectActiveTooltipGraphicalItemId: (state: RechartsRootState) => string | undefined = createSelector(
  [selectTooltipInteractionState],
  (tooltipInteraction: TooltipInteractionState | undefined): string | undefined => {
    if (!tooltipInteraction) {
      return undefined;
    }

    return tooltipInteraction.graphicalItemId;
  },
);

const selectTooltipCoordinateForDefaultIndex: (state: RechartsRootState) => Coordinate | undefined = createSelector(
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

export const selectTooltipCoordinateForIndex: (
  state: RechartsRootState,
  index: TooltipIndex | undefined,
) => Coordinate | undefined = createSelector(
  [
    selectChartWidth,
    selectChartHeight,
    selectChartLayout,
    selectChartOffsetInternal,
    selectTooltipAxisTicks,
    (_state: RechartsRootState, index: TooltipIndex | undefined) => index,
    selectTooltipPayloadConfigurations,
    selectPolarViewBox,
  ],
  combineCoordinateForDefaultIndex,
);

/**
 * The active tooltip's coordinate recomputed from its index against the current (zoomed) ticks, so it
 * tracks the data point as the chart zooms/pans, independent of where the pointer is.
 */
const selectActiveTooltipCoordinateFromIndex: (state: RechartsRootState) => Coordinate | undefined = createSelector(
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

export const selectActiveTooltipCoordinate: (state: RechartsRootState) => Coordinate | undefined = createSelector(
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

export const selectIsTooltipActive: (state: RechartsRootState) => boolean = createSelector(
  [selectTooltipInteractionState],
  (tooltipInteractionState: TooltipInteractionState | undefined): boolean => tooltipInteractionState?.active ?? false,
);

export const selectActiveTooltipPayload: (state: RechartsRootState) => TooltipPayload | undefined = createSelector(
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

export const selectActiveTooltipDataPoints = createSelector([selectActiveTooltipPayload], payload => {
  if (payload == null) {
    return undefined;
  }
  const dataPoints = payload.map(p => p.payload).filter(p => p != null);
  return Array.from(new Set(dataPoints));
});
