import { RechartsRootState } from '../state/store';
import { TooltipSyncState } from '../state/tooltipSlice';
import { TooltipEventType } from '../util/types';
import { TooltipTrigger } from '../chart/types';

export function selectSynchronisedTooltipState(state: RechartsRootState): TooltipSyncState {
  return state.tooltip.syncInteraction;
}

/**
 * Tells if this chart is showing a point that the user clicked, and that stays until another click.
 */
export function selectIsTooltipPinned(
  state: RechartsRootState,
  tooltipEventType: TooltipEventType | undefined,
  trigger: TooltipTrigger,
): boolean {
  if (trigger !== 'click' || tooltipEventType == null) {
    return false;
  }
  const { axisInteraction, itemInteraction } = state.tooltip;
  return tooltipEventType === 'axis' ? axisInteraction.click.active : itemInteraction.click.active;
}
