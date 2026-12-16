import * as React from 'react';
import { AxisId } from '../state/cartesianAxisSlice';
import { useAppSelector } from '../state/hooks';
import {
  implicitXAxis,
  implicitYAxis,
  selectXAxisRange,
  selectXAxisSettings,
  selectYAxisRange,
  selectYAxisSettings,
} from '../state/selectors/axisSelectors';
import { usePlotArea } from '../hooks';
import { isFullViewport } from '../util/zoom/viewport';
import { useIsPanorama } from '../context/PanoramaContext';
import { CartesianViewBoxRequired } from '../util/types';

type GraphicalItemClipPathProps = {
  xAxisId: AxisId;
  yAxisId: AxisId;
  clipPathId: string;
};

export function useNeedsClip(xAxisId: AxisId, yAxisId: AxisId) {
  const xAxis = useAppSelector(state => selectXAxisSettings(state, xAxisId));
  const yAxis = useAppSelector(state => selectYAxisSettings(state, yAxisId));

  /*
   * When a dimension is zoomed, the data is drawn into a stretched range that extends past the
   * plotting area, so it must always be clipped - regardless of the axis `allowDataOverflow` prop.
   * The Brush panorama shares the store with its chart but is never zoomed: it shows all the data.
   */
  const isPanorama = useIsPanorama();
  const zoomedX = useAppSelector(state => !isPanorama && !isFullViewport(state.zoom.viewport.x)) ?? false;
  const zoomedY = useAppSelector(state => !isPanorama && !isFullViewport(state.zoom.viewport.y)) ?? false;

  const overflowX: boolean = xAxis?.allowDataOverflow ?? implicitXAxis.allowDataOverflow;
  const overflowY: boolean = yAxis?.allowDataOverflow ?? implicitYAxis.allowDataOverflow;
  const needClipX = overflowX || zoomedX;
  const needClipY = overflowY || zoomedY;
  const needClip = needClipX || needClipY;

  return {
    needClip,
    needClipX,
    needClipY,
    /** Clipped only because the dimension is zoomed, not because the axis lets data overflow. */
    isXClippedByZoomOnly: zoomedX && !overflowX,
    isYClippedByZoomOnly: zoomedY && !overflowY,
  };
}

/**
 * The area that a graphical item is clipped to.
 * In a dimension that is not clipped (`isXClipped` or `isYClipped` is false),
 * the area reaches past the plot area on both sides.
 */
export type GraphicalItemClipArea = CartesianViewBoxRequired & {
  isXClipped: boolean;
  isYClipped: boolean;
  isXClippedByZoomOnly: boolean;
  isYClippedByZoomOnly: boolean;
};

/**
 * @returns the area that the graphical item is clipped to, or undefined if it is not clipped
 */
export function useGraphicalItemClipArea(xAxisId: AxisId, yAxisId: AxisId): GraphicalItemClipArea | undefined {
  const plotArea = usePlotArea();

  const { needClipX, needClipY, needClip, isXClippedByZoomOnly, isYClippedByZoomOnly } = useNeedsClip(xAxisId, yAxisId);
  const xAxisRange = useAppSelector(state => selectXAxisRange(state, xAxisId, false));
  const yAxisRange = useAppSelector(state => selectYAxisRange(state, yAxisId, false));

  if (!needClip || !plotArea) {
    return undefined;
  }

  const { x, y, width, height } = plotArea;

  const clipX = needClipX && xAxisRange ? Math.min(xAxisRange[0], xAxisRange[1]) : x - width / 2;
  const clipY = needClipY && yAxisRange ? Math.min(yAxisRange[0], yAxisRange[1]) : y - height / 2;
  const clipWidth = needClipX && xAxisRange ? Math.abs(xAxisRange[1] - xAxisRange[0]) : width * 2;
  const clipHeight = needClipY && yAxisRange ? Math.abs(yAxisRange[1] - yAxisRange[0]) : height * 2;

  return {
    x: clipX,
    y: clipY,
    width: clipWidth,
    height: clipHeight,
    isXClipped: needClipX && xAxisRange != null,
    isYClipped: needClipY && yAxisRange != null,
    isXClippedByZoomOnly,
    isYClippedByZoomOnly,
  };
}

/**
 * The clip path of a graphical item, `clipPath-${clipPathId}`.
 *
 * With `dotSize`, the diameter of a dot including its stroke, also the clip path of its dots,
 * `clipPath-dots-${clipPathId}`, while a dimension is clipped only because it is zoomed. A zoomed
 * chart clips the data outside the viewport, but a data point inside it keeps its whole dot, as it
 * does without zoom: along such a dimension the dots reach past the clip area by half their size.
 * Otherwise the dots use the clip path of the item, and no clip path of their own is rendered.
 */
export function GraphicalItemClipPath({
  xAxisId,
  yAxisId,
  clipPathId,
  dotSize,
}: GraphicalItemClipPathProps & { dotSize?: number }) {
  const clipArea = useGraphicalItemClipArea(xAxisId, yAxisId);

  if (clipArea == null) {
    return null;
  }

  const padX = dotSize != null && clipArea.isXClippedByZoomOnly ? dotSize / 2 : 0;
  const padY = dotSize != null && clipArea.isYClippedByZoomOnly ? dotSize / 2 : 0;

  return (
    <>
      <clipPath id={`clipPath-${clipPathId}`}>
        <rect x={clipArea.x} y={clipArea.y} width={clipArea.width} height={clipArea.height} />
      </clipPath>
      {(padX > 0 || padY > 0) && (
        <clipPath id={`clipPath-dots-${clipPathId}`}>
          <rect
            x={clipArea.x - padX}
            y={clipArea.y - padY}
            width={clipArea.width + 2 * padX}
            height={clipArea.height + 2 * padY}
          />
        </clipPath>
      )}
    </>
  );
}
