import * as React from 'react';
import { ActiveShape, DataKey, ShapeAnimationProps } from './types';
import { Rectangle, Props as RectangleProps } from '../shape/Rectangle';
import { BarShapeProps } from '../cartesian/Bar';
import { Shape } from './ActiveShapeUtils';
import { getValueByDataKey } from './ChartUtils';
import { isNan, isNullish, isNumber } from './DataUtils';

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

/**
 * In a stack, the coordinates of a segment include all the segments before it, and a missing value has the same
 * coordinates as a zero. So the minimum size has to be decided from the value in the data.
 * @param minPointSize minPointSize as passed to the Bar component
 * @param entry the data entry that the segment represents
 * @param dataKey dataKey of the Bar component
 * @param index index of the entry in the data of the Bar component
 * @returns minimum size of the segment. It is 0 for a value that is missing or not a number, because there is nothing to enlarge.
 */
export function getMinPointSizeOfStackedBar(
  minPointSize: MinPointSize,
  entry: unknown,
  dataKey: DataKey<unknown> | undefined,
  index: number,
): number {
  if (minPointSize === 0) {
    // This is the default, so do not read the data for nothing
    return 0;
  }
  const dataValue: unknown = getValueByDataKey(entry, dataKey);
  // The same definition of a range as in `getStackedData`
  const isRange =
    Array.isArray(dataValue) && dataValue.length === 2 && isNumber(dataValue[0]) && isNumber(dataValue[1]);
  const value: unknown = isRange ? dataValue[1] : dataValue;
  if (isNullish(value)) {
    return 0;
  }
  // Stacks accept numeric strings
  const numericValue = Number(value);
  if (isNan(numericValue)) {
    return 0;
  }
  return minPointSizeCallback(minPointSize)(numericValue, index);
}
