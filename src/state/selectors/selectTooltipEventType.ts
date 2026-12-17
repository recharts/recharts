import { RechartsRootState } from '../store';
import { TooltipEventType } from '../../util/types';
import { useAppSelector } from '../hooks';
import { SharedTooltipSettings, TooltipSettingsState } from '../tooltipSlice';

export const selectDefaultTooltipEventType = (state: RechartsRootState): TooltipEventType =>
  state.options.defaultTooltipEventType;
export const selectValidateTooltipEventTypes = (
  state: RechartsRootState,
): ReadonlyArray<TooltipEventType> | undefined => state.options.validateTooltipEventTypes;

type RequestedTooltipEventType = Pick<TooltipSettingsState, 'shared' | 'eventType'>;

export function combineTooltipEventType(
  shared: SharedTooltipSettings,
  eventTypeFromProps: TooltipEventType | undefined,
  defaultTooltipEventType: TooltipEventType,
  validateTooltipEventTypes: ReadonlyArray<TooltipEventType> | undefined,
): TooltipEventType {
  let eventType: TooltipEventType | undefined = eventTypeFromProps;
  if (eventType == null && shared != null) {
    eventType = shared ? 'axis' : 'item';
  }
  if (eventType == null || validateTooltipEventTypes == null) {
    return defaultTooltipEventType;
  }
  return validateTooltipEventTypes.includes(eventType) ? eventType : defaultTooltipEventType;
}

export function selectTooltipEventType(
  state: RechartsRootState,
  { shared, eventType }: RequestedTooltipEventType,
): TooltipEventType {
  const defaultTooltipEventType = selectDefaultTooltipEventType(state);
  const validateTooltipEventTypes = selectValidateTooltipEventTypes(state);
  return combineTooltipEventType(shared, eventType, defaultTooltipEventType, validateTooltipEventTypes);
}

export function selectIsClosestTooltipEventType(state: RechartsRootState): boolean {
  return selectTooltipEventType(state, state.tooltip.settings) === 'closest';
}

export function useTooltipEventType(
  shared: SharedTooltipSettings,
  eventType: TooltipEventType | undefined,
): TooltipEventType | undefined {
  return useAppSelector(state => selectTooltipEventType(state, { shared, eventType }));
}
