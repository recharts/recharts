import { getPercentValue, isNullish } from '../../../util/DataUtils';
import { BarWithPosition, SizeList } from '../barSelectors';
import { isWellBehavedNumber } from '../../../util/isWellBehavedNumber';
import { BarPositionPosition } from '../../../util/ChartUtils';
import { BarCategory } from './combineBarSizeList';

function getBarPositions(
  barGap: string | number,
  barCategoryGap: string | number,
  bandSize: number,
  sizeList: SizeList,
  maxBarSize: number | undefined,
  globalMaxBarSize: number | undefined,
): ReadonlyArray<BarWithPosition> | undefined {
  const len = sizeList.length;
  if (len < 1) {
    return undefined;
  }

  let realBarGap = getPercentValue(barGap, bandSize, 0, true);

  let result: ReadonlyArray<BarWithPosition>;
  const initialValue: ReadonlyArray<BarWithPosition> = [];

  const explicitSizes = sizeList.map(entry => entry.barSize).filter(isWellBehavedNumber);
  if (explicitSizes.length > 0) {
    let useFull = false;
    let fullBarSize: number = bandSize / len;
    let sum = explicitSizes.reduce((res, size) => res + size, 0);
    sum += (len - 1) * realBarGap;

    // bars without barSize share the space that the explicitly sized bars leave free
    const autoSizedCount = len - explicitSizes.length;
    const freeSpace = bandSize - 2 * getPercentValue(barCategoryGap, bandSize, 0, true) - sum;
    const hasRoomForAutoSized = autoSizedCount > 0 && freeSpace > 0;
    const autoSize = hasRoomForAutoSized ? freeSpace / autoSizedCount : fullBarSize;
    // positions are calculated once per Bar, so every entry needs its own limit here for the results to agree
    const sizes = sizeList.map(entry => {
      if (isWellBehavedNumber(entry.barSize)) {
        return entry.barSize;
      }
      const limit = entry.maxBarSize ?? globalMaxBarSize;
      return isWellBehavedNumber(limit) ? Math.min(autoSize, limit) : autoSize;
    });
    sum = sizes.reduce((res, size) => res + size, (len - 1) * realBarGap);

    if (!hasRoomForAutoSized && sum >= bandSize) {
      sum -= (len - 1) * realBarGap;
      realBarGap = 0;
    }
    if (!hasRoomForAutoSized && sum >= bandSize && fullBarSize > 0) {
      useFull = true;
      fullBarSize *= 0.9;
      sum = len * fullBarSize;
    }

    const offset = Math.round((bandSize - sum) / 2);
    let prev: BarPositionPosition = { offset: offset - realBarGap, size: 0 };

    result = sizeList.reduce(
      (res: ReadonlyArray<BarWithPosition>, entry: BarCategory, i): ReadonlyArray<BarWithPosition> => {
        const newPosition: BarWithPosition = {
          stackId: entry.stackId,
          dataKeys: entry.dataKeys,
          position: {
            offset: prev.offset + prev.size + realBarGap,
            size: useFull ? fullBarSize : (sizes[i] ?? 0),
          },
        };
        const newRes: Array<BarWithPosition> = [...res, newPosition];

        prev = newPosition.position;

        return newRes;
      },
      initialValue,
    );
  } else {
    const offset = getPercentValue(barCategoryGap, bandSize, 0, true);

    if (bandSize - 2 * offset - (len - 1) * realBarGap <= 0) {
      realBarGap = 0;
    }

    let originalSize = (bandSize - 2 * offset - (len - 1) * realBarGap) / len;
    if (originalSize > 1) {
      originalSize = Math.round(originalSize);
    }
    const size = isWellBehavedNumber(maxBarSize) ? Math.min(originalSize, maxBarSize) : originalSize;
    result = sizeList.reduce(
      (res: ReadonlyArray<BarWithPosition>, entry: BarCategory, i): ReadonlyArray<BarWithPosition> => [
        ...res,
        {
          stackId: entry.stackId,
          dataKeys: entry.dataKeys,
          position: {
            offset: offset + (len * (originalSize - size)) / 2 + (size + realBarGap) * i,
            size,
          },
        },
      ],
      initialValue,
    );
  }

  return result;
}

export const combineAllBarPositions = (
  sizeList: SizeList,
  globalMaxBarSize: number | undefined,
  barGap: string | number,
  barCategoryGap: string | number,
  barBandSize: number,
  bandSize: number | undefined,
  childMaxBarSize: number | undefined,
): ReadonlyArray<BarWithPosition> | undefined => {
  const maxBarSize: number | undefined = isNullish(childMaxBarSize) ? globalMaxBarSize : childMaxBarSize;

  let allBarPositions: ReadonlyArray<BarWithPosition> | undefined = getBarPositions(
    barGap,
    barCategoryGap,
    barBandSize !== bandSize ? barBandSize : bandSize,
    sizeList,
    maxBarSize,
    globalMaxBarSize,
  );

  if (barBandSize !== bandSize && allBarPositions != null) {
    allBarPositions = allBarPositions.map(pos => ({
      ...pos,
      position: { ...pos.position, offset: pos.position.offset - barBandSize / 2 },
    }));
  }

  return allBarPositions;
};
