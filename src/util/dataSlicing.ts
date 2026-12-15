import type { BrushStartEndIndex } from '../context/brushUpdateContext';
import { AxisViewport, FULL_VIEWPORT } from './zoom/viewport';
import type { LayoutType } from './types';
import type { ZoomDimension } from '../state/zoomSlice';

/*
 * A Brush without `ZoomAndPan` zooms by slicing the chart data, and selects whole data points. Its
 * selection is stored as the zoom viewport, so that there is one zoom state. Data point `i` of `n`
 * covers `[i / n, (i + 1) / n]` of the viewport, whatever the axis type, because slicing selects by
 * index and the Brush spaces the data evenly.
 */

/** Absorbs rounding errors, so that a viewport edge on a data point boundary counts as exactly there. */
const TOLERANCE = 1e-9;

function clampIndex(index: number, dataLength: number): number {
  return Math.min(Math.max(index, 0), Math.max(dataLength - 1, 0));
}

/**
 * The indexes of the first and the last data point that a viewport selects.
 *
 * @param viewport the viewport of the dimension that the Brush slices
 * @param dataLength the number of data points
 * @returns the indexes, inclusive on both ends; `0` and `0` without data
 */
export function dataIndexesOfViewport(viewport: AxisViewport, dataLength: number): BrushStartEndIndex {
  if (dataLength <= 0) {
    return { startIndex: 0, endIndex: 0 };
  }
  const startIndex = clampIndex(Math.floor(viewport.start * dataLength + TOLERANCE), dataLength);
  const endIndex = clampIndex(Math.ceil(viewport.end * dataLength - TOLERANCE) - 1, dataLength);
  return { startIndex, endIndex: Math.max(startIndex, endIndex) };
}

/**
 * The viewport that selects the data points from `startIndex` to `endIndex`, inclusive.
 * Selecting all the data gives the full viewport.
 */
export function viewportOfDataIndexes({ startIndex, endIndex }: BrushStartEndIndex, dataLength: number): AxisViewport {
  if (dataLength <= 0) {
    return FULL_VIEWPORT;
  }
  const start = clampIndex(Math.round(startIndex), dataLength);
  const end = Math.max(start, clampIndex(Math.round(endIndex), dataLength));
  if (start === 0 && end === dataLength - 1) {
    return FULL_VIEWPORT;
  }
  return { start: start / dataLength, end: (end + 1) / dataLength };
}

/**
 * The dimension that a Brush slices: the categorical axis, `y` in a vertical chart and `x` otherwise.
 */
export function slicedDimensionOfLayout(layout: LayoutType | undefined): ZoomDimension {
  return layout === 'vertical' ? 'y' : 'x';
}
