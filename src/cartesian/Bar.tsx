import * as React from 'react';
import { omit, once } from 'es-toolkit';
import {
  Key,
  MutableRefObject,
  PureComponent,
  ReactElement,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Series } from 'victory-vendor/d3-shape';
import { clsx } from '../util/clsx';
import { Props as RectangleProps, RectRadius } from '../shape/Rectangle';
import { Layer } from '../container/Layer';
import { ErrorBarDataItem, ErrorBarDataPointFormatter } from './ErrorBar';
import {
  CartesianLabelListContextProvider,
  CartesianLabelListEntry,
  ImplicitLabelListType,
  LabelListFromLabelProp,
  SetLabelListClipArea,
} from '../component/LabelList';
import { interpolate, isNan, mathSign, noop } from '../util/DataUtils';
import {
  BarPositionPosition,
  getBaseValueOfBar,
  getCateCoordinateOfBar,
  getTooltipNameProp,
  getValueByDataKey,
  StackId,
  truncateByDomain,
} from '../util/ChartUtils';
import {
  ActiveShape,
  adaptEventsOfChild,
  AnimationDuration,
  CartesianLayout,
  CartesianViewBoxRequired,
  ChartOffsetInternal,
  Coordinate,
  ValueAxisDataConsumer,
  DataKey,
  DataProvider,
  LegendType,
  PresentationAttributesAdaptChildEvent,
  ShapeAnimationProps,
  TickItem,
  TooltipType,
  TrapezoidViewBox,
} from '../util/types';
import { BarRectangle, BarRectangleProps, defaultBarShape, MinPointSize, minPointSizeCallback } from '../util/BarUtils';
import type { LegendPayload } from '../component/DefaultLegendContent';
import { Formatter } from '../component/DefaultTooltipContent';
import {
  useMouseClickItemDispatch,
  useMouseEnterItemDispatch,
  useMouseLeaveItemDispatch,
} from '../context/tooltipContext';
import { TooltipPayloadConfiguration } from '../state/tooltipSlice';
import { SetTooltipEntrySettings } from '../state/SetTooltipEntrySettings';
import { SetErrorBarContext } from '../context/ErrorBarContext';
import { GraphicalItemClipPath, useNeedsClip } from './GraphicalItemClipPath';
import { useChartLayout } from '../context/chartLayoutContext';
import { selectBarData, selectBarRectangles } from '../state/selectors/barSelectors';
import { BaseAxisWithScale } from '../state/selectors/axisSelectors';
import { useAppSelector } from '../state/hooks';
import { usePanoramaId } from '../context/PanoramaContext';
import { selectActiveTooltipDataKey } from '../state/selectors/tooltipSelectors';
import { selectActiveRowIndex } from '../state/selectors/activeRowSelectors';
import { SetLegendPayload } from '../state/SetLegendPayload';
import { resolveDefaultProps } from '../util/resolveDefaultProps';
import { RegisterGraphicalItemId } from '../context/RegisterGraphicalItemId';
import { BarSettings } from '../state/types/BarSettings';
import { SetCartesianGraphicalItem } from '../state/SetGraphicalItem';
import {
  svgPropertiesNoEvents,
  svgPropertiesNoEventsFromUnknown,
  SVGPropsNoEvents,
} from '../util/svgPropertiesNoEvents';
import { AnimatedItems, AnimationInterpolateFn, useAnimationCallbacks } from '../animation/AnimatedItems';
import { AnimationMatchByProp, matchAppend, matchAppendByDataIndex } from '../animation/matchBy';
import { EasingInput } from '../animation/easing';
import { WithoutId } from '../util/useUniqueId';
import { ZIndexable, ZIndexLayer } from '../zIndex/ZIndexLayer';
import { DefaultZIndexes } from '../zIndex/DefaultZIndexes';
import { getZIndexFromUnknown } from '../zIndex/getZIndexFromUnknown';
import { propsAreEqual } from '../util/propsAreEqual';
import { useCells } from '../util/useCells';
import { AxisId } from '../state/cartesianAxisSlice';
import { BarStackClipLayer, useStackId } from './BarStack';
import { GraphicalItemId } from '../state/graphicalItemsSlice';
import { ChartData } from '../state/chartDataSlice';
import { ColorStyles2D } from '../theme/themeFill';
import { useBackwardsCompatibleTheme } from '../theme/useBackwardsCompatibleTheme';
import { useGraphicalItemIdentity, useGraphicalItemThemeFill } from '../theme/useGraphicalItemIdentity';
import { useEffectiveDataKey } from '../util/useEffectiveDataKey';
import {
  getEntryColor,
  getEntryShapeColors,
  getEntryStyleOverrides,
  omitEntrySvgProps,
  UnthemedColors,
  useUnthemedColors,
} from '../theme/dataEntryStyles';
import { getActiveStyleOverrides, useThemedActiveStyles } from '../theme/activeStyles';
import {
  GeometryProjector,
  ItemsProjector,
  OffScreenBox,
  SameItems,
  useIsOffScreen,
  useZoomAwareAnimation,
  useZoomAwareInterpolator,
  useZoomProjection,
} from '../animation/zoomAnimationRegistry';
import { projectLength, projectNullablePosition, projectPosition, ZoomProjection } from '../util/zoom/projection';
import { ZoomDimension } from '../state/zoomSlice';
import { RechartsFill } from '../fill/RechartsFill';
import {
  EntryFillDefinitions,
  FillObjectDefinition,
  getEntryFillId,
  getFillUrl,
  getSeriesFillId,
  hasEntryFillObjects,
  readEntryFill,
  splitFill,
  withEntryFillColor,
} from '../fill/fillDefinitions';
import {
  DataLabelColors,
  DataLabelColorsContextProvider,
  DataLabelThemeContextProvider,
  useSeriesLabelThemeResolver,
} from '../theme/labelTheme';

type BarRectangleType = {
  x: number | null;
  y: number | null;
  width: number;
  height: number;
};

/**
 * @since 3.6
 * @public
 */
export interface BarRectangleItem<DataPointType = any> extends Omit<RectangleProps, 'fill'> {
  /**
   * The color of the entry. A fill object in the props paints the entry with its definition.
   */
  fill?: string;
  value: number | [number, number];
  /** the coordinate of background rectangle */
  background?: BarRectangleType;
  tooltipPosition: Coordinate;
  /**
   * The data point that this bar represents.
   */
  readonly payload?: DataPointType;
  parentViewBox: CartesianViewBoxRequired;
  // These are inherited from RectangleProps, but we need to redefine them here and make non-nullable
  x: number;
  y: number;
  width: number;
  height: number;
  /**
   * Chart range coordinate of the baseValue of the first bar in a stack.
   */
  stackedBarStart: number;
  /**
   * Stable pre-filter index within the currently displayed data slice.
   * Used for matching with activeIndex from tooltip and for BarStack clip-path indexing.
   */
  originalDataIndex: number;
}

/**
 * @since 3.7
 * @public
 */
export type BarShapeProps<DataPointType = any> = BarRectangleItem<DataPointType> &
  ShapeAnimationProps & {
    isActive: boolean;
    index: number;
  };

/**
 * The type is exported only so that TypeScript can name it in the declaration files of projects
 * that wrap Recharts components. It is not part of the public API and may change in any release.
 *
 * @internal
 */
export interface BarProps<DataPointType, ValueAxisType>
  extends DataProvider<DataPointType>, ValueAxisDataConsumer<DataPointType, ValueAxisType>, ZIndexable {
  className?: string;
  index?: Key;
  /**
   * The id of XAxis which is corresponding to the data. Required when there are multiple XAxes.
   *
   * @defaultValue 0
   */
  xAxisId?: AxisId;
  /**
   * The id of YAxis which is corresponding to the data. Required when there are multiple YAxes.
   *
   * @defaultValue 0
   */
  yAxisId?: AxisId;
  /**
   * When two Bars have the same axisId and same stackId, then the two Bars are stacked in the chart.
   *
   * @see {@link https://recharts.github.io/en-US/examples/StackedBarChart/ Stacked bar chart example}
   * @see {@link https://recharts.github.io/en-US/examples/MixBarChart/ Chart with both stacked and non-stacked bars}
   * @see {@link BarStack}
   */
  stackId?: StackId;
  /**
   * The width or height of each bar. If the barSize is not specified, the size of bar will be calculated by the barCategoryGap, barGap and the quantity of bar groups.
   */
  barSize?: string | number;
  /**
   * The unit of data. This option will be used in tooltip.
   */
  unit?: string | number;
  /**
   * The name of data.
   * This option will be used in tooltip and legend to represent a bar.
   * If no value was set to this option, the value of dataKey will be used alternatively.
   */
  name?: string | number;
  tooltipType?: TooltipType;
  /**
   * Formats the value displayed in the tooltip for this Bar.
   * When set, takes precedence over the `formatter` prop on the Tooltip component.
   */
  formatter?: Formatter;
  /**
   * The type of icon in legend. If set to 'none', no legend item will be rendered.
   *
   * @defaultValue rect
   */
  legendType?: LegendType;
  /**
   * The minimal height of a bar in a horizontal chart, or the minimal width of a bar in a vertical chart.
   *
   * By default, 0 values are not shown.
   * To visualize a 0 (or close to zero) point, set the minimal point size to a pixel value like 3.
   *
   * In stacked bar charts, a segment inflated by minPointSize pushes the segments stacked
   * on top of it outward by the same amount, so segments never overlap. This does mean that
   * a stack with several undersized segments can grow taller (or wider) than the axis domain
   * would otherwise imply.
   *
   * You may provide a function to conditionally change this prop based on Bar value.
   *
   * @defaultValue 0
   *
   * @see {@link https://recharts.github.io/en-US/examples/BarChartWithMinHeight/ Chart with min bar height}
   */
  minPointSize?: MinPointSize;
  /**
   * The maximum width of bar in a horizontal chart, or maximum height in a vertical chart.
   */
  maxBarSize?: number;
  /**
   * The fill of the bars. Either a color string, or a {@link RechartsFill} object with an SVG definition,
   * such as a pattern or a gradient.
   *
   * With a fill object, Recharts renders the definition with a unique ID, in the chart and in the Legend icon.
   * Tooltip and labels use the solid `color` of the fill object.
   * If the fill object has no `color`, the bars keep the theme colors and the definition gets the theme color.
   *
   * A custom `shape` always receives `fill` as a string.
   *
   * @example <Bar fill="blue" />
   * @example <Bar fill={{ definition: pattern(patterns.diagonal) }} />
   * @example <Bar fill={{ color: 'blue', definition: linearGradient(gradients.fadeDown) }} />
   *
   * @see {@link https://recharts.github.io/en-US/examples/BarChartWithPatternFill/ Bar chart with pattern and gradient fills}
   */
  fill?: string | RechartsFill;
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
   * If set a ReactElement, the shape of bar can be customized.
   * If set a function, the function will be called to render customized shape.
   * During animations, the function shape also receives `animationElapsedTime`, `isAnimating`, and `isEntrance`.
   * By default, renders a rectangle.
   *
   * @see {@link https://recharts.github.io/en-US/examples/CustomShapeBarChart/ Custom shape bar chart example}
   */
  shape?: ActiveShape<BarShapeProps<DataPointType>, SVGPathElement>;

  /**
   * The active bar is shown when a user enters a bar chart and this chart has tooltip. Options:
   * - `false`: all bars are passive, nothing happens on mouse events;
   * - `true`: active bar is rendered separately but the default props are the same as others: so mouse events do not change its appearance. className and zIndex are different though;
   * - `object`: the props of active bar;
   * - `function`: the render function of active bar;
   * - `ReactElement`: the active bar element.
   *
   * @defaultValue false
   *
   * @see {@link https://recharts.github.io/en-US/examples/SimpleBarChart/ activeBar example}
   *
   * @example <Bar activeBar={{ fill: 'red' }} />
   * @example <Bar activeBar={CustomActiveBarFn} />
   */
  activeBar?: ActiveShape<BarShapeProps<DataPointType>, SVGPathElement>;
  /**
   * Renders a background for each bar. Options:
   *  - `false`: no background;
   *  - `true`: renders default background;
   *  - `object`: the props of background rectangle;
   *  - `ReactElement`: a custom background element;
   *  - `function`: a render function of custom background.
   *
   * @defaultValue false
   *
   * @see {@link https://recharts.github.io/en-US/examples/BarChartHasBackground/ BarChart with background example}
   */
  background?: ActiveShape<BarShapeProps<DataPointType>, SVGPathElement> & ZIndexable;
  /**
   * The radius of corners.
   *
   * If you provide a single number, it applies to all four corners.
   * If you provide an array of four numbers, they apply to top-left, top-right, bottom-right, bottom-left corners respectively.
   *
   * @see {@link https://recharts.github.io/en-US/guide/roundedBars/ Guide: Rounded bar corners}
   */
  radius?: RectRadius;
  /**
   * The customized event handler of animation start
   */
  onAnimationStart?: () => void;
  /**
   * The customized event handler of animation end
   */
  onAnimationEnd?: () => void;

  /**
   * If set false, animation of bar will be disabled.
   * If set "auto", the animation will be disabled in SSR and will respect the user's prefers-reduced-motion system preference for accessibility.
   *
   * @defaultValue auto
   */
  isAnimationActive?: boolean | 'auto';
  /**
   * Specifies when the animation should begin, the unit of this option is ms.
   * @defaultValue 0
   */
  animationBegin?: number;
  /**
   * Specifies the duration of animation, the unit of this option is ms.
   *
   * @defaultValue 400
   */
  animationDuration?: AnimationDuration;
  /**
   * The type of easing function.
   *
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
  animationInterpolateFn?: AnimationInterpolateFn<BarRectangleItem<DataPointType>, CartesianLayout>;
  /**
   * Strategy for matching previous items to next items during animation.
   * Determines how Recharts pairs old data points with new data points
   * to create smooth transitions.
   *
   * - `matchAppend` (default): match sequentially by index and treat newly appended items as new
   * - `matchByIndex`: match by array position with proportional stretching
   * - `matchByDataKey('someKey')`: match by a data key from the payload
   * - Custom function `(item, index) => key`: match by the returned key
   *
   * @defaultValue append
   * @see matchByIndex
   * @see matchByDataKey
   * @see matchAppend
   */
  animationMatchBy?: AnimationMatchByProp<BarRectangleItem<DataPointType>>;
  /**
   * The unique identifier of this component.
   * Used as an HTML attribute `id`, and also to identify this element internally.
   *
   * If undefined, Recharts will generate a unique ID automatically.
   */
  id?: string;
  /**
   * Renders one label for each bar. Options:
   * - `true`: renders default labels;
   * - `false`: no labels are rendered;
   * - `object`: the props of LabelList component;
   * - `ReactElement`: a custom SVG label element, such as `<text>` or `<g>`.
   *   HTML elements such as `<div>` are not valid inside the chart SVG and may trigger React DOM warnings.
   * - `function`: a render function of custom label.
   *
   * @defaultValue false
   *
   * @example <Bar label />
   * @example <Bar label={{ position: 'top', fontSize: 20 }} />
   * @example <Bar label={CustomizedLabelFn} />
   */
  label?: ImplicitLabelListType;
  /**
   * Z-Index of this component and its children. The higher the value,
   * the more on top it will be rendered.
   * Components with higher zIndex will appear in front of components with lower zIndex.
   * If undefined or 0, the content is rendered in the default layer without portals.
   *
   * @since 3.4
   * @defaultValue 300
   * @see {@link https://recharts.github.io/en-US/guide/zIndex/ Z-Index and layers guide}
   */
  zIndex?: number;
}

type BarMouseEvent<DataPointType> = (
  data: BarRectangleItem<DataPointType>,
  index: number,
  event: React.MouseEvent<SVGPathElement, MouseEvent>,
) => void;

/**
 * The type is exported only so that TypeScript can name it in the declaration files of projects
 * that wrap Recharts components. It is not part of the public API and may change in any release.
 *
 * @internal
 */
export interface BarEvents<DataPointType = any> {
  /**
   * The customized event handler of click on the bars in this group
   *
   * @see {@link https://recharts.github.io/en-US/examples/BarChartWithCustomizedEvent/ Chart with customized event example}
   */
  onClick: BarMouseEvent<DataPointType>;
  /**
   * The customized event handler of mouseenter on the bars in this group
   */
  onMouseEnter: BarMouseEvent<DataPointType>;
  /**
   * The customized event handler of mouseleave on the bars in this group
   */
  onMouseLeave: BarMouseEvent<DataPointType>;
  /**
   * The customized event handler of mousemove on the bars in this group
   */
  onMouseMove: BarMouseEvent<DataPointType>;
  /**
   * The customized event handler of mousedown on the bars in this group
   */
  onMouseDown: BarMouseEvent<DataPointType>;
  /**
   * The customized event handler of mouseup on the bars in this group
   */
  onMouseUp: BarMouseEvent<DataPointType>;
  /**
   * The customized event handler of mouseover on the bars in this group
   */
  onMouseOver: BarMouseEvent<DataPointType>;
  /**
   * The customized event handler of mouseout on the bars in this group
   */
  onMouseOut: BarMouseEvent<DataPointType>;
}

type InternalBarProps = {
  /*
   * Injected from Redux store
   */
  layout: 'horizontal' | 'vertical';
  data: ReadonlyArray<BarRectangleItem> | undefined;

  /*
   * Provided by user, has defaults
   */
  xAxisId: string | number;
  yAxisId: string | number;
  hide: boolean;
  legendType: LegendType;
  minPointSize: MinPointSize;
  activeBar: ActiveShape<BarShapeProps, SVGPathElement>;
  isAnimationActive: boolean | 'auto';
  animationBegin: number;
  animationDuration: AnimationDuration;
  animationEasing: EasingInput;

  /*
   * Provided by user
   */
  needClip?: boolean;
  className?: string;
  index?: Key;
  stackId?: string | number;
  barSize?: string | number;
  unit?: string | number;
  name?: string | number;
  dataKey?: DataKey<any>;
  tooltipType?: TooltipType;
  formatter?: Formatter;
  maxBarSize?: number;
  shape: ActiveShape<BarShapeProps, SVGPathElement>;
  background?: ActiveShape<BarShapeProps, SVGPathElement>;
  radius?: number | [number, number, number, number];

  onAnimationStart?: () => void;
  onAnimationEnd?: () => void;
  animationInterpolateFn: AnimationInterpolateFn<BarRectangleItem, CartesianLayout>;
  animationMatchBy: AnimationMatchByProp<BarRectangleItem>;

  /**
   * Internally, ID is required, either from outside or autogenerated.
   */
  id: GraphicalItemId;
  label?: ImplicitLabelListType;
  /**
   * Explicit style props without theme contributions.
   * Applied to data entries that define their own colors, so that they ignore the theme colors.
   * Undefined when there is no active theme.
   */
  unthemedColors?: UnthemedColors;
  /**
   * Theme styles of the active bar, without the ones that explicit props override.
   * Undefined when there is no active theme, or when the theme has no active styles.
   */
  themedActiveStyles?: ColorStyles2D;
  /**
   * The fill object from props, if the user set one.
   * Then `fill` is its resolved base color, and the shapes paint with {@link paintFill}.
   */
  fillObject?: RechartsFill;
  /**
   * `url(#…)` reference to the definition of {@link fillObject}. Shapes get it as their `fill`.
   */
  paintFill?: string;
};

type BarSvgProps<DataPointType> = Omit<
  PresentationAttributesAdaptChildEvent<BarRectangleItem<DataPointType>, SVGPathElement>,
  'radius' | 'name' | 'ref'
>;

/**
 * @public
 */
export type Props<DataPointType = any, ValueAxisType = any> = Partial<BarEvents<DataPointType>> &
  BarProps<DataPointType, ValueAxisType> &
  Omit<BarSvgProps<DataPointType>, keyof BarEvents | 'fill'>;

/**
 * Props with `fill` resolved to the base color string. Theme and color logic work with these.
 */
type StringFillProps = Omit<Props, 'fill'> & { fill?: string };

type InternalProps = BarSvgProps<BarRectangleItem['payload']> & InternalBarProps;

const computeLegendPayloadFromBarData = (
  props: StringFillProps,
  fillObject: RechartsFill | undefined,
): ReadonlyArray<LegendPayload> => {
  const { dataKey, name, fill, legendType, hide } = props;
  return [
    {
      inactive: hide,
      dataKey,
      type: legendType,
      color: fill,
      fill: fillObject,
      value: getTooltipNameProp(name, dataKey),
      payload: props,
    },
  ];
};

const SetBarTooltipEntrySettings = React.memo(
  ({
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
    unthemedColors,
  }: Pick<
    InternalProps,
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
  > & { unthemedColors: UnthemedColors | undefined }) => {
    const tooltipEntrySettings: TooltipPayloadConfiguration = useMemo(
      () => ({
        // Bar with an empty array draws the data of the chart
        dataDefinedOnItem: data?.length ? data : undefined,
        getPosition: noop,
        getEntryColor: entry => getEntryColor(entry, fill, stroke, unthemedColors),
        settings: {
          stroke,
          strokeWidth,
          fill,
          dataKey,
          nameKey: undefined,
          name: getTooltipNameProp(name, dataKey),
          hide,
          type: tooltipType,
          color: fill,
          unit,
          formatter,
          graphicalItemId: id,
        },
      }),
      [data, fill, stroke, unthemedColors, strokeWidth, dataKey, name, hide, tooltipType, unit, formatter, id],
    );
    return <SetTooltipEntrySettings tooltipEntrySettings={tooltipEntrySettings} />;
  },
);

type IsOffScreenBar = (box: OffScreenBox, ...shapes: ReadonlyArray<unknown>) => boolean;

/**
 * Finds the bars that zoom moved out of sight along the category axis. Along the value axis, bars
 * reach from the base line to their value, so there are few to skip.
 */
function useIsBarOffScreen({
  layout,
  xAxisId,
  yAxisId,
}: Pick<InternalProps, 'layout' | 'xAxisId' | 'yAxisId'>): IsOffScreenBar | undefined {
  const isOffScreen = useIsOffScreen(xAxisId, yAxisId);
  return (
    isOffScreen &&
    (({ x, y, width, height, styles }, ...shapes) =>
      isOffScreen(layout === 'vertical' ? { y, height, styles } : { x, width, styles }, ...shapes))
  );
}

type BarBackgroundProps = {
  background?: ActiveShape<BarShapeProps, SVGPathElement>;
  data: ReadonlyArray<BarRectangleItem> | undefined;
  dataKey: Props['dataKey'];
  allOtherBarProps: InternalProps;
};

const defaultLegacyBarBackgroundProps: ColorStyles2D = {
  fill: '#eee',
};

function BarBackground(props: BarBackgroundProps) {
  const activeIndex = useAppSelector(state => selectActiveRowIndex(state, props.allOtherBarProps.id));

  const { data, dataKey, background: backgroundFromProps, allOtherBarProps } = props;
  const backgroundProps = svgPropertiesNoEventsFromUnknown(backgroundFromProps);
  const backgroundThemeProps = useBackwardsCompatibleTheme(
    theme => theme.barBackground,
    backgroundProps ?? {},
    defaultLegacyBarBackgroundProps,
  );

  const {
    onMouseEnter: onMouseEnterFromProps,
    onMouseLeave: onMouseLeaveFromProps,
    onClick: onItemClickFromProps,
    ...restOfAllOtherProps
  } = allOtherBarProps;

  const onMouseEnterFromContext = useMouseEnterItemDispatch(onMouseEnterFromProps, dataKey, allOtherBarProps.id);
  const onMouseLeaveFromContext = useMouseLeaveItemDispatch(onMouseLeaveFromProps);
  const onClickFromContext = useMouseClickItemDispatch(onItemClickFromProps, dataKey, allOtherBarProps.id);
  const isBarOffScreen = useIsBarOffScreen(allOtherBarProps);
  if (!backgroundFromProps || data == null) {
    return null;
  }

  return (
    <ZIndexLayer zIndex={getZIndexFromUnknown(backgroundFromProps, DefaultZIndexes.barBackground)}>
      {data.map((entry: BarRectangleItem, i: number) => {
        const { value, background: backgroundFromDataEntry, tooltipPosition, ...rest } = entry;

        if (
          !backgroundFromDataEntry ||
          isBarOffScreen?.({ ...backgroundFromDataEntry, styles: [backgroundThemeProps] }, backgroundFromProps)
        ) {
          return null;
        }

        const onMouseEnter = onMouseEnterFromContext(entry, entry.originalDataIndex);
        const onMouseLeave = onMouseLeaveFromContext(entry, entry.originalDataIndex);
        const onClick = onClickFromContext(entry, entry.originalDataIndex);

        // @ts-expect-error backgroundProps is contributing unknown props
        const barRectangleProps: BarRectangleProps = {
          option: backgroundFromProps,
          isActive: String(entry.originalDataIndex) === activeIndex,
          ...omitEntrySvgProps(rest),
          ...backgroundThemeProps,
          ...backgroundFromDataEntry,
          ...backgroundProps,
          ...adaptEventsOfChild(restOfAllOtherProps, entry, entry.originalDataIndex),
          onMouseEnter,
          onMouseLeave,
          onClick,
          dataKey,
          index: i,
          className: 'recharts-bar-background-rectangle',
        };

        return <BarRectangle key={`background-bar-${i}`} {...barRectangleProps} />;
      })}
    </ZIndexLayer>
  );
}

type BarRectanglesProps = InternalProps & {
  data: ReadonlyArray<BarRectangleItem> | undefined;
};

function BarLabelListProvider({
  showLabels,
  children,
  rects,
  fill,
  stroke,
  unthemedColors,
}: {
  showLabels: boolean;
  children: ReactNode;
  rects: ReadonlyArray<BarRectangleItem> | undefined;
  fill: string | undefined;
  stroke: string | undefined;
  unthemedColors: UnthemedColors | undefined;
}) {
  // The same color as in Tooltip and Legend.
  const labelColors: DataLabelColors = React.useMemo(
    () => ({
      hasFilledShapes: true,
      getShapeColors: (index: number) => getEntryShapeColors(rects?.[index]?.payload, fill, stroke, unthemedColors),
    }),
    [rects, fill, stroke, unthemedColors],
  );
  // Most Bars have no labels, and this list is as long as the data: build it only when a LabelList reads it.
  const getLabelListEntries = React.useMemo(
    () =>
      once(() =>
        rects?.map((entry: BarRectangleItem): CartesianLabelListEntry => {
          const viewBox: TrapezoidViewBox = {
            x: entry.x,
            y: entry.y,
            width: entry.width,
            lowerWidth: entry.width,
            upperWidth: entry.width,
            height: entry.height,
          };
          return {
            ...viewBox,
            value: entry.value,
            payload: entry.payload,
            parentViewBox: entry.parentViewBox,
            viewBox,
            fill: entry.fill,
            // rects skip bars without a size, so the position in rects is not the index of the data entry
            originalDataIndex: entry.originalDataIndex,
          };
        }),
      ),
    [rects],
  );

  return (
    <CartesianLabelListContextProvider value={showLabels ? getLabelListEntries : undefined}>
      <DataLabelColorsContextProvider value={labelColors}>{children}</DataLabelColorsContextProvider>
    </CartesianLabelListContextProvider>
  );
}

function BarRectangleWithActiveState(
  props: ShapeAnimationProps & {
    shape: ActiveShape<BarShapeProps, SVGPathElement>;
    activeBar: ActiveShape<BarShapeProps, SVGPathElement>;
    baseProps: WithoutId<SVGPropsNoEvents<BarRectanglesProps>>;
    entryStyleOverrides: UnthemedColors | undefined;
    themedActiveStyles: ColorStyles2D | undefined;
    entry: BarRectangleItem;
    index: number;
    dataKey: Props['dataKey'];
    id: GraphicalItemId;
  },
) {
  const { shape, activeBar, baseProps, entryStyleOverrides, themedActiveStyles, entry, index, dataKey, id } = props;
  const activeIndex = useAppSelector(state => selectActiveRowIndex(state, id));
  const activeDataKey = useAppSelector(selectActiveTooltipDataKey);
  /*
   * Bars support stacking, meaning that there can be multiple bars at the same x value.
   * With Tooltip shared=false we only want to highlight the currently active Bar, not all.
   *
   * Also, if the tooltip is shared, we want to highlight all bars at the same x value
   * regardless of the dataKey.
   *
   * With shared Tooltip, the activeDataKey is undefined.
   *
   * We use entry.originalDataIndex to match against activeIndex because the render index parameter
   * is based on the filtered array, while activeIndex is based on all the data of this Bar.
   * When entries are filtered out (for example null/zero-dimension bars), these indices can differ.
   */
  const isActive: boolean =
    activeBar &&
    String(entry.originalDataIndex) === activeIndex &&
    (activeDataKey == null || dataKey === activeDataKey);
  const isAnotherBarActive =
    activeIndex != null &&
    (String(entry.originalDataIndex) !== activeIndex || (activeDataKey != null && dataKey !== activeDataKey));

  const [stayInLayer, setStayInLayer] = useState(false);
  const [hasMountedActive, setHasMountedActive] = useState(false);

  useEffect(() => {
    let rafId: number;
    if (isActive) {
      // 1. Enter the layer immediately
      setStayInLayer(true);

      // 2. Wait for the browser to paint the "inactive" state in the new layer,
      // then switch to active to trigger the CSS transition (width grow).
      rafId = requestAnimationFrame(() => {
        setHasMountedActive(true);
      });
    } else {
      setHasMountedActive(false);
      if (isAnotherBarActive) {
        setStayInLayer(false);
      }
    }

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [isActive, isAnotherBarActive]);

  const handleTransitionEnd = useCallback(() => {
    // 4. Leave the layer only when the exit transition finishes
    if (!isActive) {
      setStayInLayer(false);
    }
  }, [isActive]);

  // Determine props:
  // - If entering (isActive=true) but not mounted yet (hasMountedActive=false), pass isActive=false (inactive size).
  // - If exiting (isActive=false), pass isActive=false (inactive size).
  const isVisuallyActive = isActive && hasMountedActive;

  // Render in ZIndexLayer if active OR if we are waiting for exit transition
  const shouldRenderInLayer = isActive || stayInLayer;

  let option: ActiveShape<BarShapeProps, SVGPathElement>;
  if (isActive) {
    if (activeBar === true) {
      option = shape;
    } else {
      option = activeBar;
    }
  } else {
    option = shape;
  }
  /*
   * Follows `isVisuallyActive` so that the theme styles change together with the `isActive` prop of the shape.
   *
   * `activeBar={true}` renders the `shape`, so a custom `shape` is a custom active bar too,
   * and it decides on its own how the active state looks like.
   */
  const activeStyleOverrides = isVisuallyActive
    ? getActiveStyleOverrides(option === defaultBarShape ? true : option, themedActiveStyles, entry)
    : undefined;

  const content = (
    <BarRectangle
      {...baseProps}
      name={baseProps.name == null ? undefined : String(baseProps.name)}
      {...entryStyleOverrides}
      {...entry}
      {...activeStyleOverrides}
      isActive={isVisuallyActive}
      option={option}
      index={index}
      dataKey={dataKey}
      animationElapsedTime={props.animationElapsedTime}
      isAnimating={props.isAnimating}
      isEntrance={props.isEntrance}
      onTransitionEnd={handleTransitionEnd}
    />
  );

  if (shouldRenderInLayer) {
    return (
      <ZIndexLayer zIndex={DefaultZIndexes.activeBar}>
        <BarStackClipLayer index={entry.originalDataIndex}>{content}</BarStackClipLayer>
      </ZIndexLayer>
    );
  }
  return content;
}

function BarRectangleNeverActive(
  props: ShapeAnimationProps & {
    shape: ActiveShape<BarShapeProps, SVGPathElement>;
    baseProps: WithoutId<SVGPropsNoEvents<BarRectanglesProps>>;
    entryStyleOverrides: UnthemedColors | undefined;
    entry: BarRectangleItem;
    index: number;
    dataKey: Props['dataKey'];
  },
) {
  const { shape, baseProps, entryStyleOverrides, entry, index, dataKey } = props;
  return (
    <BarRectangle
      {...baseProps}
      name={baseProps.name == null ? undefined : String(baseProps.name)}
      {...entryStyleOverrides}
      {...entry}
      isActive={false}
      option={shape}
      index={index}
      dataKey={dataKey}
      animationElapsedTime={props.animationElapsedTime}
      isAnimating={props.isAnimating}
      isEntrance={props.isEntrance}
    />
  );
}

function BarRectangles({
  data,
  props,
  animationElapsedTime,
  isAnimating,
  isEntrance,
}: ShapeAnimationProps & {
  data: ReadonlyArray<BarRectangleItem> | undefined;
  props: BarRectanglesProps;
}) {
  const { id, ...svgProps } = svgPropertiesNoEvents(props) ?? {};
  const { shape, dataKey, activeBar, unthemedColors, themedActiveStyles, paintFill } = props;
  // `fill` is the base color, for labels, Legend and Tooltip. The shapes paint with the pattern or gradient.
  const baseProps = paintFill == null ? svgProps : { ...svgProps, fill: paintFill };

  const {
    onMouseEnter: onMouseEnterFromProps,
    onClick: onItemClickFromProps,
    onMouseLeave: onMouseLeaveFromProps,
    ...restOfAllOtherProps
  } = props;

  const onMouseEnterFromContext = useMouseEnterItemDispatch(onMouseEnterFromProps, dataKey, id);
  const onMouseLeaveFromContext = useMouseLeaveItemDispatch(onMouseLeaveFromProps);
  const onClickFromContext = useMouseClickItemDispatch(onItemClickFromProps, dataKey, id);
  const isBarOffScreen = useIsBarOffScreen(props);
  const customShape = shape === defaultBarShape ? undefined : shape;

  if (!data) {
    return null;
  }

  return (
    <>
      {data.map((entry: BarRectangleItem, i: number) => {
        if (
          isBarOffScreen?.(
            { x: entry.x, y: entry.y, width: entry.width, height: entry.height, styles: [props, entry] },
            customShape,
            activeBar,
          )
        ) {
          return null;
        }
        // a data entry with its own fill object paints with its own definition
        const paintedEntry =
          readEntryFill(entry.payload).fillObject == null
            ? entry
            : { ...entry, fill: getFillUrl(getEntryFillId(id, entry.originalDataIndex)) };
        return (
          <BarStackClipLayer
            index={entry.originalDataIndex}
            /*
             * Key by position only. x and y change on every animation frame, so a key built from
             * them remounts every rectangle on every frame (#8064). The index alone is unique (#5415).
             */
            key={`rectangle-${i}`}
            className="recharts-bar-rectangle"
            {...adaptEventsOfChild(restOfAllOtherProps, entry, entry.originalDataIndex)}
            onMouseEnter={onMouseEnterFromContext(entry, entry.originalDataIndex)}
            onMouseLeave={onMouseLeaveFromContext(entry, entry.originalDataIndex)}
            onClick={onClickFromContext(entry, entry.originalDataIndex)}
          >
            {activeBar ? (
              <BarRectangleWithActiveState
                shape={shape}
                activeBar={activeBar}
                baseProps={baseProps}
                entryStyleOverrides={getEntryStyleOverrides(entry, unthemedColors)}
                themedActiveStyles={themedActiveStyles}
                entry={paintedEntry}
                index={i}
                dataKey={dataKey}
                id={id}
                animationElapsedTime={animationElapsedTime}
                isAnimating={isAnimating}
                isEntrance={isEntrance}
              />
            ) : (
              /*
               * If the `activeBar` prop is falsy, then let's call the variant without hooks.
               * Using the `selectActiveRowIndex` selector is usually fast
               * but in charts with large-ish amount of data even the few nanoseconds add up to a noticeable jank.
               * If the activeBar is false then we don't need to know which index is active - because we won't use it anyway.
               * So let's just skip the hooks altogether. That way, React can skip rendering the component,
               * and can skip the tree reconciliation for its children too.
               * Because we can't call hooks conditionally, we need to have a separate component for that.
               */
              <BarRectangleNeverActive
                shape={shape}
                baseProps={baseProps}
                entryStyleOverrides={getEntryStyleOverrides(entry, unthemedColors)}
                entry={paintedEntry}
                index={i}
                dataKey={dataKey}
                animationElapsedTime={animationElapsedTime}
                isAnimating={isAnimating}
                isEntrance={isEntrance}
              />
            )}
          </BarStackClipLayer>
        );
      })}
    </>
  );
}

const defaultBarAnimateItems: AnimationInterpolateFn<BarRectangleItem, CartesianLayout> = (
  items,
  animationElapsedTime,
  layout,
) => {
  if (items == null) return [];
  if (animationElapsedTime === 1) {
    return items.flatMap(item => (item.status === 'removed' ? [] : [item.next]));
  }
  return items.flatMap(item => {
    if (item.status === 'removed') {
      // animate removed items to 0 height/width respective of layout
      if (layout === 'horizontal') {
        return [
          {
            ...item.prev,
            height: interpolate(item.prev.height, 0, animationElapsedTime),
            y: interpolate(item.prev.y, item.prev.y + item.prev.height, animationElapsedTime),
          },
        ];
      }
      return [{ ...item.prev, width: interpolate(item.prev.width, 0, animationElapsedTime) }];
    }
    if (item.status === 'matched') {
      return [
        {
          ...item.next,
          x: interpolate(item.prev.x, item.next.x, animationElapsedTime),
          y: interpolate(item.prev.y, item.next.y, animationElapsedTime),
          width: interpolate(item.prev.width, item.next.width, animationElapsedTime),
          height: interpolate(item.prev.height, item.next.height, animationElapsedTime),
        },
      ];
    }
    // added
    const { next } = item;
    if (layout === 'horizontal') {
      return [
        {
          ...next,
          height: interpolate(0, next.height, animationElapsedTime),
          y: interpolate(next.stackedBarStart, next.y, animationElapsedTime),
        },
      ];
    }
    return [
      {
        ...next,
        width: interpolate(0, next.width, animationElapsedTime),
        x: interpolate(next.stackedBarStart, next.x, animationElapsedTime),
      },
    ];
  });
};

function projectBarRectangles(
  rectangles: ReadonlyArray<BarRectangleItem> | undefined,
  projection: ZoomProjection,
  valueDimension: ZoomDimension,
): ReadonlyArray<BarRectangleItem> | undefined {
  return rectangles?.map(rect => ({
    ...rect,
    x: projectPosition(projection, 'x', rect.x),
    y: projectPosition(projection, 'y', rect.y),
    width: projectLength(projection, 'x', rect.width),
    height: projectLength(projection, 'y', rect.height),
    stackedBarStart: projectPosition(projection, valueDimension, rect.stackedBarStart),
    tooltipPosition: {
      x: projectPosition(projection, 'x', rect.tooltipPosition.x),
      y: projectPosition(projection, 'y', rect.tooltipPosition.y),
    },
    background:
      rect.background == null
        ? rect.background
        : {
            ...rect.background,
            x: projectNullablePosition(projection, 'x', rect.background.x),
            y: projectNullablePosition(projection, 'y', rect.background.y),
            width: projectLength(projection, 'x', rect.background.width),
            height: projectLength(projection, 'y', rect.background.height),
          },
  }));
}

/*
 * Moves bar rectangles with the zoom, see {@link useZoomAwareAnimation}. `stackedBarStart` lies on
 * the value axis: y when the bars stand up (horizontal layout), x when they lie down.
 */
const projectVerticalBars: GeometryProjector<ReadonlyArray<BarRectangleItem> | undefined> = (rectangles, projection) =>
  projectBarRectangles(rectangles, projection, 'y');
const projectHorizontalBars: GeometryProjector<ReadonlyArray<BarRectangleItem> | undefined> = (
  rectangles,
  projection,
) => projectBarRectangles(rectangles, projection, 'x');
const projectVerticalBarItems: ItemsProjector<BarRectangleItem> = (rectangles, projection) =>
  projectBarRectangles(rectangles, projection, 'y') ?? rectangles;
const projectHorizontalBarItems: ItemsProjector<BarRectangleItem> = (rectangles, projection) =>
  projectBarRectangles(rectangles, projection, 'x') ?? rectangles;

/*
 * Bars do not follow the zoom on their category axis: a fixed `barSize`, a `maxBarSize` and a `barGap`
 * in pixels stay put while the band around them grows, and `minPointSize` clamps in pixels on the value
 * axis. So a zoom can change bars in ways no projection undoes, and bars count as the same when their
 * data is: the same values of the same data entries.
 */
const sameBars: SameItems<ReadonlyArray<BarRectangleItem> | undefined> = (previous, next, equal) =>
  previous === next ||
  (previous != null &&
    next != null &&
    previous.length === next.length &&
    previous.every((rect, index) => rect.payload === next[index]?.payload && equal(rect.value, next[index]?.value)));

const getDataIndex = (rect: BarRectangleItem): number => rect.originalDataIndex;

const getFillEntries = (
  rects: ReadonlyArray<BarRectangleItem>,
  fill: InternalProps['fill'],
  stroke: InternalProps['stroke'],
  unthemedColors: InternalProps['unthemedColors'],
) =>
  rects.map(rect => ({
    index: rect.originalDataIndex,
    payload: rect.payload,
    color: getEntryShapeColors(rect.payload, fill, stroke, unthemedColors).fill,
  }));

/**
 * `BarWithState` defines the fills of the bars in `data`. A bar that is shrinking to zero is not there anymore,
 * and it needs its own fill until the animation ends.
 */
function RemovedBarsFillDefinitions({
  props: { id, data, fill, stroke, unthemedColors },
  stepData,
}: {
  props: InternalProps;
  stepData: ReadonlyArray<BarRectangleItem>;
}) {
  if (data == null || stepData.length <= data.length) {
    return null;
  }
  const indexes = new Set(data.map(getDataIndex));
  const removed = stepData.filter(rect => !indexes.has(rect.originalDataIndex));
  if (!hasEntryFillObjects(removed.map(rect => rect.payload))) {
    return null;
  }
  return (
    <defs>
      <EntryFillDefinitions id={id} entries={getFillEntries(removed, fill, stroke, unthemedColors)} />
    </defs>
  );
}

function RectanglesWithAnimation({
  props,
  previousRectanglesRef,
}: {
  props: InternalProps;
  previousRectanglesRef: MutableRefObject<null | ReadonlyArray<BarRectangleItem>>;
}) {
  const {
    data,
    isAnimationActive,
    animationBegin,
    animationDuration,
    animationEasing,
    animationInterpolateFn,
    animationMatchBy,
    layout,
    xAxisId,
    yAxisId,
    id,
  } = props;

  const dataLength = useAppSelector(state => selectBarData(state, id)?.length) ?? 0;
  // Bars without a size have no rectangle, so the position of a rectangle is not always the position of its data entry.
  const matchBy = React.useMemo(
    () => (animationMatchBy === matchAppend ? matchAppendByDataIndex(getDataIndex, dataLength) : animationMatchBy),
    [animationMatchBy, dataLength],
  );

  const { isAnimating, handleAnimationStart, handleAnimationEnd } = useAnimationCallbacks(
    props.onAnimationStart,
    props.onAnimationEnd,
  );
  const zoomProjection = useZoomProjection(xAxisId, yAxisId);
  const zoomAware = useZoomAwareAnimation(
    data,
    data,
    zoomProjection,
    layout === 'vertical' ? projectHorizontalBars : projectVerticalBars,
    sameBars,
    isAnimationActive === false,
  );
  const zoomAwareInterpolate = useZoomAwareInterpolator(
    animationInterpolateFn,
    defaultBarAnimateItems,
    zoomProjection,
    layout === 'vertical' ? projectHorizontalBarItems : projectVerticalBarItems,
    isAnimationActive === false,
  );

  return (
    <BarLabelListProvider
      showLabels={!isAnimating}
      rects={data}
      fill={props.fill}
      stroke={props.stroke}
      unthemedColors={props.unthemedColors}
    >
      <AnimatedItems
        animationInput={zoomAware.animationInput}
        animationIdPrefix="recharts-bar-"
        items={zoomAware.geometry}
        previousItemsRef={previousRectanglesRef}
        isAnimationActive={isAnimationActive}
        animationBegin={animationBegin}
        animationDuration={animationDuration}
        animationEasing={animationEasing}
        onAnimationStart={handleAnimationStart}
        onAnimationEnd={handleAnimationEnd}
        animationInterpolateFn={zoomAwareInterpolate}
        isFinalFrameTarget={animationInterpolateFn === defaultBarAnimateItems}
        animationMatchBy={matchBy}
        layout={layout}
      >
        {(stepData, animationElapsedTime, isEntrance) => (
          <Layer>
            <RemovedBarsFillDefinitions props={props} stepData={stepData} />
            <BarRectangles
              props={props}
              data={zoomAware.toZoomed(stepData, animationElapsedTime) ?? stepData}
              animationElapsedTime={animationElapsedTime}
              isAnimating={isAnimating || animationElapsedTime < 1}
              isEntrance={isEntrance}
            />
          </Layer>
        )}
      </AnimatedItems>
      <LabelListFromLabelProp label={props.label} />
      {props.children}
    </BarLabelListProvider>
  );
}

function RenderRectangles(props: InternalProps) {
  const previousRectanglesRef = useRef<ReadonlyArray<BarRectangleItem> | null>(null);

  return <RectanglesWithAnimation previousRectanglesRef={previousRectanglesRef} props={props} />;
}

const defaultMinPointSize: number = 0;

const errorBarDataPointFormatter: ErrorBarDataPointFormatter<BarRectangleItem> = (
  dataPoint: BarRectangleItem,
  dataKey,
): ErrorBarDataItem => {
  /**
   * if the value coming from `selectBarRectangles` is an array then this is a stacked bar chart.
   * arr[1] represents end value of the bar since the data is in the form of [startValue, endValue].
   * */
  const value = Array.isArray(dataPoint.value) ? dataPoint.value[1] : dataPoint.value;
  return {
    x: dataPoint.x,
    y: dataPoint.y,
    value,
    // getValueByDataKey does not validate the output type
    errorVal: getValueByDataKey(dataPoint, dataKey),
  };
};

class BarWithState extends PureComponent<InternalProps> {
  render() {
    const {
      hide,
      data,
      dataKey,
      className,
      xAxisId,
      yAxisId,
      needClip,
      background,
      id,
      fillObject,
      fill,
      stroke,
      unthemedColors,
    } = this.props;
    if (hide || data == null) {
      return null;
    }

    const layerClass = clsx('recharts-bar', className);
    const clipPathId = id;
    const hasEntryFills = hasEntryFillObjects(data.map(entry => entry.payload));
    return (
      <Layer className={layerClass} id={id}>
        {(needClip || fillObject != null || hasEntryFills) && (
          <defs>
            {needClip && <GraphicalItemClipPath clipPathId={clipPathId} xAxisId={xAxisId} yAxisId={yAxisId} />}
            {fillObject != null && (
              <FillObjectDefinition id={getSeriesFillId(id)} fillObject={fillObject} color={fill} />
            )}
            {hasEntryFills && (
              <EntryFillDefinitions id={id} entries={getFillEntries(data, fill, stroke, unthemedColors)} />
            )}
          </defs>
        )}
        <Layer className="recharts-bar-rectangles" clipPath={needClip ? `url(#clipPath-${clipPathId})` : undefined}>
          <BarBackground data={data} dataKey={dataKey} background={background} allOtherBarProps={this.props} />
          <SetLabelListClipArea xAxisId={xAxisId} yAxisId={yAxisId}>
            <RenderRectangles {...this.props} />
          </SetLabelListClipArea>
        </Layer>
      </Layer>
    );
  }
}

export const defaultBarProps = {
  activeBar: false,
  animationBegin: 0,
  animationDuration: 400,
  animationEasing: 'ease',
  animationInterpolateFn: defaultBarAnimateItems,
  animationMatchBy: matchAppend,
  background: false,
  hide: false,
  isAnimationActive: 'auto',
  label: false,
  legendType: 'rect',
  minPointSize: defaultMinPointSize,
  shape: defaultBarShape,
  xAxisId: 0,
  yAxisId: 0,
  zIndex: DefaultZIndexes.bar,
} as const satisfies Partial<Props>;

type BarImplProps = Omit<InternalBarProps, 'layout' | 'data'> & { children?: ReactNode };

function BarImpl(props: BarImplProps) {
  const {
    xAxisId,
    yAxisId,
    hide,
    legendType,
    minPointSize,
    activeBar,
    animationBegin,
    animationDuration,
    animationEasing,
    isAnimationActive,
  } = props;

  const { needClip } = useNeedsClip(xAxisId, yAxisId);
  const layout = useChartLayout();

  const isPanorama = usePanoramaId();

  /*
   * `cells` is an argument to the memoized selector below, so it has to be referentially stable,
   * otherwise every render of this component is a cache miss that returns a brand new `rects` array,
   * which changes the animationId, which starts a spurious animation.
   */
  const cells = useCells(props.children);

  const rects: ReadonlyArray<BarRectangleItem> | undefined = useAppSelector(state =>
    selectBarRectangles(state, props.id, isPanorama, cells),
  );

  if (layout !== 'vertical' && layout !== 'horizontal') {
    return null;
  }

  let errorBarOffset: number;
  const firstDataPoint = rects?.[0];
  if (firstDataPoint == null || firstDataPoint.height == null || firstDataPoint.width == null) {
    errorBarOffset = 0;
  } else {
    errorBarOffset = layout === 'vertical' ? firstDataPoint.height / 2 : firstDataPoint.width / 2;
  }

  return (
    <SetErrorBarContext
      xAxisId={xAxisId}
      yAxisId={yAxisId}
      data={rects}
      dataPointFormatter={errorBarDataPointFormatter}
      errorBarOffset={errorBarOffset}
      clipPath={needClip ? `url(#clipPath-${props.id})` : undefined}
    >
      <BarWithState
        {...props}
        layout={layout}
        needClip={needClip}
        data={rects}
        xAxisId={xAxisId}
        yAxisId={yAxisId}
        hide={hide}
        legendType={legendType}
        minPointSize={minPointSize}
        activeBar={activeBar}
        animationBegin={animationBegin}
        animationDuration={animationDuration}
        animationEasing={animationEasing}
        isAnimationActive={isAnimationActive}
      />
    </SetErrorBarContext>
  );
}

export function computeBarRectangles({
  layout,
  barSettings: { dataKey, minPointSize: minPointSizeProp, hasCustomShape },
  pos,
  bandSize,
  xAxis,
  yAxis,
  xAxisTicks,
  yAxisTicks,
  stackedData,
  stackedMinPointSizeShift,
  displayedData,
  offset,
  cells,
  parentViewBox,
}: {
  layout: 'horizontal' | 'vertical';
  barSettings: BarSettings;
  pos: BarPositionPosition;
  bandSize: number;
  xAxis: BaseAxisWithScale;
  yAxis: BaseAxisWithScale;
  xAxisTicks: TickItem[];
  yAxisTicks: TickItem[];
  stackedData: Series<Record<number, number>, DataKey<any>> | undefined;
  /**
   * How far the segments before this one in the same stack were pushed out by their own
   * `minPointSize` inflation, indexed by data index. This segment's whole rectangle gets
   * translated by the same amount so it stays attached to its stack neighbor instead of
   * overlapping it. See {@link selectStackedMinPointSizeShift}.
   */
  stackedMinPointSizeShift: ReadonlyArray<number> | undefined;
  offset: ChartOffsetInternal;
  displayedData: ChartData;
  cells: ReadonlyArray<ReactElement> | undefined;
  parentViewBox: CartesianViewBoxRequired;
}): ReadonlyArray<BarRectangleItem> | undefined {
  const numericAxis = layout === 'horizontal' ? yAxis : xAxis;
  // @ts-expect-error this assumes that the domain is always numeric, but doesn't check for it
  const stackedDomain: ReadonlyArray<number> = stackedData ? numericAxis.scale.domain() : null;
  const baseValue = getBaseValueOfBar({ numericAxis });
  const stackedBarStart: number | undefined = numericAxis.scale.map(baseValue);

  return displayedData
    .map((entry: unknown, index): BarRectangleItem | null => {
      let value, x: number | null, y, width, height, background: BarRectangleType;

      if (stackedData) {
        const untruncatedValue = stackedData[index];
        if (untruncatedValue == null) {
          return null;
        }
        value = truncateByDomain(untruncatedValue, stackedDomain);
      } else {
        value = getValueByDataKey(entry, dataKey);

        if (!Array.isArray(value)) {
          value = [baseValue, value];
        }
      }

      const minPointSize = minPointSizeCallback(minPointSizeProp)(value[1], index);

      if (layout === 'horizontal') {
        const baseValueScale = yAxis.scale.map(value[0]);
        const currentValueScale = yAxis.scale.map(value[1]);
        if (baseValueScale == null || currentValueScale == null) {
          return null;
        }
        x = getCateCoordinateOfBar({
          axis: xAxis,
          ticks: xAxisTicks,
          bandSize,
          offset: pos.offset,
          entry,
          index,
        });
        y = currentValueScale ?? baseValueScale ?? undefined;
        width = pos.size;
        const computedHeight = baseValueScale - currentValueScale;
        height = isNan(computedHeight) ? 0 : computedHeight;
        background = { x, y: offset.top, width, height: offset.height };

        if (stackedData && y != null) {
          y -= stackedMinPointSizeShift?.[index] ?? 0;
        }

        if (Math.abs(minPointSize) > 0 && Math.abs(height) < Math.abs(minPointSize)) {
          const delta = mathSign(height || minPointSize) * (Math.abs(minPointSize) - Math.abs(height));

          y -= delta;
          height += delta;
        }
      } else {
        const baseValueScale = xAxis.scale.map(value[0]);
        const currentValueScale = xAxis.scale.map(value[1]);
        if (baseValueScale == null || currentValueScale == null) {
          return null;
        }
        x = baseValueScale;
        y = getCateCoordinateOfBar({
          axis: yAxis,
          ticks: yAxisTicks,
          bandSize,
          offset: pos.offset,
          entry,
          index,
        });
        width = currentValueScale - baseValueScale;
        height = pos.size;
        background = { x: offset.left, y, width: offset.width, height };

        if (stackedData) {
          x += stackedMinPointSizeShift?.[index] ?? 0;
        }

        if (Math.abs(minPointSize) > 0 && Math.abs(width) < Math.abs(minPointSize)) {
          const delta = mathSign(width || minPointSize) * (Math.abs(minPointSize) - Math.abs(width));
          width += delta;
        }
      }

      /*
       * Filter out 0-dimension rectangles early to avoid creating unnecessary component trees.
       * BarStack clip-paths use originalDataIndex, so sparse filtered arrays remain index-stable.
       * Bars with a custom shape are not filtered out: the custom renderer may still draw something
       * visible at zero-dimension positions (e.g. horizontal lines in a BoxPlot).
       */
      if (
        x == null ||
        y == null ||
        width == null ||
        height == null ||
        (!hasCustomShape && (width === 0 || height === 0))
      ) {
        return null;
      }

      /*
       * `id` from a data entry is never spread on rendered elements to avoid duplicate DOM ids.
       * The raw entry, id included, stays available through `payload`.
       */
      const entryWithoutId = entry != null && typeof entry === 'object' && 'id' in entry ? omit(entry, ['id']) : entry;
      const barRectangleItem: BarRectangleItem = {
        // @ts-expect-error spread of unknown type
        ...entryWithoutId,
        stackedBarStart,
        x,
        y,
        width,
        height,
        value: stackedData ? value : value[1],
        payload: entry,
        background,
        tooltipPosition: { x: x + width / 2, y: y + height / 2 },
        parentViewBox,
        originalDataIndex: index,
        ...cells?.[index]?.props,
      } satisfies BarRectangleItem;

      return withEntryFillColor(barRectangleItem, entry);
    })
    .filter(Boolean);
}

function BarFn(propsWithFillObject: Props) {
  const { color: fillColor, fillObject } = splitFill(propsWithFillObject.fill);
  // From here on, `fill` is the base color
  const outsideProps: StringFillProps = { ...propsWithFillObject, fill: fillColor };
  const dataKey = useEffectiveDataKey({
    dataKey: outsideProps.dataKey,
    xAxisId: outsideProps.xAxisId ?? defaultBarProps.xAxisId,
    yAxisId: outsideProps.yAxisId ?? defaultBarProps.yAxisId,
  });
  const graphicalItemThemeSelector = useGraphicalItemIdentity(dataKey, outsideProps);
  // The Bar's own fill object wins. Without one, it paints with the fill object of its theme entry, if there is one.
  const themeFillObject = useGraphicalItemThemeFill(dataKey, outsideProps);
  const effectiveFillObject: RechartsFill | undefined = fillObject ?? themeFillObject;
  const resolveLabelTheme = useSeriesLabelThemeResolver(graphicalItemThemeSelector);
  const unthemedColors = useUnthemedColors(outsideProps);
  const themedActiveStyles = useThemedActiveStyles(graphicalItemThemeSelector, outsideProps);
  const graphicalItemStyle = useBackwardsCompatibleTheme<StringFillProps>(
    graphicalItemThemeSelector,
    outsideProps,
    undefined,
  );
  const props = resolveDefaultProps({ ...outsideProps, dataKey }, defaultBarProps);
  // stackId may arrive from props or from BarStack context
  const stackId = useStackId(props.stackId);
  const isPanorama = usePanoramaId();

  const themeFill = outsideProps.fill ?? graphicalItemStyle?.fill;
  const themeStroke = outsideProps.stroke ?? graphicalItemStyle?.stroke;
  const themeStrokeWidth = outsideProps.strokeWidth ?? graphicalItemStyle?.strokeWidth;
  const themeStrokeOpacity = outsideProps.strokeOpacity ?? graphicalItemStyle?.strokeOpacity;
  const themeStrokeDasharray = outsideProps.strokeDasharray ?? graphicalItemStyle?.strokeDasharray;
  const themeFillOpacity = outsideProps.fillOpacity ?? graphicalItemStyle?.fillOpacity;

  const themedProps: Partial<StringFillProps> = {};
  if (themeFill !== undefined) themedProps.fill = themeFill;
  if (themeStroke !== undefined) themedProps.stroke = themeStroke;
  if (themeStrokeWidth !== undefined) themedProps.strokeWidth = themeStrokeWidth;
  if (themeStrokeOpacity !== undefined) themedProps.strokeOpacity = themeStrokeOpacity;
  if (themeStrokeDasharray !== undefined) themedProps.strokeDasharray = themeStrokeDasharray;
  if (themeFillOpacity !== undefined) themedProps.fillOpacity = themeFillOpacity;

  // Report all props to Redux store first, before calling any hooks, to avoid circular dependencies.
  return (
    <RegisterGraphicalItemId id={props.id} type="bar">
      {id => (
        <>
          <SetLegendPayload
            legendPayload={computeLegendPayloadFromBarData({ ...props, ...themedProps }, effectiveFillObject)}
          />
          <SetBarTooltipEntrySettings
            dataKey={props.dataKey}
            data={props.data}
            stroke={themedProps.stroke ?? props.stroke}
            strokeWidth={themedProps.strokeWidth ?? props.strokeWidth}
            fill={themedProps.fill ?? props.fill}
            name={props.name}
            hide={props.hide}
            unit={props.unit}
            formatter={props.formatter}
            tooltipType={props.tooltipType}
            id={id}
            unthemedColors={unthemedColors}
          />
          <SetCartesianGraphicalItem
            type="bar"
            id={id}
            data={props.data}
            xAxisId={props.xAxisId}
            yAxisId={props.yAxisId}
            zAxisId={0}
            dataKey={props.dataKey}
            stackId={stackId}
            hide={props.hide}
            barSize={props.barSize}
            minPointSize={props.minPointSize}
            maxBarSize={props.maxBarSize}
            isPanorama={isPanorama}
            hasCustomShape={props.shape != null && props.shape !== defaultBarShape}
            strokeWidth={themedProps.strokeWidth ?? props.strokeWidth}
          />
          <ZIndexLayer zIndex={props.zIndex}>
            <DataLabelThemeContextProvider value={resolveLabelTheme}>
              <BarImpl
                {...props}
                {...themedProps}
                id={id}
                unthemedColors={unthemedColors}
                themedActiveStyles={themedActiveStyles}
                fillObject={effectiveFillObject}
                paintFill={effectiveFillObject == null ? undefined : getFillUrl(getSeriesFillId(id))}
              />
            </DataLabelThemeContextProvider>
          </ZIndexLayer>
        </>
      )}
    </RegisterGraphicalItemId>
  );
}

/**
 * @provides ErrorBarContext
 * @provides LabelListContext
 * @provides CellReader
 * @consumes CartesianChartContext
 * @consumes BarStackContext
 * @public
 */
export const Bar = React.memo(BarFn, propsAreEqual) as <DataPointType = any, ValueAxisType = any>(
  props: Props<DataPointType, ValueAxisType>,
) => ReactElement;
// @ts-expect-error we need to set the displayName for debugging purposes
Bar.displayName = 'Bar';
