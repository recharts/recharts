/**
 * @fileOverview Rectangle
 */
import * as React from 'react';
import { SVGProps, useCallback, useEffect, useMemo, useRef, useState } from 'react';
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

  const prevWidthRef = useRef<number>(width);
  const prevHeightRef = useRef<number>(height);
  const prevXRef = useRef<number>(x);
  const prevYRef = useRef<number>(y);
  /*
   * The refs above hold interpolated frame values, and interpolate() rounds those to four decimals.
   * Comparing them against the raw props would report a geometry change for fractional geometry
   * (e.g. width={80.123456} would be stored as 80.1235) and start a no-op animation, so track the
   * raw target geometry separately and compare target against target instead.
   */
  const targetGeometryRef = useRef({ x, y, width, height });
  const animationIdInput = useMemo(() => ({ x, y, width, height, radius }), [x, y, width, height, radius]);
  const animationId = useAnimationId(animationIdInput, 'rectangle-');
  /*
   * True while a geometry transition is in flight. The target geometry ref is updated after every
   * render, so once a transition has started an unrelated re-render - a `fill` change, for example -
   * would look like "no geometry change" and switch JavascriptAnimate off halfway through, which
   * snaps the rectangle to its target instead of finishing the animation. The latch is deliberately
   * not tied to the animation id: `radius` is part of that id, and a radius change during a geometry
   * transition remounts the animation, which must keep animating rather than snap.
   */
  const isGeometryTransitionActiveRef = useRef(false);

  /*
   * Re-render once an animation is over. By then the tracked previous size is zero too, so the
   * zero-dimension check below unmounts the rectangle instead of leaving an invisible zero-size
   * path behind. The same callback releases the geometry transition latch above.
   */
  const [, setAnimationEndTick] = useState(0);
  const handleAnimationEnd = useCallback(() => {
    isGeometryTransitionActiveRef.current = false;
    setAnimationEndTick(tick => tick + 1);
  }, []);

  const hasInvalidGeometry = x !== +x || y !== +y || width !== +width || height !== +height;
  const hasZeroDimension = width === 0 || height === 0;
  const wasVisibleBefore = prevWidthRef.current !== 0 && prevHeightRef.current !== 0;
  const targetGeometry = targetGeometryRef.current;
  const hasGeometryChanged =
    !hasInvalidGeometry &&
    (targetGeometry.width !== width ||
      targetGeometry.height !== height ||
      targetGeometry.x !== x ||
      targetGeometry.y !== y);
  const canBegin = totalLength > 0;
  /*
   * These renders never mount JavascriptAnimate, so no animation-end event can release the latch.
   * `wasVisibleBefore` lets a rectangle that is animating down to zero stay on the animated path.
   */
  const skipsAnimation =
    hasInvalidGeometry ||
    !isUpdateAnimationActive ||
    (hasZeroDimension && !(isUpdateAnimationActive && wasVisibleBefore));

  /*
   * Both refs are written after the render commits, never during render, so React may replay or
   * discard a render without leaking a latch or a target geometry out of it.
   */
  useEffect(() => {
    targetGeometryRef.current = { x, y, width, height };
    if (skipsAnimation) {
      isGeometryTransitionActiveRef.current = false;
    } else if (hasGeometryChanged && canBegin) {
      isGeometryTransitionActiveRef.current = true;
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

  const prevWidth = prevWidthRef.current;
  const prevHeight = prevHeightRef.current;
  const prevX = prevXRef.current;
  const prevY = prevYRef.current;
  /*
   * A brand new geometry change activates the animation on the render that sees it; the latch keeps
   * it active once the target geometry ref has caught up, and onAnimationEnd releases it.
   */
  const isGeometryTransitionActive = hasGeometryChanged || isGeometryTransitionActiveRef.current;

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
      isActive={isAnimationActive || isGeometryTransitionActive}
      begin={animationBegin}
      onAnimationEnd={handleAnimationEnd}
    >
      {(animationElapsedTime: number) => {
        const currWidth = interpolate(prevWidth, width, animationElapsedTime);
        const currHeight = interpolate(prevHeight, height, animationElapsedTime);
        const currX = interpolate(prevX, x, animationElapsedTime);
        const currY = interpolate(prevY, y, animationElapsedTime);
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
