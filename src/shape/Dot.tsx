import * as React from 'react';
import { clsx } from '../util/clsx';
import { RechartsFill } from '../fill/RechartsFill';
import { FillObjectPaint, getShapeBounds } from '../fill/fillDefinitions';
import { PresentationAttributesWithProps, adaptEventHandlers } from '../util/types';

import { svgPropertiesNoEvents } from '../util/svgPropertiesNoEvents';
import { isNumber } from '../util/DataUtils';

interface DotProps {
  /**
   * The fill of the dot. Either a color string, or a {@link RechartsFill} object with an SVG definition,
   * such as a pattern or a gradient. Recharts renders the definition with a unique ID.
   * Set the `color` of the fill object: there is no theme color to fall back to.
   *
   * @since 3.11
   * @example <Dot fill={{ color: 'blue', definition: pattern(patterns.diagonal) }} />
   */
  fill?: string | RechartsFill;
  className?: string;
  /**
   * The x-coordinate of center in pixels.
   */
  cx?: number;
  /**
   * The y-coordinate of center in pixels.
   */
  cy?: number;
  /**
   * The radius in pixels. A number and its numeric string representation, such as `5` and `"5"`,
   * give the same radius. Strings with units, such as `"5px"`, are not supported.
   */
  r?: number | string;
  /**
   * Applies to the dots of a Line or an Area that is clipped: when the chart is zoomed, or when an axis
   * has `allowDataOverflow`.
   *
   * By default, the dots are clipped exactly at the plot area, like the line or area itself, so a dot on
   * a data point at the edge is cut in half. Set `clipDot` to `false` to draw such dots whole: they reach
   * past the plot area by half a dot, along the clipped dimensions only.
   */
  clipDot?: boolean;
}

/**
 * @public
 */
export type Props = Omit<PresentationAttributesWithProps<DotProps, SVGCircleElement>, 'fill'> & DotProps;

/**
 * Reads `clipDot` from a `dot` or `activeDot` option. Only an object of dot props can set it: a
 * component, a render function or an element draws its dot as it likes and keeps the default.
 * @param option the `dot` or `activeDot` option of a graphical item
 * @returns false if the option is an object that sets `clipDot: false`, otherwise true
 */
export function readClipDot(option: unknown): boolean {
  return !(
    typeof option === 'object' &&
    option != null &&
    !React.isValidElement(option) &&
    Reflect.get(option, 'clipDot') === false
  );
}

/**
 * The props of the inner renderer, which gets the `fill` as a color or a `url(#…)` reference.
 */
type StringFillProps = Omit<Props, 'fill'> & { fill?: string };

const parseRadius = (r: string): number | undefined => {
  const radius = Number(r);
  return r.trim() !== '' && Number.isFinite(radius) ? radius : undefined;
};

const DotImpl: React.FC<StringFillProps> = props => {
  const { cx, cy, r, className } = props;
  const layerClass = clsx('recharts-dot', className);
  // `r` may be given as a string, like the other SVG attributes.
  const radius = typeof r === 'string' ? parseRadius(r) : r;

  if (isNumber(cx) && isNumber(cy) && isNumber(radius)) {
    return (
      <circle
        {...svgPropertiesNoEvents(props)}
        {...adaptEventHandlers(props)}
        className={layerClass}
        cx={cx}
        cy={cy}
        r={radius}
      />
    );
  }

  return null;
};

/**
 * Draws an SVG circle centered at `(cx, cy)` with radius `r`. All three values are required
 * to draw the circle. For example, `<Dot cx={100} cy={50} r={5} />` draws a circle
 * 10 pixels across, centered 100 pixels from the left and 50 pixels from the top of the SVG.
 *
 * Use {@link ReferenceDot} to position a dot using data values on the chart axes.
 *
 * @param props
 * @constructor
 * @public
 */
export const Dot = (props: Props) => {
  const { fill } = props;
  // spreading all props first keeps `fill` in its place among the attributes
  return fill != null && typeof fill === 'object' ? (
    <FillObjectPaint fill={fill} bounds={getShapeBounds(2 * Number(props.r), 2 * Number(props.r))}>
      {paint => <DotImpl {...props} fill={paint} />}
    </FillObjectPaint>
  ) : (
    <DotImpl {...props} fill={fill} />
  );
};
