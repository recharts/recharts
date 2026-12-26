import * as React from 'react';
import { ActiveShape, DataKey, ShapeAnimationProps } from './types';
import { Rectangle, Props as RectangleProps } from '../shape/Rectangle';
import { BarShapeProps } from '../cartesian/Bar';
import { Shape } from './ActiveShapeUtils';
import { isNan, isNullish, isNumber } from './DataUtils';
import type { BaseAxisWithScale } from '../state/selectors/axisSelectors';

export const defaultBarShape = Rectangle;

export type BarRectangleProps = BarShapeProps & {
  option: ActiveShape<BarShapeProps, SVGPathElement>;
  onMouseEnter?: (e: React.MouseEvent<SVGPathElement, MouseEvent>) => void;
  onMouseLeave?: (e: React.MouseEvent<SVGPathElement, MouseEvent>) => void;
  onClick?: (e: React.MouseEvent<SVGPathElement, MouseEvent>) => void;
  dataKey: DataKey<unknown> | undefined;
} & ShapeAnimationProps &
  Omit<RectangleProps, 'onAnimationStart' | 'onAnimationEnd'>;

type BarRectangleShapeProps = Omit<BarRectangleProps, 'option'>;

export function BarRectangle({ option, ...shapeProps }: BarRectangleProps) {
  return (
    <Shape<BarRectangleShapeProps, SVGPathElement>
      option={option}
      DefaultShape={defaultBarShape}
      shapeProps={shapeProps}
      activeClassName="recharts-active-bar"
      inActiveClassName="recharts-inactive-bar"
    />
  );
}

/**
 * @since 3.11
 * @public
 */
export type MinPointSize = number | ((value: number | undefined | null, index: number) => number);

/**
 * Safely gets minPointSize from the minPointSize prop if it is a function
 * @param minPointSize minPointSize as passed to the Bar component
 * @returns minPointSize
 * @throws when minPointSize is a function and the value is neither a number nor null/undefined
 */
export const minPointSizeCallback =
  (minPointSize: MinPointSize) =>
  (value: unknown, index: number): number => {
    if (isNumber(minPointSize)) return minPointSize;
    if (isNumber(value) || isNullish(value)) {
      return minPointSize(value, index);
    }

    throw new Error(
      `minPointSize callback function received a value with type of ${typeof value}. Currently only numbers or null/undefined are supported.`,
    );
  };

function resolveEndpointScale(
  scale: BaseAxisWithScale['scale'],
  rawEndpoint: unknown,
  mappedValue: number | undefined,
): number | undefined {
  if (mappedValue != null && !isNan(mappedValue)) {
    return mappedValue;
  }
  if (!isNumber(rawEndpoint)) {
    return undefined;
  }
  const domain = scale.domain();
  if (domain.length !== 2 || !isNumber(domain[0]) || !isNumber(domain[1])) {
    return undefined;
  }
  const minDomain = Math.min(domain[0], domain[1]);
  const maxDomain = Math.max(domain[0], domain[1]);
  if (rawEndpoint < minDomain) {
    return scale.map(minDomain);
  }
  if (rawEndpoint > maxDomain) {
    return scale.map(maxDomain);
  }
  return undefined;
}

export function mapBarValueRange(
  scale: BaseAxisWithScale['scale'],
  value: ReadonlyArray<unknown>,
): [number, number] | null {
  const rawBaseValueScale = scale.map(value[0]);
  const rawCurrentValueScale = scale.map(value[1]);
  const isBaseValid = rawBaseValueScale != null && !isNan(rawBaseValueScale);
  const isCurrentValid = rawCurrentValueScale != null && !isNan(rawCurrentValueScale);
  const baseValueScale = resolveEndpointScale(scale, value[0], rawBaseValueScale);
  const currentValueScale = resolveEndpointScale(scale, value[1], rawCurrentValueScale);
  if (
    baseValueScale == null ||
    isNan(baseValueScale) ||
    currentValueScale == null ||
    isNan(currentValueScale) ||
    (!isBaseValid && !isCurrentValid && baseValueScale === currentValueScale)
  ) {
    return null;
  }
  return [baseValueScale, currentValueScale];
}
