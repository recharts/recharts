import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import { axisIncludes, isInteractiveZoomTarget, PointerRegion, ZoomGestureInstaller } from './ZoomGestureApi';

export type WheelRegion = Exclude<PointerRegion, 'outside'>;

export type WheelGestureConfig = {
  /** Which dimensions the wheel may change. */
  axis: ZoomAxis;
  /** Where the wheel is handled. Elsewhere the page scrolls as usual. */
  regions: ReadonlyArray<WheelRegion>;
  /** Zoom factor per wheel notch; `1.15` zooms in by 15%. Must be greater than 1. */
  zoomFactor: number;
  /** Fraction of the visible window panned per unit of wheel delta. */
  panStep: number;
};

type WheelAction = { zoom: ReadonlyArray<ZoomDimension> } | { pan: ZoomDimension };

/**
 * What the wheel does in each region. Over the plot it zooms, and Shift pans (Ctrl/Cmd + Shift pans
 * vertically). Over an axis band it zooms that axis, and Shift pans it. A scrollbar swaps the two:
 * the wheel pans, and Shift zooms.
 */
function wheelAction(region: WheelRegion, shift: boolean, ctrl: boolean): WheelAction {
  switch (region) {
    case 'plot':
      if (shift) {
        return { pan: ctrl ? 'y' : 'x' };
      }
      return { zoom: ['x', 'y'] };
    case 'xAxis':
      return shift ? { pan: 'x' } : { zoom: ['x'] };
    case 'yAxis':
      return shift ? { pan: 'y' } : { zoom: ['y'] };
    case 'xScrollbar':
      return shift ? { zoom: ['x'] } : { pan: 'x' };
    case 'yScrollbar':
    default:
      return shift ? { zoom: ['y'] } : { pan: 'y' };
  }
}

/**
 * Wheel / trackpad zoom and pan. Calls `preventDefault` where it acts, so the page does not scroll
 * while the pointer is over a region the gesture handles.
 */
export const installWheelGesture: ZoomGestureInstaller<WheelGestureConfig> = (api, getConfig) => {
  const onWheel = (event: WheelEvent) => {
    const { axis, regions, zoomFactor, panStep } = getConfig();
    const region = api.pointerRegion(event.clientX, event.clientY, event.target);
    if (region === 'outside' || !regions.includes(region)) {
      return;
    }
    // Scrollbars are interactive targets too, but a configured scrollbar region belongs to the wheel.
    const isScrollbar = region === 'xScrollbar' || region === 'yScrollbar';
    if (!isScrollbar && isInteractiveZoomTarget(event.target)) {
      return;
    }
    const fractions = api.plotFractions(event.clientX, event.clientY);
    if (fractions == null) {
      return;
    }
    const action = wheelAction(region, event.shiftKey, event.ctrlKey || event.metaKey);
    const dimensions = 'zoom' in action ? action.zoom : [action.pan];
    if (!dimensions.some(dimension => axisIncludes(axis, dimension))) {
      return;
    }
    event.preventDefault();

    // Trackpads can report a horizontal-only swipe (deltaY === 0), so the dominant delta decides both
    // the zoom direction and the pan amount.
    const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
    if ('zoom' in action) {
      const factor = delta < 0 ? zoomFactor : 1 / zoomFactor;
      action.zoom.filter(dimension => axisIncludes(axis, dimension)).forEach(d => api.zoomBy(d, factor, fractions[d]));
    } else {
      api.panBy(action.pan, delta * panStep);
    }
    api.refreshPointer(event.clientX, event.clientY);
  };

  api.element.addEventListener('wheel', onWheel, { passive: false });
  return () => api.element.removeEventListener('wheel', onWheel);
};
