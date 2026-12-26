import * as React from 'react';
import { MutableRefObject, PureComponent, ReactElement, ReactNode, useCallback, useMemo, useRef } from 'react';
import { once } from 'es-toolkit';
import { BaseLineType, CurveType, Props as CurveProps } from '../shape/Curve';
import { Layer } from '../container/Layer';
import {
  CartesianLabelListContextProvider,
  CartesianLabelListEntry,
  ImplicitLabelListType,
  LabelListFromLabelProp,
  SetLabelListClipArea,
} from '../component/LabelList';
import { Dots, DotsDotProps } from '../component/Dots';
import { getLegendPayloadDot, getNoDotsLegendType } from '../shape/DotSymbol';
import { interpolate, isNan, isNullish, isNumber, noop } from '../util/DataUtils';
import {
  getCateCoordinateOfLine,
  getNormalizedStackId,
  getTooltipNameProp,
  getValueByDataKey,
  StackId,
} from '../util/ChartUtils';
import {
  ActiveDotType,
  ActiveShape,
  AnimationDuration,
  CartesianLayout,
  ValueAxisDataConsumer,
  DataKey,
  DataProvider,
  DotType,
  EasingInput,
  LegendType,
  NullableCoordinate,
  TickItem,
  TooltipType,
  TrapezoidViewBox,
} from '../util/types';
import { clsx } from '../util/clsx';
import type { LegendPayload } from '../component/DefaultLegendContent';
import { Formatter } from '../component/DefaultTooltipContent';
import { ActivePoints } from '../component/ActivePoints';
import { TooltipPayloadConfiguration } from '../state/tooltipSlice';
import { SetTooltipEntrySettings } from '../state/SetTooltipEntrySettings';
import { GraphicalItemClipPath, useNeedsClip } from './GraphicalItemClipPath';
import { BaseAxisWithScale } from '../state/selectors/axisSelectors';
import { ChartData } from '../state/chartDataSlice';
import { AreaPointItem, ComputedArea, selectArea } from '../state/selectors/areaSelectors';
import { useIsPanorama } from '../context/PanoramaContext';
import { useCartesianChartLayout, useChartLayout } from '../context/chartLayoutContext';
import { SetLegendPayload } from '../state/SetLegendPayload';
import { useAppSelector } from '../state/hooks';
import { AnimatedItems, AnimationInterpolateFn, useAnimationCallbacks } from '../animation/AnimatedItems';
import { AnimationItem, AnimationMatchByProp, matchAnimationItems, matchByIndex } from '../animation/matchBy';
import { useAnimationStartSnapshot } from '../animation/useAnimationStartSnapshot';
import { RequiresDefaultProps, resolveDefaultProps } from '../util/resolveDefaultProps';
import { usePlotArea } from '../hooks';
import { WithIdRequired, WithoutId } from '../util/useUniqueId';
import { RegisterGraphicalItemId } from '../context/RegisterGraphicalItemId';
import { AreaSettings } from '../state/types/AreaSettings';
import { SetCartesianGraphicalItem } from '../state/SetGraphicalItem';
import { svgPropertiesNoEvents } from '../util/svgPropertiesNoEvents';
import { getMaxDotSize } from '../util/getMaxDotSize';
import { useIsDotOffScreen } from './useIsDotOffScreen';
import { svgPropertiesAndEvents } from '../util/svgPropertiesAndEvents';
import { Shape } from '../util/ActiveShapeUtils';
import { ZIndexable, ZIndexLayer } from '../zIndex/ZIndexLayer';
import { DefaultZIndexes } from '../zIndex/DefaultZIndexes';
import { propsAreEqual } from '../util/propsAreEqual';
import { AxisId } from '../state/cartesianAxisSlice';
import { StackDataPoint } from '../util/stacks/stackTypes';
import { AreaRevealShape, AreaRevealShapeProps } from './AreaRevealShape';
import { ColorGraphicalItemStyle, ColorStyles2D } from '../theme/themeFill';
import { RechartsFill } from '../fill/RechartsFill';
import {
  GeometryProjector,
  useZoomAwareAnimation,
  useZoomAwareInterpolator,
  useZoomProjection,
} from '../animation/zoomAnimationRegistry';
import { projectNullablePosition, projectPosition, ZoomProjection } from '../util/zoom/projection';
import { ZoomDimension } from '../state/zoomSlice';
import { FillObjectDefinition, getFillUrl, getSeriesFillId, splitFill } from '../fill/fillDefinitions';
import { useRechartsTheme } from '../theme/RechartsThemeContext';
import { useBackwardsCompatibleTheme } from '../theme/useBackwardsCompatibleTheme';
import { UnthemedColors, useUnthemedColors } from '../theme/dataEntryStyles';
import { useThemedActiveStyles } from '../theme/activeStyles';
import { useGraphicalItemIdentity, useGraphicalItemThemeFill } from '../theme/useGraphicalItemIdentity';
import { useEffectiveDataKey } from '../util/useEffectiveDataKey';
import {
  DataLabelColorsContextProvider,
  DataLabelThemeContextProvider,
  useSeriesDataLabelColors,
  useSeriesLabelThemeResolver,
} from '../theme/labelTheme';

/**
 * @inline
 * @since 3.11
 * @public
 */
export type BaseValue = number | 'dataMin' | 'dataMax';

/**
 * Our base value array has payload in it, and we expose it externally too.
 */
type BaseValueCoordinate<DataPointType = any> = NullableCoordinate & { payload: DataPointType | undefined };

/**
 * Internal props, combination of external props + defaultProps + private Recharts state
 */
interface InternalAreaProps extends ZIndexable {
  /**
   * The base color of the area.
   */
  fill?: string;
  /**
   * The fill object of the area, from props or from the theme. The area shape paints with its definition.
   */
  fillObject?: RechartsFill;
  unthemedColors?: UnthemedColors;
  themedActiveStyles?: ColorStyles2D;
  activeDot: ActiveDotType;
  animationBegin: number;
  animationDuration: AnimationDuration;
  animationEasing: EasingInput;
  animationInterpolateFn: AnimationInterpolateFn<AreaPointItem, CartesianLayout>;
  animationMatchBy: AnimationMatchByProp<AreaPointItem>;
  baseLine: BaseLineType | undefined;

  baseValue?: BaseValue;
  className?: string;
  connectNulls: boolean;
  data?: ChartData;
  dataKey?: DataKey<any>;
  dot: DotType;
  dotFill?: string;
  height: number;
  hide: boolean;

  /**
   * ID is mandatory internally, but optional externally.
   */
  id: string;
  isAnimationActive: boolean | 'auto';
  isRange?: boolean;
  label?: ImplicitLabelListType;
  layout: CartesianLayout;
  left: number;

  legendType: LegendType;
  name?: string | number;
  needClip: boolean;
  onAnimationEnd?: () => void;
  onAnimationStart?: () => void;

  points: ReadonlyArray<AreaPointItem>;
  shape: ActiveShape<CurveProps, SVGPathElement>;
  stackId?: StackId;

  formatter?: Formatter;
  tooltipType?: TooltipType;
  top: number;
  type?: CurveType;
  unit?: string | number;
  width: number;
  xAxisId: string | number;
  yAxisId: string | number;
}

/**
 * External props, intended for end users to fill in
 *
 * The type is exported only so that TypeScript can name it in the declaration files of projects
 * that wrap Recharts components. It is not part of the public API and may change in any release.
 *
 * @internal
 */
export interface AreaProps<DataPointType = any, DataValueType = any>
  extends
    Omit<ColorStyles2D, 'fill'>,
    DataProvider<DataPointType>,
    ValueAxisDataConsumer<DataPointType, DataValueType>,
    ZIndexable {
  /**
   * The fill of the area. Either a color string, or a {@link RechartsFill} object with an SVG definition,
   * such as a pattern or a gradient.
   *
   * With a fill object, Recharts renders the definition with a unique ID, in the chart and in the Legend icon.
   * Tooltip, labels, and dots use the solid `color` of the fill object.
   * If the fill object has no `color`, the area keeps the theme colors and the definition gets the theme color.
   *
   * @example <Area fill="blue" />
   * @example <Area fill={{ definition: pattern(patterns.diagonal) }} />
   * @example <Area fill={{ color: 'blue', definition: linearGradient(gradients.fadeDown) }} />
   */
  fill?: string | RechartsFill;
  /**
   * The active dot is rendered on the closest data point when user interacts with the chart. Options:
   *
   * - `false`: dots do not change on user activity; both active and inactive dots follow the `dot` prop (see below)
   * - `true`: renders the active dot with default settings
   * - `object`: the props of the active dot. This will be merged with the internal calculated props of the active dot.
   *   Set `symbol` to draw a predefined symbol instead of a circle
   * - `ReactElement`: the custom active dot element
   * - `function`: a render function of the custom active dot
   * - `string`: name of a predefined symbol, such as `'diamond'` or `'star'`
   *
   * @defaultValue true
   * @example <Area dataKey="value" activeDot={false} />
   * @example <Area dataKey="value" activeDot={{ stroke: 'red', strokeWidth: 2, r: 10 }} />
   * @example <Area dataKey="value" activeDot={CustomizedActiveDot} />
   * @example <Area dataKey="value" activeDot="diamond" />
   * @example <Area dataKey="value" activeDot={{ symbol: 'diamond', r: 8 }} />
   *
   * @see {@link https://recharts.github.io/en-US/examples/SimpleLineChart/ A line chart with customized active dot}
   */
  activeDot?: ActiveDotType;
  /**
   * Specifies when the animation should begin, the unit of this option is ms.
   * @defaultValue 0
   */
  animationBegin?: number;
  /**
   * Specifies the duration of animation, the unit of this option is ms.
   * @defaultValue 1500
   */
  animationDuration?: AnimationDuration;
  /**
   * The type of easing function.
   * @defaultValue 'ease'
   */
  animationEasing?: EasingInput;
  /**
   * Custom animation function for interpolating data items.
   * When provided, this replaces the default animation interpolation.
   *
   * @param prevItems The items from the previous animation frame, or null on first render
   * @param nextItems The target items to animate towards
   * @param animationElapsedTime A normalized time value (0 = start, 1 = end)
   * @returns The interpolated items at time animationElapsedTime
   *
   * @since 3.9
   * @see {@link https://recharts.github.io/en-US/guide/animations/ Animations guide}
   */
  animationInterpolateFn?: AnimationInterpolateFn<AreaPointItem<DataPointType>, CartesianLayout>;
  /**
   * Strategy for matching previous items to next items during animation.
   * Determines how Recharts pairs old data points with new data points
   * to create smooth transitions.
   *
   * - `matchByIndex` (default): match by array position with proportional stretching
   * - `matchAppend`: match sequentially by index and treat newly appended items as new
   * - `matchByDataKey('someKey')`: match by a data key from the payload
   * - Custom function `(item, index) => key`: match by the returned key
   *
   * @defaultValue index
   * @see matchByIndex
   * @see matchByDataKey
   * @see matchAppend
   *
   * @since 3.9
   * @see {@link https://recharts.github.io/en-US/guide/animations/ Animations guide}
   */
  animationMatchBy?: AnimationMatchByProp<AreaPointItem<DataPointType>>;
  /**
   * Configures the starting value used to build the internal baseline for non-ranged, non-stacked areas.
   *
   * WARNING despite the name `dataMin`|`dataMax` this actually reads the domain instead, so it should rather be
   * `domainMin`|`domainMax`. This looks like a small detail,
   * but it's actually important because domains are usually extended automatically.
   * For example the default numerical domain starts from 0.
   *
   * - `number`: uses the corresponding axis value as a flat baseline
   * - `dataMin`: uses the minimum of the value-axis domain
   * - `dataMax`: uses the maximum of the value-axis domain
   *
   * Ignored when the area is stacked or when `dataKey` already returns `[min, max]` tuples.
   *
   * Note that the baseValue does not interact with `animationInterpolateFn`;
   * baseValue is always animated by linear interpolation.
   * If you want a custom animation then have your `dataKey` return a tuple of two values instead of a single number
   * which will also render a ranged Area, and that does work with your custom `animationInterpolateFn`.
   */
  baseValue?: BaseValue;
  className?: string;

  /**
   * Whether to connect the area across null points.
   *
   * @defaultValue false
   * @see {@link https://recharts.github.io/en-US/examples/AreaChartConnectNulls/ AreaChart with connectNull true and false}
   */
  connectNulls?: boolean;
  /**
   * Renders a dot at each data point. Options:
   *
   * - `false`: no dots are drawn;
   * - `true`: renders the dots with default settings;
   * - `object`: the props of the dot. This will be merged with the internal calculated props of each dot.
   *   Set `symbol` to draw a predefined symbol instead of a circle;
   * - `ReactElement`: the custom dot element;
   * - `function`: a render function of the custom dot.
   *   The legend cannot know what a custom element or function draws, so set a matching `legendType`;
   * - `string`: name of a predefined symbol, such as `'diamond'` or `'star'`, the same as in `legendType`.
   *   Use different symbols to tell series apart without relying on color.
   *   The legend icon shows the same symbol.
   *   To change the size of the symbol, use the object form with `symbol` and `r`.
   *
   * @defaultValue false
   */
  dot?: DotType;
  /**
   * Hides the whole graphical element when true.
   *
   * Hiding an element is different from removing it from the chart:
   * Hidden graphical elements are still visible in Legend,
   * and can be included in axis domain calculations,
   * depending on `includeHidden` props of your XAxis/YAxis.
   *
   * @defaultValue false
   */
  hide?: boolean;
  /**
   * Unique identifier of this component.
   * Used as an HTML attribute `id`, and also to identify this element internally.
   *
   * If undefined, Recharts will generate a unique ID automatically.
   */
  id?: string;

  /**
   * If set false, animation of area will be disabled.
   * If set "auto", will be disabled in SSR and will respect the user's prefers-reduced-motion system preference for accessibility.
   * @defaultValue 'auto'
   */
  isAnimationActive?: boolean | 'auto';
  /**
   * Renders one label for each data point. Options:
   *
   * - `true`: renders default labels
   * - `false`: no labels are rendered
   * - `object`: the props of LabelList component
   * - `ReactElement`: a custom SVG label element, such as `<text>` or `<g>`.
   *   HTML elements such as `<div>` are not valid inside the chart SVG and may trigger React DOM warnings.
   * - `function`: a render function of custom label
   *
   * @defaultValue false
   */
  label?: ImplicitLabelListType;
  /**
   * The type of icon in legend.
   * If set to 'none', no legend item will be rendered.
   *
   * By default, the legend icon shows the same predefined symbol as the data points, if they use one.
   * The `line` icon draws it in the middle of the line.
   * With a theme, it draws the default dots too, and a plain line when there are no dots.
   *
   * @defaultValue 'line'
   */
  legendType?: LegendType;

  /**
   * The name of data.
   * This option will be used in tooltip and legend to represent this graphical item.
   * If no value was set to this option, the value of dataKey will be used alternatively.
   */
  name?: string | number;
  /**
   * The customized event handler of animation end
   */
  onAnimationEnd?: () => void;

  /**
   * The customized event handler of animation start
   */
  onAnimationStart?: () => void;

  /**
   * If set a ReactElement, the shape of area can be customized.
   * If set a function, the function will be called to render customized shape.
   * By default, renders a filled curve path with a clipPath entrance animation.
   *
   * During animations the shape receives additional props: `animationElapsedTime`, `isAnimating`, and `isEntrance`.
   * When a custom shape is provided, the built-in clipPath entrance animation is skipped.
   *
   * @see AreaRevealShape — the default entrance animation, available for import from recharts
   * @example <Area dataKey="value" shape={CustomizedShapeComponent} />
   * @example <Area dataKey="value" shape={renderShapeFunction} />
   */
  shape?: ActiveShape<AreaRevealShapeProps, SVGPathElement>;

  /**
   * When two Areas have the same axisId and same stackId, then the two Areas are stacked in the chart.
   */
  stackId?: StackId;
  tooltipType?: TooltipType;
  /**
   * The interpolation type of curve. Allows custom interpolation function.
   *
   * @defaultValue linear
   * @link https://d3js.org/d3-shape/curve
   * @see {@link https://recharts.github.io/en-US/examples/CardinalAreaChart/ An AreaChart which has two area with different interpolation.}
   */
  type?: CurveType;
  /**
   * The unit of data. This option will be used in tooltip.
   */
  unit?: string | number;
  /**
   * Formats the value displayed in the tooltip for this Area.
   * When set, takes precedence over the `formatter` prop on the Tooltip component.
   */
  formatter?: Formatter;
  /**
   * The id of XAxis which is corresponding to the data. Required when there are multiple XAxes.
   * @defaultValue 0
   */
  xAxisId?: AxisId;
  /**
   * The id of YAxis which is corresponding to the data. Required when there are multiple YAxes.
   * @defaultValue 0
   */
  yAxisId?: AxisId;
  /**
   * Z-Index of this component and its children. The higher the value,
   * the more on top it will be rendered.
   * Components with higher zIndex will appear in front of components with lower zIndex.
   * If undefined or 0, the content is rendered in the default layer without portals.
   *
   * @since 3.4
   * @defaultValue 100
   * @see {@link https://recharts.github.io/en-US/guide/zIndex/ Z-Index and layers guide}
   */
  zIndex?: number;
}

const defaultAreaAnimateItems: AnimationInterpolateFn<AreaPointItem, CartesianLayout> = (
  items,
  animationElapsedTime,
) => {
  if (items == null) {
    // First render: return items as-is, clip-path animation handles the reveal
    return [];
  }
  if (animationElapsedTime === 1) {
    return items.flatMap(item => (item.status === 'removed' ? [] : [item.next]));
  }
  return items.flatMap(item => {
    if (item.status === 'matched') {
      return [
        {
          ...item.next,
          x: interpolate(item.prev.x, item.next.x, animationElapsedTime),
          y: interpolate(item.prev.y, item.next.y, animationElapsedTime),
        },
      ];
    }
    if (item.status === 'added') {
      /*
       * Here we just return the final position without interpolating
       * so that we can allow the default initial animation that is done by clipPath in AreaRevealShape.
       * If you want your own custom animations then you may want to interpolate this one as well.
       */
      return [item.next];
    }
    // removed: drop
    return [];
  });
};

/**
 * Default styling that was applied before themes existed
 */
const defaultLegacyThemeProps: ColorGraphicalItemStyle = {
  fill: '#3182bd',
  fillOpacity: 0.6,
  stroke: '#3182bd',
  strokeWidth: 1,
};

export const defaultAreaProps = {
  activeDot: true,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: 'ease',
  animationMatchBy: matchByIndex,
  animationInterpolateFn: defaultAreaAnimateItems,
  connectNulls: false,
  dot: false,
  hide: false,
  isAnimationActive: 'auto',
  legendType: 'line',
  type: 'linear',
  label: false,
  shape: AreaRevealShape,
  xAxisId: 0,
  yAxisId: 0,
  zIndex: DefaultZIndexes.area,
} as const satisfies Partial<Props<unknown, never>>;

/**
 * Because of naming conflict, we are forced to ignore certain (valid) SVG attributes.
 */
type AreaSvgProps = Omit<
  CurveProps,
  'points' | 'ref' | 'layout' | 'path' | 'pathRef' | 'baseLine' | 'dangerouslySetInnerHTML' | 'fill'
>;

type InternalProps = AreaSvgProps & InternalAreaProps;

/**
 * @public
 */
export type Props<DataPointType, ValueAxisType> = AreaSvgProps & AreaProps<DataPointType, ValueAxisType>;

/**
 * Props after the fill object is split off: `fill` is the base color.
 */
type StringFillProps<DataPointType, ValueAxisType> = Omit<Props<DataPointType, ValueAxisType>, 'fill'> & {
  fill?: string;
};

type PropsWithDefaults<DataPointType, ValueAxisType> = WithIdRequired<
  RequiresDefaultProps<StringFillProps<DataPointType, ValueAxisType>, typeof defaultAreaProps>
>;

function getLegendItemColor(stroke: string | undefined, fill: string | undefined): string | undefined {
  return stroke && stroke !== 'none' ? stroke : fill;
}

const computeLegendPayloadFromAreaData = <DataPointType, ValueAxisType>(
  props: StringFillProps<DataPointType, ValueAxisType>,
  dotFill: string | undefined,
  isThemed: boolean,
  fillObject: RechartsFill | undefined,
): ReadonlyArray<LegendPayload> => {
  const { dataKey, name, stroke, fill, legendType, hide, dot } = props;
  return [
    {
      inactive: hide,
      dataKey,
      type: legendType,
      dot: getLegendPayloadDot(dot, { fill: dotFill ?? fill, stroke }, isThemed),
      color: getLegendItemColor(stroke, fill),
      fill: fillObject,
      value: getTooltipNameProp(name, dataKey),
      payload: props,
    },
  ];
};

const SetAreaTooltipEntrySettings = React.memo(
  <DataPointType, ValueAxisType>({
    dataKey,
    data,
    stroke,
    strokeWidth,
    fill,
    name,
    hide,
    unit,
    formatter,
    tooltipType,
    id,
  }: Pick<
    WithIdRequired<StringFillProps<DataPointType, ValueAxisType>>,
    | 'dataKey'
    | 'data'
    | 'stroke'
    | 'strokeWidth'
    | 'fill'
    | 'name'
    | 'hide'
    | 'unit'
    | 'formatter'
    | 'tooltipType'
    | 'id'
  >) => {
    const tooltipEntrySettings: TooltipPayloadConfiguration = {
      dataDefinedOnItem: data,
      getPosition: noop,
      settings: {
        stroke,
        strokeWidth,
        fill,
        dataKey,
        nameKey: undefined,
        name: getTooltipNameProp(name, dataKey),
        hide,
        type: tooltipType,
        color: getLegendItemColor(stroke, fill),
        unit,
        formatter,
        graphicalItemId: id,
        ignoreDataEntryColors: true,
      },
    };
    return <SetTooltipEntrySettings tooltipEntrySettings={tooltipEntrySettings} />;
  },
) as <DataPointType, ValueAxisType>(
  props: Pick<
    WithIdRequired<Props<DataPointType, ValueAxisType>>,
    | 'dataKey'
    | 'data'
    | 'stroke'
    | 'strokeWidth'
    | 'fill'
    | 'name'
    | 'hide'
    | 'unit'
    | 'formatter'
    | 'tooltipType'
    | 'id'
  >,
) => ReactElement;

function AreaDotsWrapper({
  clipPathId,
  points,
  props,
}: {
  clipPathId: string;
  points: ReadonlyArray<AreaPointItem>;
  props: WithoutId<InternalProps>;
}) {
  const { needClip, dot, dataKey, dotFill, unthemedColors, ...propsWithoutDotFill } = props;
  const areaProps: DotsDotProps = svgPropertiesNoEvents(propsWithoutDotFill);
  const isOffScreen = useIsDotOffScreen(points, props);

  return (
    <Dots
      points={points}
      dot={dot}
      className="recharts-area-dots"
      dotClassName="recharts-area-dot"
      dataKey={dataKey}
      baseProps={{ ...areaProps, fill: dotFill ?? areaProps.fill }}
      unthemedColors={unthemedColors}
      needClip={needClip}
      clipPathId={clipPathId}
      isOffScreen={isOffScreen}
    />
  );
}

/**
 * Shares lazily built label entries for each points array, hiding them while labels are disabled during animation.
 */
function AreaLabelListProvider({
  showLabels,
  children,
  points,
}: {
  showLabels: boolean;
  children: ReactNode;
  points: ReadonlyArray<AreaPointItem>;
}) {
  const getLabelListEntries = useMemo(
    () =>
      once(() =>
        points.map((point): CartesianLabelListEntry => {
          const viewBox: TrapezoidViewBox = {
            x: point.x ?? 0,
            y: point.y ?? 0,
            width: 0,
            lowerWidth: 0,
            upperWidth: 0,
            height: 0,
          };
          return {
            ...viewBox,
            value: point.value,
            payload: point.payload,
            parentViewBox: undefined,
            viewBox,
            fill: undefined,
          };
        }),
      ),
    [points],
  );
  return (
    <CartesianLabelListContextProvider value={showLabels ? getLabelListEntries : undefined}>
      {children}
    </CartesianLabelListContextProvider>
  );
}

function StaticArea({
  points,
  baseLine,
  needClip,
  clipPathId,
  props,
  animationElapsedTime,
  isAnimating,
  isEntrance,
  visibleRatio,
}: {
  points: ReadonlyArray<AreaPointItem>;
  baseLine: BaseLineType | undefined;
  needClip: boolean;
  clipPathId: string;
  props: InternalProps;
  animationElapsedTime: number;
  isAnimating: boolean;
  isEntrance: boolean;
  visibleRatio: number;
}) {
  const { layout, type, stroke, connectNulls, isRange, shape } = props;

  const { id, ...propsWithoutId } = props;
  const propsWithEvents = svgPropertiesAndEvents(propsWithoutId);

  const curveProps: AreaRevealShapeProps = {
    ...propsWithEvents,
    fill: props.fillObject == null ? propsWithEvents.fill : getFillUrl(getSeriesFillId(id)),
    id,
    points,
    connectNulls,
    type,
    baseLine,
    layout,
    stroke,
    isRange,
    animationElapsedTime,
    isAnimating,
    isEntrance,
    visibleRatio,
  };

  return (
    <>
      {points?.length > 1 && (
        <Layer clipPath={needClip ? `url(#clipPath-${clipPathId})` : undefined}>
          <Shape<AreaRevealShapeProps, SVGPathElement>
            option={shape}
            DefaultShape={defaultAreaProps.shape}
            shapeProps={curveProps}
          />
        </Layer>
      )}
      <AreaDotsWrapper points={points} props={propsWithoutId} clipPathId={clipPathId} />
    </>
  );
}

function interpolateScalarBaseLine(
  baseLine: BaseLineType | undefined,
  prevBaseLine: BaseLineType | undefined,
  animationElapsedTime: number,
): BaseLineType {
  if (isNumber(baseLine)) {
    const previousNumberBaseLine = isNumber(prevBaseLine) ? prevBaseLine : undefined;
    return interpolate(previousNumberBaseLine, baseLine, animationElapsedTime);
  }
  if (isNullish(baseLine) || isNan(baseLine)) {
    const previousNumberBaseLine = isNumber(prevBaseLine) ? prevBaseLine : undefined;
    return interpolate(previousNumberBaseLine, 0, animationElapsedTime);
  }
  return baseLine;
}

type AreaGeometry = {
  points: ReadonlyArray<AreaPointItem>;
  baseLine: BaseLineType | undefined;
};

function projectCoordinates<T extends NullableCoordinate>(
  coordinates: ReadonlyArray<T>,
  projection: ZoomProjection,
): ReadonlyArray<T> {
  return coordinates.map(coordinate => ({
    ...coordinate,
    x: projectNullablePosition(projection, 'x', coordinate.x),
    y: projectNullablePosition(projection, 'y', coordinate.y),
  }));
}

function projectAreaGeometry(
  { points, baseLine }: AreaGeometry,
  projection: ZoomProjection,
  valueDimension: ZoomDimension,
): AreaGeometry {
  let projectedBaseLine: BaseLineType | undefined;
  if (Array.isArray(baseLine)) {
    projectedBaseLine = projectCoordinates(baseLine, projection);
  } else if (isNumber(baseLine)) {
    projectedBaseLine = projectPosition(projection, valueDimension, baseLine);
  } else {
    projectedBaseLine = baseLine;
  }
  return { points: projectCoordinates(points, projection), baseLine: projectedBaseLine };
}

/*
 * Moves the area with the zoom, see {@link useZoomAwareAnimation}. A number baseline lies on the value
 * axis: y in a horizontal layout, x in a vertical one.
 */
const projectHorizontalArea: GeometryProjector<AreaGeometry> = (geometry, projection) =>
  projectAreaGeometry(geometry, projection, 'y');
const projectVerticalArea: GeometryProjector<AreaGeometry> = (geometry, projection) =>
  projectAreaGeometry(geometry, projection, 'x');

/**
 * Tracks how much of the Area is revealed, so that an interrupted entrance animation continues from there.
 *
 * @param animationInput when this changes by reference, a new animation starts from the current ratio
 * @returns function that returns the ratio from 0 to 1, or null once the whole Area was revealed
 */
function useVisibleRatio(animationInput: unknown): (animationElapsedTime: number) => number | null {
  const startingRatioRef = useRef(0);
  const visibleRatioRef = useRef(0);
  const prevInputRef = useRef(animationInput);

  if (prevInputRef.current !== animationInput) {
    startingRatioRef.current = visibleRatioRef.current;
    prevInputRef.current = animationInput;
  }

  return useCallback((animationElapsedTime: number) => {
    if (visibleRatioRef.current >= 1) {
      return null;
    }
    visibleRatioRef.current = Math.min(startingRatioRef.current + animationElapsedTime, 1);
    return visibleRatioRef.current;
  }, []);
}

function AreaWithAnimation({
  needClip,
  clipPathId,
  props,
  previousPointsRef,
  previousBaselineRef,
}: {
  needClip: boolean;
  clipPathId: string;
  props: InternalProps;
  previousPointsRef: MutableRefObject<ReadonlyArray<AreaPointItem> | null>;
  previousBaselineRef: MutableRefObject<BaseLineType | undefined>;
}) {
  const {
    points,
    baseLine,
    isAnimationActive,
    animationBegin,
    animationDuration,
    animationEasing,
    animationMatchBy,
    animationInterpolateFn,
  } = props;
  const layout = useCartesianChartLayout();
  const zoomedGeometry: AreaGeometry = useMemo(() => ({ points, baseLine }), [points, baseLine]);
  const zoomProjection = useZoomProjection(props.xAxisId, props.yAxisId);
  const zoomAware = useZoomAwareAnimation(
    zoomedGeometry,
    zoomedGeometry,
    zoomProjection,
    layout === 'vertical' ? projectVerticalArea : projectHorizontalArea,
    undefined,
    isAnimationActive === false,
  );
  const { animationInput } = zoomAware;
  const zoomAwareInterpolate = useZoomAwareInterpolator(
    animationInterpolateFn,
    defaultAreaAnimateItems,
    zoomProjection,
    projectCoordinates,
    isAnimationActive === false,
  );
  // Animate in un-zoomed positions; every frame is projected with the current zoom before rendering.
  const { points: animatedPoints, baseLine: animatedBaseLine } = zoomAware.geometry;
  const baseLineAnimationState = useAnimationStartSnapshot(animationInput, previousBaselineRef);
  const getVisibleRatio = useVisibleRatio(animationInput);

  const { isAnimating, handleAnimationStart, handleAnimationEnd } = useAnimationCallbacks(
    props.onAnimationStart,
    props.onAnimationEnd,
  );

  const prevBaseLine = baseLineAnimationState.startValue;

  if (layout == null) {
    return null;
  }

  let baseLineAnimationItems: ReadonlyArray<AnimationItem<NullableCoordinate>> | null;
  if (Array.isArray(animatedBaseLine) && Array.isArray(prevBaseLine)) {
    baseLineAnimationItems = matchAnimationItems(prevBaseLine, animatedBaseLine, animationMatchBy);
  } else if (Array.isArray(animatedBaseLine)) {
    baseLineAnimationItems = matchAnimationItems(null, animatedBaseLine, animationMatchBy);
  } else {
    baseLineAnimationItems = null;
  }

  return (
    <AnimatedItems
      animationInput={animationInput}
      animationIdPrefix="recharts-area-"
      items={animatedPoints}
      previousItemsRef={previousPointsRef}
      isAnimationActive={isAnimationActive}
      animationBegin={animationBegin}
      animationDuration={animationDuration}
      animationEasing={animationEasing}
      onAnimationStart={handleAnimationStart}
      onAnimationEnd={handleAnimationEnd}
      animationInterpolateFn={zoomAwareInterpolate}
      isFinalFrameTarget={animationInterpolateFn === defaultAreaAnimateItems}
      animationMatchBy={animationMatchBy}
      layout={layout}
    >
      {(stepPoints, animationElapsedTime, isEntrance) => {
        let stepBaseLine: number | ReadonlyArray<NullableCoordinate> | undefined;
        if (animationElapsedTime === 1) {
          stepBaseLine = animatedBaseLine;
        } else if (Array.isArray(animatedBaseLine)) {
          stepBaseLine = zoomAwareInterpolate(baseLineAnimationItems, animationElapsedTime, layout);
        } else {
          stepBaseLine = isEntrance
            ? animatedBaseLine
            : interpolateScalarBaseLine(animatedBaseLine, prevBaseLine, animationElapsedTime);
        }
        baseLineAnimationState.syncStepValue(stepBaseLine, animationElapsedTime);
        const isStepAnimating = isAnimating || animationElapsedTime < 1;
        const visibleRatio = getVisibleRatio(animationElapsedTime);
        const frame = zoomAware.toZoomed({ points: stepPoints, baseLine: stepBaseLine }, animationElapsedTime);
        return (
          <AreaLabelListProvider showLabels={!isAnimating} points={points}>
            {props.children}
            <StaticArea
              points={frame.points}
              baseLine={frame.baseLine}
              needClip={needClip}
              clipPathId={clipPathId}
              props={props}
              animationElapsedTime={animationElapsedTime}
              isAnimating={isStepAnimating}
              // Only the default shape continues an interrupted entrance: for custom shapes, isEntrance means the first render.
              isEntrance={isEntrance || (props.shape === AreaRevealShape && visibleRatio != null && isStepAnimating)}
              visibleRatio={visibleRatio ?? 1}
            />
            <LabelListFromLabelProp label={props.label} />
          </AreaLabelListProvider>
        );
      }}
    </AnimatedItems>
  );
}

/*
 * This component decides if the area should be animated or not.
 * It also holds the state of the animation.
 */
function RenderArea({ needClip, clipPathId, props }: { needClip: boolean; clipPathId: string; props: InternalProps }) {
  /*
   * These two must be refs, not state!
   * Because we want to store the most recent shape of the animation in case we have to interrupt the animation;
   * that happens when user initiates another animation before the current one finishes.
   *
   * If this was a useState, then every step in the animation would trigger a re-render.
   * So, useRef it is.
   */
  const previousPointsRef = useRef<ReadonlyArray<AreaPointItem> | null>(null);
  const previousBaselineRef = useRef<BaseLineType | undefined>();

  return (
    <AreaWithAnimation
      needClip={needClip}
      clipPathId={clipPathId}
      props={props}
      previousPointsRef={previousPointsRef}
      previousBaselineRef={previousBaselineRef}
    />
  );
}

class AreaWithState extends PureComponent<InternalProps> {
  render() {
    const { hide, dot, points, className, needClip, xAxisId, yAxisId, id, baseLine, zIndex } = this.props;

    if (hide) {
      return null;
    }

    const layerClass = clsx('recharts-area', className);
    const clipPathId = id;
    const dotSize = needClip
      ? getMaxDotSize({
          dot,
          activeDot: this.props.activeDot,
          seriesR: this.props.r,
          seriesStrokeWidth: this.props.strokeWidth,
          points,
        })
      : undefined;
    const { fillObject, fill } = this.props;

    return (
      <ZIndexLayer zIndex={zIndex}>
        <Layer className={layerClass}>
          {fillObject != null && (
            <defs>
              <FillObjectDefinition id={getSeriesFillId(id)} fillObject={fillObject} color={fill} />
            </defs>
          )}
          {needClip && (
            <defs>
              <GraphicalItemClipPath clipPathId={clipPathId} xAxisId={xAxisId} yAxisId={yAxisId} dotSize={dotSize} />
            </defs>
          )}
          <SetLabelListClipArea xAxisId={xAxisId} yAxisId={yAxisId}>
            <RenderArea needClip={needClip} clipPathId={clipPathId} props={this.props} />
          </SetLabelListClipArea>
        </Layer>
        <ActivePoints
          points={points}
          mainColor={getLegendItemColor(this.props.stroke, this.props.fill)}
          itemDataKey={this.props.dataKey}
          activeDot={this.props.activeDot}
          needClip={needClip}
          clipPathId={clipPathId}
          themedActiveStyles={this.props.themedActiveStyles}
        />
        {this.props.isRange && Array.isArray(baseLine) && (
          <ActivePoints
            points={baseLine}
            mainColor={getLegendItemColor(this.props.stroke, this.props.fill)}
            itemDataKey={this.props.dataKey}
            activeDot={this.props.activeDot}
            needClip={needClip}
            clipPathId={clipPathId}
            themedActiveStyles={this.props.themedActiveStyles}
          />
        )}
      </ZIndexLayer>
    );
  }
}

function AreaImpl<DataPointType, ValueAxisType>(
  props: PropsWithDefaults<DataPointType, ValueAxisType> &
    Pick<InternalProps, 'dotFill' | 'unthemedColors' | 'themedActiveStyles' | 'fillObject'>,
) {
  const {
    activeDot,
    animationBegin,
    animationDuration,
    animationEasing,
    connectNulls,
    dot,
    fill,
    fillOpacity,
    hide,
    isAnimationActive,
    legendType,
    stroke,
    xAxisId,
    yAxisId,
    ...everythingElse
  } = props;
  const layout = useChartLayout();
  const { needClip } = useNeedsClip(xAxisId, yAxisId);
  const isPanorama = useIsPanorama();

  const { points, isRange, baseLine } = useAppSelector(state => selectArea(state, props.id, isPanorama)) ?? {};
  const plotArea = usePlotArea();

  if ((layout !== 'horizontal' && layout !== 'vertical') || plotArea == null) {
    // Can't render Area in an unsupported layout
    return null;
  }

  const { height, width, x: left, y: top } = plotArea;

  if (!points || !points.length) {
    return null;
  }

  return (
    <AreaWithState
      {...everythingElse}
      activeDot={activeDot}
      animationBegin={animationBegin}
      animationDuration={animationDuration}
      animationEasing={animationEasing}
      baseLine={baseLine}
      connectNulls={connectNulls}
      dot={dot}
      fill={fill}
      fillOpacity={fillOpacity}
      height={height}
      hide={hide}
      layout={layout}
      isAnimationActive={isAnimationActive}
      isRange={isRange}
      legendType={legendType}
      needClip={needClip}
      points={points}
      stroke={stroke}
      width={width}
      left={left}
      top={top}
      xAxisId={xAxisId}
      yAxisId={yAxisId}
    />
  );
}

export const getBaseValue = (
  layout: 'horizontal' | 'vertical',
  chartBaseValue: BaseValue | undefined,
  itemBaseValue: BaseValue | undefined,
  xAxis: BaseAxisWithScale,
  yAxis: BaseAxisWithScale,
): number => {
  // The baseValue can be defined both on the AreaChart, and on the Area.
  // The value for the item takes precedence.
  const baseValue: BaseValue | undefined = itemBaseValue ?? chartBaseValue;

  if (isNumber(baseValue)) {
    return baseValue;
  }

  const numericAxis = layout === 'horizontal' ? yAxis : xAxis;
  // @ts-expect-error d3scale .domain() returns unknown, Math.max expects number
  const domain: [number, number] = numericAxis.scale.domain();

  if (numericAxis.type === 'number') {
    const domainMax = Math.max(domain[0], domain[1]);
    const domainMin = Math.min(domain[0], domain[1]);

    if (baseValue === 'dataMin') {
      return domainMin;
    }
    if (baseValue === 'dataMax') {
      return domainMax;
    }

    return domainMax < 0 ? domainMax : Math.max(Math.min(domain[0], domain[1]), 0);
  }

  if (baseValue === 'dataMin') {
    return domain[0];
  }
  if (baseValue === 'dataMax') {
    return domain[1];
  }

  return domain[0];
};

export function computeArea({
  areaSettings: { connectNulls, baseValue: itemBaseValue, dataKey },
  stackedData,
  layout,
  chartBaseValue,
  xAxis,
  yAxis,
  displayedData,
  xAxisTicks,
  yAxisTicks,
  bandSize,
  stackDataKeys,
}: {
  areaSettings: AreaSettings;
  stackedData: ReadonlyArray<StackDataPoint> | undefined;
  layout: 'horizontal' | 'vertical';
  chartBaseValue: BaseValue | undefined;
  xAxis: BaseAxisWithScale;
  yAxis: BaseAxisWithScale;
  displayedData: ChartData;
  xAxisTicks: TickItem[];
  yAxisTicks: TickItem[];
  bandSize: number;
  stackDataKeys?: ReadonlyArray<DataKey<unknown>>;
}): ComputedArea {
  const hasStack = stackedData && stackedData.length;
  const baseValue = getBaseValue(layout, chartBaseValue, itemBaseValue, xAxis, yAxis);
  const isHorizontalLayout = layout === 'horizontal';
  let isRange = false;

  const points: ReadonlyArray<AreaPointItem> = displayedData.map((entry, index): AreaPointItem => {
    let valueAsArray: ReadonlyArray<unknown> | undefined;

    if (hasStack) {
      valueAsArray = stackedData[index];
    } else {
      const rawValue = getValueByDataKey(entry, dataKey);

      if (!Array.isArray(rawValue)) {
        valueAsArray = [baseValue, rawValue];
      } else {
        valueAsArray = rawValue;
        isRange = true;
      }
    }

    const value1 = valueAsArray?.[1] ?? null;

    const rawValue = getValueByDataKey(entry, dataKey);
    /*
     * A null in one series of a stack is rendered as zero contribution so the series above keep their offsets.
     * When every series in the stack is null, there is no offset to preserve,
     * so the point is a gap that connectNulls is allowed to connect across.
     */
    const wholeStackIsNull =
      hasStack &&
      rawValue == null &&
      stackDataKeys != null &&
      stackDataKeys.length > 0 &&
      stackDataKeys.every(key => getValueByDataKey(entry, key) == null);
    const isBreakPoint = value1 == null || (hasStack && !connectNulls && rawValue == null) || wholeStackIsNull;

    if (isHorizontalLayout) {
      return {
        x: getCateCoordinateOfLine({ axis: xAxis, ticks: xAxisTicks, bandSize, entry, index }),
        y: isBreakPoint ? null : (yAxis.scale.map(value1) ?? null),
        value: valueAsArray,
        payload: entry,
      };
    }

    return {
      x: isBreakPoint ? null : (xAxis.scale.map(value1) ?? null),
      y: getCateCoordinateOfLine({ axis: yAxis, ticks: yAxisTicks, bandSize, entry, index }),
      value: valueAsArray,
      payload: entry,
    };
  });

  let baseLine: number | NullableCoordinate[] | undefined;
  if (hasStack || isRange) {
    baseLine = points.map((entry: AreaPointItem): BaseValueCoordinate => {
      const x = Array.isArray(entry.value) ? entry.value[0] : null;
      if (isHorizontalLayout) {
        return {
          x: entry.x,
          y: x != null && entry.y != null ? (yAxis.scale.map(x) ?? null) : null,
          payload: entry.payload,
        };
      }
      return {
        x: x != null ? (xAxis.scale.map(x) ?? null) : null,
        y: entry.y,
        payload: entry.payload,
      };
    });
  } else {
    baseLine = isHorizontalLayout ? yAxis.scale.map(baseValue) : xAxis.scale.map(baseValue);
  }

  return {
    points,
    baseLine: baseLine ?? 0,
    isRange,
  };
}

function AreaFn(propsWithFillObject: Props<any, any>) {
  const { color: fillColor, fillObject } = splitFill(propsWithFillObject.fill);
  // From here on, `fill` is the base color
  const outsideProps = { ...propsWithFillObject, fill: fillColor };
  const rechartsTheme = useRechartsTheme();
  const dataKey = useEffectiveDataKey({
    dataKey: outsideProps.dataKey,
    xAxisId: outsideProps.xAxisId ?? defaultAreaProps.xAxisId,
    yAxisId: outsideProps.yAxisId ?? defaultAreaProps.yAxisId,
  });
  const graphicalItemThemeSelector = useGraphicalItemIdentity(dataKey, outsideProps);
  const themeFillObject = useGraphicalItemThemeFill(dataKey, outsideProps);
  const effectiveFillObject = fillObject ?? themeFillObject;
  const resolveLabelTheme = useSeriesLabelThemeResolver(graphicalItemThemeSelector);
  const theme = useBackwardsCompatibleTheme<Omit<ColorGraphicalItemStyle, 'label'>>(
    graphicalItemThemeSelector,
    outsideProps,
    defaultLegacyThemeProps,
  );
  const unthemedColors = useUnthemedColors(outsideProps);
  const themedActiveStyles = useThemedActiveStyles(graphicalItemThemeSelector, outsideProps);
  const propsWithTheme: StringFillProps<any, any> = {
    ...outsideProps,
    ...theme,
    dataKey,
    activeDot: outsideProps.activeDot,
    // with a theme, an area without dots has no dot in its legend icon either
    legendType:
      outsideProps.legendType ?? getNoDotsLegendType(outsideProps.dot ?? defaultAreaProps.dot, rechartsTheme != null),
  };
  const props: RequiresDefaultProps<StringFillProps<any, any>, typeof defaultAreaProps> = resolveDefaultProps(
    propsWithTheme,
    defaultAreaProps,
  );
  const dotFill =
    outsideProps.fill ?? (rechartsTheme == null ? props.fill : getLegendItemColor(props.stroke, theme?.fill));
  const isPanorama = useIsPanorama();
  // Report all props to Redux store first, before calling hooks, to avoid circular dependencies.
  const labelColors = useSeriesDataLabelColors(getLegendItemColor(props.stroke, props.fill));
  return (
    <RegisterGraphicalItemId id={props.id} type="area">
      {id => (
        <>
          <SetLegendPayload
            legendPayload={computeLegendPayloadFromAreaData(props, dotFill, rechartsTheme != null, effectiveFillObject)}
          />
          <SetAreaTooltipEntrySettings
            dataKey={props.dataKey}
            data={props.data}
            stroke={props.stroke}
            strokeWidth={props.strokeWidth}
            fill={props.fill}
            name={props.name}
            hide={props.hide}
            unit={props.unit}
            formatter={props.formatter}
            tooltipType={props.tooltipType}
            id={id}
          />
          <SetCartesianGraphicalItem
            type="area"
            id={id}
            data={props.data}
            dataKey={props.dataKey}
            xAxisId={props.xAxisId}
            yAxisId={props.yAxisId}
            zAxisId={0}
            stackId={getNormalizedStackId(props.stackId)}
            hide={props.hide}
            barSize={undefined}
            baseValue={props.baseValue}
            isPanorama={isPanorama}
            connectNulls={props.connectNulls}
          />
          <DataLabelThemeContextProvider value={resolveLabelTheme}>
            <DataLabelColorsContextProvider value={labelColors}>
              <AreaImpl
                {...props}
                id={id}
                dotFill={dotFill}
                fillObject={effectiveFillObject}
                unthemedColors={unthemedColors}
                themedActiveStyles={themedActiveStyles}
              />
            </DataLabelColorsContextProvider>
          </DataLabelThemeContextProvider>
        </>
      )}
    </RegisterGraphicalItemId>
  );
}

/**
 * @provides LabelListContext
 * @consumes CartesianChartContext
 * @public
 */
export const Area = React.memo(AreaFn, propsAreEqual) as <DataPointType = any, ValueAxisType = any>(
  props: Props<DataPointType, ValueAxisType>,
) => ReactElement;
// @ts-expect-error we need to set the displayName for debugging purposes
Area.displayName = 'Area';
