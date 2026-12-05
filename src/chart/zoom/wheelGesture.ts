import { ZoomAxis, ZoomDimension } from '../../state/zoomSlice';
import { axisIncludes, isInteractiveZoomTarget, PointerRegion, ZoomGestureInstaller } from './ZoomGestureApi';

export type WheelRegion = Exclude<PointerRegion, 'outside'>;

/**
 * What a wheel without Ctrl, Cmd or Shift does over the plot and the axis bands: nothing, so that the
 * page scrolls (`page`), zoom (`zoom`), or pan (`pan`).
 */
export type PlainWheel = 'page' | 'zoom' | 'pan';

export type WheelGestureConfig = {
  /** Which dimensions the wheel may change. */
  axis: ZoomAxis;
  /** Where the wheel is handled. Elsewhere the page scrolls as usual. */
  regions: ReadonlyArray<WheelRegion>;
  /** See {@link PlainWheel}. A scrollbar region ignores it. */
  plainWheel: PlainWheel;
  /** Zoom factor per wheel notch; `1.15` zooms in by 15%. Must be greater than 1. */
  zoomFactor: number;
  /** Fraction of the visible window panned per pixel of wheel delta. */
  panStep: number;
};

/** Wheel delta, in pixels, that browsers on Windows report for one mouse wheel notch. */
const PIXELS_PER_NOTCH = 100;
/** A notch is three lines where a browser reports the delta in lines. */
const PIXELS_PER_LINE = PIXELS_PER_NOTCH / 3;
/** Browsers report a pinch as a delta of about 100 per unit of the natural logarithm of its scale. */
const PIXELS_PER_PINCH_E_FOLD = 100;
/**
 * Wheel events closer together than this (ms) belong to one continuous scroll, e.g. a trackpad swipe
 * with its momentum, or a spinning mouse wheel.
 */
const SCROLL_IDLE_TIMEOUT = 200;

type WheelAction = { zoom: ReadonlyArray<ZoomDimension> } | { pan: ReadonlyArray<ZoomDimension> };

/**
 * What the wheel does in each region, or null when the event belongs to the page.
 *
 * Over the plot and the axis bands, Ctrl/Cmd (`zoomKey`) zooms, Shift pans, and a plain wheel does
 * what `plainWheel` says. An axis band acts on its own axis only. Over the plot, Ctrl/Cmd + Shift
 * pans vertically. A scrollbar pans on a plain wheel, and zooms with Shift or Ctrl/Cmd.
 */
function wheelAction(
  region: WheelRegion,
  shift: boolean,
  zoomKey: boolean,
  plainWheel: PlainWheel,
): WheelAction | null {
  if (region === 'xScrollbar' || region === 'yScrollbar') {
    const dimension = region === 'xScrollbar' ? 'x' : 'y';
    return shift || zoomKey ? { zoom: [dimension] } : { pan: [dimension] };
  }
  const dimensions: ReadonlyArray<ZoomDimension> = region === 'plot' ? ['x', 'y'] : [region === 'xAxis' ? 'x' : 'y'];
  if (shift) {
    if (region === 'plot') {
      return { pan: [zoomKey ? 'y' : 'x'] };
    }
    return { pan: dimensions };
  }
  if (zoomKey || plainWheel === 'zoom') {
    return { zoom: dimensions };
  }
  return plainWheel === 'pan' ? { pan: dimensions } : null;
}

/** The deltas of an event in pixels, and the dimension of the larger one. */
function wheelPixels(event: WheelEvent): { x: number; y: number; dominant: ZoomDimension } {
  // Firefox reports lines only to code that reads `deltaMode` before the deltas, so read it first.
  const { deltaMode } = event;
  let unit = 1;
  if (deltaMode === WheelEvent.DOM_DELTA_LINE) {
    unit = PIXELS_PER_LINE;
  } else if (deltaMode === WheelEvent.DOM_DELTA_PAGE) {
    // Sent when the system scrolls a page at a time; one notch is then one page.
    unit = PIXELS_PER_NOTCH;
  }
  const x = event.deltaX * unit;
  const y = event.deltaY * unit;
  return { x, y, dominant: Math.abs(y) >= Math.abs(x) ? 'y' : 'x' };
}

/**
 * The zoom factor of one event, in proportion to its delta so that the many small events of a
 * trackpad add up to what a few large ones do. No single event zooms by more than `notchFactor`.
 *
 * A pinch has its own proportion: its deltas are small and encode the finger scale, so following
 * them keeps the zoom under the fingers. A delta of a whole notch, or one in lines or pages, is
 * Ctrl + mouse wheel instead.
 */
function wheelZoomFactor(pixels: number, pinch: boolean, notchFactor: number): number {
  const isPinch = pinch && Math.abs(pixels) < PIXELS_PER_NOTCH;
  const exponent = isPinch ? -pixels / (PIXELS_PER_PINCH_E_FOLD * Math.log(notchFactor)) : -pixels / PIXELS_PER_NOTCH;
  return notchFactor ** Math.min(Math.max(exponent, -1), 1);
}

/**
 * Wheel / trackpad zoom and pan. By default only Ctrl/Cmd + wheel, a trackpad pinch and Shift + wheel
 * are handled; a plain wheel scrolls the page (see {@link PlainWheel}).
 *
 * An event with Ctrl or Cmd is always cancelled over a handled region, so that the page neither
 * scrolls nor zooms. Without those keys, `preventDefault` is called only where the viewport changes:
 * at a limit the page scrolls, except for the rest of a continuous scroll that was changing the
 * viewport (so the page does not lurch the moment the limit is reached).
 *
 * A pinch arrives as `wheel` events with `ctrlKey` set, indistinguishable from Ctrl + wheel. A
 * two-finger drag on a trackpad is indistinguishable from a plain wheel.
 */
export const installWheelGesture: ZoomGestureInstaller<WheelGestureConfig> = (api, getConfig) => {
  let lastCaptured = -Infinity;

  const onWheel = (event: WheelEvent) => {
    // The browser is already scrolling the page with this gesture and ignores preventDefault.
    if (!event.cancelable) {
      return;
    }
    const { axis, regions, plainWheel, zoomFactor, panStep } = getConfig();
    const region = api.pointerRegion(event.clientX, event.clientY, event.target);
    if (region === 'outside' || !regions.includes(region)) {
      return;
    }
    // Scrollbars are interactive targets too, but a configured scrollbar region belongs to the wheel.
    const isScrollbar = region === 'xScrollbar' || region === 'yScrollbar';
    if (!isScrollbar && isInteractiveZoomTarget(event.target)) {
      return;
    }
    const zoomKey = event.ctrlKey || event.metaKey;
    const action = wheelAction(region, event.shiftKey, zoomKey, plainWheel);
    const fractions = api.plotFractions(event.clientX, event.clientY);
    if (action == null || fractions == null) {
      return;
    }
    const dimensions = ('zoom' in action ? action.zoom : action.pan).filter(d => axisIncludes(axis, d));
    if (dimensions.length === 0) {
      // With Ctrl or Cmd the reader addresses the chart; the browser would zoom or scroll the page instead.
      if (zoomKey) {
        event.preventDefault();
      }
      return;
    }
    const pixels = wheelPixels(event);
    // Trackpads can report a horizontal-only swipe (deltaY === 0), and some platforms turn Shift + wheel
    // into deltaX, so the dominant delta decides the zoom direction and a one-dimensional pan.
    const delta = pixels[pixels.dominant];
    if (delta === 0) {
      return;
    }

    let changed = false;
    if ('zoom' in action) {
      const pinch = event.ctrlKey && !event.shiftKey && event.deltaMode === WheelEvent.DOM_DELTA_PIXEL;
      const factor = wheelZoomFactor(delta, pinch, zoomFactor);
      // map, not some: every dimension must be zoomed
      changed = dimensions.map(d => api.zoomBy(d, factor, fractions[d])).includes(true);
    } else if (action.pan.length === 1) {
      changed = dimensions.map(d => api.panBy(d, delta * panStep)).includes(true);
    } else if (dimensions.includes(pixels.dominant)) {
      // A two-dimensional pan follows both deltas, but only where the larger one can move: the small
      // sideways drift of a vertical swipe must not keep the page from scrolling.
      changed = api.panBy(pixels.dominant, delta * panStep);
      if (changed) {
        dimensions.filter(d => d !== pixels.dominant).forEach(d => api.panBy(d, pixels[d] * panStep));
      }
    }

    const continuesCapturedScroll = event.timeStamp - lastCaptured < SCROLL_IDLE_TIMEOUT;
    if (!changed && !zoomKey && !continuesCapturedScroll) {
      return;
    }
    lastCaptured = event.timeStamp;
    event.preventDefault();
    if (changed) {
      api.refreshPointer(event.clientX, event.clientY);
    }
  };

  api.element.addEventListener('wheel', onWheel, { passive: false });
  return () => api.element.removeEventListener('wheel', onWheel);
};
