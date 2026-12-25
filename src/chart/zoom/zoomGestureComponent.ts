import { useIsPanorama } from '../../context/PanoramaContext';
import { useAppSelector } from '../../state/hooks';
import { selectIsZoomSupported } from '../../state/selectors/zoomSelectors';
import { useRegisterZoomAnimation } from '../../animation/zoomAnimationRegistry';
import { zoomAwareAnimation } from '../../animation/zoomAwareAnimation';
import type { ZoomGestureRegion } from './zoomGestureSettings';

/*
 * What every zoom gesture component (`ZoomWheel`, `ZoomPointer`, `ZoomKeyboard`, `ZoomTouch`) does
 * besides installing its gesture. Each component imports only its own gesture, so a chart bundles
 * only the gestures it renders. `ZoomAndPan` renders all of them.
 */

/**
 * Registers the zoom-aware animation, and returns whether the gesture may be installed: not on the
 * Brush panorama, which never zooms, and not on charts that cannot zoom.
 */
export function useZoomGestureEnabled(): boolean {
  useRegisterZoomAnimation(zoomAwareAnimation);
  const isPanorama = useIsPanorama();
  const isZoomSupported = useAppSelector(selectIsZoomSupported);
  return !isPanorama && isZoomSupported === true;
}

const plotAndAxes: ReadonlyArray<ZoomGestureRegion> = ['plot', 'xAxis', 'yAxis'];
const plotOnly: ReadonlyArray<ZoomGestureRegion> = ['plot'];

/** Where a gesture may start: on the plot, and on the axis bands when axis interactions are on. */
export function gestureRegions(axisInteractions: boolean): ReadonlyArray<ZoomGestureRegion> {
  return axisInteractions ? plotAndAxes : plotOnly;
}
