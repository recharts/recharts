import * as React from 'react';
import { cloneElement, createElement, isValidElement, ReactElement, SVGProps } from 'react';
import { clsx } from '../util/clsx';
import {
  ChartOffsetInternal,
  Coordinate,
  isPolarCoordinate,
  LayoutType,
  PolarCoordinate,
  RechartsScaleType,
  TooltipEventType,
  WithFillObject,
} from '../util/types';
import { Curve } from '../shape/Curve';
import { Cross } from '../shape/Cross';
import { getCursorRectangle } from '../util/cursor/getCursorRectangle';
import { Rectangle } from '../shape/Rectangle';
import { getRadialCursorPoints } from '../util/cursor/getRadialCursorPoints';
import { Sector } from '../shape/Sector';
import { getCursorPoints } from '../util/cursor/getCursorPoints';
import { useChartLayout, useOffsetInternal } from '../context/chartLayoutContext';
import { useTooltipAxisBandSize } from '../context/useTooltipAxis';
import { useChartName } from '../state/selectors/selectors';
import { useAppSelector } from '../state/hooks';
import { selectIsZoomed } from '../state/selectors/zoomSelectors';
import { selectTooltipAxisRealScaleType } from '../state/selectors/tooltipSelectors';
import { useClipPathId } from '../container/ClipPathProvider';
import { TooltipIndex, TooltipPayload } from '../state/tooltipSlice';
import { svgPropertiesNoEventsFromUnknown } from '../util/svgPropertiesNoEvents';
import { ColorStyles2D, withFillColor } from '../theme/themeFill';
import { useBackwardsCompatibleTheme } from '../theme/useBackwardsCompatibleTheme';
import { useRechartsTheme } from '../theme/RechartsThemeContext';
import { ZIndexable, ZIndexLayer } from '../zIndex/ZIndexLayer';
import { DefaultZIndexes } from '../zIndex/DefaultZIndexes';

/**
 * If set false, no cursor will be drawn when tooltip is active.
 * If set an object, the option is the configuration of cursor.
 * If set a React element, the option is the custom react element of drawing cursor
 * @since 3.11
 * @public
 */
export type CursorDefinition = boolean | ReactElement | WithFillObject<SVGProps<SVGElement>>;

export interface CursorProps extends ZIndexable {
  cursor: CursorDefinition;
  tooltipEventType: TooltipEventType;
  coordinate: Coordinate | PolarCoordinate | undefined;
  payload: TooltipPayload;
  index: TooltipIndex | undefined;
}

export type CursorConnectedProps = CursorProps & {
  tooltipAxisBandSize: number;
  layout: LayoutType;
  offset: ChartOffsetInternal;
  chartName: string;
  /**
   * Scale type of the axis that the tooltip follows.
   * A band scale divides the axis into categories, and the cursor then highlights the whole hovered band.
   */
  tooltipAxisScaleType: RechartsScaleType | undefined;
};

const defaultLegacyCursorThemeProps: ColorStyles2D = {
  stroke: '#ccc',
  fill: '#ccc',
};

function RenderCursor({
  cursor,
  cursorComp,
  cursorProps,
}: {
  cursor: CursorDefinition;
  cursorComp: React.ComponentType<any>;
  cursorProps: any;
}) {
  if (isValidElement(cursor)) {
    return cloneElement(cursor, cursorProps);
  }
  return createElement(cursorComp, cursorProps);
}

export function CursorInternal(props: CursorConnectedProps) {
  const {
    coordinate,
    payload,
    index,
    offset,
    tooltipAxisBandSize,
    tooltipAxisScaleType,
    layout,
    cursor,
    tooltipEventType,
    chartName,
  } = props;
  const cursorPropsFromDefinition = svgPropertiesNoEventsFromUnknown(cursor) ?? {};
  const activeTheme = useRechartsTheme();
  const cursorThemeProps = useBackwardsCompatibleTheme(
    theme => {
      if (isValidElement(cursor)) {
        return undefined;
      }
      // The cross of a ScatterChart is two lines, so it takes the color of a fill object
      return chartName === 'ScatterChart' ? withFillColor(theme.cursor) : theme.cursor;
    },
    cursorPropsFromDefinition,
    defaultLegacyCursorThemeProps,
  );
  /*
   * Bar cursor geometry includes its own legacy fill and stroke. Keep compatibility defaults before geometry,
   * while provider styles must override those shape-specific defaults.
   */
  const cursorPropsBeforeGeometry = activeTheme == null ? cursorThemeProps : {};
  const cursorPropsAfterGeometry = activeTheme?.cursor != null && !isValidElement(cursor) ? cursorThemeProps : {};

  /*
   * When zoomed, the cursor (especially the thick band cursor of bar charts) can spill over the
   * plot edges, so clip it to the plotting area - the same clip the graphical items already use.
   */
  const clipPathId = useClipPathId();
  const isZoomed = useAppSelector(selectIsZoomed) ?? false;

  // The cursor is a part of the Tooltip, and it should be shown (by default) when the Tooltip is active.
  const activeCoordinate = coordinate;
  const activePayload = payload;
  const activeTooltipIndex = index;
  if (!cursor || !activeCoordinate || (chartName !== 'ScatterChart' && tooltipEventType !== 'axis')) {
    return null;
  }
  let restProps, cursorComp: React.ComponentType<any>, preferredZIndex: number;

  if (chartName === 'ScatterChart') {
    restProps = activeCoordinate;
    cursorComp = Cross;
    preferredZIndex = DefaultZIndexes.cursorLine;
  } else if (tooltipAxisScaleType === 'band' && (layout === 'horizontal' || layout === 'vertical')) {
    restProps = getCursorRectangle(layout, activeCoordinate, offset, tooltipAxisBandSize);
    cursorComp = Rectangle;
    preferredZIndex = DefaultZIndexes.cursorRectangle;
  } else if (layout === 'radial' && isPolarCoordinate(activeCoordinate)) {
    const { cx, cy, radius, startAngle, endAngle } = getRadialCursorPoints(activeCoordinate);
    restProps = {
      cx,
      cy,
      startAngle,
      endAngle,
      innerRadius: radius,
      outerRadius: radius,
    };
    cursorComp = Sector;
    preferredZIndex = DefaultZIndexes.cursorLine;
  } else {
    restProps = { points: getCursorPoints(layout, activeCoordinate, offset) };
    cursorComp = Curve;
    preferredZIndex = DefaultZIndexes.cursorLine;
  }

  const extraClassName: string | undefined =
    typeof cursor === 'object' && 'className' in cursor ? cursor.className : undefined;

  const cursorProps = {
    ...cursorPropsBeforeGeometry,
    pointerEvents: 'none',
    ...offset,
    ...restProps,
    ...cursorPropsFromDefinition,
    ...cursorPropsAfterGeometry,
    payload: activePayload,
    payloadIndex: activeTooltipIndex,
    className: clsx('recharts-tooltip-cursor', extraClassName),
  };

  const cursorElement = <RenderCursor cursor={cursor} cursorComp={cursorComp} cursorProps={cursorProps} />;

  return (
    <ZIndexLayer zIndex={props.zIndex ?? preferredZIndex}>
      {isZoomed && clipPathId ? <g clipPath={`url(#${clipPathId})`}>{cursorElement}</g> : cursorElement}
    </ZIndexLayer>
  );
}

/*
 * Cursor is the background, or a highlight,
 * that shows when user mouses over or activates
 * an area.
 *
 * It usually shows together with a tooltip
 * to emphasise which part of the chart does the tooltip refer to.
 */
export function Cursor(props: CursorProps) {
  const tooltipAxisBandSize = useTooltipAxisBandSize();
  const offset = useOffsetInternal();
  const layout = useChartLayout();
  const chartName = useChartName();
  const tooltipAxisScaleType = useAppSelector(selectTooltipAxisRealScaleType);

  if (tooltipAxisBandSize == null || offset == null || layout == null || chartName == null) {
    return null;
  }

  return (
    <CursorInternal
      {...props}
      offset={offset}
      layout={layout}
      tooltipAxisBandSize={tooltipAxisBandSize}
      chartName={chartName}
      tooltipAxisScaleType={tooltipAxisScaleType}
    />
  );
}
