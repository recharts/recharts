import { DotType } from './types';
import { svgPropertiesNoEventsFromUnknown } from './svgPropertiesNoEvents';
import { getEntrySvgProps } from '../theme/dataEntryStyles';

const DEFAULT_R = 3;
const DEFAULT_STROKE_WIDTH = 2;

function readSize(value: unknown): number | undefined {
  if (value == null) {
    return undefined;
  }
  const size = Number(value);
  return Number.isNaN(size) || size < 0 ? undefined : size;
}

/**
 * The largest diameter, including the stroke, of the dots of a Line or an Area.
 *
 * It resolves `r` and `strokeWidth` the way the dots are drawn: the props of a data entry win over
 * the `dot` option, which wins over the props of the series. A dot inherits the `strokeWidth` of its series.
 *
 * @param dot the `dot` option of the series
 * @param seriesStrokeWidth the `strokeWidth` of the series
 * @param points the points of the series, whose data entries may set `r` or `strokeWidth` of their dot
 * @returns the diameter of the largest dot, in pixels
 */
export function getMaxDotSize(
  dot: DotType,
  seriesStrokeWidth: unknown,
  points: ReadonlyArray<{ readonly payload?: unknown }>,
): number {
  const dotProps = svgPropertiesNoEventsFromUnknown(dot);
  const r = readSize(dotProps?.r) ?? DEFAULT_R;
  const strokeWidth = readSize(dotProps?.strokeWidth) ?? readSize(seriesStrokeWidth) ?? DEFAULT_STROKE_WIDTH;

  let maxSize = r * 2 + strokeWidth;
  points.forEach(point => {
    const entryProps = getEntrySvgProps(point.payload);
    const entryR = readSize(entryProps.r) ?? r;
    const entryStrokeWidth = readSize(entryProps.strokeWidth) ?? strokeWidth;
    maxSize = Math.max(maxSize, entryR * 2 + entryStrokeWidth);
  });
  return maxSize;
}
