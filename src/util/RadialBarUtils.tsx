import * as React from 'react';
import { RadialBarDataItem, RadialBarProps } from '../polar/RadialBar';
import { Sector } from '../shape/Sector';
import { ShapeAnimationProps } from './types';
import { getPercentValue, isPercent } from './DataUtils';
import { Shape } from './ActiveShapeUtils';

export const defaultRadialBarShape = Sector;

/**
 * @param cornerRadius number of pixels, or a percentage of the sector thickness
 * @param sector its thickness is the difference between the outer and the inner radius
 * @returns number of pixels
 */
export function parseCornerRadius(
  cornerRadius: string | number | undefined,
  sector: { innerRadius: number; outerRadius: number },
): number | undefined {
  if (isPercent(cornerRadius)) {
    return getPercentValue(cornerRadius, sector.outerRadius - sector.innerRadius);
  }
  if (typeof cornerRadius === 'string') {
    return parseFloat(cornerRadius);
  }

  return cornerRadius;
}

/**
 * @since 3.8
 * @public
 */
export interface RadialBarSectorProps extends RadialBarDataItem, ShapeAnimationProps {
  index: number;
  isActive: boolean;
}

type RadialBarSectorComponentProps = RadialBarSectorProps & {
  option: Exclude<RadialBarProps['shape'], undefined> | RadialBarProps['activeShape'];
};

export function RadialBarSector({ option, ...shapeProps }: RadialBarSectorComponentProps) {
  return (
    <Shape<RadialBarSectorProps, SVGPathElement>
      option={option}
      DefaultShape={defaultRadialBarShape}
      shapeProps={shapeProps}
    />
  );
}
