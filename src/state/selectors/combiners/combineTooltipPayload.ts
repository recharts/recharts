import { readEntryFill } from '../../../fill/fillDefinitions';
import {
  TooltipEntrySettings,
  TooltipIndex,
  TooltipPayload,
  TooltipPayloadConfiguration,
  TooltipPayloadEntry,
  TooltipPayloadSearcher,
} from '../../tooltipSlice';
import { ChartData, ChartDataState } from '../../chartDataSlice';
import { DataKey, TickItem, TooltipEventType } from '../../../util/types';
import { findActiveRowIndex } from '../../../util/DataUtils';
import { findTickByIndex } from '../../../util/TickUtils';
import { getTooltipEntry, getValueByDataKey } from '../../../util/ChartUtils';
import { ActiveLabel } from '../../../synchronisation/types';

type TooltipPayloadItemLike = {
  name: TooltipEntrySettings['name'];
  unit: TooltipEntrySettings['unit'];
  dataKey: DataKey<unknown> | undefined;
  payload: unknown;
  color: string | undefined;
  fill: string | undefined;
  stroke: string | undefined;
};

function parseName(value: unknown): TooltipEntrySettings['name'] {
  if (typeof value === 'string' || typeof value === 'number') {
    return value;
  }
  return undefined;
}

function parseUnit(value: unknown): TooltipEntrySettings['unit'] {
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return value;
  }
  return undefined;
}

function parseDataKey(value: unknown): DataKey<unknown> | undefined {
  if (typeof value === 'string' || typeof value === 'number') {
    return value;
  }
  if (typeof value === 'function') {
    return obj => value(obj);
  }
  return undefined;
}

function parseColor(value: unknown): string | undefined {
  if (typeof value === 'string') {
    return value;
  }
  return undefined;
}

function parseTooltipPayloadItem(item: unknown): TooltipPayloadItemLike | undefined {
  if (item == null || typeof item !== 'object') {
    return undefined;
  }

  const name = 'name' in item ? parseName(item.name) : undefined;
  const unit = 'unit' in item ? parseUnit(item.unit) : undefined;
  const dataKey = 'dataKey' in item ? parseDataKey(item.dataKey) : undefined;
  const payload = 'payload' in item ? item.payload : undefined;
  const color = 'color' in item ? parseColor(item.color) : undefined;
  // a fill object in the data counts by its color
  const fill = readEntryFill(item).color;
  const stroke = 'stroke' in item ? parseColor(item.stroke) : undefined;

  return {
    name,
    unit,
    dataKey,
    payload,
    color,
    fill,
    stroke,
  };
}

function selectFinalData(dataDefinedOnItem: unknown, dataDefinedOnChart: ChartData | undefined): unknown {
  /*
   * If a payload has data specified directly from the graphical item, prefer that.
   * Otherwise, fill in data from the chart level, using the same index.
   */
  if (dataDefinedOnItem != null) {
    return dataDefinedOnItem;
  }
  return dataDefinedOnChart;
}

/**
 * Most graphical items provide their data rows. Scatter provides a list of tooltip entries for each row instead,
 * one for each of its axes, and all of them have the row in `payload`.
 */
function getDataRow(entry: unknown): unknown {
  if (!Array.isArray(entry)) {
    return entry;
  }
  const firstItem: unknown = entry[0];
  return firstItem != null && typeof firstItem === 'object' && 'payload' in firstItem ? firstItem.payload : undefined;
}

export const combineTooltipPayload = (
  tooltipPayloadConfigurations: ReadonlyArray<TooltipPayloadConfiguration>,
  activeIndex: TooltipIndex,
  chartDataState: ChartDataState,
  tooltipAxisDataKey: DataKey<unknown> | undefined,
  activeLabel: ActiveLabel,
  tooltipPayloadSearcher: TooltipPayloadSearcher | undefined,
  tooltipEventType: TooltipEventType | undefined,
  tooltipTicks?: ReadonlyArray<TickItem>,
): TooltipPayload | undefined => {
  if (activeIndex == null || tooltipPayloadSearcher == null) {
    return undefined;
  }
  const { chartData, computedData } = chartDataState;
  /*
   * A row without a position on the axis has no tick, and so no category either. Its label is undefined,
   * and searching for that would find a row where the category is missing.
   * There is nothing to show for it, not even entries without a value: those are visible with filterNull={false}.
   */
  if (
    tooltipEventType === 'axis' &&
    tooltipAxisDataKey != null &&
    tooltipTicks != null &&
    tooltipTicks.length > 0 &&
    findTickByIndex(tooltipTicks, Number(activeIndex)) == null
  ) {
    return [];
  }

  const init: Array<TooltipPayloadEntry> = [];

  return tooltipPayloadConfigurations.reduce((agg, configuration): Array<TooltipPayloadEntry> => {
    const { dataDefinedOnItem, settings, getEntryColor } = configuration;
    const sliced = selectFinalData(dataDefinedOnItem, chartData);

    const finalDataKey: DataKey<unknown> | undefined = settings?.dataKey ?? tooltipAxisDataKey;
    // BaseAxisProps does not support nameKey but it could!
    const finalNameKey: DataKey<unknown> | undefined = settings?.nameKey; // ?? tooltipAxis?.nameKey;
    let tooltipPayload: unknown;
    if (
      tooltipAxisDataKey != null &&
      Array.isArray(sliced) &&
      /*
       * If the tooltipEventType is 'axis', we should search for the dataKey in the sliced data
       * because thanks to allowDuplicatedCategory=false, the order of elements in the array
       * no longer matches the order of elements in the original data
       * and so we need to search by the active dataKey + label rather than by index.
       *
       * The same happens if multiple graphical items are present in the chart
       * and each of them has its own data array. Those arrays get concatenated
       * and again the tooltip index no longer matches the original data.
       *
       * On the other hand the tooltipEventType 'item' should always search by index
       * because we get the index from interacting over the individual elements
       * which is always accurate, irrespective of the allowDuplicatedCategory setting.
       */
      tooltipEventType === 'axis'
    ) {
      const getCategory = (entry: unknown): unknown => getValueByDataKey(getDataRow(entry), tooltipAxisDataKey);
      tooltipPayload = sliced[findActiveRowIndex(sliced, Number(activeIndex), getCategory, activeLabel)];
    } else {
      /*
       * This is a problem because it assumes that the index is pointing to the displayed data
       * which it isn't because the index is pointing to the tooltip ticks array.
       * The above approach (with findActiveRowIndex) is the correct one, but it only works
       * if the axis dataKey is defined explicitly, and if the data is an array of objects.
       */
      tooltipPayload = tooltipPayloadSearcher(sliced, activeIndex, computedData, finalNameKey);
    }

    if (Array.isArray(tooltipPayload)) {
      tooltipPayload.forEach(item => {
        const parsedItem = parseTooltipPayloadItem(item);
        const itemName = parsedItem?.name;
        const itemDataKey = parsedItem?.dataKey;
        const itemPayload = parsedItem?.payload;
        const newSettings: TooltipEntrySettings = {
          ...settings,
          name: itemName,
          unit: parsedItem?.unit,
          // Preserve item-level color/fill from graphical items.
          color: parsedItem?.color ?? settings.color,
          fill: parsedItem?.fill ?? settings.fill,
          stroke: parsedItem?.stroke ?? settings.stroke,
        };
        agg.push(
          getTooltipEntry({
            tooltipEntrySettings: newSettings,
            dataKey: itemDataKey,
            payload: itemPayload,
            value: getValueByDataKey(itemPayload, itemDataKey),
            name: itemName == null ? undefined : String(itemName),
          }),
        );
      });
    } else {
      /*
       * Graphical items that resolve the styles of each data entry on their own (Bar) report the color
       * they render the active entry with. The others take the colors of the active datum before their series colors.
       * Line, Area and Radar draw one shape per series, so they keep the series color.
       */
      const parsedItem = settings.ignoreDataEntryColors ? undefined : parseTooltipPayloadItem(tooltipPayload);
      const entryColor =
        getEntryColor == null
          ? (parsedItem?.color ?? parsedItem?.fill ?? parsedItem?.stroke)
          : getEntryColor(tooltipPayload);
      const tooltipEntrySettings: TooltipEntrySettings = {
        ...settings,
        color: entryColor ?? settings.color,
        fill: parsedItem?.fill ?? settings.fill,
        stroke: parsedItem?.stroke ?? settings.stroke,
      };

      // I am not quite sure why these two branches (Array vs Array of Arrays) have to behave differently - I imagine we should unify these
      agg.push(
        getTooltipEntry({
          tooltipEntrySettings,
          dataKey: finalDataKey,
          payload: tooltipPayload,
          // getValueByDataKey does not validate the output type
          value: getValueByDataKey(tooltipPayload, finalDataKey),
          // getValueByDataKey does not validate the output type
          name: getValueByDataKey(tooltipPayload, finalNameKey) ?? settings?.name,
        }),
      );
    }
    return agg;
  }, init);
};
