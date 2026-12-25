import * as React from 'react';
import { ReactElement, useEffect } from 'react';
import { clsx } from '../util/clsx';
import { Layer } from '../container/Layer';
import { Dot, Props as DotProps } from '../shape/Dot';
import { CartesianLabelContextProvider, CartesianLabelFromLabelProp, ImplicitLabelType } from '../component/Label';
import { isNumOrStr } from '../util/DataUtils';
import { isWellBehavedNumber } from '../util/isWellBehavedNumber';
import { IfOverflow, Overflowable } from '../util/IfOverflow';
import { addDot, ReferenceDotSettings, removeDot } from '../state/referenceElementsSlice';
import { useAppDispatch, useAppSelector } from '../state/hooks';
import { selectAxisScale } from '../state/selectors/axisSelectors';
import { useIsPanorama } from '../context/PanoramaContext';
import { ReferenceElementContextProvider } from '../context/referenceElementContext';

import { useClipPathId } from '../container/ClipPathProvider';
import { svgPropertiesAndEvents } from '../util/svgPropertiesAndEvents';
import { RequiresDefaultProps, resolveDefaultProps } from '../util/resolveDefaultProps';
import { AxisId } from '../state/cartesianAxisSlice';
import { ZIndexable, ZIndexLayer } from '../zIndex/ZIndexLayer';
import { DefaultZIndexes } from '../zIndex/DefaultZIndexes';
import { Coordinate } from '../util/types';
import { CartesianScaleHelperImpl } from '../util/scale/CartesianScaleHelper';
import { ColorStyles2D, useThemeFillObject, withFillColor } from '../theme/themeFill';
import { useBackwardsCompatibleTheme } from '../theme/useBackwardsCompatibleTheme';
import { RechartsFill } from '../fill/RechartsFill';
import { splitFill, useFillPaint } from '../fill/fillDefinitions';

type ReferenceCoordinateValue = number | string;

interface ReferenceDotProps<
  XValueType extends ReferenceCoordinateValue = any,
  YValueType extends ReferenceCoordinateValue = any,
>
  extends Overflowable, ZIndexable {
  /**
   * The fill of the dot. Either a color string, or a {@link RechartsFill} object with an SVG definition,
   * such as a pattern or a gradient. Recharts renders the definition with a unique ID.
   * If the fill object has no `color`, the definition gets the theme color.
   *
   * @example <ReferenceDot x={1} y={2} fill={{ definition: linearGradient(gradients.fadeDown) }} />
   */
  fill?: string | RechartsFill;
  /**
   * The radius of the dot in pixels.
   *
   * @defaultValue 10
   */
  r?: number;
  /**
   * The x-coordinate of the center of the dot.
   *
   * This value is using your chart's domain, so you will provide a data value instead of a pixel value.
   * ReferenceDot will internally calculate the correct pixel position.
   *
   * @example <ReferenceDot x="January" y="2026" />
   */
  x?: XValueType;
  /**
   * The y-coordinate of the center of the dot.
   *
   * This value is using your chart's domain, so you will provide a data value instead of a pixel value.
   * ReferenceDot will internally calculate the correct pixel position.
   *
   * @example <ReferenceDot x="January" y="2026" />
   */
  y?: YValueType;

  className?: number | string;
  /**
   * The id of y-axis which is corresponding to the data.
   * Required when there are multiple YAxes.
   *
   * @defaultValue 0
   */
  yAxisId?: number | string;
  /**
   * The id of x-axis which is corresponding to the data.
   * Required when there are multiple XAxes.
   *
   * @defaultValue 0
   */
  xAxisId?: number | string;
  /**
   * If set a ReactElement, the shape of dot can be customized.
   * If set a function, the function will be called to render customized shape.
   */
  shape?: ReactElement<SVGElement> | ((props: DotProps) => ReactElement<SVGElement>);
  /**
   * Renders a single label.
   *
   * - `false`: no labels are rendered
   * - `string` | `number`: the content of the label
   * - `object`: the props of a single Label component, such as `value` and `position`
   * - `ReactElement`: a custom SVG label element, such as `<text>` or `<g>`.
   *   HTML elements such as `<div>` are not valid inside the chart SVG and may trigger React DOM warnings.
   * - `function`: a render function of custom label
   *
   * @defaultValue false
   *
   * @example <ReferenceDot x={10} y={20} label={{ value: 'Target', position: 'top' }} />
   */
  label?: ImplicitLabelType;

  /**
   * Z-Index of this component and its children. The higher the value,
   * the more on top it will be rendered.
   * Components with higher zIndex will appear in front of components with lower zIndex.
   * If undefined or 0, the content is rendered in the default layer without portals.
   *
   * @since 3.4
   * @defaultValue 600
   * @see {@link https://recharts.github.io/en-US/guide/zIndex/ Z-Index and layers guide}
   */
  zIndex?: number;

  /**
   * The customized event handler of click in this chart.
   */
  onClick?: (dotProps: DotProps, e: React.MouseEvent<SVGCircleElement>) => void;
  /**
   * The customized event handler of mousedown in this chart.
   */
  onMouseDown?: (dotProps: DotProps, e: React.MouseEvent<SVGCircleElement>) => void;
  /**
   * The customized event handler of mouseup in this chart.
   */
  onMouseUp?: (dotProps: DotProps, e: React.MouseEvent<SVGCircleElement>) => void;
  /**
   * The customized event handler of mouseover in this chart.
   */
  onMouseOver?: (dotProps: DotProps, e: React.MouseEvent<SVGCircleElement>) => void;
  /**
   * The customized event handler of mouseout in this chart.
   */
  onMouseOut?: (dotProps: DotProps, e: React.MouseEvent<SVGCircleElement>) => void;
  /**
   * The customized event handler of mouseenter in this chart.
   */
  onMouseEnter?: (dotProps: DotProps, e: React.MouseEvent<SVGCircleElement>) => void;
  /**
   * The customized event handler of mousemove in this chart.
   */
  onMouseMove?: (dotProps: DotProps, e: React.MouseEvent<SVGCircleElement>) => void;
  /**
   * The customized event handler of mouseleave in this chart.
   */
  onMouseLeave?: (dotProps: DotProps, e: React.MouseEvent<SVGCircleElement>) => void;
}

/**
 * @public
 */
export type Props<
  XValueType extends ReferenceCoordinateValue = any,
  YValueType extends ReferenceCoordinateValue = any,
> = Omit<DotProps, 'cx' | 'cy' | 'clipDot' | 'dangerouslySetInnerHTML' | 'fill'> &
  ReferenceDotProps<XValueType, YValueType>;

/**
 * Props after the fill object is split off: `fill` is the base color.
 */
type StringFillProps = Omit<Props, 'fill'> & { fill?: string };

const useCoordinate = (
  x: number | string | undefined,
  y: number | string | undefined,
  xAxisId: AxisId,
  yAxisId: AxisId,
  ifOverflow: IfOverflow,
): Coordinate | null => {
  const isX = isNumOrStr(x);
  const isY = isNumOrStr(y);
  const isPanorama = useIsPanorama();
  const xAxisScale = useAppSelector(state => selectAxisScale(state, 'xAxis', xAxisId, isPanorama));
  const yAxisScale = useAppSelector(state => selectAxisScale(state, 'yAxis', yAxisId, isPanorama));

  if (!isX || !isY || xAxisScale == null || yAxisScale == null) {
    return null;
  }

  const scales = new CartesianScaleHelperImpl({ x: xAxisScale, y: yAxisScale });

  const cx = xAxisScale.map(x, { position: 'middle' });
  const cy = yAxisScale.map(y, { position: 'middle' });
  // don't render the dot if the scale can't compute a result that makes sense
  if (!isWellBehavedNumber(cx) || !isWellBehavedNumber(cy)) {
    return null;
  }

  const result: Coordinate = { x: cx, y: cy };

  if (ifOverflow === 'discard' && !scales.isInRange(result)) {
    return null;
  }

  return result;
};

function ReportReferenceDot(props: ReferenceDotSettings): null {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(addDot(props));
    return () => {
      dispatch(removeDot(props));
    };
  });
  return null;
}

const renderDot = (option: Props['shape'], props: DotProps) => {
  let dot;

  if (React.isValidElement(option)) {
    // @ts-expect-error element cloning is not typed
    dot = React.cloneElement(option, props);
  } else if (typeof option === 'function') {
    dot = option(props);
  } else {
    dot = <Dot {...props} cx={props.cx} cy={props.cy} className="recharts-reference-dot-dot" />;
  }

  return dot;
};

function ReferenceDotImpl(
  props: PropsWithDefaults & { paintFill: string | undefined; fillDefinition: React.ReactNode },
) {
  const { x, y, r } = props;
  const clipPathId = useClipPathId();

  const coordinate = useCoordinate(x, y, props.xAxisId, props.yAxisId, props.ifOverflow);

  if (!coordinate) {
    return null;
  }

  const { x: cx, y: cy } = coordinate;

  const { shape, className, ifOverflow } = props;

  const clipPath = ifOverflow === 'hidden' ? `url(#${clipPathId})` : undefined;

  const dotProps: DotProps = {
    clipPath,
    ...svgPropertiesAndEvents(props),
    fill: props.paintFill,
    cx: cx ?? undefined,
    cy: cy ?? undefined,
  };

  return (
    <ZIndexLayer zIndex={props.zIndex}>
      <Layer className={clsx('recharts-reference-dot', className)}>
        {props.fillDefinition != null && <defs>{props.fillDefinition}</defs>}
        {renderDot(shape, dotProps)}
        <CartesianLabelContextProvider
          x={cx - r}
          y={cy - r}
          width={2 * r}
          height={2 * r}
          upperWidth={2 * r}
          lowerWidth={2 * r}
        >
          <CartesianLabelFromLabelProp label={props.label} />
          <ReferenceElementContextProvider
            x1={cx}
            y1={cy}
            x2={cx}
            y2={cy}
            radius={r}
            isClipped={ifOverflow === 'hidden'}
          >
            {props.children}
          </ReferenceElementContextProvider>
        </CartesianLabelContextProvider>
      </Layer>
    </ZIndexLayer>
  );
}

export const referenceDotDefaultProps = {
  ifOverflow: 'discard',
  xAxisId: 0,
  yAxisId: 0,
  r: 10,
  label: false,
  zIndex: DefaultZIndexes.scatter,
} as const satisfies Partial<Props>;

const defaultLegacyReferenceDotThemeProps: ColorStyles2D = {
  fill: '#fff',
  stroke: '#ccc',
  fillOpacity: 1,
  strokeWidth: 1,
};

type PropsWithDefaults = RequiresDefaultProps<StringFillProps, typeof referenceDotDefaultProps>;

/**
 * Draws a circle on the chart to highlight a specific point.
 *
 * This component, unlike {@link Dot} or {@link https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/circle circle}, is aware of the cartesian coordinate system,
 * so you specify its center by using data coordinates instead of pixels.
 *
 * ReferenceDot will calculate the pixels based on the provided data coordinates.
 *
 * If you prefer to render dots using pixels rather than data coordinates,
 * consider using the {@link Dot} component instead.
 *
 * @provides CartesianLabelContext
 * @provides ReferenceElementContext
 * @consumes CartesianChartContext
 * @public
 */
export function ReferenceDot<
  XValueType extends ReferenceCoordinateValue = any,
  YValueType extends ReferenceCoordinateValue = any,
>(propsWithFillObject: Props<XValueType, YValueType>) {
  // From here on, `fill` is the base color
  const outsideProps: StringFillProps = { ...propsWithFillObject, fill: splitFill(propsWithFillObject.fill).color };
  const themeProps = useBackwardsCompatibleTheme(
    theme => withFillColor(theme.reference),
    outsideProps,
    defaultLegacyReferenceDotThemeProps,
  );
  const props: PropsWithDefaults = resolveDefaultProps({ ...outsideProps, ...themeProps }, referenceDotDefaultProps);
  const { x, y, r, ifOverflow, yAxisId, xAxisId } = props;
  // Without a fill of its own, the dot paints with the fill object of the theme, if there is one
  const themeFillObject = useThemeFillObject(theme => theme.reference);
  // the definition paints one circle
  const { paint, definition } = useFillPaint(
    propsWithFillObject.fill ?? themeFillObject,
    props.fill,
    'recharts-reference-dot-fill',
    { width: 2 * r, height: 2 * r },
  );
  return (
    <>
      <ReportReferenceDot y={y} x={x} r={r} yAxisId={yAxisId} xAxisId={xAxisId} ifOverflow={ifOverflow} />
      <ReferenceDotImpl {...props} paintFill={paint} fillDefinition={definition} />
    </>
  );
}

ReferenceDot.displayName = 'ReferenceDot';
