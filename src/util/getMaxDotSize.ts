import { ActiveDotType, DotType } from './types';
import { svgPropertiesNoEventsFromUnknown } from './svgPropertiesNoEvents';
import { getEntrySvgProps } from '../theme/dataEntryStyles';

const DEFAULT_DOT_R = 3;
const DEFAULT_DOT_STROKE_WIDTH = 2;
const DEFAULT_ACTIVE_DOT_R = 4;
const DEFAULT_ACTIVE_DOT_STROKE_WIDTH = 2;

/**
 * Reads a size from a number or a numeric string. Other values, such as a symbol or an object,
 * are ignored without converting them, because the conversion could throw.
 *
 * @returns the value as a size in pixels, or undefined if it is not a finite, non-negative number
 */
function readSize(value: unknown): number | undefined {
  if (typeof value !== 'number' && typeof value !== 'string') {
    return undefined;
  }
  const size = Number(value);
  return Number.isFinite(size) && size >= 0 ? size : undefined;
}

/**
 * @returns the diameter of a dot including its stroke, or undefined if it is not finite
 */
function diameter(r: number, strokeWidth: number): number | undefined {
  const size = r * 2 + strokeWidth;
  return Number.isFinite(size) ? size : undefined;
}

/**
 * The largest diameter, including the stroke, of the dots and the active dot of a Line or an Area.
 *
 * It resolves `r` and `strokeWidth` the way they are drawn. For a dot, the props of a data entry win
 * over the `dot` option, which wins over the props of the series: a dot inherits `r` and `strokeWidth`
 * of its series. The active dot has its own defaults, which the `activeDot` option overrides.
 *
 * A size that is not a finite, non-negative number is ignored, as the dots themselves ignore it.
 *
 * @param options.dot the `dot` option of the series
 * @param options.activeDot the `activeDot` option of the series
 * @param options.seriesR the `r` of the series
 * @param options.seriesStrokeWidth the `strokeWidth` of the series
 * @param options.points the points of the series, whose data entries may set `r` or `strokeWidth` of their dot
 * @returns the diameter of the largest dot, in pixels
 */
export function getMaxDotSize({
  dot,
  activeDot,
  seriesR,
  seriesStrokeWidth,
  points,
}: {
  dot: DotType;
  activeDot: ActiveDotType;
  seriesR?: unknown;
  seriesStrokeWidth: unknown;
  points: ReadonlyArray<{ readonly payload?: unknown }>;
}): number {
  const dotProps = svgPropertiesNoEventsFromUnknown(dot);
  const r = readSize(dotProps?.r) ?? readSize(seriesR) ?? DEFAULT_DOT_R;
  const strokeWidth = readSize(dotProps?.strokeWidth) ?? readSize(seriesStrokeWidth) ?? DEFAULT_DOT_STROKE_WIDTH;

  let maxSize = diameter(r, strokeWidth) ?? diameter(DEFAULT_DOT_R, DEFAULT_DOT_STROKE_WIDTH) ?? 0;
  points.forEach(point => {
    const entryProps = getEntrySvgProps(point.payload);
    const entrySize = diameter(readSize(entryProps.r) ?? r, readSize(entryProps.strokeWidth) ?? strokeWidth);
    if (entrySize != null) {
      maxSize = Math.max(maxSize, entrySize);
    }
  });

  if (activeDot !== false) {
    const activeDotProps = svgPropertiesNoEventsFromUnknown(activeDot);
    const activeSize = diameter(
      readSize(activeDotProps?.r) ?? DEFAULT_ACTIVE_DOT_R,
      readSize(activeDotProps?.strokeWidth) ?? DEFAULT_ACTIVE_DOT_STROKE_WIDTH,
    );
    if (activeSize != null) {
      maxSize = Math.max(maxSize, activeSize);
    }
  }
  return maxSize;
}
