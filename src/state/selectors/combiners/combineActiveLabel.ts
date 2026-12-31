import { TickItem } from '../../../util/types';
import { TooltipIndex } from '../../tooltipSlice';
import { isNan } from '../../../util/DataUtils';
import { ActiveLabel } from '../../../synchronisation/types';

export const combineActiveLabel = (
  tooltipTicks: ReadonlyArray<TickItem> | undefined,
  activeIndex: TooltipIndex,
): ActiveLabel => {
  const n = Number(activeIndex);
  if (isNan(n) || activeIndex == null || n < 0) {
    return undefined;
  }
  return tooltipTicks?.find(tick => tick.index === n)?.value;
};
