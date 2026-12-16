/**
 * @fileOverview Rectangle
 */
import * as React from 'react';
import { SVGProps, useCallback, useEffect, useRef, useState } from 'react';
import { clsx } from '../util/clsx';
import { RechartsFill } from '../fill/RechartsFill';
import { FillObjectPaint, getShapeBounds } from '../fill/fillDefinitions';
import { AnimationDuration } from '../util/types';
import { resolveDefaultProps } from '../util/resolveDefaultProps';
import { JavascriptAnimate } from '../animation/JavascriptAnimate';
import { EasingInput } from '../animation/easing';
import { interpolate } from '../util/DataUtils';
import { useAnimationId } from '../util/useAnimationId';
import { getTransitionVal } from '../animation/util';
import { svgPropertiesAndEvents } from '../util/svgPropertiesAndEvents';
import { round, roundTemplateLiteral } from '../util/round';

/**
 * @inline
 * @since 3.11
 * @public
 */
export type RectRadius = number | [number, number, number, number];

const getRectanglePath = (x: number, y: number, width: number, height: number, radius: RectRadius): string => {
  const roundedWidth = round(width);
  const roundedHeight = round(height);
  const maxRadius = Math.min(Math.abs(roundedWidth) / 2, Math.abs(roundedHeight) / 2);
  const ySign = roundedHeight >= 0 ? 1 : -1;
  const xSign = roundedWidth >= 0 ? 1 : -1;
  const clockWise = (roundedHeight >= 0 && roundedWidth >= 0) || (roundedHeight < 0 && roundedWidth < 0) ? 1 : 0;
  let path;

  if (maxRadius > 0 && Array.isArray(radius)) {
    const newRadius: RectRadius = [0, 0, 0, 0];
    for (let i = 0, len = 4; i < len; i++) {
      const r: number = radius[i] ?? 0;
      newRadius[i] = r > maxRadius ? maxRadius : r;
    }

    path = roundTemplateLiteral`M${x},${y + ySign * newRadius[0]}`;

    if (newRadius[0] > 0) {
      path += roundTemplateLiteral`A ${newRadius[0]},${newRadius[0]},0,0,${clockWise},${x + xSign * newRadius[0]},${y}`;
    }

    path += roundTemplateLiteral`L ${x + width - xSign * newRadius[1]},${y}`;

    if (newRadius[1] > 0) {
      path += roundTemplateLiteral`A ${newRadius[1]},${newRadius[1]},0,0,${clockWise},
        ${x + width},${y + ySign * newRadius[1]}`;
    }
    path += roundTemplateLiteral`L ${x + width},${y + height - ySign * newRadius[2]}`;

    if (newRadius[2] > 0) {
      path += roundTemplateLiteral`A ${newRadius[2]},${newRadius[2]},0,0,${clockWise},
        ${x + width - xSign * newRadius[2]},${y + height}`;
    }
    path += roundTemplateLiteral`L ${x + xSign * newRadius[3]},${y + height}`;

    if (newRadius[3] > 0) {
      path += roundTemplateLiteral`A ${newRadius[3]},${newRadius[3]},0,0,${clockWise},
        ${x},${y + height - ySign * newRadius[3]}`;
    }
    path += 'Z';
  } else if (maxRadius > 0 && radius === +radius && radius > 0) {
    const newRadius = Math.min(maxRadius, radius);

    path = roundTemplateLiteral`M ${x},${y + ySign * newRadius}
            A ${newRadius},${newRadius},0,0,${clockWise},${x + xSign * newRadius},${y}
            L ${x + width - xSign * newRadius},${y}
            A ${newRadius},${newRadius},0,0,${clockWise},${x + width},${y + ySign * newRadius}
            L ${x + width},${y + height - ySign * newRadius}
            A ${newRadius},${newRadius},0,0,${clockWise},${x + width - xSign * newRadius},${y + height}
            L ${x + xSign * newRadius},${y + height}
            A ${newRadius},${newRadius},0,0,${clockWise},${x},${y + height - ySign * newRadius} Z`;
  } else {
    path = roundTemplateLiteral`M ${x},${y} h ${width} v ${height} h ${-width} Z`;
  }

  return path;
};
interface RectangleProps {
  /**
   * The fill of the rectangle. Either a color string, or a {@link RechartsFill} object with an SVG definition,
   * such as a pattern or a gradient. Recharts renders the definition with a unique ID.
   * Set the `color` of the fill object: there is no theme color to fall back to.
   *
   * @since 3.11
   * @example <Rectangle fill={{ color: 'blue', definition: pattern(patterns.diagonal) }} />
   */
  fill?: string | RechartsFill;
  className?: string;
  /**
   * The x-coordinate of top left point of the rectangle.
   * @defaultValue 0
   */
  x?: number;
  /**
   * The y-coordinate of top left point of the rectangle.
   * @defaultValue 0
   */
  y?: number;
  /**
   * Width of the rectangle in pixels.
   * @defaultValue 0
   */
  width?: number;
  /**
   * Height of the rectangle in pixels.
   * @defaultValue 0
   */
  height?: number;
  /**
   * The radius of corners.
   *
   * If you provide a single number, it applies to all four corners.
   * If you provide an array of four numbers, they apply to top-left, top-right, bottom-right, bottom-left corners respectively.
   *
   * @see {@link https://recharts.github.io/en-US/guide/roundedBars/ Guide: Rounded bar corners}
   *
   * @defaultValue 0
   */
  radius?: RectRadius;
  /**
   * @defaultValue false
   */
  isAnimationActive?: boolean;
  /**
   * @defaultValue false
   */
  isUpdateAnimationActive?: boolean;
  /**
   * @defaultValue 0
   */
  animationBegin?: number;
  /**
   * @defaultValue 1500
   */
  animationDuration?: AnimationDuration;
  /**
   * @defaultValue ease
   */
  animationEasing?: EasingInput;

  /**
   * The customized event handler of click on the rectangle
   */
  onClick?: (e: React.MouseEvent<SVGPathElement>) => void;
  /**
   * The customized event handler of mousedown on the rectangle
   */
  onMouseDown?: (e: React.MouseEvent<SVGPathElement>) => void;
  /**
   * The customized event handler of mouseup on the rectangle
   */
  onMouseUp?: (e: React.MouseEvent<SVGPathElement>) => void;
  /**
   * The customized event handler of mousemove on the rectangle
   */
  onMouseMove?: (e: React.MouseEvent<SVGPathElement>) => void;
  /**
   * The customized event handler of mouseover on the rectangle
   */
  onMouseOver?: (e: React.MouseEvent<SVGPathElement>) => void;
  /**
   * The customized event handler of mouseout on the rectangle
   */
  onMouseOut?: (e: React.MouseEvent<SVGPathElement>) => void;
  /**
   * The customized event handler of mouseenter on the rectangle
   */
  onMouseEnter?: (e: React.MouseEvent<SVGPathElement>) => void;
  /**
   * The customized event handler of mouseleave on the rectangle
   */
  onMouseLeave?: (e: React.MouseEvent<SVGPathElement>) => void;
}

/**
 * @public
 */
export type Props = Omit<SVGProps<SVGPathElement>, 'radius' | 'fill'> & RectangleProps;

/**
 * The props of the inner renderer, which gets the `fill` as a color or a `url(#…)` reference.
 */
type StringFillProps = Omit<Props, 'fill'> & { fill?: string };

export const defaultRectangleProps = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  radius: 0,
  isAnimationActive: false,
  isUpdateAnimationActive: false,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: 'ease',
} as const satisfies Partial<Props>;

/**
 * Everything that makes JavascriptAnimate restart its controller, except the controller itself and
 * the callbacks - which Rectangle never changes. A timeline is only retained while this is unchanged.
 */
type RectangleTimeline = {
  animationId: string;
  duration: number;
  begin: number;
  easing: EasingInput;
  isActive: boolean;
  canBegin: boolean;
  hasZeroDimension: boolean;
};

function isSameTimeline(a: RectangleTimeline | null, b: RectangleTimeline): boolean {
  return (
    a != null &&
    a.animationId === b.animationId &&
    a.duration === b.duration &&
    a.begin === b.begin &&
    a.easing === b.easing &&
    a.isActive === b.isActive &&
    a.canBegin === b.canBegin &&
    a.hasZeroDimension === b.hasZeroDimension
  );
}

const RectangleImpl: React.FC<StringFillProps> = rectangleProps => {
  const props = resolveDefaultProps(rectangleProps, defaultRectangleProps);
  const pathRef = useRef<SVGPathElement>(null);
  const [totalLength, setTotalLength] = useState(-1);

  useEffect(() => {
    if (pathRef.current && pathRef.current.getTotalLength) {
      try {
        const pathTotalLength = pathRef.current.getTotalLength();

        if (pathTotalLength) {
          setTotalLength(pathTotalLength);
        }
      } catch {
        // calculate total length error
      }
    }
  }, []);

  const { x, y, width, height, radius, className } = props;
  const { animationEasing, animationDuration, animationBegin, isAnimationActive, isUpdateAnimationActive } = props;

  const roundedX = round(x);
  const roundedY = round(y);
  const roundedWidth = round(width);
  const roundedHeight = round(height);
  const roundedRadius = Array.isArray(radius) ? radius.map(r => round(r ?? 0)) : round(radius);

  /*
   * These refs track the last rendered frame. The props are rounded to the same four decimals that
   * the animation render prop interpolates and the path renders, so fractional geometry (e.g.
   * width={80.123456}, stored as 80.1235) does not look like a geometry change on every unrelated
   * render and does not start a no-op animation.
   */
  const prevWidthRef = useRef<number>(roundedWidth);
  const prevHeightRef = useRef<number>(roundedHeight);
  const prevXRef = useRef<number>(roundedX);
  const prevYRef = useRef<number>(roundedY);

  /*
   * The animation id decides when the timeline restarts, so derive it from the rounded values too:
   * a change smaller than the rendered precision must not restart an animation. Serializing the
   * values, including the radius tuple, makes the id compare by value.
   */
  const animationId = useAnimationId(
    `${roundedX},${roundedY},${roundedWidth},${roundedHeight},${roundedRadius}`,
    'rectangle-',
  );

  /*
   * The geometry the current timeline started from. The render prop below writes every painted frame
   * into the prev*Ref trackers, so a parent render in the middle of a retained timeline would
   * otherwise rebase the interpolation start to that painted frame while JavascriptAnimate keeps its
   * progress - and the rectangle would jump forward. Capture the start once per timeline instead,
   * and let it go whenever the controller restarts (a new duration, easing, begin, active flag or
   * end handler), because then progress starts over from zero and has to begin at the painted frame.
   */
  const timelineStartRef = useRef<(RectangleTimeline & { x: number; y: number; width: number; height: number }) | null>(
    null,
  );

  /*
   * Re-render once the shrink-to-zero animation is over. By then the tracked previous size is zero
   * too, so the zero-dimension check below unmounts the rectangle instead of leaving an invisible
   * zero-size path behind.
   */
  const [, setAnimationEndTick] = useState(0);
  const handleAnimationEnd = useCallback(() => {
    setAnimationEndTick(tick => tick + 1);
  }, []);

  const hasInvalidGeometry = x !== +x || y !== +y || width !== +width || height !== +height;
  const hasZeroDimension = width === 0 || height === 0;
  const wasVisibleBefore = prevWidthRef.current !== 0 && prevHeightRef.current !== 0;
  /*
   * The tracked frame is behind the target while a transition is in flight, so comparing the rounded
   * props against it both starts the animation on a geometry change and keeps it running across
   * unrelated re-renders until the last frame reaches the target.
   */
  const hasGeometryChanged =
    !hasInvalidGeometry &&
    (prevWidthRef.current !== roundedWidth ||
      prevHeightRef.current !== roundedHeight ||
      prevXRef.current !== roundedX ||
      prevYRef.current !== roundedY);
  const canBegin = totalLength > 0;
  const isActive = isAnimationActive || (hasGeometryChanged && canBegin);
  const timeline: RectangleTimeline = {
    animationId,
    duration: animationDuration,
    begin: animationBegin,
    easing: animationEasing,
    isActive,
    canBegin,
    hasZeroDimension,
  };
  /*
   * Renders that do not reach the animation render prop do not update the tracked frame, and an
   * interrupted animation never reports its end. Sync the refs to what is painted instead, so that
   * animations coming back on a later render do not resume from a stale frame. Invalid geometry is
   * excluded so that a NaN can never poison the tracked frame.
   */
  const syncTrackedFrame =
    !hasInvalidGeometry &&
    (!isUpdateAnimationActive || !canBegin || (hasZeroDimension && !(isUpdateAnimationActive && wasVisibleBefore)));

  useEffect(() => {
    if (syncTrackedFrame) {
      prevWidthRef.current = roundedWidth;
      prevHeightRef.current = roundedHeight;
      prevXRef.current = roundedX;
      prevYRef.current = roundedY;
      // This render painted the props, so the next timeline has to start from them too.
      timelineStartRef.current = null;
    }
    if (!isSameTimeline(timelineStartRef.current, timeline)) {
      timelineStartRef.current = {
        ...timeline,
        x: prevXRef.current,
        y: prevYRef.current,
        width: prevWidthRef.current,
        height: prevHeightRef.current,
      };
    }
  });

  if (hasInvalidGeometry) {
    return null;
  }

  /*
   * A rectangle with a zero width or height has nothing to paint, so usually we render nothing at all.
   * The exception is a rectangle that is animating down to zero: bailing out here would unmount it
   * immediately and the shrinking animation would never run - which is why rectangles used to animate
   * away from zero but not towards it.
   */
  if (hasZeroDimension && !(isUpdateAnimationActive && wasVisibleBefore)) {
    return null;
  }

  const layerClass = clsx('recharts-rectangle', className);
  if (!isUpdateAnimationActive) {
    const { radius: _, ...otherPathProps } = svgPropertiesAndEvents(props);
    return (
      <path
        {...otherPathProps}
        x={round(x)}
        y={round(y)}
        width={round(width)}
        height={round(height)}
        radius={typeof radius === 'number' ? radius : undefined}
        className={layerClass}
        d={getRectanglePath(x, y, width, height, radius)}
      />
    );
  }

  const from = `0px ${totalLength === -1 ? 1 : totalLength}px`;
  const to = `${totalLength}px ${totalLength}px`;
  const transition = getTransitionVal(
    ['strokeDasharray'],
    animationDuration,
    typeof animationEasing === 'string' ? animationEasing : defaultRectangleProps.animationEasing,
  );

  return (
    <JavascriptAnimate
      animationId={animationId}
      key={animationId}
      canBegin={canBegin}
      duration={animationDuration}
      easing={animationEasing}
      isActive={isActive}
      begin={animationBegin}
      onAnimationEnd={hasZeroDimension ? handleAnimationEnd : undefined}
    >
      {(animationElapsedTime: number) => {
        /*
         * Read the start here rather than in RectangleImpl's render: when the controller restarts,
         * JavascriptAnimate re-renders itself at progress 0 without re-rendering RectangleImpl, and
         * has to see the start refreshed by the effect above. A new animation id remounts
         * JavascriptAnimate and paints progress 0 immediately, so it starts from the last painted
         * frame instead. A retained timeline keeps its original start so that a parent render cannot
         * rebase it mid-flight.
         */
        const timelineStart = timelineStartRef.current?.animationId === animationId ? timelineStartRef.current : null;
        const startWidth = timelineStart?.width ?? prevWidthRef.current;
        const startHeight = timelineStart?.height ?? prevHeightRef.current;
        const startX = timelineStart?.x ?? prevXRef.current;
        const startY = timelineStart?.y ?? prevYRef.current;
        const currWidth = interpolate(startWidth, width, animationElapsedTime);
        const currHeight = interpolate(startHeight, height, animationElapsedTime);
        const currX = interpolate(startX, x, animationElapsedTime);
        const currY = interpolate(startY, y, animationElapsedTime);
        if (pathRef.current) {
          prevWidthRef.current = currWidth;
          prevHeightRef.current = currHeight;
          prevXRef.current = currX;
          prevYRef.current = currY;
        }
        let animationStyle: { transition: string; strokeDasharray: string } | { strokeDasharray: string };
        if (!isAnimationActive) {
          animationStyle = { strokeDasharray: to };
        } else if (animationElapsedTime > 0) {
          animationStyle = { transition, strokeDasharray: to };
        } else {
          animationStyle = { strokeDasharray: from };
        }

        const { radius: _, ...otherPathProps } = svgPropertiesAndEvents(props);

        return (
          <path
            {...otherPathProps}
            radius={typeof radius === 'number' ? radius : undefined}
            className={layerClass}
            d={getRectanglePath(currX, currY, currWidth, currHeight, radius)}
            ref={pathRef}
            style={{
              ...animationStyle,
              ...props.style,
            }}
          />
        );
      }}
    </JavascriptAnimate>
  );
};

/**
 * Renders a rectangle element. Unlike the {@link https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/rect rect SVG element}, this component supports rounded corners
 * and animation.
 *
 * This component accepts X and Y coordinates in pixels.
 * If you need to position the rectangle based on your chart's data,
 * consider using the {@link ReferenceArea} component instead.
 *
 * @param rectangleProps
 * @constructor
 * @public
 */
export const Rectangle = (props: Props) => {
  const { fill } = props;
  // spreading all props first keeps `fill` in its place among the attributes
  return fill != null && typeof fill === 'object' ? (
    <FillObjectPaint fill={fill} bounds={getShapeBounds(Math.abs(props.width ?? 0), Math.abs(props.height ?? 0))}>
      {paint => <RectangleImpl {...props} fill={paint} />}
    </FillObjectPaint>
  ) : (
    <RectangleImpl {...props} fill={fill} />
  );
};
