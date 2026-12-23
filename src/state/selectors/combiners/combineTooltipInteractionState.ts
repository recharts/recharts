import { noInteraction, TooltipIndex, TooltipInteractionState, TooltipState } from '../../tooltipSlice';
import { TooltipEventType } from '../../../util/types';
import { TooltipTrigger } from '../../../chart/types';
import { PlaceTooltipIndex } from './combinePlaceTooltipIndex';

function chooseAppropriateMouseInteraction(
  tooltipState: TooltipState,
  tooltipEventType: TooltipEventType,
  trigger: TooltipTrigger,
  resolvedAxisInteraction: ResolvedAxisInteraction,
): TooltipInteractionState | undefined {
  if (tooltipEventType === 'axis') {
    if (trigger === 'click') {
      return resolvedAxisInteraction.click;
    }
    return resolvedAxisInteraction.hover;
  }
  if (trigger === 'click') {
    return tooltipState.itemInteraction.click;
  }
  return tooltipState.itemInteraction.hover;
}

/**
 * While the chart is zoomed, an interaction that is not driven by the pointer follows its data point,
 * so its stored coordinate does not go stale, and hides while that point is out of view.
 */
function followIndexWhileZoomed(
  interaction: TooltipInteractionState,
  placeIndex: PlaceTooltipIndex | undefined,
  { keepPointer = false }: { keepPointer?: boolean } = {},
): TooltipInteractionState {
  if (placeIndex == null || interaction.index == null) {
    return interaction;
  }
  const placement = placeIndex(interaction.index, keepPointer ? interaction.coordinate : undefined);
  if (placement == null) {
    return interaction;
  }
  if (!placement.inView) {
    return noInteraction;
  }
  return { ...interaction, coordinate: placement.coordinate ?? interaction.coordinate };
}

function hasBeenActivePreviously(tooltipInteractionState: TooltipInteractionState): boolean {
  return tooltipInteractionState.index != null;
}

export type ResolvedAxisInteraction = {
  hover: TooltipInteractionState;
  click: TooltipInteractionState;
};

export const combineTooltipInteractionState = (
  tooltipState: TooltipState,
  tooltipEventType: TooltipEventType | undefined,
  trigger: TooltipTrigger,
  defaultIndex: TooltipIndex | undefined,
  placeIndex: PlaceTooltipIndex | undefined,
  resolvedAxisInteraction: ResolvedAxisInteraction,
): TooltipInteractionState => {
  if (tooltipEventType == null) {
    return noInteraction;
  }
  const appropriateMouseInteraction = chooseAppropriateMouseInteraction(
    tooltipState,
    tooltipEventType,
    trigger,
    resolvedAxisInteraction,
  );

  if (appropriateMouseInteraction == null) {
    return noInteraction;
  }

  if (appropriateMouseInteraction.active) {
    return appropriateMouseInteraction;
  }

  if (tooltipState.keyboardInteraction.active) {
    return followIndexWhileZoomed(tooltipState.keyboardInteraction, placeIndex);
  }

  if (tooltipState.syncInteraction.active && tooltipState.syncInteraction.index != null) {
    // the synced coordinate comes from the source chart's pointer; keep its position across the axis
    return followIndexWhileZoomed(tooltipState.syncInteraction, placeIndex, { keepPointer: true });
  }

  const activeFromProps = tooltipState.settings.active === true;

  if (hasBeenActivePreviously(appropriateMouseInteraction)) {
    if (activeFromProps) {
      return {
        ...appropriateMouseInteraction,
        active: true,
      };
    }
  } else if (defaultIndex != null) {
    return followIndexWhileZoomed(
      {
        active: true,
        coordinate: undefined,
        dataKey: undefined,
        index: defaultIndex,
        graphicalItemId: undefined,
      },
      placeIndex,
    );
  }

  return {
    ...noInteraction,
    coordinate: appropriateMouseInteraction.coordinate,
  };
};
