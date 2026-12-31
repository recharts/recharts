import { TickItem } from '../../../util/types';
import { TooltipIndex } from '../../tooltipSlice';
import { isNan } from '../../../util/DataUtils';
import { findTickByIndex } from '../../../util/TickUtils';
import { ActiveLabel } from '../../../synchronisation/types';

export const combineActiveLabel = (
  tooltipTicks: ReadonlyArray<TickItem> | undefined,
  activeIndex: TooltipIndex,
): ActiveLabel => {
  const n = Number(activeIndex);
  if (isNan(n) || activeIndex == null) {
    return undefined;
  }
  return findTickByIndex(tooltipTicks, n)?.value;
};
