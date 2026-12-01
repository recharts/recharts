import { useCallback, useRef } from 'react';
import { round } from '../util/round';
import { LineLengths, unzoomedLineLengths } from './zoomedLineLength';

/**
 * Tracks the animated visible length of a Line's SVG path across data changes.
 *
 * Invariants:
 * 1. The visible length only grows (monotonically non-decreasing with animationElapsedTime).
 * 2. The visible length changes continuously — no jumps when data changes mid-animation.
 *    This is achieved by tracking the maximum animated length and using it
 *    as the starting point for the next animation.
 * 2a. Zooming does not move the drawn part along the data: lengths are counted on the un-zoomed path,
 *    and converted to the rendered path only for the result.
 * 3. Once the line reaches 100% visibility, it never becomes partially visible again.
 *    In that case the hook returns `null`, meaning no animation stroke-dasharray is needed.
 *
 * @param points The current set of points for the line. When this reference changes,
 *   the hook detects a data change and starts a new animation from the current visible length.
 * @returns A stable callback `(animationElapsedTime, totalLength) => number | null` where:
 *   - `animationElapsedTime` is the animation progress (0 to 1)
 *   - `totalLength` is the current total length of the SVG path in pixels, or the {@link LineLengths}
 *     of a zoomed path
 *   - returns the visible length in pixels, or `null` if the line is fully visible
 */
export function useAnimatedLineLength(
  points: unknown,
): (animationElapsedTime: number, totalLength: number | LineLengths) => number | null {
  const startingLengthRef = useRef(0);
  const maxAnimatedLengthRef = useRef(0);
  const reachedFullRef = useRef(false);
  const prevPointsRef = useRef(points);

  if (prevPointsRef.current !== points) {
    startingLengthRef.current = maxAnimatedLengthRef.current;
    prevPointsRef.current = points;
  }

  // The callback is stable (never changes identity) because it only reads from refs.
  // This avoids triggering unnecessary re-renders in consumers.
  return useCallback((animationElapsedTime: number, totalLength: number | LineLengths): number | null => {
    if (reachedFullRef.current) {
      return null;
    }

    const lengths = typeof totalLength === 'number' ? unzoomedLineLengths(totalLength) : totalLength;
    const visibleLength = Math.min(
      round(startingLengthRef.current + animationElapsedTime * lengths.unzoomed),
      lengths.unzoomed,
    );

    if (animationElapsedTime > 0 && lengths.unzoomed > 0) {
      maxAnimatedLengthRef.current = Math.max(maxAnimatedLengthRef.current, visibleLength);
      // visibleLength is rounded to 4 decimals and getTotalLength() is not: the final frame is always full.
      if (animationElapsedTime >= 1 || visibleLength >= lengths.unzoomed) {
        reachedFullRef.current = true;
        return null;
      }
    }

    return lengths.toZoomed(visibleLength);
  }, []);
}
