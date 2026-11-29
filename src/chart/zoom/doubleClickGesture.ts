import { ZoomAxis } from '../../state/zoomSlice';
import { isInteractiveZoomTarget, ZoomGestureInstaller } from './ZoomGestureApi';

export type DoubleClickGestureConfig = {
  /** Which dimensions a double-click resets. */
  axis: ZoomAxis;
};

/**
 * Double-click the plot or an axis band to reset to the most zoomed-out view. Interactive targets,
 * including the scrollbars (where a double-click just pages quickly), keep their own behavior.
 */
export const installDoubleClickGesture: ZoomGestureInstaller<DoubleClickGestureConfig> = (api, getConfig) => {
  const onDoubleClick = (event: MouseEvent) => {
    if (isInteractiveZoomTarget(event.target)) {
      return;
    }
    const region = api.pointerRegion(event.clientX, event.clientY, event.target);
    if (region !== 'plot' && region !== 'xAxis' && region !== 'yAxis') {
      return;
    }
    api.reset(getConfig().axis);
    api.refreshPointer(event.clientX, event.clientY);
  };

  api.element.addEventListener('dblclick', onDoubleClick);
  return () => api.element.removeEventListener('dblclick', onDoubleClick);
};
