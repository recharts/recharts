import { CartesianPosition } from './getCartesianPosition';
import { isNumber } from '../util/DataUtils';
import { Size } from '../util/types';

export const DEFAULT_BRUSH_THICKNESS = 40;

export type BrushAxis = 'x' | 'y';

export type GetBrushDefaultSizeInput = {
  axis: BrushAxis;
  position: CartesianPosition | undefined;
  offset: number;
  plotSize: Size;
  chartSize: Size;
  width: number | undefined;
  height: number | undefined;
};

function getDefaultLength(
  axis: BrushAxis,
  position: CartesianPosition | undefined,
  offset: number,
  plotSize: Size,
  chartSize: Size,
): number {
  const isX = axis === 'x';

  if (position == null || position === 'center') {
    return isX ? plotSize.width : plotSize.height;
  }

  if (typeof position === 'object') {
    return (isX ? plotSize.width : plotSize.height) / 2;
  }

  switch (position) {
    case 'top':
    case 'bottom':
      return isX ? plotSize.width : chartSize.height / 4;
    case 'left':
    case 'right':
      return isX ? chartSize.width / 4 : plotSize.height;
    case 'insideTop':
    case 'insideBottom':
      return isX ? Math.max(0, plotSize.width - 2 * offset) : plotSize.height / 2;
    case 'insideLeft':
    case 'insideRight':
      return isX ? plotSize.width / 2 : Math.max(0, plotSize.height - 2 * offset);
    case 'insideTopLeft':
    case 'insideTopRight':
    case 'insideBottomLeft':
    case 'insideBottomRight':
      return (isX ? plotSize.width : plotSize.height) / 2;
    default: {
      const exhaustiveCheck: never = position;
      return exhaustiveCheck;
    }
  }
}

/**
 * Computes the default width and height for a Brush based on its axis, position, offset,
 * plot size, and chart size (without margins). Explicit `width` and `height` always win
 * and keep their literal horizontal/vertical meaning for both axes.
 */
export function getBrushDefaultSize({
  axis,
  position,
  offset,
  plotSize,
  chartSize,
  width,
  height,
}: GetBrushDefaultSizeInput): Size {
  const defaultLength = Math.max(0, getDefaultLength(axis, position, offset, plotSize, chartSize));
  const defaultWidth = axis === 'x' ? defaultLength : DEFAULT_BRUSH_THICKNESS;
  const defaultHeight = axis === 'x' ? DEFAULT_BRUSH_THICKNESS : defaultLength;

  return {
    width: isNumber(width) ? width : defaultWidth,
    height: isNumber(height) ? height : defaultHeight,
  };
}
