import { MaybeStackedGraphicalItem } from '../../types/StackedGraphicalItem';
import { BarPositionPosition } from '../../../util/ChartUtils';
import { BarWithPosition } from '../barSelectors';

export const combineBarPosition = (
  allBarPositions: ReadonlyArray<BarWithPosition> | undefined,
  barSettings: MaybeStackedGraphicalItem | undefined,
  allBars: ReadonlyArray<MaybeStackedGraphicalItem>,
): BarPositionPosition | undefined => {
  if (allBarPositions == null || barSettings == null) {
    return undefined;
  }
  if (barSettings.stackId == null) {
    /*
     * Every Bar without a stackId gets its own position, in the same order as `allBars` (see combineBarSizeList).
     * Match by that order and not by dataKey, because two Bars can have the same dataKey:
     * for example when each Bar has its own `data`, or when each Bar uses a different YAxis.
     */
    const index = allBars.filter(bar => bar.stackId == null).findIndex(bar => bar.id === barSettings.id);
    if (index < 0) {
      return undefined;
    }
    return allBarPositions.filter(p => p.stackId == null)[index]?.position;
  }
  const position = allBarPositions.find(
    (p: BarWithPosition) =>
      p.stackId === barSettings.stackId && barSettings.dataKey != null && p.dataKeys.includes(barSettings.dataKey),
  );
  if (position == null) {
    return undefined;
  }
  return position.position;
};
