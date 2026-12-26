import * as React from 'react';
import { createContext, MutableRefObject, useContext, useLayoutEffect, useRef } from 'react';
import { isNumber } from '../util/DataUtils';
import { Curve, BaseLineType, Props as CurveProps } from '../shape/Curve';
import { CartesianLayout, LayoutType, ShapeAnimationProps } from '../util/types';
import { isWellBehavedNumber } from '../util/isWellBehavedNumber';
import { Layer } from '../container/Layer';
import { svgPropertiesNoEvents } from '../util/svgPropertiesNoEvents';
import { useId } from '../util/useId';

/**
 * Props for the clip-path rect computation.
 * @internal
 */
interface ClipRectProps {
  alpha: number;
  points: ReadonlyArray<{ x?: number | null; y?: number | null }>;
  baseLine: BaseLineType | undefined;
  strokeWidth: string | number | undefined;
}

const EMPTY_POINTS: ClipRectProps['points'] = [];

/**
 * The largest value of one coordinate. A loop instead of Math.max(...values): spreading a large array into
 * function arguments throws "Maximum call stack size exceeded" once an area has more than about 100 000 points.
 */
function getMaxCoordinate(points: ClipRectProps['points'], key: 'x' | 'y', initial: number): number {
  let max = initial;
  for (const point of points) {
    max = Math.max(max, point[key] || 0);
  }
  return max;
}

function HorizontalClipRect({ alpha, baseLine, points, strokeWidth }: ClipRectProps) {
  const startX = points[0]?.x;
  const endX = points[points.length - 1]?.x;
  if (!isWellBehavedNumber(startX) || !isWellBehavedNumber(endX)) {
    return null;
  }
  const width = alpha * Math.abs(startX - endX);
  let maxY = getMaxCoordinate(points, 'y', -Infinity);

  if (isNumber(baseLine)) {
    maxY = Math.max(baseLine, maxY);
  } else if (baseLine && Array.isArray(baseLine) && baseLine.length) {
    maxY = getMaxCoordinate(baseLine, 'y', maxY);
  }

  if (isNumber(maxY)) {
    return (
      <rect
        x={startX < endX ? startX : startX - width}
        y={0}
        width={width}
        height={Math.floor(maxY + (strokeWidth ? parseInt(`${strokeWidth}`, 10) : 1))}
      />
    );
  }

  return null;
}

function VerticalClipRect({ alpha, baseLine, points, strokeWidth }: ClipRectProps) {
  const startY = points[0]?.y;
  const endY = points[points.length - 1]?.y;
  if (!isWellBehavedNumber(startY) || !isWellBehavedNumber(endY)) {
    return null;
  }
  const height = alpha * Math.abs(startY - endY);
  let maxX = getMaxCoordinate(points, 'x', -Infinity);

  if (isNumber(baseLine)) {
    maxX = Math.max(baseLine, maxX);
  } else if (baseLine && Array.isArray(baseLine) && baseLine.length) {
    maxX = getMaxCoordinate(baseLine, 'x', maxX);
  }

  if (isNumber(maxX)) {
    return (
      <rect
        x={0}
        y={startY < endY ? startY : startY - height}
        width={maxX + (strokeWidth ? parseInt(`${strokeWidth}`, 10) : 1)}
        height={Math.floor(height)}
      />
    );
  }

  return null;
}

function RevealClipRect({ alpha, layout, points, baseLine, strokeWidth }: ClipRectProps & { layout: CartesianLayout }) {
  if (layout === 'vertical') {
    return <VerticalClipRect alpha={alpha} points={points} baseLine={baseLine} strokeWidth={strokeWidth} />;
  }

  return <HorizontalClipRect alpha={alpha} points={points} baseLine={baseLine} strokeWidth={strokeWidth} />;
}

/**
 * Remembers how much of the Area was revealed last, from 0 to 1.
 * Every animation mounts a new shape, and when new data interrupts the entrance then the new shape continues from here.
 */
export const RevealedRatioContext = createContext<MutableRefObject<number> | null>(null);

/**
 * @returns how much of the area to reveal, or null if there is nothing to hide
 */
function useVisibleRatio(isAnimating: boolean, isEntrance: boolean, animationElapsedTime: number): number | null {
  const revealedRatioRef = useContext(RevealedRatioContext);
  const startingRatio = useRef(revealedRatioRef?.current ?? 0).current;
  const isInterrupted = startingRatio > 0 && revealedRatioRef != null && revealedRatioRef.current < 1;

  let visibleRatio: number | null = null;
  if (isAnimating || animationElapsedTime < 1) {
    if (isEntrance) {
      visibleRatio = animationElapsedTime;
    } else if (isInterrupted) {
      visibleRatio = Math.min(startingRatio + animationElapsedTime, 1);
    }
  }

  useLayoutEffect(() => {
    if (revealedRatioRef != null) {
      revealedRatioRef.current = visibleRatio ?? 1;
    }
  }, [revealedRatioRef, visibleRatio]);

  return visibleRatio;
}

/**
 * @since 3.9
 * @public
 */
export type AreaRevealShapeProps = CurveProps & ShapeAnimationProps & { layout?: LayoutType; isRange?: boolean };

/**
 * The default shape for Area that reveals the chart with a left-to-right (or top-to-bottom)
 * clip-path animation on entrance, and renders the plain curve otherwise.
 *
 * This component renders the complete Area visual: the filled area curve, the stroke curve,
 * and (for range areas) the baseline stroke curve. During entrance animation, all curves are
 * wrapped in a clip-path that progressively reveals the area.
 *
 * This is the built-in entrance animation for Area. It is automatically used when no custom
 * `shape` prop is provided. You can import and reuse it as a starting point for custom shapes.
 *
 * @example
 * ```tsx
 * import { Area, AreaRevealShape } from 'recharts';
 *
 * // Use the default shape explicitly (same as providing no shape prop)
 * <Area dataKey="value" shape={AreaRevealShape} />
 * ```
 *
 * @see {@link https://recharts.github.io/en-US/guide/animations Animation guide}
 *
 * @since 3.9
 * @public
 */
export function AreaRevealShape(props: AreaRevealShapeProps): React.ReactElement | null {
  const {
    animationElapsedTime = 1,
    isAnimating = false,
    isEntrance = false,
    layout: layoutProp,
    isRange,
    stroke,
    connectNulls,
    ...restProps
  } = props;
  const layout: CartesianLayout = layoutProp === 'vertical' ? 'vertical' : 'horizontal';
  const finalConnectNulls = connectNulls ?? false;
  const clipId = useId();
  const visibleRatio = useVisibleRatio(isAnimating, isEntrance, animationElapsedTime);

  const { id, baseLine, ...propsWithoutIdBaseline } = restProps;
  const strokeSvgProps = svgPropertiesNoEvents(propsWithoutIdBaseline);

  const fillCurve = (
    <Curve
      {...restProps}
      id={id}
      baseLine={baseLine}
      connectNulls={finalConnectNulls}
      stroke="none"
      className="recharts-area-area"
      layout={layout}
    />
  );

  const strokeCurve = stroke !== 'none' && (
    <Curve
      {...strokeSvgProps}
      className="recharts-area-curve"
      layout={layout}
      type={restProps.type}
      connectNulls={finalConnectNulls}
      fill="none"
      stroke={stroke}
      points={restProps.points}
    />
  );

  const baselineCurve = stroke !== 'none' && isRange && Array.isArray(baseLine) && (
    <Curve
      {...strokeSvgProps}
      className="recharts-area-curve"
      layout={layout}
      type={restProps.type}
      connectNulls={finalConnectNulls}
      fill="none"
      stroke={stroke}
      points={baseLine}
    />
  );

  if (visibleRatio != null) {
    return (
      <Layer>
        <defs>
          <clipPath id={clipId}>
            <RevealClipRect
              alpha={visibleRatio}
              points={restProps.points ?? EMPTY_POINTS}
              baseLine={baseLine}
              layout={layout}
              strokeWidth={restProps.strokeWidth}
            />
          </clipPath>
        </defs>
        <Layer clipPath={`url(#${clipId})`}>
          {fillCurve}
          {strokeCurve}
          {baselineCurve}
        </Layer>
      </Layer>
    );
  }

  return (
    <>
      {fillCurve}
      {strokeCurve}
      {baselineCurve}
    </>
  );
}
