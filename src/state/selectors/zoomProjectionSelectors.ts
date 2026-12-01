import { createSelector } from 'reselect';
import { RechartsRootState } from '../store';
import { AxisId } from '../cartesianAxisSlice';
import { selectAxisRangeWithReverse, selectZoomedAxisRangeWithReverse } from './axisSelectors';
import {
  axisProjectionBetween,
  AxisProjection,
  IDENTITY_PROJECTION,
  isIdentityProjection,
  ZoomProjection,
} from '../../util/zoom/projection';

const selectXAxisProjection = (
  state: RechartsRootState,
  xAxisId: AxisId,
  _yAxisId: AxisId,
  isPanorama: boolean,
): AxisProjection =>
  axisProjectionBetween(
    selectAxisRangeWithReverse(state, 'xAxis', xAxisId, isPanorama),
    selectZoomedAxisRangeWithReverse(state, 'xAxis', xAxisId, isPanorama),
  );

const selectYAxisProjection = (
  state: RechartsRootState,
  _xAxisId: AxisId,
  yAxisId: AxisId,
  isPanorama: boolean,
): AxisProjection =>
  axisProjectionBetween(
    selectAxisRangeWithReverse(state, 'yAxis', yAxisId, isPanorama),
    selectZoomedAxisRangeWithReverse(state, 'yAxis', yAxisId, isPanorama),
  );

/**
 * How the current zoom moves the pixel positions of a cartesian series drawn on the given axes, as a
 * {@link ZoomProjection} from un-zoomed to zoomed positions. The reference stays the same until the
 * zoom, or the size of the plot, changes.
 *
 * Animated series use it to animate in un-zoomed positions and project every frame, so a zoom
 * change neither starts an animation nor disturbs one that is running.
 */
export const selectZoomProjection: (
  state: RechartsRootState,
  xAxisId: AxisId,
  yAxisId: AxisId,
  isPanorama: boolean,
) => ZoomProjection = createSelector(
  [selectXAxisProjection, selectYAxisProjection],
  (x, y): ZoomProjection => {
    const projection = { x, y };
    return isIdentityProjection(projection) ? IDENTITY_PROJECTION : projection;
  },
  {
    memoizeOptions: {
      // A new { scale, offset } object per call is fine as long as its numbers are unchanged.
      resultEqualityCheck: (a: ZoomProjection, b: ZoomProjection) =>
        a.x.scale === b.x.scale && a.x.offset === b.x.offset && a.y.scale === b.y.scale && a.y.offset === b.y.offset,
    },
  },
);
