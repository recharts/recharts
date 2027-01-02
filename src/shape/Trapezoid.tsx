/**
 * @fileOverview Rectangle
 */
import * as React from 'react';
import { SVGProps, useEffect, useRef, useState } from 'react';
import { clsx } from '../util/clsx';
import { RechartsFill } from '../fill/RechartsFill';
import { FillObjectPaint, getShapeBounds } from '../fill/fillDefinitions';
import { AnimationDuration, CartesianLayout, EasingInput } from '../util/types';
import { resolveDefaultProps } from '../util/resolveDefaultProps';
import { JavascriptAnimate } from '../animation/JavascriptAnimate';
import { useAnimationId } from '../util/useAnimationId';
import { interpolate } from '../util/DataUtils';
import { getTransitionVal } from '../animation/util';
import { svgPropertiesAndEvents } from '../util/svgPropertiesAndEvents';
import { roundTemplateLiteral } from '../util/round';

const getTrapezoidPath = (
  x: number,
  y: number,
  upperWidth: number,
  lowerWidth: number,
  length: number,
  taperDirection: CartesianLayout | undefined,
): string => {
  const widthGap = upperWidth - lowerWidth;
  let path = roundTemplateLiteral`M ${x},${y}`;
  if (taperDirection === 'horizontal') {
    path += roundTemplateLiteral`L ${x},${y + upperWidth}`;
    path += roundTemplateLiteral`L ${x + length},${y + upperWidth - widthGap / 2}`;
    path += roundTemplateLiteral`L ${x + length},${y + widthGap / 2}`;
    path += roundTemplateLiteral`L ${x},${y} Z`;
    return path;
  }
  path += roundTemplateLiteral`L ${x + upperWidth},${y}`;
  path += roundTemplateLiteral`L ${x + upperWidth - widthGap / 2},${y + length}`;
  path += roundTemplateLiteral`L ${x + upperWidth - widthGap / 2 - lowerWidth},${y + length}`;
  path += roundTemplateLiteral`L ${x},${y} Z`;
  return path;
};

interface TrapezoidProps {
  /**
   * The fill of the trapezoid. Either a color string, or a {@link RechartsFill} object with an SVG definition,
   * such as a pattern or a gradient. Recharts renders the definition with a unique ID.
   * Set the `color` of the fill object: there is no theme color to fall back to.
   *
   * @since 3.11
   * @example <Trapezoid fill={{ color: 'blue', definition: pattern(patterns.diagonal) }} />
   */
  fill?: string | RechartsFill;
  className?: string;
  /**
   * The direction of the taper. A vertical taper runs from top to bottom and a horizontal taper runs from left to right.
   * @defaultValue vertical
   * @example <Trapezoid taperDirection="horizontal" width={80} upperWidth={60} lowerWidth={20} />
   */
  taperDirection?: CartesianLayout;
  /**
   * The x-coordinate of top left point of the trapezoid.
   * @default 0
   */
  x?: number;
  /**
   * The y-coordinate of top left point of the trapezoid.
   * @default 0
   */
  y?: number;
  /**
   * Length of the top side (left side in horizontal layout), in pixels.
   * With a horizontal taper, `width` sets the distance between the two sides.
   * @default 0
   */
  upperWidth?: number;
  /**
   * Length of the bottom side (right side in horizontal layout), in pixels.
   * @default 0
   */
  lowerWidth?: number;
  /**
   * Height of the trapezoid in pixels.
   * @default 0
   */
  height?: number;

  /**
   * Animates changes to the position, widths and height of the trapezoid.
   * @default false
   */
  isUpdateAnimationActive?: boolean;
  animationBegin?: number;
  animationDuration?: AnimationDuration;
  animationEasing?: EasingInput;

  /**
   * The customized event handler of click on the trapezoid
   */
  onClick?: (e: React.MouseEvent<SVGPathElement>) => void;
  /**
   * The customized event handler of mousedown on the trapezoid
   */
  onMouseDown?: (e: React.MouseEvent<SVGPathElement>) => void;
  /**
   * The customized event handler of mouseup on the trapezoid
   */
  onMouseUp?: (e: React.MouseEvent<SVGPathElement>) => void;
  /**
   * The customized event handler of mousemove on the trapezoid
   */
  onMouseMove?: (e: React.MouseEvent<SVGPathElement>) => void;
  /**
   * The customized event handler of mouseover on the trapezoid
   */
  onMouseOver?: (e: React.MouseEvent<SVGPathElement>) => void;
  /**
   * The customized event handler of mouseout on the trapezoid
   */
  onMouseOut?: (e: React.MouseEvent<SVGPathElement>) => void;
  /**
   * The customized event handler of mouseenter on the trapezoid
   */
  onMouseEnter?: (e: React.MouseEvent<SVGPathElement>) => void;
  /**
   * The customized event handler of mouseleave on the trapezoid
   */
  onMouseLeave?: (e: React.MouseEvent<SVGPathElement>) => void;
}

/**
 * @public
 */
export type Props = Omit<SVGProps<SVGPathElement>, 'fill'> & TrapezoidProps;

/**
 * The props of the inner renderer, which gets the `fill` as a color or a `url(#…)` reference.
 */
type StringFillProps = Omit<Props, 'fill'> & { fill?: string };

function getTrapezoidLength({ taperDirection, width, height }: Props): number {
  return taperDirection === 'horizontal' ? Number(width ?? 0) : (height ?? 0);
}

export const defaultTrapezoidProps = {
  x: 0,
  y: 0,
  upperWidth: 0,
  lowerWidth: 0,
  height: 0,
  taperDirection: 'vertical',
  isUpdateAnimationActive: false,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: 'ease',
} as const satisfies Partial<Props>;

const TrapezoidImpl: React.FC<StringFillProps> = outsideProps => {
  const trapezoidProps = resolveDefaultProps(outsideProps, defaultTrapezoidProps);

  const { x, y, upperWidth, lowerWidth, taperDirection, className } = trapezoidProps;
  const length = getTrapezoidLength(trapezoidProps);
  const { animationEasing, animationDuration, animationBegin, isUpdateAnimationActive } = trapezoidProps;

  const pathRef = useRef<SVGPathElement | null>(null);
  const [totalLength, setTotalLength] = useState(-1);

  const prevUpperWidthRef = useRef<number>(upperWidth);
  const prevLowerWidthRef = useRef<number>(lowerWidth);
  const prevLengthRef = useRef<number>(length);
  const prevXRef = useRef<number>(x);
  const prevYRef = useRef<number>(y);
  const animationId = useAnimationId(outsideProps, 'trapezoid-');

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

  if (
    x !== +x ||
    y !== +y ||
    upperWidth !== +upperWidth ||
    lowerWidth !== +lowerWidth ||
    !Number.isFinite(length) ||
    (upperWidth === 0 && lowerWidth === 0) ||
    length === 0
  ) {
    return null;
  }

  const layerClass = clsx('recharts-trapezoid', className);

  if (!isUpdateAnimationActive) {
    return (
      <g>
        <path
          {...svgPropertiesAndEvents(trapezoidProps)}
          className={layerClass}
          d={getTrapezoidPath(x, y, upperWidth, lowerWidth, length, taperDirection)}
        />
      </g>
    );
  }

  const prevUpperWidth = prevUpperWidthRef.current;
  const prevLowerWidth = prevLowerWidthRef.current;
  const prevLength = prevLengthRef.current;
  const prevX = prevXRef.current;
  const prevY = prevYRef.current;

  const from = `0px ${totalLength === -1 ? 1 : totalLength}px`;
  const to = `${totalLength}px ${totalLength}px`;
  const transition = getTransitionVal(
    ['strokeDasharray'],
    animationDuration,
    typeof animationEasing === 'string' ? animationEasing : 'ease',
  );

  return (
    <JavascriptAnimate
      animationId={animationId}
      key={animationId}
      canBegin={totalLength > 0}
      duration={animationDuration}
      easing={animationEasing}
      isActive={isUpdateAnimationActive}
      begin={animationBegin}
    >
      {(animationElapsedTime: number) => {
        const currUpperWidth = interpolate(prevUpperWidth, upperWidth, animationElapsedTime);
        const currLowerWidth = interpolate(prevLowerWidth, lowerWidth, animationElapsedTime);
        const currLength = interpolate(prevLength, length, animationElapsedTime);
        const currX = interpolate(prevX, x, animationElapsedTime);
        const currY = interpolate(prevY, y, animationElapsedTime);

        if (pathRef.current) {
          prevUpperWidthRef.current = currUpperWidth;
          prevLowerWidthRef.current = currLowerWidth;
          prevLengthRef.current = currLength;
          prevXRef.current = currX;
          prevYRef.current = currY;
        }
        const animationStyle =
          animationElapsedTime > 0 ? { transition, strokeDasharray: to } : { strokeDasharray: from };
        return (
          <path
            {...svgPropertiesAndEvents(trapezoidProps)}
            className={layerClass}
            d={getTrapezoidPath(currX, currY, currUpperWidth, currLowerWidth, currLength, taperDirection)}
            ref={pathRef}
            style={{
              ...animationStyle,
              ...trapezoidProps.style,
            }}
          />
        );
      }}
    </JavascriptAnimate>
  );
};

/**
 * Draws the default shape of a {@link Funnel} segment as an SVG path.
 * Use `fill` for the interior and `stroke` for the outline.
 *
 * By default, the upper edge starts at `(x, y)` and extends `upperWidth` pixels to the right.
 * The lower edge is centered beneath it at `y + height`. For example, with
 * `x={10}`, `upperWidth={80}` and `lowerWidth={40}`, the lower edge runs from x=30 to x=70.
 *
 * With `taperDirection="horizontal"`, `upperWidth` and `lowerWidth` measure the left and right
 * edges, and `width` sets the distance between them.
 *
 * Set either edge length to zero to draw a triangle. If both are zero or the distance
 * between them is zero, the component renders nothing.
 *
 * @public
 */
export const Trapezoid = (props: Props) => {
  const { fill } = props;
  if (fill == null || typeof fill !== 'object') {
    return <TrapezoidImpl {...props} fill={fill} />;
  }
  const breadth = Math.max(Math.abs(props.upperWidth ?? 0), Math.abs(props.lowerWidth ?? 0));
  const length = Math.abs(getTrapezoidLength(props));
  // spreading all props first keeps `fill` in its place among the attributes
  return (
    <FillObjectPaint
      fill={fill}
      bounds={props.taperDirection === 'horizontal' ? getShapeBounds(length, breadth) : getShapeBounds(breadth, length)}
    >
      {paint => <TrapezoidImpl {...props} fill={paint} />}
    </FillObjectPaint>
  );
};
