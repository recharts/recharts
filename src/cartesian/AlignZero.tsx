import { ComponentType, memo, useLayoutEffect } from 'react';
import { useIsPanorama } from '../context/PanoramaContext';
import { addTickAligner, AxisId, removeTickAligner } from '../state/cartesianAxisSlice';
import { useAppDispatch } from '../state/hooks';
import { createZeroAligner } from '../state/selectors/zeroAlignmentSelectors';
import { propsAreEqual } from '../util/propsAreEqual';

/**
 * @since 3.12
 * @public
 */
export interface AlignZeroProps {
  /**
   * The IDs of the axes to align: `yAxisId` of each YAxis, or `xAxisId` of each XAxis in a chart with the vertical
   * layout. If undefined, then it aligns all of them. To align two groups of axes, use one AlignZero for each group,
   * and put each axis in only one of them.
   */
  axisIds?: ReadonlyArray<AxisId>;
}

function AlignZeroImpl({ axisIds }: AlignZeroProps) {
  const dispatch = useAppDispatch();
  const isPanorama = useIsPanorama();
  useLayoutEffect(() => {
    // A panorama shares its store with the main chart, and must not change it.
    if (isPanorama) {
      return undefined;
    }
    const aligner = createZeroAligner(axisIds);
    dispatch(addTickAligner(aligner));
    return () => {
      dispatch(removeTickAligner(aligner));
    };
  }, [dispatch, axisIds, isPanorama]);
  return null;
}

/**
 * Puts zero at the same height on all YAxis of a chart, also when only some of them have negative values.
 * In a chart with the vertical layout, it aligns the XAxis instead.
 *
 * To do that, it extends the domains so that each one includes zero, also a domain from the `domain` prop.
 * All aligned axes get the same number of ticks, the highest `tickCount` of them (at least 3), and the ticks line up too.
 * An axis with the `ticks` prop keeps its own ticks.
 * The axes must have the same `padding`. If zero is already at the same end of all axes, then nothing changes.
 *
 * It does not change a categorical axis, an axis with a custom scale or a scale that is not linear,
 * or an axis with `allowDataOverflow`, `niceTicks="none"`, or `tickCount={0}`.
 *
 * @since 3.12
 * @public
 */
export const AlignZero: ComponentType<AlignZeroProps> = memo(AlignZeroImpl, propsAreEqual);
AlignZero.displayName = 'AlignZero';
