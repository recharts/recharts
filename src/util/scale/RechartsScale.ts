import { CustomScaleDefinition } from './CustomScaleDefinition';
import { CategoricalDomainItem } from '../types';

/**
 * This is internal representation of scale used in Recharts.
 * Users will provide CustomScaleDefinition or a string, which we will parse into RechartsScale.
 * Most importantly, RechartsScale is fully immutable - there are no setters that mutate the scale in place.
 * This is important for React integration - if the scale changes, we want to trigger re-renders.
 * Mutating the scale in place would not trigger re-renders, leading to stale UI.
 */
export interface RechartsScale<Domain extends CategoricalDomainItem = CategoricalDomainItem> {
  /**
   * Returns the scale's current domain.
   * The domain could be:
   * - in categorical scales: an array of strings or categories
   * - in continuous scales: tuple of two numbers: [min, max]
   */
  domain(): ReadonlyArray<Domain>;

  /**
   * Returns the scale’s current range.
   *
   * This should be a readonly tuple of two numbers: [min, max]
   * and so a better type would be `readonly [number, number]` but again - breaking changes,
   * so let's keep that for 4.0.
   */
  range(): ReadonlyArray<number>;

  /**
   * Returns the coordinate where the domain starts.
   *
   * It is not always the smaller one of the two: the YAxis of a horizontal chart starts at the bottom,
   * and a `reversed` XAxis starts on the right, so there `rangeMin` is larger than `rangeMax`.
   */
  rangeMin(): number;

  /**
   * Returns the coordinate where the domain ends. See {@link rangeMin}.
   */
  rangeMax(): number;

  /**
   * Returns true if the given value is within the scale's range: the part of it that is visible when the axis is zoomed.
   * @param value
   */
  isInRange(value: number): boolean;

  /**
   * Returns width of each band.
   * Most scales are not banded, so this method is optional.
   * Banded scales (like scaleBand from d3-scale) will implement this method.
   */
  bandwidth?: () => number;
  /**
   * Quantitative (continuous) scales provide a ticks method that returns representative values from the scale’s domain.
   * Ordinal and band scales do not have this method.
   *
   * An optional count argument requests more or fewer ticks.
   * The number of ticks returned, however, is not necessarily equal to the requested count.
   *
   * @see {@link https://d3js.org/d3-scale/linear#linear_ticks}
   * @see {@link https://observablehq.com/@d3/scale-ticks}
   *
   * @param count number of ticks
   */
  ticks?: (count: number | undefined) => ReadonlyArray<number>;

  /**
   * Given an arbitrary input, returns the corresponding point derived from the output range if the input is in the scale's domain.
   * If the input is not included in the domain, returns undefined.
   */
  map(input: unknown, options?: { position?: BandPosition }): number | undefined;
}

/**
 * Position within a band for banded scales.
 * In scales that are not banded, this parameter is ignored.
 *
 * @inline
 * @since 3.8
 * @public
 */
export type BandPosition = 'start' | 'middle' | 'end';

/**
 * @param d3Scale the scale to wrap
 * @param visibleRange the part of the range that is visible, when the scale is zoomed: its range is
 * then stretched past the plot area. `isInRange` tests against it. Defaults to the whole range.
 */
export function rechartsScaleFactory<Domain extends CategoricalDomainItem = CategoricalDomainItem>(
  d3Scale: CustomScaleDefinition<Domain>,
  visibleRange?: ReadonlyArray<number>,
): RechartsScale<Domain>;
export function rechartsScaleFactory<Domain extends CategoricalDomainItem = CategoricalDomainItem>(
  d3Scale: CustomScaleDefinition<Domain> | undefined,
  visibleRange?: ReadonlyArray<number>,
): RechartsScale<Domain> | undefined;
export function rechartsScaleFactory<Domain extends CategoricalDomainItem = CategoricalDomainItem>(
  d3Scale: CustomScaleDefinition<Domain> | undefined,
  visibleRange?: ReadonlyArray<number>,
): RechartsScale<Domain> | undefined {
  if (d3Scale == null) {
    return undefined;
  }
  const ticksFn = d3Scale.ticks;
  const bandwidthFn = d3Scale.bandwidth;
  const d3Range: ReadonlyArray<number> = d3Scale.range();
  const range: [number, number] = [Math.min(...d3Range), Math.max(...d3Range)];
  const isBackwards = d3Range[0] !== range[0];
  const inRange: [number, number] =
    visibleRange != null && visibleRange.length >= 2 ? [Math.min(...visibleRange), Math.max(...visibleRange)] : range;
  return {
    domain: () => d3Scale.domain(),
    range: () => range,
    rangeMin: () => range[isBackwards ? 1 : 0],
    rangeMax: () => range[isBackwards ? 0 : 1],
    isInRange(value: number): boolean {
      return value >= inRange[0] && value <= inRange[1];
    },
    bandwidth: bandwidthFn ? () => bandwidthFn.call(d3Scale) : undefined,
    ticks: ticksFn ? (count: number | undefined) => ticksFn.call(d3Scale, count) : undefined,
    map: (input: Domain, options?: { position?: BandPosition }) => {
      let baseValue = d3Scale(input);
      if (baseValue == null) {
        return undefined;
      }
      if (d3Scale.bandwidth && options?.position) {
        const bandWidth = d3Scale.bandwidth();
        switch (options.position) {
          case 'middle':
            baseValue += bandWidth / 2;
            break;
          case 'end':
            baseValue += bandWidth;
            break;
          default:
            // 'start' requires no adjustment
            break;
        }
      }
      return baseValue;
    },
  };
}
