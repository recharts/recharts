import { isNumber, mathSign } from './DataUtils';
import { RechartsScale } from './scale/RechartsScale';

/**
 * Returns the distance from the lowest to the highest value of the axis domain,
 * in the units of the axis range, which are pixels or degrees.
 * It is negative if values grow towards the start of the range, as they do on a default YAxis,
 * on a reversed XAxis, or on a clockwise PolarAngleAxis.
 * @param scale scale of the numeric axis
 * @returns signed length of the domain, or 0 if it is unknown
 */
export const getSignedDomainLength = (scale: RechartsScale): number => {
  const domain = scale.domain();
  const first = domain[0];
  const last = domain[domain.length - 1];
  const length = (scale.map(last) ?? 0) - (scale.map(first) ?? 0);
  // The domain of a time scale consists of Date objects
  const isDescending = (isNumber(first) || first instanceof Date) && Number(first) > Number(last);
  return isDescending ? -length : length;
};

/**
 * Computes how much a bar has to grow to reach its `minPointSize`.
 * A bar grows in its own direction. A bar with size 0 doesn't have one, so it grows in the direction of positive values.
 * @param size signed size of the bar
 * @param minPointSize the minimum size
 * @param positiveDirection any number with the same sign as the size of a bar with a positive value
 * @returns number to add to `size`
 */
export const getMinPointSizeDelta = (size: number, minPointSize: number, positiveDirection: number): number => {
  if (!(Math.abs(size) < Math.abs(minPointSize))) {
    return 0;
  }
  const direction = mathSign(size) || (positiveDirection < 0 ? -1 : 1);
  return direction * (Math.abs(minPointSize) - Math.abs(size));
};
