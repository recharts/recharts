import { ZoomState } from '../../state/zoomSlice';
import { AxisViewport, getViewportWidth } from './viewport';
import { clampRatio, clampViewport, panViewport } from './viewportMath';

export type ViewportWindowArea = {
  x: number;
  y: number;
  width: number;
  height: number;
};

/**
 * Per-axis orientation flags, one per screen dimension - see {@link isRangeFlipped} for what "flipped"
 * means. Used throughout this module to keep screen direction and domain direction in sync:
 * - {@link axisViewportToPixelWindow} / {@link pixelWindowToAxisViewport} swap which edge (`start`
 *   vs `end`) maps to the low-pixel edge.
 * - Pan deltas get their sign flipped so dragging still moves the view the same screen way.
 * - A zoom focus point's pixel ratio gets mirrored (`1 - ratio`) into a domain ratio.
 */
export type ViewportWindowFlipped = {
  x: boolean;
  y: boolean;
};

export type ViewportWindowHandle =
  'body' | 'left' | 'right' | 'top' | 'bottom' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export type ViewportWindowHit = ViewportWindowHandle | 'outside';

const MIN_PIXEL_SIZE = 1;

function clampPixel(value: number, start: number, length: number): number {
  return Math.min(Math.max(value, start), start + length);
}

export function axisViewportToPixelWindow(
  viewport: AxisViewport,
  start: number,
  length: number,
  flipped: boolean,
): { start: number; end: number } {
  if (length <= 0) {
    return { start, end: start };
  }
  const pixelStartRatio = flipped ? 1 - viewport.end : viewport.start;
  const pixelEndRatio = flipped ? 1 - viewport.start : viewport.end;
  return {
    start: start + pixelStartRatio * length,
    end: start + pixelEndRatio * length,
  };
}

export function pixelWindowToAxisViewport(
  pixelStart: number,
  pixelEnd: number,
  start: number,
  length: number,
  flipped: boolean,
): AxisViewport {
  if (length <= 0) {
    return { start: 0, end: 1 };
  }
  const low = (Math.min(pixelStart, pixelEnd) - start) / length;
  const high = (Math.max(pixelStart, pixelEnd) - start) / length;
  if (flipped) {
    return clampViewport({ start: 1 - high, end: 1 - low });
  }
  return clampViewport({ start: low, end: high });
}

export function zoomStateToRect(
  zoom: ZoomState,
  area: ViewportWindowArea,
  flipped: ViewportWindowFlipped,
): ViewportWindowArea {
  const xWindow = axisViewportToPixelWindow(zoom.x, area.x, area.width, flipped.x);
  const yWindow = axisViewportToPixelWindow(zoom.y, area.y, area.height, flipped.y);
  return {
    x: xWindow.start,
    y: yWindow.start,
    width: Math.max(xWindow.end - xWindow.start, MIN_PIXEL_SIZE),
    height: Math.max(yWindow.end - yWindow.start, MIN_PIXEL_SIZE),
  };
}

export function rectToZoomState(
  rect: ViewportWindowArea,
  area: ViewportWindowArea,
  flipped: ViewportWindowFlipped,
): ZoomState {
  return {
    x: pixelWindowToAxisViewport(rect.x, rect.x + rect.width, area.x, area.width, flipped.x),
    y: pixelWindowToAxisViewport(rect.y, rect.y + rect.height, area.y, area.height, flipped.y),
  };
}

export function panZoomStateByPixels(
  zoom: ZoomState,
  area: ViewportWindowArea,
  flipped: ViewportWindowFlipped,
  deltaX: number,
  deltaY: number,
): ZoomState {
  const xDelta = area.width === 0 ? 0 : (flipped.x ? -deltaX : deltaX) / area.width;
  const yDelta = area.height === 0 ? 0 : (flipped.y ? -deltaY : deltaY) / area.height;
  return {
    x: panViewport(zoom.x, xDelta),
    y: panViewport(zoom.y, yDelta),
  };
}

export function centerViewportAroundRatio(viewport: AxisViewport, centerRatio: number): AxisViewport {
  const width = getViewportWidth(viewport);
  const targetStart = clampRatio(centerRatio) - width / 2;
  return panViewport(viewport, targetStart - viewport.start);
}

export function centerZoomStateAtPoint(
  zoom: ZoomState,
  area: ViewportWindowArea,
  flipped: ViewportWindowFlipped,
  x: number,
  y: number,
): ZoomState {
  const xRatio = area.width === 0 ? 0.5 : clampRatio((x - area.x) / area.width);
  const yRatio = area.height === 0 ? 0.5 : clampRatio((y - area.y) / area.height);
  return {
    x: centerViewportAroundRatio(zoom.x, flipped.x ? 1 - xRatio : xRatio),
    y: centerViewportAroundRatio(zoom.y, flipped.y ? 1 - yRatio : yRatio),
  };
}

export function resizeZoomStateRect(
  zoom: ZoomState,
  area: ViewportWindowArea,
  flipped: ViewportWindowFlipped,
  handle: ViewportWindowHandle,
  pointerX: number,
  pointerY: number,
  maxZoom?: number,
): ZoomState {
  const rect = zoomStateToRect(zoom, area, flipped);
  let left = rect.x;
  let right = rect.x + rect.width;
  let top = rect.y;
  let bottom = rect.y + rect.height;

  const clampedX = clampPixel(pointerX, area.x, area.width);
  const clampedY = clampPixel(pointerY, area.y, area.height);

  // maxZoom in pixel terms: a window narrower than minSize would exceed it. Only the dragged edge is
  // clamped, so the anchor holds.
  const minSizeX = maxZoom ? Math.max((1 / maxZoom) * area.width, MIN_PIXEL_SIZE) : MIN_PIXEL_SIZE;
  const maxSizeX = area.width;
  const minSizeY = maxZoom ? Math.max((1 / maxZoom) * area.height, MIN_PIXEL_SIZE) : MIN_PIXEL_SIZE;
  const maxSizeY = area.height;

  if (handle.includes('left')) {
    left = Math.min(Math.max(clampedX, right - maxSizeX), right - minSizeX);
  } else if (handle.includes('right')) {
    right = Math.max(Math.min(clampedX, left + maxSizeX), left + minSizeX);
  }

  if (handle.includes('top')) {
    top = Math.min(Math.max(clampedY, bottom - maxSizeY), bottom - minSizeY);
  } else if (handle.includes('bottom')) {
    bottom = Math.max(Math.min(clampedY, top + maxSizeY), top + minSizeY);
  }

  return rectToZoomState({ x: left, y: top, width: right - left, height: bottom - top }, area, flipped);
}

type AxisEdge = 'start' | 'end' | 'center';

const TOP_HITS: Record<AxisEdge, ViewportWindowHit> = { start: 'top-left', end: 'top-right', center: 'top' };
const BOTTOM_HITS: Record<AxisEdge, ViewportWindowHit> = {
  start: 'bottom-left',
  end: 'bottom-right',
  center: 'bottom',
};
const CENTER_HITS: Record<AxisEdge, ViewportWindowHit> = { start: 'left', end: 'right', center: 'body' };

function hitAxisEdge(value: number, start: number, end: number, handleSize: number): AxisEdge {
  const distanceStart = Math.abs(value - start);
  const distanceEnd = Math.abs(value - end);
  if (distanceStart <= handleSize && distanceStart <= distanceEnd) {
    return 'start';
  }
  if (distanceEnd <= handleSize && distanceEnd < distanceStart) {
    return 'end';
  }
  return 'center';
}

export function hitTestViewportWindow(
  rect: ViewportWindowArea,
  x: number,
  y: number,
  handleSize = 8,
): ViewportWindowHit {
  const right = rect.x + rect.width;
  const bottom = rect.y + rect.height;
  if (!(x >= rect.x && x <= right) || !(y >= rect.y && y <= bottom)) {
    return 'outside';
  }

  const xEdge = hitAxisEdge(x, rect.x, right, handleSize);
  const yEdge = hitAxisEdge(y, rect.y, bottom, handleSize);

  if (yEdge === 'start') {
    return TOP_HITS[xEdge];
  }
  if (yEdge === 'end') {
    return BOTTOM_HITS[xEdge];
  }
  return CENTER_HITS[xEdge];
}
