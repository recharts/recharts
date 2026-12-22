import type { AxisId } from '../state/cartesianAxisSlice';
import type { DotPoint } from '../component/Dots';
import type { ActiveDotType, DotType } from '../util/types';
import { useIsOffScreen } from '../animation/zoomAnimationRegistry';
import { getMaxDotSize } from '../util/getMaxDotSize';

/**
 * Finds the dots of a Line or an Area that zoom moved out of sight, see {@link useIsOffScreen}.
 *
 * @returns `undefined` when all the dots are drawn
 */
export function useIsDotOffScreen(
  points: ReadonlyArray<DotPoint>,
  props: {
    dot: DotType;
    activeDot: ActiveDotType;
    r?: unknown;
    strokeWidth?: unknown;
    xAxisId: AxisId;
    yAxisId: AxisId;
  },
): ((point: DotPoint) => boolean) | undefined {
  const { dot, activeDot, r, strokeWidth, xAxisId, yAxisId } = props;
  const isOffScreen = useIsOffScreen(xAxisId, yAxisId);
  if (isOffScreen == null || !dot) {
    return undefined;
  }
  /*
   * A dot reaches half of its size from its center, and with `clipDot: false` the clip path reaches
   * past the plot area by half of the largest dot. So the full size of the largest dot covers both.
   */
  const reach = getMaxDotSize({ dot, activeDot, seriesR: r, seriesStrokeWidth: strokeWidth, points });
  return ({ x, y, payload }) => isOffScreen({ x, y, reach, styles: [props, payload] }, dot);
}
