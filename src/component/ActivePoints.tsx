import * as React from 'react';
import { cloneElement, isValidElement } from 'react';
import { ActiveDotProps, ActiveDotType, adaptEventHandlers, DataKey } from '../util/types';
import { Dot, readClipDot } from '../shape/Dot';
import { DotSymbol, getDotSymbol } from '../shape/DotSymbol';
import { Layer } from '../container/Layer';
import { useAppSelector } from '../state/hooks';
import { selectActiveTooltipIndex } from '../state/selectors/tooltipSelectors';
import { useActiveTooltipDataPoints } from '../hooks';
import { isNullish } from '../util/DataUtils';
import { svgPropertiesNoEventsFromUnknown } from '../util/svgPropertiesNoEvents';
import { ZIndexable, ZIndexLayer } from '../zIndex/ZIndexLayer';
import { DefaultZIndexes } from '../zIndex/DefaultZIndexes';
import { getOwnStyles } from '../theme/dataEntryStyles';
import { getActiveStyleOverrides } from '../theme/activeStyles';
import { ColorStyles2D } from '../theme/themeFill';

export interface PointType {
  readonly x: number | null;
  readonly y: number | null;
  readonly value?: any;
  readonly payload?: any;
}

const ActivePoint = ({
  point,
  childIndex,
  mainColor,
  activeDot,
  themedActiveStyles,
  dataKey,
  clipPath,
}: {
  point: PointType;
  activeDot: ActiveDotType;
  themedActiveStyles: ColorStyles2D | undefined;
  childIndex: number;
  dataKey: DataKey<any> | undefined;
  /**
   * Different graphical elements have different opinion on what is their main color.
   * Sometimes stroke, sometimes fill, sometimes combination.
   */
  mainColor: string | undefined;
  clipPath?: string;
}) => {
  if (activeDot === false || point.x == null || point.y == null) {
    return null;
  }
  const dataPointStyles = getOwnStyles(point.payload);
  const dotPropsTyped: ActiveDotProps = {
    index: childIndex,
    dataKey,
    cx: point.x,
    cy: point.y,
    r: 4,
    // the active dot takes the fill of its data entry instead of the series color
    fill: dataPointStyles.fill ?? mainColor ?? 'none',
    strokeWidth: 2,
    stroke: '#fff',
    ...getActiveStyleOverrides(activeDot, themedActiveStyles, point.payload),
    payload: point.payload,
    value: point.value,
  };

  // @ts-expect-error svgPropertiesNoEventsFromUnknown(activeDot) is contributing unknown props
  const dotProps: ActiveDotProps = {
    ...dotPropsTyped,
    ...svgPropertiesNoEventsFromUnknown(activeDot),
    ...adaptEventHandlers(activeDot),
  };

  let dot;
  const symbol = getDotSymbol(activeDot);

  if (isValidElement(activeDot)) {
    // @ts-expect-error we're improperly typing events
    dot = cloneElement(activeDot, dotProps);
  } else if (typeof activeDot === 'function') {
    dot = activeDot(dotProps);
  } else if (symbol != null) {
    dot = <DotSymbol {...dotProps} type={symbol} />;
  } else {
    dot = <Dot {...dotProps} />;
  }

  return (
    <Layer className="recharts-active-dot" clipPath={clipPath}>
      {dot}
    </Layer>
  );
};

interface ActivePointsProps extends ZIndexable {
  points: ReadonlyArray<PointType>;
  /**
   * Different graphical elements have different opinion on what is their main color.
   * Sometimes stroke, sometimes fill, sometimes combination.
   * `undefined` means that the color is not set, and the point will be transparent.
   */
  mainColor: string | undefined;
  itemDataKey: DataKey<any> | undefined;
  activeDot: ActiveDotType;
  themedActiveStyles?: ColorStyles2D;
  /**
   * Whether clipping is needed (cartesian only)
   */
  needClip?: boolean;
  /**
   * Clip path ID (cartesian only). The active dot is clipped with `clipPath-${clipPathId}`, or with
   * `clipPath-dots-${clipPathId}` when the `activeDot` option sets `clipDot: false`.
   */
  clipPathId?: string;
}

/**
 * Renders the first series point matching the active tooltip payload.
 * Skips the point search when active dots are disabled or the active payload is empty.
 * @returns The active dot in its z-index layer, or null when there is no point to render.
 */
export function ActivePoints({
  points,
  mainColor,
  activeDot,
  themedActiveStyles,
  itemDataKey,
  needClip,
  clipPathId,
  zIndex = DefaultZIndexes.activeDot,
}: ActivePointsProps) {
  const activeTooltipIndex = useAppSelector(selectActiveTooltipIndex);
  const activeDataPoints = useActiveTooltipDataPoints();
  if (activeDot === false || points == null || activeDataPoints == null || activeDataPoints.length === 0) {
    return null;
  }

  const activePoint: PointType | undefined = points.find(p => activeDataPoints.includes(p.payload));

  if (isNullish(activePoint)) {
    return null;
  }

  const clipPath =
    needClip && clipPathId != null ? `url(#clipPath-${readClipDot(activeDot) ? '' : 'dots-'}${clipPathId})` : undefined;

  return (
    <ZIndexLayer zIndex={zIndex}>
      <ActivePoint
        point={activePoint}
        childIndex={Number(activeTooltipIndex)}
        mainColor={mainColor}
        dataKey={itemDataKey}
        activeDot={activeDot}
        themedActiveStyles={themedActiveStyles}
        clipPath={clipPath}
      />
    </ZIndexLayer>
  );
}
