import { getBandSizeOfAxis, getCateCoordinateOfBar, getValueByDataKey } from '../../../util/ChartUtils';
import type { ChartDataState } from '../../chartDataSlice';
import type { GraphicalItemId } from '../../graphicalItemsSlice';
import type { BarSettings } from '../../types/BarSettings';
import type { BaseAxisWithScale } from '../axisSelectors';
import type { SizeList } from '../barSelectors';
import { combineAllBarPositions } from './combineAllBarPositions';
import { isWellBehavedNumber } from '../../../util/isWellBehavedNumber';
import type { TickItem } from '../../../util/types';

export type CategoryBarPosition = { size: number; offsets: ReadonlyArray<number | undefined> };

type BarEntry = { offsets: Array<number | undefined>; index: number; size: number };
type OccupiedSlot = { size: number; entries: Array<BarEntry> };

/** Place each occupied series or stack once at its category, including bars with their own data. */
export function combineCategoryBarOffsets(
  sizeList: SizeList,
  maxBarSize: number | undefined,
  barGap: number | string,
  barCategoryGap: number | string,
  bandSize: number | undefined,
  bars: ReadonlyArray<BarSettings>,
  { chartData }: ChartDataState,
  axis: BaseAxisWithScale | undefined,
  ticks: ReadonlyArray<TickItem> | undefined,
): ReadonlyMap<GraphicalItemId, CategoryBarPosition> | undefined {
  if (!axis || !ticks || bandSize == null) {
    return undefined;
  }

  // At the edge of a numeric axis a single tick has no measurable band.
  // Use the widest fallback for the shared gap, but keep each bar's own fallback width.
  const measuredBand = getBandSizeOfAxis(axis, ticks, true);
  const sharedBand =
    measuredBand ?? bars.reduce((widest, bar) => Math.max(widest, bar.maxBarSize ?? maxBarSize ?? 0), 0);
  const positionsForBand = (band: number) =>
    combineAllBarPositions(sizeList, undefined, barGap, barCategoryGap, band, bandSize, undefined);
  const positions = positionsForBand(sharedBand);
  const first = positions?.[0]?.position;
  if (!positions || !first) {
    return undefined;
  }

  const fixedSize = isWellBehavedNumber(sizeList[0]?.barSize);
  const positionById = new Map<GraphicalItemId, CategoryBarPosition>();
  const slotsByCategory = new Map<number, Array<OccupiedSlot>>();

  // combineBarSizeList gives each unstacked bar its own slot in registration order.
  // Independent series can legitimately use the same dataKey on different data arrays.
  const unstackedGroups = bars
    .filter(bar => bar.stackId == null)
    .map(bar => [bar])
    .values();
  for (const [slotIndex, { position, stackId }] of positions.entries()) {
    const stackSlots = new Map<number, OccupiedSlot>();
    const members =
      stackId == null ? (unstackedGroups.next().value ?? []) : bars.filter(bar => bar.stackId === stackId);
    for (const bar of members) {
      const limit = bar.maxBarSize ?? maxBarSize;
      const band = measuredBand ?? limit ?? 0;
      const width = band === sharedBand ? position.size : (positionsForBand(band)?.[slotIndex]?.position.size ?? 0);
      const size = !fixedSize && isWellBehavedNumber(limit) ? Math.min(width, limit) : width;
      const offsets: Array<number | undefined> = [];
      positionById.set(bar.id, { size, offsets });
      const data = bar.data?.length ? bar.data : chartData;
      data?.forEach((entry, index) => {
        if (getValueByDataKey(entry, bar.dataKey) == null) {
          return;
        }
        // The axis resolves named categories and duplicate ticks in the same way as the rendered rectangle.
        const category = getCateCoordinateOfBar({ axis, ticks, entry, index, bandSize: 0, offset: 0 });
        if (category != null) {
          const slot = stackSlots.get(category) ?? { size, entries: [] };
          slot.size = Math.max(slot.size, size);
          slot.entries.push({ offsets, index, size });
          stackSlots.set(category, slot);
        }
      });
    }
    for (const [category, slot] of stackSlots) {
      const slots = slotsByCategory.get(category) ?? [];
      slots.push(slot);
      slotsByCategory.set(category, slots);
    }
  }

  // Keep the widths and actual gap from the chart's bar layout, including any reductions made to fit the band.
  const second = positions[1]?.position;
  const gap = second ? second.offset - first.offset - first.size : 0;
  const center = bandSize / 2;
  for (const slots of slotsByCategory.values()) {
    const width = slots.reduce((sum, slot) => sum + slot.size, 0) + (slots.length - 1) * gap;
    let offset = center - width / 2;
    for (const { size, entries } of slots) {
      for (const entry of entries) {
        entry.offsets[entry.index] = offset + (size - entry.size) / 2;
      }
      offset += size + gap;
    }
  }
  return positionById;
}
