import { RechartsRootState } from './store';
import { Coordinate, PolarCoordinate, TooltipEventType } from '../util/types';
import { ChartData } from './chartDataSlice';
import { GraphicalItemId } from './graphicalItemsSlice';
import { TooltipInteractionState, TooltipPayloadConfiguration } from './tooltipSlice';
import { selectChartLayout } from '../context/chartLayoutContext';
import { selectTooltipAxisDataKey } from './selectors/axisSelectors';
import { combineActiveTooltipIndex } from './selectors/combiners/combineActiveTooltipIndex';
import { combineCoordinateForDefaultIndex } from './selectors/combiners/combineCoordinateForDefaultIndex';
import { isTooltipCoordinateInPlotArea } from './selectors/combiners/combinePlaceTooltipIndex';
import { selectChartHeight, selectChartWidth } from './selectors/containerSelectors';
import { selectPolarViewBox } from './selectors/polarAxisSelectors';
import { selectChartOffsetInternal } from './selectors/selectChartOffsetInternal';
import { selectCoordinateForDefaultIndex } from './selectors/selectors';
import {
  selectAllGraphicalItemsSettings,
  selectPlaceTooltipIndex,
  selectTooltipAxisDomain,
  selectTooltipAxisTicks,
  selectTooltipDisplayedData,
} from './selectors/tooltipSelectors';
import { selectIsZoomed } from './selectors/zoomSelectors';

export type VisibleKeyboardIndex = {
  index: number;
  graphicalItemId?: GraphicalItemId | undefined;
  /** Where the tooltip sits, or `undefined` when the chart cannot place this point. */
  coordinate: Coordinate | PolarCoordinate | undefined;
};

export type ItemKeyboardTarget = {
  index: number;
  graphicalItemId: GraphicalItemId | undefined;
  configuration: TooltipPayloadConfiguration;
  data: ChartData;
};

/**
 * The keyboard tooltip target for `index`, or `undefined` when that point has been zoomed or panned
 * out of view. The rendered tooltip uses the same rule, see `selectPlaceTooltipIndex`.
 */
export function selectVisibleKeyboardIndex(
  state: RechartsRootState,
  tooltipEventType: TooltipEventType | undefined,
  index: number,
): VisibleKeyboardIndex | undefined {
  const placement = selectPlaceTooltipIndex(state)(String(index));
  if (placement != null && !placement.inView) {
    return undefined;
  }
  return { index, coordinate: selectCoordinateForDefaultIndex(state, tooltipEventType, 'hover', String(index)) };
}

/**
 * The first visible index after `from`, walking by `step`, or `undefined` when there is none.
 */
export function findNextVisibleIndex(
  state: RechartsRootState,
  tooltipEventType: TooltipEventType | undefined,
  from: number,
  step: 1 | -1,
  count: number,
): VisibleKeyboardIndex | undefined {
  for (let index = from + step; index >= 0 && index < count; index += step) {
    const visible = selectVisibleKeyboardIndex(state, tooltipEventType, index);
    if (visible != null) {
      return visible;
    }
  }
  return undefined;
}

/**
 * The visible index closest to `from`, `from` itself included, or `undefined` when no point is
 * visible. On a tie the lower index wins.
 */
export function findNearestVisibleIndex(
  state: RechartsRootState,
  tooltipEventType: TooltipEventType | undefined,
  from: number,
  count: number,
): VisibleKeyboardIndex | undefined {
  const maxDistance = Math.max(from, count - 1 - from);
  for (let distance = 0; distance <= maxDistance; distance++) {
    const candidates = distance === 0 ? [from] : [from - distance, from + distance];
    for (const index of candidates) {
      if (index >= 0 && index < count) {
        const visible = selectVisibleKeyboardIndex(state, tooltipEventType, index);
        if (visible != null) {
          return visible;
        }
      }
    }
  }
  return undefined;
}

/**
 * Flattens all navigable item-tooltip entries across registered graphical items in render order.
 */
export function getItemKeyboardTargets(state: RechartsRootState): ReadonlyArray<ItemKeyboardTarget> {
  const displayedData = selectTooltipDisplayedData(state);
  const graphicalItems = selectAllGraphicalItemsSettings(state);
  const targets: Array<ItemKeyboardTarget> = [];

  for (const configuration of state.tooltip.tooltipItemPayloads) {
    if (configuration.settings?.hide || configuration.settings?.type === 'none') {
      continue;
    }
    const graphicalItemId = configuration.settings?.graphicalItemId;
    const itemData =
      graphicalItemId != null ? graphicalItems.find(item => item.id === graphicalItemId)?.data : undefined;
    const data = itemData != null && itemData.length > 0 ? itemData : displayedData;
    const count = Array.isArray(configuration.dataDefinedOnItem) ? configuration.dataDefinedOnItem.length : data.length;

    for (let index = 0; index < count; index++) {
      targets.push({ index, graphicalItemId, configuration, data });
    }
  }
  return targets;
}

/**
 * Locates the item target currently selected by `keyboardInteraction`.
 */
export function findCurrentItemTargetIndex(
  targets: ReadonlyArray<ItemKeyboardTarget>,
  keyboardInteraction: TooltipInteractionState,
): number {
  if (keyboardInteraction.index == null) {
    return -1;
  }
  if (keyboardInteraction.graphicalItemId != null) {
    return targets.findIndex(
      target =>
        target.graphicalItemId === keyboardInteraction.graphicalItemId &&
        String(target.index) === keyboardInteraction.index,
    );
  }
  return targets.findIndex(target => String(target.index) === keyboardInteraction.index);
}

/**
 * Computes the tooltip coordinate for a specific item target.
 */
export function selectItemTargetCoordinate(
  state: RechartsRootState,
  target: ItemKeyboardTarget,
): Coordinate | PolarCoordinate | undefined {
  return combineCoordinateForDefaultIndex(
    selectChartWidth(state),
    selectChartHeight(state),
    selectChartLayout(state),
    selectChartOffsetInternal(state),
    selectTooltipAxisTicks(state),
    String(target.index),
    [target.configuration],
    selectPolarViewBox(state),
  );
}

/**
 * Resolves an item target when it falls within the active domain and zoomed viewport, or returns `undefined`.
 */
export function selectVisibleItemKeyboardTarget(
  state: RechartsRootState,
  target: ItemKeyboardTarget,
): VisibleKeyboardIndex | undefined {
  const axisDataKey = selectTooltipAxisDataKey(state);
  const domain = selectTooltipAxisDomain(state);
  const checkInteraction: TooltipInteractionState = {
    active: false,
    index: String(target.index),
    dataKey: undefined,
    graphicalItemId: target.graphicalItemId,
    coordinate: undefined,
  };
  if (combineActiveTooltipIndex(checkInteraction, target.data, axisDataKey, domain) == null) {
    return undefined;
  }

  const coordinate = selectItemTargetCoordinate(state, target);
  if (selectIsZoomed(state)) {
    const hasOwnPosition = target.configuration.getPosition(String(target.index)) != null;
    const inView = isTooltipCoordinateInPlotArea(
      coordinate,
      selectChartLayout(state),
      selectChartOffsetInternal(state),
      hasOwnPosition,
    );
    if (!inView) {
      return undefined;
    }
  }

  return {
    index: target.index,
    graphicalItemId: target.graphicalItemId,
    coordinate,
  };
}

/**
 * The first visible item target after `from` walking by `step`, or `undefined` when there is none.
 */
export function findNextVisibleItemTarget(
  state: RechartsRootState,
  targets: ReadonlyArray<ItemKeyboardTarget>,
  from: number,
  step: 1 | -1,
): VisibleKeyboardIndex | undefined {
  for (let i = from + step; i >= 0 && i < targets.length; i += step) {
    const target = targets[i];
    if (target != null) {
      const visible = selectVisibleItemKeyboardTarget(state, target);
      if (visible != null) {
        return visible;
      }
    }
  }
  return undefined;
}

/**
 * The visible item target closest to `from`, `from` itself included, or `undefined` when none is visible.
 */
export function findNearestVisibleItemTarget(
  state: RechartsRootState,
  targets: ReadonlyArray<ItemKeyboardTarget>,
  from: number,
): VisibleKeyboardIndex | undefined {
  if (targets.length === 0) {
    return undefined;
  }
  const maxDistance = Math.max(from, targets.length - 1 - from);
  for (let distance = 0; distance <= maxDistance; distance++) {
    const candidates = distance === 0 ? [from] : [from - distance, from + distance];
    for (const i of candidates) {
      if (i >= 0 && i < targets.length) {
        const target = targets[i];
        if (target != null) {
          const visible = selectVisibleItemKeyboardTarget(state, target);
          if (visible != null) {
            return visible;
          }
        }
      }
    }
  }
  return undefined;
}
