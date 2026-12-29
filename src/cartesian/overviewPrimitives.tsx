import * as React from 'react';
import { ReactElement, SVGAttributes } from 'react';

export type TravellerProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  fill?: SVGAttributes<SVGElement>['fill'];
  stroke?: SVGAttributes<SVGElement>['stroke'];
};

/**
 * @since 3.11
 * @public
 */
export type BrushTravellerType = ReactElement<SVGElement> | ((props: TravellerProps) => ReactElement<SVGElement>);

export function DefaultTraveller({
  x,
  y,
  width,
  height,
  stroke,
  orientation = 'horizontal',
}: TravellerProps & { orientation?: 'horizontal' | 'vertical' }) {
  if (orientation === 'vertical') {
    const lineX = Math.floor(x + width / 2) - 1;
    return (
      <>
        <rect x={x} y={y} width={width} height={height} fill={stroke} stroke="none" />
        <line x1={lineX} y1={y + 1} x2={lineX} y2={y + height - 1} fill="none" stroke="#fff" />
        <line x1={lineX + 2} y1={y + 1} x2={lineX + 2} y2={y + height - 1} fill="none" stroke="#fff" />
      </>
    );
  }

  const lineY = Math.floor(y + height / 2) - 1;
  return (
    <>
      <rect x={x} y={y} width={width} height={height} fill={stroke} stroke="none" />
      <line x1={x + 1} y1={lineY} x2={x + width - 1} y2={lineY} fill="none" stroke="#fff" />
      <line x1={x + 1} y1={lineY + 2} x2={x + width - 1} y2={lineY + 2} fill="none" stroke="#fff" />
    </>
  );
}

export function OverviewBackground({
  x,
  y,
  width,
  height,
  fill,
  stroke,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string | undefined;
  stroke: string | undefined;
}) {
  return <rect stroke={stroke} fill={fill} x={x} y={y} width={width} height={height} />;
}
