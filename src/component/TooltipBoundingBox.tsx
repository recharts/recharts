import * as React from 'react';
import { CSSProperties } from 'react';

import {
  AllowInDimension,
  AnimationDuration,
  EasingInput,
  CartesianViewBox,
  Coordinate,
  PolarCoordinate,
  Size,
} from '../util/types';
import { SetMeasuredElement } from '../util/useElementSize';
import { getTooltipTranslate } from '../util/tooltip/translate';
import { usePrefersReducedMotion } from '../util/usePrefersReducedMotion';

export type TooltipBoundingBoxProps = {
  active: boolean;
  allowEscapeViewBox: AllowInDimension;
  animationDuration: AnimationDuration;
  animationEasing: EasingInput;
  children: React.ReactNode;
  coordinate: Coordinate | PolarCoordinate | undefined;
  hasPayload: boolean;
  isAnimationActive: boolean | 'auto';
  isFollowingMouse: boolean;
  offset: number | Coordinate;
  position: Partial<Coordinate> | undefined;
  reverseDirection: AllowInDimension;
  useTranslate3d: boolean;
  viewBox: CartesianViewBox;
  wrapperStyle: CSSProperties;
  lastBoundingBox: Size | null;
  innerRef: SetMeasuredElement;
  hasPortalFromProps: boolean;
};

function resolveTransitionProperty(args: {
  prefersReducedMotion: boolean;
  isAnimationActive: boolean | 'auto';
  active: boolean;
  animationDuration: number;
  animationEasing: EasingInput;
}): `transform ${number}ms ${string}` | undefined {
  if (args.prefersReducedMotion && args.isAnimationActive === 'auto') {
    return undefined;
  }
  if (args.isAnimationActive && args.active) {
    const easing = typeof args.animationEasing === 'string' ? args.animationEasing : 'ease';
    return `transform ${args.animationDuration}ms ${easing}`;
  }
  return undefined;
}

type LastSide = {
  isOnOtherSide: AllowInDimension;
  reverseDirection: AllowInDimension;
  tooltipBox: Size | null;
  viewBox: CartesianViewBox;
};

const NO_SIDE: LastSide = { isOnOtherSide: {}, reverseDirection: {}, tooltipBox: null, viewBox: {} };

/**
 * The wrapper can measure 0x0 while its content renders nothing,
 * for example a custom `content` that returns `null` while the Tooltip is inactive.
 *
 * @param box the last measured bounding box of the wrapper
 * @returns true if the box has both width and height
 */
function hasSize(box: Size | null): box is Size {
  return box != null && box.width > 0 && box.height > 0;
}

function TooltipBoundingBoxImpl(props: TooltipBoundingBoxProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [state, setState] = React.useState(() => ({
    dismissed: false,
    dismissedAtCoordinate: { x: 0, y: 0 },
  }));

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setState({
          dismissed: true,
          dismissedAtCoordinate: {
            x: props.coordinate?.x ?? 0,
            y: props.coordinate?.y ?? 0,
          },
        });
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [props.coordinate?.x, props.coordinate?.y]);

  if (
    state.dismissed &&
    ((props.coordinate?.x ?? 0) !== state.dismissedAtCoordinate.x ||
      (props.coordinate?.y ?? 0) !== state.dismissedAtCoordinate.y)
  ) {
    setState({ ...state, dismissed: false });
  }

  /*
   * Without a size, the tooltip cannot be positioned and the wrapper would lose its transform,
   * so the next time the tooltip shows it would animate in from the top left corner.
   * Keep positioning with the last size that had content instead.
   */
  const [lastBoxWithSize, setLastBoxWithSize] = React.useState<Size | null>(null);
  if (hasSize(props.lastBoundingBox) && props.lastBoundingBox !== lastBoxWithSize) {
    setLastBoxWithSize(props.lastBoundingBox);
  }
  const tooltipBox: Size | null = hasSize(props.lastBoundingBox) ? props.lastBoundingBox : lastBoxWithSize;

  const [lastSide, setLastSide] = React.useState(NO_SIDE);
  const isFollowing = props.isFollowingMouse && props.active && props.hasPayload;
  const canStay =
    isFollowing &&
    lastSide.tooltipBox === tooltipBox &&
    lastSide.viewBox === props.viewBox &&
    lastSide.reverseDirection.x === props.reverseDirection.x &&
    lastSide.reverseDirection.y === props.reverseDirection.y;
  const { cssClasses, cssProperties, isOnOtherSide } = getTooltipTranslate({
    allowEscapeViewBox: props.allowEscapeViewBox,
    coordinate: props.coordinate,
    isOnOtherSide: canStay ? lastSide.isOnOtherSide : undefined,
    offsetLeft: typeof props.offset === 'number' ? props.offset : props.offset.x,
    offsetTop: typeof props.offset === 'number' ? props.offset : props.offset.y,
    position: props.position,
    reverseDirection: props.reverseDirection,
    tooltipBox,
    useTranslate3d: props.useTranslate3d,
    viewBox: props.viewBox,
  });
  const isSameSide = lastSide.isOnOtherSide.x === isOnOtherSide.x && lastSide.isOnOtherSide.y === isOnOtherSide.y;
  if (isFollowing && !(canStay && isSameSide)) {
    setLastSide({ isOnOtherSide, reverseDirection: props.reverseDirection, tooltipBox, viewBox: props.viewBox });
  } else if (!isFollowing && lastSide !== NO_SIDE) {
    setLastSide(NO_SIDE);
  }
  const positionStyle: CSSProperties = props.hasPortalFromProps
    ? {}
    : {
        transition: resolveTransitionProperty({
          prefersReducedMotion,
          isAnimationActive: props.isAnimationActive,
          active: props.active,
          animationDuration: props.animationDuration,
          animationEasing: props.animationEasing,
        }),
        ...cssProperties,
        pointerEvents: 'none',
        position: 'absolute',
        top: 0,
        left: 0,
      };
  const outerStyle: CSSProperties = {
    ...positionStyle,
    visibility: !state.dismissed && props.active && props.hasPayload ? 'visible' : 'hidden',
    ...props.wrapperStyle,
  };
  return (
    <div
      // @ts-expect-error TypeScript library does not recognize xmlns attribute, but it's required for an HTML chunk inside SVG.
      xmlns="http://www.w3.org/1999/xhtml"
      tabIndex={-1}
      className={cssClasses}
      style={outerStyle}
      ref={props.innerRef}
    >
      {props.children}
    </div>
  );
}

export const TooltipBoundingBox = React.memo(TooltipBoundingBoxImpl);
