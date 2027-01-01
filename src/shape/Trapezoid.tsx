/**
 * @fileOverview Rectangle
 */
import * as React from 'react';
import { SVGProps, useCallback, useEffect, useRef, useState } from 'react';
import { clsx } from '../util/clsx';
import { RechartsFill } from '../fill/RechartsFill';
import { FillObjectPaint, getShapeBounds } from '../fill/fillDefinitions';
import { AnimationDuration, EasingInput } from '../util/types';
import { resolveDefaultProps } from '../util/resolveDefaultProps';
import { JavascriptAnimate } from '../animation/JavascriptAnimate';
import { AnimationController } from '../animation/AnimationController';
import { useAnimationController } from '../animation/useAnimationController';
import { interpolate, uniqueId } from '../util/DataUtils';
import { getTransitionVal } from '../animation/util';
import { svgPropertiesAndEvents } from '../util/svgPropertiesAndEvents';
import { round, roundTemplateLiteral } from '../util/round';

const getTrapezoidPath = (x: number, y: number, upperWidth: number, lowerWidth: number, height: number): string => {
  const widthGap = upperWidth - lowerWidth;
  let path;
  path = roundTemplateLiteral`M ${x},${y}`;
  path += roundTemplateLiteral`L ${x + upperWidth},${y}`;
  path += roundTemplateLiteral`L ${x + upperWidth - widthGap / 2},${y + height}`;
  path += roundTemplateLiteral`L ${x + upperWidth - widthGap / 2 - lowerWidth},${y + height}`;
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
   * Width of the upper horizontal side of the trapezoid in pixels.
   * @default 0
   */
  upperWidth?: number;
  /**
   * Width of the lower horizontal side of the trapezoid in pixels.
   * @default 0
   */
  lowerWidth?: number;
  /**
   * Height of the trapezoid in pixels.
   * @default 0
   */
  height?: number;

  /**
   * If set to true, trapezoid will update and render with a gradual fade-in animation from left to right.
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

export const defaultTrapezoidProps = {
  x: 0,
  y: 0,
  upperWidth: 0,
  lowerWidth: 0,
  height: 0,
  isUpdateAnimationActive: false,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: 'ease',
} as const satisfies Partial<Props>;

type TrapezoidGeometry = {
  x: number;
  y: number;
  upperWidth: number;
  lowerWidth: number;
  height: number;
};

type TrapezoidTimeline = {
  animationId: string;
  animationController: AnimationController;
  duration: AnimationDuration;
  begin: number;
  easing: EasingInput;
  canBegin: boolean;
};

type TimelineSnapshot = {
  timeline: TrapezoidTimeline;
  startGeometry: TrapezoidGeometry;
  version: number;
};

function isSameTimeline(a: TrapezoidTimeline, b: TrapezoidTimeline): boolean {
  return (
    a.animationId === b.animationId &&
    a.animationController === b.animationController &&
    Object.is(a.duration, b.duration) &&
    Object.is(a.begin, b.begin) &&
    a.easing === b.easing &&
    a.canBegin === b.canBegin
  );
}

type TrapezoidAnimatedPathProps = Omit<SVGProps<SVGPathElement>, 'style'> & {
  currX: number;
  currY: number;
  currUpperWidth: number;
  currLowerWidth: number;
  currHeight: number;
  onCommitGeometry: (geometry: TrapezoidGeometry) => void;
  pathRef: React.MutableRefObject<SVGPathElement | null>;
  animationStyle: React.CSSProperties;
  customStyle: React.CSSProperties | undefined;
};

const TrapezoidAnimatedPath: React.FC<TrapezoidAnimatedPathProps> = ({
  currX,
  currY,
  currUpperWidth,
  currLowerWidth,
  currHeight,
  onCommitGeometry,
  pathRef,
  animationStyle,
  customStyle,
  ...pathProps
}) => {
  useEffect(() => {
    onCommitGeometry({
      x: currX,
      y: currY,
      upperWidth: currUpperWidth,
      lowerWidth: currLowerWidth,
      height: currHeight,
    });
  }, [onCommitGeometry, currX, currY, currUpperWidth, currLowerWidth, currHeight]);

  return (
    <path
      {...pathProps}
      ref={pathRef}
      style={{
        ...animationStyle,
        ...customStyle,
      }}
    />
  );
};

const TrapezoidImpl: React.FC<StringFillProps> = outsideProps => {
  const trapezoidProps = resolveDefaultProps(outsideProps, defaultTrapezoidProps);

  const { x, y, upperWidth, lowerWidth, height, className } = trapezoidProps;
  const { animationEasing, animationDuration, animationBegin, isUpdateAnimationActive } = trapezoidProps;

  const hasInvalidGeometry =
    x !== +x || y !== +y || upperWidth !== +upperWidth || lowerWidth !== +lowerWidth || height !== +height;
  const hasZeroDimension = (upperWidth === 0 && lowerWidth === 0) || height === 0;

  const roundedX = round(x);
  const roundedY = round(y);
  const roundedUpperWidth = round(upperWidth);
  const roundedLowerWidth = round(lowerWidth);
  const roundedHeight = round(height);

  const animationController = useAnimationController(undefined);

  const pathRef = useRef<SVGPathElement | null>(null);
  const [totalLength, setTotalLength] = useState(-1);

  const committedGeometryRef = useRef<TrapezoidGeometry | null>(
    hasInvalidGeometry
      ? null
      : {
          x: roundedX,
          y: roundedY,
          upperWidth: roundedUpperWidth,
          lowerWidth: roundedLowerWidth,
          height: roundedHeight,
        },
  );

  const handleCommitGeometry = useCallback((geometry: TrapezoidGeometry) => {
    committedGeometryRef.current = geometry;
  }, []);

  /*
   * Derive animationId from a stable per-instance prefix and the rounded geometry values rather
   * than render-mutated refs or the raw props object so unrelated re-renders, sub-precision
   * changes, and discarded speculative renders cannot restart or corrupt the committed timeline.
   */
  const [instanceId] = useState(() => uniqueId('trapezoid-'));
  const animationId = `${instanceId}-${roundedX},${roundedY},${roundedUpperWidth},${roundedLowerWidth},${roundedHeight}`;

  /*
   * Keep the timeline start snapshot in React state rather than a shared ref so speculative
   * concurrent renders (e.g. suspended transitions) roll back cleanly without corrupting the
   * committed animation. Incrementing `version` remounts JavascriptAnimate whenever the timeline
   * rebases so animation progress resets to 0 alongside the rebased start geometry.
   */
  const [timelineSnapshot, setTimelineSnapshot] = useState<TimelineSnapshot | null>(null);

  useEffect(() => {
    if (!hasInvalidGeometry && (hasZeroDimension || !isUpdateAnimationActive)) {
      committedGeometryRef.current = {
        x: roundedX,
        y: roundedY,
        upperWidth: roundedUpperWidth,
        lowerWidth: roundedLowerWidth,
        height: roundedHeight,
      };
    }
  }, [
    hasInvalidGeometry,
    hasZeroDimension,
    isUpdateAnimationActive,
    roundedX,
    roundedY,
    roundedUpperWidth,
    roundedLowerWidth,
    roundedHeight,
  ]);

  useEffect(() => {
    const pathElement = pathRef.current;
    if (hasInvalidGeometry || hasZeroDimension || !pathElement || !pathElement.getTotalLength) {
      return;
    }

    try {
      let pathTotalLength = 0;
      const targetPathElement = pathElement.ownerDocument?.createElementNS('http://www.w3.org/2000/svg', 'path');
      if (targetPathElement && targetPathElement.getTotalLength) {
        targetPathElement.setAttribute(
          'd',
          getTrapezoidPath(roundedX, roundedY, roundedUpperWidth, roundedLowerWidth, roundedHeight),
        );
        pathTotalLength = targetPathElement.getTotalLength();
      }
      if (!pathTotalLength) {
        pathTotalLength = pathElement.getTotalLength();
      }

      if (pathTotalLength) {
        setTotalLength(pathTotalLength);
      }
    } catch {
      // calculate total length error
    }
  }, [
    hasInvalidGeometry,
    hasZeroDimension,
    isUpdateAnimationActive,
    roundedX,
    roundedY,
    roundedUpperWidth,
    roundedLowerWidth,
    roundedHeight,
  ]);

  if (hasInvalidGeometry || hasZeroDimension) {
    if (timelineSnapshot !== null) {
      setTimelineSnapshot(null);
    }
    return null;
  }

  const layerClass = clsx('recharts-trapezoid', className);

  if (!isUpdateAnimationActive) {
    if (timelineSnapshot !== null) {
      setTimelineSnapshot(null);
    }
    return (
      <g>
        <path
          {...svgPropertiesAndEvents(trapezoidProps)}
          className={layerClass}
          d={getTrapezoidPath(x, y, upperWidth, lowerWidth, height)}
        />
      </g>
    );
  }

  const canBegin = totalLength > 0;
  const timeline: TrapezoidTimeline = {
    animationId,
    animationController,
    duration: animationDuration,
    begin: animationBegin,
    easing: animationEasing,
    canBegin,
  };
  let activeSnapshot = timelineSnapshot;
  if (activeSnapshot == null || !isSameTimeline(activeSnapshot.timeline, timeline)) {
    const startGeometry = committedGeometryRef.current ?? {
      x: roundedX,
      y: roundedY,
      upperWidth: roundedUpperWidth,
      lowerWidth: roundedLowerWidth,
      height: roundedHeight,
    };
    activeSnapshot = {
      timeline,
      startGeometry,
      version: (timelineSnapshot?.version ?? 0) + 1,
    };
    setTimelineSnapshot(activeSnapshot);
  }
  const {
    x: prevX,
    y: prevY,
    upperWidth: prevUpperWidth,
    lowerWidth: prevLowerWidth,
    height: prevHeight,
  } = activeSnapshot.startGeometry;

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
      key={`${animationId}-${activeSnapshot.version}`}
      canBegin={canBegin}
      duration={animationDuration}
      easing={animationEasing}
      isActive={isUpdateAnimationActive}
      begin={animationBegin}
    >
      {(animationElapsedTime: number) => {
        const currUpperWidth = interpolate(prevUpperWidth, roundedUpperWidth, animationElapsedTime);
        const currLowerWidth = interpolate(prevLowerWidth, roundedLowerWidth, animationElapsedTime);
        const currHeight = interpolate(prevHeight, roundedHeight, animationElapsedTime);
        const currX = interpolate(prevX, roundedX, animationElapsedTime);
        const currY = interpolate(prevY, roundedY, animationElapsedTime);

        const animationStyle =
          animationElapsedTime > 0 ? { transition, strokeDasharray: to } : { strokeDasharray: from };
        return (
          <TrapezoidAnimatedPath
            {...svgPropertiesAndEvents(trapezoidProps)}
            animationStyle={animationStyle}
            className={layerClass}
            currHeight={currHeight}
            currLowerWidth={currLowerWidth}
            currUpperWidth={currUpperWidth}
            currX={currX}
            currY={currY}
            customStyle={trapezoidProps.style}
            d={getTrapezoidPath(currX, currY, currUpperWidth, currLowerWidth, currHeight)}
            onCommitGeometry={handleCommitGeometry}
            pathRef={pathRef}
          />
        );
      }}
    </JavascriptAnimate>
  );
};

/**
 * @public
 */
export const Trapezoid = (props: Props) => {
  const { fill } = props;
  // spreading all props first keeps `fill` in its place among the attributes
  return fill != null && typeof fill === 'object' ? (
    <FillObjectPaint
      fill={fill}
      bounds={getShapeBounds(
        Math.max(Math.abs(props.upperWidth ?? 0), Math.abs(props.lowerWidth ?? 0)),
        Math.abs(props.height ?? 0),
      )}
    >
      {paint => <TrapezoidImpl {...props} fill={paint} />}
    </FillObjectPaint>
  ) : (
    <TrapezoidImpl {...props} fill={fill} />
  );
};
