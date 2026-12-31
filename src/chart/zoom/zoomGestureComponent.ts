import { useLayoutEffect } from 'react';
import { useIsPanorama } from '../../context/PanoramaContext';
import { useAppDispatch, useAppSelector } from '../../state/hooks';
import { removeZoomControl, setZoomControl, ZoomControl } from '../../state/zoomSlice';
import { selectIsZoomSupported } from '../../state/selectors/zoomSelectors';
import { useRegisterZoomAnimation } from '../../animation/zoomAnimationRegistry';
import { zoomAwareAnimation } from '../../animation/zoomAwareAnimation';
import { useId } from '../../util/useId';
import type { ChartRegion } from './zoomGestureSettings';

/*
 * What every zoom gesture component (`ZoomWheel`, `ZoomPointer`, `ZoomKeyboard`, `ZoomTouch`) does
 * besides installing its gesture. Each component imports only its own gesture, so a chart bundles
 * only the gestures it renders. `ZoomAndPan` renders all of them, and must not do anything else: a
 * chart with the components that it renders has to work the same.
 */

/**
 * Registers the control while the gesture is mounted. This keeps the value axis at the domain of all the
 * data while the chart is zoomed, and tells a `Brush` how far to zoom and which axes to follow.
 */
function useRegisterZoomControl({ maxZoom, xAxisId, yAxisId }: ZoomControl, enabled: boolean): void {
  const id = useId();
  const dispatch = useAppDispatch();
  /*
   * Two effects, so that a change of the settings updates the control without removing it first.
   * Removing it would move this control after the ones that mounted later, and the Brush would follow its axes.
   */
  useLayoutEffect(() => {
    if (!enabled) {
      return undefined;
    }
    return () => {
      dispatch(removeZoomControl(id));
    };
  }, [dispatch, id, enabled]);
  useLayoutEffect(() => {
    if (enabled) {
      dispatch(setZoomControl({ id, control: { maxZoom, xAxisId, yAxisId } }));
    }
  }, [dispatch, id, maxZoom, xAxisId, yAxisId, enabled]);
}

/**
 * Registers the zoom-aware animation and the settings that a `Brush` follows, and returns whether the
 * gesture may be installed: not on the Brush panorama, which never zooms, and not on charts that cannot zoom.
 */
export function useZoomGestureComponent(control: ZoomControl): boolean {
  useRegisterZoomAnimation(zoomAwareAnimation);
  const isPanorama = useIsPanorama();
  const isZoomSupported = useAppSelector(selectIsZoomSupported);
  const enabled = !isPanorama && isZoomSupported === true;
  useRegisterZoomControl(control, enabled);
  return enabled;
}

/** Where a gesture may start by default: on the plot and on the axis bands around it. */
export const defaultZoomRegions: ReadonlyArray<ChartRegion> = ['plot', 'xAxis', 'yAxis'];
