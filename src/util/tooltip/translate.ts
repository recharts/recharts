import { CSSProperties } from 'react';
import { clsx } from '../clsx';
import { isNumber } from '../DataUtils';
import { Coordinate, CartesianViewBox, AllowInDimension } from '../types';

export type Dimension2D = 'x' | 'y';

const CSS_CLASS_PREFIX = 'recharts-tooltip-wrapper';

const TOOLTIP_HIDDEN: CSSProperties = { visibility: 'hidden' };
const EXTRA_ROOM_TO_GO_BACK = 20;

export function getTooltipCSSClassName({
  coordinate,
  translateX,
  translateY,
}: {
  translateX: number | undefined;
  translateY: number | undefined;
  coordinate: Partial<Coordinate> | undefined;
}): string {
  return clsx(CSS_CLASS_PREFIX, {
    [`${CSS_CLASS_PREFIX}-right`]:
      isNumber(translateX) && coordinate && isNumber(coordinate.x) && translateX >= coordinate.x,
    [`${CSS_CLASS_PREFIX}-left`]:
      isNumber(translateX) && coordinate && isNumber(coordinate.x) && translateX < coordinate.x,
    [`${CSS_CLASS_PREFIX}-bottom`]:
      isNumber(translateY) && coordinate && isNumber(coordinate.y) && translateY >= coordinate.y,
    [`${CSS_CLASS_PREFIX}-top`]:
      isNumber(translateY) && coordinate && isNumber(coordinate.y) && translateY < coordinate.y,
  });
}

/**
 * Keeps the tooltip inside the viewBox.
 *
 * The start edge always applies.
 * The end edge applies only when the tooltip fits in the viewBox.
 * A tooltip that is larger than the viewBox keeps its start edge visible.
 *
 * The end edge is necessary because the coordinate can be outside the viewBox.
 * For example, the tooltip keeps its last coordinate after the mouse leaves the chart.
 * If the chart then gets smaller, that coordinate can be after the new end of the viewBox.
 * Without the end edge, the hidden tooltip stays there and makes the page scroll.
 */
function clampToViewBox(
  translate: number,
  viewBoxStart: number,
  viewBoxDimension: number | undefined,
  tooltipDimension: number,
): number {
  if (viewBoxDimension != null && tooltipDimension <= viewBoxDimension) {
    const maxTranslate = viewBoxStart + viewBoxDimension - tooltipDimension;
    return Math.max(Math.min(translate, maxTranslate), viewBoxStart);
  }
  return Math.max(translate, viewBoxStart);
}

export function getTooltipTranslateXY({
  allowEscapeViewBox,
  coordinate,
  isOnOtherSide = false,
  key,
  offset,
  position,
  reverseDirection,
  tooltipDimension,
  viewBox,
  viewBoxDimension,
}: {
  allowEscapeViewBox: AllowInDimension;
  coordinate: Coordinate;
  isOnOtherSide?: boolean;
  key: Dimension2D;
  offset: number;
  position: Partial<Coordinate> | undefined;
  reverseDirection: AllowInDimension;
  tooltipDimension: number;
  viewBox: CartesianViewBox;
  viewBoxDimension: number | undefined;
}): { translate: number; isOnOtherSide: boolean } {
  if (position && isNumber(position[key])) {
    return { translate: position[key], isOnOtherSide: false };
  }

  const negative = coordinate[key] - tooltipDimension - (offset > 0 ? offset : 0);
  const positive = coordinate[key] + offset;

  if (allowEscapeViewBox[key]) {
    return { translate: reverseDirection[key] ? negative : positive, isOnOtherSide: false };
  }

  const viewBoxKey = viewBox[key];
  if (viewBoxKey == null) {
    return { translate: 0, isOnOtherSide: false };
  }

  const extraRoom = isOnOtherSide ? EXTRA_ROOM_TO_GO_BACK : 0;

  if (reverseDirection[key]) {
    const tooltipBoundary = negative - extraRoom;
    const viewBoxBoundary = viewBoxKey;
    const goesToOtherSide = tooltipBoundary < viewBoxBoundary;
    const translate = goesToOtherSide ? positive : negative;
    return {
      translate: clampToViewBox(translate, viewBoxKey, viewBoxDimension, tooltipDimension),
      isOnOtherSide: goesToOtherSide,
    };
  }

  if (viewBoxDimension == null) {
    return { translate: 0, isOnOtherSide: false };
  }
  const tooltipBoundary = positive + tooltipDimension + extraRoom;
  const viewBoxBoundary = viewBoxKey + viewBoxDimension;
  const goesToOtherSide = tooltipBoundary > viewBoxBoundary;
  const translate = goesToOtherSide ? negative : positive;
  return {
    translate: clampToViewBox(translate, viewBoxKey, viewBoxDimension, tooltipDimension),
    isOnOtherSide: goesToOtherSide,
  };
}

export function getTransformStyle({
  translateX,
  translateY,
  useTranslate3d,
}: {
  useTranslate3d: boolean;
  translateX: number;
  translateY: number;
}): CSSProperties {
  return {
    transform: useTranslate3d
      ? `translate3d(${translateX}px, ${translateY}px, 0)`
      : `translate(${translateX}px, ${translateY}px)`,
  };
}

export function getTooltipTranslate({
  allowEscapeViewBox,
  coordinate,
  isOnOtherSide = {},
  offsetTop,
  offsetLeft,
  position,
  reverseDirection,
  tooltipBox,
  useTranslate3d,
  viewBox,
}: {
  allowEscapeViewBox: AllowInDimension;
  coordinate: Coordinate | undefined;
  isOnOtherSide?: AllowInDimension;
  offsetTop: number;
  offsetLeft: number;
  position: Partial<Coordinate> | undefined;
  reverseDirection: AllowInDimension;
  tooltipBox: { width: number; height: number } | null;
  useTranslate3d: boolean;
  viewBox: CartesianViewBox;
}): { cssProperties: CSSProperties; cssClasses: string; isOnOtherSide: AllowInDimension } {
  let cssProperties: CSSProperties, translateX: number | undefined, translateY: number | undefined;
  let nextIsOnOtherSide = isOnOtherSide;
  if (tooltipBox && tooltipBox.height > 0 && tooltipBox.width > 0 && coordinate) {
    const x = getTooltipTranslateXY({
      allowEscapeViewBox,
      coordinate,
      isOnOtherSide: isOnOtherSide.x,
      key: 'x',
      offset: offsetLeft,
      position,
      reverseDirection,
      tooltipDimension: tooltipBox.width,
      viewBox,
      viewBoxDimension: viewBox.width,
    });

    const y = getTooltipTranslateXY({
      allowEscapeViewBox,
      coordinate,
      isOnOtherSide: isOnOtherSide.y,
      key: 'y',
      offset: offsetTop,
      position,
      reverseDirection,
      tooltipDimension: tooltipBox.height,
      viewBox,
      viewBoxDimension: viewBox.height,
    });
    translateX = x.translate;
    translateY = y.translate;
    nextIsOnOtherSide = { x: x.isOnOtherSide, y: y.isOnOtherSide };
    cssProperties = getTransformStyle({
      translateX,
      translateY,
      useTranslate3d,
    });
  } else {
    cssProperties = TOOLTIP_HIDDEN;
  }
  return {
    cssProperties,
    cssClasses: getTooltipCSSClassName({
      translateX,
      translateY,
      coordinate,
    }),
    isOnOtherSide: nextIsOnOtherSide,
  };
}
