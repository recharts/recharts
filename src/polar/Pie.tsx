import * as React from 'react';
import {
  FocusEvent,
  isValidElement,
  MutableRefObject,
  ReactElement,
  ReactNode,
  SVGProps,
  useCallback,
  useMemo,
  useRef,
  useState,
} from 'react';
import get from 'es-toolkit/compat/get';

import { selectPieLegend, selectPieSectors } from '../state/selectors/pieSelectors';
import { useAppSelector } from '../state/hooks';
import { Layer, Props as LayerProps } from '../container/Layer';
import { Curve, Props as CurveProps } from '../shape/Curve';
import { Sector, SectorWithFocusIndicator } from '../shape/Sector';
import { Text, TextBackgroundProps } from '../component/Text';
import { Cell } from '../component/Cell';
import { clsx } from '../util/clsx';
import { findAllByType } from '../util/ReactUtils';
import { getMaxRadius, polarToCartesian } from '../util/PolarUtils';
import { getPercentValue, interpolate, isNumber, mathSign } from '../util/DataUtils';
import { getTooltipNameProp, getValueByDataKey } from '../util/ChartUtils';
import {
  ActiveShape,
  adaptEventsOfChild,
  AnimationDuration,
  ChartOffsetInternal,
  Coordinate,
  DataConsumer,
  DataKey,
  DataProvider,
  EasingInput,
  GeometrySector,
  LegendType,
  PolarLayout,
  PresentationAttributesAdaptChildEvent,
  ShapeAnimationProps,
  TooltipType,
} from '../util/types';
import { Shape } from '../util/ActiveShapeUtils';
import {
  TooltipTriggerInfo,
  useMouseClickItemDispatch,
  useMouseEnterItemDispatch,
  useMouseLeaveItemDispatch,
} from '../context/tooltipContext';
import { TooltipPayload, TooltipPayloadConfiguration } from '../state/tooltipSlice';
import { SetTooltipEntrySettings } from '../state/SetTooltipEntrySettings';
import { Formatter } from '../component/DefaultTooltipContent';
import {
  selectActiveTooltipDataKey,
  selectActiveTooltipGraphicalItemId,
  selectActiveTooltipIndex,
} from '../state/selectors/tooltipSelectors';
import { SetPolarLegendPayload } from '../state/SetLegendPayload';
import { DATA_ITEM_GRAPHICAL_ITEM_ID_ATTRIBUTE_NAME, DATA_ITEM_INDEX_ATTRIBUTE_NAME } from '../util/Constants';
import { AnimatedItems, AnimationInterpolateFn, useAnimationCallbacks } from '../animation/AnimatedItems';
import { AnimationMatchByProp, matchAppend } from '../animation/matchBy';
import { RequiresDefaultProps, resolveDefaultProps } from '../util/resolveDefaultProps';
import { RegisterGraphicalItemId } from '../context/RegisterGraphicalItemId';
import { SetPolarGraphicalItem } from '../state/SetGraphicalItem';
import { PiePresentationProps, PieSettings } from '../state/types/PieSettings';
import {
  isDataAttribute,
  isSvgElementPropKey,
  svgPropertiesNoEvents,
  svgPropertiesNoEventsFromUnknown,
  SVGPropsNoEvents,
} from '../util/svgPropertiesNoEvents';

import {
  LabelListFromLabelProp,
  PolarLabelListContextProvider,
  PolarLabelListEntry,
  Props as LabelListProps,
} from '../component/LabelList';
import { PolarLabelContextProvider } from '../component/Label';
import { GraphicalItemId } from '../state/graphicalItemsSlice';
import { ZIndexable, ZIndexLayer } from '../zIndex/ZIndexLayer';
import { DefaultZIndexes } from '../zIndex/DefaultZIndexes';
import { ChartData } from '../state/chartDataSlice';
import { getClassNameFromUnknown } from '../util/getClassNameFromUnknown';
import { WithIdRequired } from '../util/useUniqueId';
import { usePolarChartLayout } from '../context/chartLayoutContext';
import {
  DataLabelColorsContextProvider,
  DataLabelThemeContextProvider,
  LabelBackground,
  applyLabelTheme,
  filledShapeLabelColors,
  useDataLabelThemeResolver,
  useIndexedLabelThemeResolver,
} from '../theme/labelTheme';
import { RechartsTheme } from '../theme/RechartsTheme';
import { ColorGraphicalItemStyle, ColorStyles2D, getColorGraphicalItems } from '../theme/themeFill';
import { RechartsFill } from '../fill/RechartsFill';
import {
  FillObjectDefinition,
  getEntryFillId,
  getFillUrl,
  getIndexedEntryFillObject,
  readEntryFill,
  splitFill,
  useThemeFillObjects,
} from '../fill/fillDefinitions';
import { useBackwardsCompatibleTheme } from '../theme/useBackwardsCompatibleTheme';
import { getOwnStyles, hasOwnColors, withoutColors } from '../theme/dataEntryStyles';
import { getActiveStyleOverrides } from '../theme/activeStyles';

/**
 * Properties needed by custom label renderers that happen to share their names with SVG
 * attributes. Everything else that is a valid SVG property must not leak from a data entry
 * onto the label line or the label text: labels keep the entry color only.
 * https://github.com/recharts/recharts/issues/7974
 */
const LABEL_GEOMETRY_PROP_KEYS = new Set(['cx', 'cy', 'r', 'name']);

function filterEntryPropsForLabels<T extends object>(obj: T): Partial<T> {
  const result: Partial<T> = {};
  for (const key in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) {
      continue;
    }
    if (key === 'id' || isDataAttribute(key)) {
      continue;
    }
    if (isSvgElementPropKey(key) && !LABEL_GEOMETRY_PROP_KEYS.has(key)) {
      continue;
    }
    result[key] = obj[key];
  }
  return result;
}

interface PieDef {
  /**
   * The x-coordinate of center. If set a percentage, the final value is obtained by multiplying the percentage of container width.
   */
  cx?: number | string;
  /**
   * The y-coordinate of center. If set a percentage, the final value is obtained by multiplying the percentage of container height.
   */
  cy?: number | string;
  /**
   * Angle in degrees from which the chart should start.
   */
  startAngle?: number;
  /**
   * Angle, in degrees, at which the chart should end.
   */
  endAngle?: number;
  /**
   * The angle between two sectors.
   *
   * @example <Pie paddingAngle={5} />
   * @example https://recharts.github.io/examples/PieChartWithPaddingAngle
   */
  paddingAngle?: number;
  /**
   * The inner radius of the sectors.
   * If set a percentage, the final value is obtained by multiplying the percentage of maxRadius which is calculated by the width, height, cx, cy.
   */
  innerRadius?: number | string;
  /**
   * The outer radius of the sectors.
   * If set a percentage, the final value is obtained by multiplying the percentage of maxRadius which is calculated by the width, height, cx, cy.
   * Function should return a string percentage or number.
   */
  outerRadius?: number | string | ((dataPoint: any) => number | string);
  cornerRadius?: number | string;
}

/**
 * @since 3.11
 * @public
 */
export type PieLabelLine =
  ReactElement<SVGElement> | ((props: any) => ReactElement<SVGElement>) | SVGProps<SVGPathElement> | boolean;

interface PieLabelExtraProps {
  stroke: string;
  index: number;
  textAnchor: string;
  /**
   * Draws a background behind each label, same as the `background` prop of {@link Label}.
   */
  background?: boolean | TextBackgroundProps;
}

/**
 * @public
 */
export type PieLabelRenderProps = Omit<SVGPropsNoEvents<PieSvgAttributes>, 'offset'> &
  Omit<PieSectorDataItem, 'offset'> &
  PieLabelExtraProps &
  Coordinate;

/**
 * @since 3.7
 * @public
 */
export type LabelListPropsWithPosition = LabelListProps & { position: LabelListProps['position'] };

/**
 * The `label` prop in Pie accepts a variety of alternatives.
 * @public
 */
export type PieLabel =
  /*
   * If label prop is false, labels don't show.
   * If label prop is true, labels will be rendered with default props.
   */
  | boolean
  /*
   * If label prop is an object, and it contains a `position` prop,
   * the object will become props to a <LabelList /> component.
   */
  | LabelListPropsWithPosition
  /*
   * If label prop is an object, and it does not have a `position` prop,
   * this renders a special Pie label that is similar to <Label position="outside"> and supports an optional labelLine.
   * labelLine is a small line connecting the sector to the label.
   */
  | Partial<PieLabelRenderProps>
  /*
   * If label prop is a function, or a React component, it will be called once for each label.
   * The result of each call will be rendered.
   */
  | ((props: PieLabelRenderProps) => ReactNode | ReactElement<SVGElement>)
  /*
   * If label prop is a ReactElement, it will get cloned and receive brand-new surprise props.
   * I do not recommend this variant
   */
  | ReactElement<SVGElement>;

export type PieSectorData<DataPointType> = GeometrySector &
  TooltipTriggerInfo & {
    dataKey?: DataKey<any>;
    midAngle?: number;
    middleRadius?: number;
    name?: string | number;
    paddingAngle?: number;
    /**
     * The data point that this item represents.
     */
    payload?: DataPointType;
    percent?: number;
    value: number;
  };

/**
 * We spread the data object into the sector data item,
 * so we can't really know what is going to be inside.
 *
 * This type represents our best effort, but it all depends on the input data
 * and what is inside of it.
 *
 * https://github.com/recharts/recharts/issues/6380
 * https://github.com/recharts/recharts/discussions/6375
 * @since 3.4
 * @public
 */
export type PieSectorDataItem<DataPointType = any> = PiePresentationProps &
  PieCoordinate &
  PieSectorData<DataPointType> & {
    cornerRadius: number | undefined;
  };

/**
 * @since 3.6
 * @public
 */
export type PieSectorShapeProps = PieSectorDataItem &
  ShapeAnimationProps & {
    [DATA_ITEM_INDEX_ATTRIBUTE_NAME]: number;
    [DATA_ITEM_GRAPHICAL_ITEM_ID_ATTRIBUTE_NAME]: GraphicalItemId;
    isActive: boolean;
    index: number;
  } & SVGProps<SVGPathElement>;
/**
 * @since 3.7
 * @public
 */
export type PieShape = ActiveShape<PieSectorShapeProps, SVGPathElement>;

interface PieEvents {
  /**
   * The customized event handler of click on the sectors in this group.
   */
  onClick?: (data: PieSectorDataItem, index: number, e: React.MouseEvent<SVGGraphicsElement>) => void;
  /**
   * The customized event handler of mousedown on the sectors in this group.
   */
  onMouseDown?: (data: PieSectorDataItem, index: number, e: React.MouseEvent<SVGGraphicsElement>) => void;
  /**
   * The customized event handler of mouseup on the sectors in this group.
   */
  onMouseUp?: (data: PieSectorDataItem, index: number, e: React.MouseEvent<SVGGraphicsElement>) => void;
  /**
   * The customized event handler of mousemove on the sectors in this group.
   */
  onMouseMove?: (data: PieSectorDataItem, index: number, e: React.MouseEvent<SVGGraphicsElement>) => void;
  /**
   * The customized event handler of mouseover on the sectors in this group.
   */
  onMouseOver?: (data: PieSectorDataItem, index: number, e: React.MouseEvent<SVGGraphicsElement>) => void;
  /**
   * The customized event handler of mouseout on the sectors in this group.
   */
  onMouseOut?: (data: PieSectorDataItem, index: number, e: React.MouseEvent<SVGGraphicsElement>) => void;
  /**
   * The customized event handler of mouseenter on the sectors in this group.
   */
  onMouseEnter?: (data: PieSectorDataItem, index: number, e: React.MouseEvent<SVGGraphicsElement>) => void;
  /**
   * The customized event handler of mouseleave on the sectors in this group.
   */
  onMouseLeave?: (data: PieSectorDataItem, index: number, e: React.MouseEvent<SVGGraphicsElement>) => void;
  onTouchStart?: (data: PieSectorDataItem, index: number, e: React.TouchEvent<SVGGraphicsElement>) => void;
  onTouchMove?: (data: PieSectorDataItem, index: number, e: React.TouchEvent<SVGGraphicsElement>) => void;
  onTouchEnd?: (data: PieSectorDataItem, index: number, e: React.TouchEvent<SVGGraphicsElement>) => void;
}

/**
 * Internal props, combination of external props + defaultProps + private Recharts state
 */
interface InternalPieProps extends PropsWithResolvedDefaults {
  id: GraphicalItemId;
  sectors: ReadonlyArray<PieSectorDataItem>;
  /**
   * `url(#…)` of the fill definition of each sector, by index. Undefined for sectors with a plain color.
   */
  sectorPaintFills?: ReadonlyArray<string | undefined>;
}

/**
 * The type is exported only so that TypeScript can name it in the declaration files of projects
 * that wrap Recharts components. It is not part of the public API and may change in any release.
 *
 * @internal
 */
export interface PieProps<DataPointType = any, DataValueType = any>
  extends DataProvider<DataPointType>, DataConsumer<DataPointType, DataValueType>, PieDef, PieEvents, ZIndexable {
  /**
   * The fill of the sectors. Either a color string, or a {@link RechartsFill} object with an SVG definition,
   * such as a pattern or a gradient.
   *
   * Each sector can have its own fill too: set `fill` in its data entry, to a color or to a fill object.
   * The data entry wins over this prop, and both win over the theme.
   *
   * With a fill object, Recharts renders the definition with a unique ID for each sector,
   * in the chart and in the Legend icons. Tooltip and labels use the solid `color` of the fill object.
   * If the fill object has no `color`, the sectors keep the theme colors and the definition gets the theme color.
   *
   * @example <Pie fill={{ definition: pattern(patterns.diagonal) }} />
   * @example <Pie data={[{ value: 1, fill: { definition: pattern(patterns.star) } }]} />
   */
  fill?: string | RechartsFill;
  /**
   * This component is rendered when this graphical item is activated
   * (could be by mouse hover, touch, keyboard, programmatically).
   *
   * @deprecated Use the `shape` prop to create each sector. `isActive` designates the "active" shape.
   * @example <Pie activeShape={<CustomActiveShape />} />
   * @example https://recharts.github.io/examples/CustomActiveShapePieChart
   */
  activeShape?: ActiveShape<PieSectorDataItem>;
  /**
   * Specifies when the animation should begin, the unit of this option is ms.
   * @defaultValue 400
   */
  animationBegin?: number;
  /**
   * Specifies the duration of animation, the unit of this option is ms.
   * @defaultValue 1500
   */
  animationDuration?: AnimationDuration;
  /**
   * The type of easing function.
   * @defaultValue ease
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
  animationInterpolateFn?: AnimationInterpolateFn<PieSectorDataItem<DataPointType>, PolarLayout>;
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
   *
   * @since 3.9
   * @see {@link https://recharts.github.io/en-US/guide/animations/ Animations guide}
   */
  animationMatchBy?: AnimationMatchByProp<PieSectorDataItem<DataPointType>>;
  className?: string;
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
  id?: string;
  /**
   * The shape of inactive sector.
   * @deprecated Use the `shape` prop to modify each sector.
   */
  inactiveShape?: ActiveShape<PieSectorDataItem>;
  /**
   * If set false, animation will be disabled.
   * If set "auto", the animation will be disabled in SSR and will respect the user's prefers-reduced-motion system preference for accessibility.
   * @defaultValue auto
   */
  isAnimationActive?: boolean | 'auto';
  /**
   * Renders one label for each pie sector. Options:
   * - `true`: renders default labels;
   * - `false`: no labels are rendered;
   * - `object` that has `position` prop: the props of LabelList component;
   * - `object` that does not have `position` prop: the props of a custom Pie label (similar to Label with position "outside"); this variant supports `labelLine`
   * - `ReactElement`: a custom SVG label element, such as `<text>` or `<g>`.
   *   HTML elements such as `<div>` are not valid inside the chart SVG and may trigger React DOM warnings.
   * - `function`: a render function of custom label.
   *
   * Also see the `labelLine` prop that draws a line connecting each label to the corresponding sector.
   *
   * @defaultValue false
   * @example <Pie label={<CustomizedLabel />} />
   * @example https://recharts.github.io/examples/PieChartWithCustomizedLabel
   */
  label?: PieLabel;
  /**
   * If false set, label lines will not be drawn. If true set, label lines will be drawn which have the props calculated internally.
   * If object set, label lines will be drawn which have the props merged by the internal calculated props and the option.
   * If ReactElement set, the option can be the custom label line element.
   * If set a function, the function will be called to render customized label line.
   * @defaultValue true
   * @example <Pie labelLine={<CustomizedLabelLine />} />
   * @example https://recharts.github.io/examples/PieChartWithCustomizedLabel
   */
  labelLine?: PieLabelLine;
  /**
   * The type of icon in legend. If set to 'none', no legend item will be rendered.
   * @defaultValue rect
   */
  legendType?: LegendType;
  /** the max radius of pie */
  maxRadius?: number;
  /**
   * The minimum angle of each non-zero segment.
   * @defaultValue 0
   */
  minAngle?: number;
  /**
   * Name represents each sector in the tooltip, and legend.
   * This allows you to extract the name from the data:
   *
   * - `string`: the name of the field in the data object;
   * - `number`: the index of the field in the data;
   * - `function`: a function that receives the data object and returns the name.
   *
   * @defaultValue name
   */
  nameKey?: DataKey<DataPointType, DataValueType>;
  /**
   * The customized event handler of animation end.
   */
  onAnimationEnd?: () => void;
  /**
   * The customized event handler of animation start.
   */
  onAnimationStart?: () => void;
  /**
   * The tabindex of wrapper surrounding the cells.
   * @defaultValue 0
   */
  rootTabIndex?: number;
  /**
   * The custom shape of a Pie Sector.
   * Can also be used to render active sector by checking isActive.
   * During animations, the function shape also receives `animationElapsedTime`, `isAnimating`, and `isEntrance`.
   * If undefined, renders {@link Sector} shape.
   */
  shape?: PieShape;
  tooltipType?: TooltipType;
  /**
   * Formats the value displayed in the tooltip for this Pie.
   * When set, takes precedence over the `formatter` prop on the Tooltip component.
   */
  formatter?: Formatter;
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

type PieSvgAttributes = Omit<PresentationAttributesAdaptChildEvent<any, SVGElement>, 'ref' | 'fill' | keyof PieEvents>;

type InternalProps = PieSvgAttributes & InternalPieProps;

/**
 * @public
 */
export type Props<DataPointType = any, DataValueType = any> = PieSvgAttributes & PieProps<DataPointType, DataValueType>;

type RealPieData = Record<string, unknown>;

export type PieCoordinate = {
  cx: number;
  cy: number;
  innerRadius: number;
  outerRadius: number;
  maxRadius: number;
};

const defaultPieSectorShape = Sector;

/**
 * Props after the fill object is split off: `fill` is the base color.
 */
type StringFillProps = Omit<Props, 'fill'> & { fill?: string };

type PieStyleProps = Pick<
  StringFillProps,
  'fill' | 'fillOpacity' | 'stroke' | 'strokeOpacity' | 'strokeWidth' | 'strokeDasharray'
>;

type PieGraphicalItems = ReadonlyArray<ColorGraphicalItemStyle>;

const emptyGraphicalItems: PieGraphicalItems = [];

/**
 * Resolves the styles of a single sector when a theme is present.
 * Returns undefined without a theme, in which case the legacy styles apply.
 *
 * The legacy default fill and stroke of the Pie are never part of the result,
 * because they never apply together with a theme.
 *
 * @param payload the data entry, merged with the props of its Cell
 * @param index index of the sector
 * @param graphicalItems graphical item styles from the theme
 * @param explicitStyleProps style props that the user set on the Pie, before applying defaults
 */
function getThemedPieStyles(
  payload: unknown,
  index: number,
  graphicalItems: PieGraphicalItems,
  explicitStyleProps: PieStyleProps,
): ColorStyles2D | undefined {
  const graphicalItemStyle = graphicalItems[index % graphicalItems.length];
  if (graphicalItemStyle == null) {
    return undefined;
  }
  // A fill object in the data entry counts by its color only, so one without a color keeps the theme colors
  const entryStyles: ColorStyles2D =
    payload != null && typeof payload === 'object' ? { ...payload, fill: readEntryFill(payload).color } : {};

  // The data entry wins over the Pie props, and both win over the theme.
  const ownStyles = { ...getOwnStyles(explicitStyleProps), ...getOwnStyles(entryStyles) };
  /*
   * If the data entry (or its Cell), or the Pie itself, brings its own colors,
   * the sector drops the theme fill and stroke together, so that the colors never mix.
   * Styles without a color of their own merge with the theme field by field.
   */
  const hasExplicitColors = hasOwnColors(entryStyles) || hasOwnColors(explicitStyleProps);
  return {
    fill: hasExplicitColors ? ownStyles.fill : graphicalItemStyle.fill,
    fillOpacity: ownStyles.fillOpacity ?? graphicalItemStyle.fillOpacity,
    stroke: hasExplicitColors ? ownStyles.stroke : graphicalItemStyle.stroke,
    strokeOpacity: ownStyles.strokeOpacity ?? graphicalItemStyle.strokeOpacity,
    strokeWidth: ownStyles.strokeWidth ?? graphicalItemStyle.strokeWidth,
    strokeDasharray: ownStyles.strokeDasharray ?? graphicalItemStyle.strokeDasharray,
  };
}

/**
 * Legend and Tooltip show a single color for each sector.
 * Pie sectors are primarily filled, so the fill wins. A sector that has no fill shows its stroke instead.
 */
function getPieEntryColor(styles: ColorStyles2D): string | undefined {
  return styles.fill && styles.fill !== 'none' ? styles.fill : styles.stroke;
}

function getThemedPieSector(
  sector: PieSectorDataItem,
  index: number,
  graphicalItems: PieGraphicalItems,
  explicitStyleProps: PieStyleProps,
): PieSectorDataItem {
  const styles = getThemedPieStyles(sector.payload, index, graphicalItems, explicitStyleProps);
  if (styles == null) {
    return sector;
  }
  return {
    ...sector,
    ...styles,
    tooltipPayload: sector.tooltipPayload?.map(item => ({
      ...item,
      color: getPieEntryColor(styles),
      fill: styles.fill,
    })),
  };
}

function SetPiePayloadLegend(props: {
  children?: ReactNode;
  id: GraphicalItemId;
  graphicalItems: PieGraphicalItems;
  explicitStyleProps: PieStyleProps;
  pieFillObject: RechartsFill | undefined;
}) {
  const cells = useMemo(() => findAllByType(props.children, Cell), [props.children]);
  const themeFillObjects = useThemeFillObjects();

  const legendPayload = useAppSelector(state => selectPieLegend(state, props.id, cells));
  if (legendPayload == null) {
    return null;
  }

  const themedLegendPayload = legendPayload.map((entry, index) => {
    const payloadWithCell = { ...entry.payload, ...cells?.[index]?.props };
    const fill = getIndexedEntryFillObject(
      payloadWithCell,
      index,
      props.pieFillObject,
      themeFillObjects,
      hasOwnColors(props.explicitStyleProps),
    );
    const styles = getThemedPieStyles(payloadWithCell, index, props.graphicalItems, props.explicitStyleProps);
    if (styles == null) {
      return fill == null ? entry : { ...entry, fill };
    }
    return { ...entry, color: getPieEntryColor(styles), fill };
  });

  return <SetPolarLegendPayload legendPayload={themedLegendPayload} />;
}

type PieSectorsProps = ShapeAnimationProps & {
  sectors: Readonly<PieSectorDataItem[]>;
  /**
   * @deprecated
   */
  activeShape: ActiveShape<Readonly<PieSectorDataItem>> | undefined;
  /**
   * @deprecated
   */
  inactiveShape: ActiveShape<Readonly<PieSectorDataItem>> | undefined;
  shape: PieShape;
  allOtherPieProps: WithoutId<InternalProps>;
  id: GraphicalItemId;
  /**
   * Theme `active` styles of each sector, by index. Without the theme colors if the Pie has its own colors.
   */
  indexedActiveStyles: ReadonlyArray<ColorStyles2D | undefined>;
};

function getActiveShapeFill(activeShape: ActiveShape<Readonly<PieSectorDataItem>> | undefined): string | undefined {
  // activeShape can be boolean/function/element/object; only element/object can carry a static fill value.
  if (activeShape == null || typeof activeShape === 'boolean' || typeof activeShape === 'function') {
    return undefined;
  }

  if (React.isValidElement(activeShape)) {
    // React element form: <Sector fill="..."/> or custom element with fill prop.
    const fill = activeShape.props?.fill;
    return typeof fill === 'string' ? fill : undefined;
  }

  const { fill } = activeShape;
  return typeof fill === 'string' ? fill : undefined;
}

const SetPieTooltipEntrySettings = React.memo(
  ({
    dataKey,
    nameKey,
    sectors,
    stroke,
    strokeWidth,
    fill,
    name,
    hide,
    tooltipType,
    formatter,
    id,
    activeShape,
  }: Pick<
    InternalProps,
    | 'dataKey'
    | 'nameKey'
    | 'sectors'
    | 'strokeWidth'
    | 'name'
    | 'hide'
    | 'tooltipType'
    | 'formatter'
    | 'id'
    | 'activeShape'
  > &
    // With a theme, the Pie has no legacy default colors, so these can be undefined.
    Pick<PieStyleProps, 'fill' | 'stroke'>) => {
    const activeShapeFill = getActiveShapeFill(activeShape);

    const tooltipDataDefinedOnItem = sectors.map(sector => {
      const sectorTooltipPayload = sector.tooltipPayload;
      if (activeShapeFill == null || sectorTooltipPayload == null) {
        return sectorTooltipPayload;
      }

      return sectorTooltipPayload.map(item => ({
        ...item,
        color: activeShapeFill,
        fill: activeShapeFill,
      }));
    });

    const tooltipEntrySettings: TooltipPayloadConfiguration = {
      dataDefinedOnItem: tooltipDataDefinedOnItem,
      getPosition: index => sectors[Number(index)]?.tooltipPosition,
      settings: {
        stroke,
        strokeWidth,
        fill,
        dataKey,
        nameKey,
        name: getTooltipNameProp(name, dataKey),
        hide,
        type: tooltipType,
        color: fill,
        unit: '', // why doesn't Pie support unit?
        formatter,
        graphicalItemId: id,
      },
    };
    return <SetTooltipEntrySettings tooltipEntrySettings={tooltipEntrySettings} />;
  },
);

const getTextAnchor = (x: number, cx: number) => {
  if (x > cx) {
    return 'start';
  }
  if (x < cx) {
    return 'end';
  }

  return 'middle';
};

const getOuterRadius = (
  dataPoint: any,
  outerRadius: number | string | ((element: any) => number | string),
  maxPieRadius: number,
) => {
  if (typeof outerRadius === 'function') {
    return getPercentValue(outerRadius(dataPoint), maxPieRadius, maxPieRadius * 0.8);
  }
  return getPercentValue(outerRadius, maxPieRadius, maxPieRadius * 0.8);
};

const parseCoordinateOfPie = (pieSettings: PieSettings, offset: ChartOffsetInternal, dataPoint: any): PieCoordinate => {
  const { top, left, width, height } = offset;
  const maxPieRadius = pieSettings.maxRadius ?? getMaxRadius(width, height);
  const cx = left + getPercentValue(pieSettings.cx, width, width / 2);
  const cy = top + getPercentValue(pieSettings.cy, height, height / 2);
  const innerRadius = getPercentValue(pieSettings.innerRadius, maxPieRadius, 0);

  const outerRadius = getOuterRadius(dataPoint, pieSettings.outerRadius, maxPieRadius);

  const maxRadius = pieSettings.maxRadius ?? Math.sqrt(width * width + height * height) / 2;

  return { cx, cy, innerRadius, outerRadius, maxRadius };
};

const parseDeltaAngle = (startAngle: number, endAngle: number) => {
  const sign = mathSign(endAngle - startAngle);
  const deltaAngle = Math.min(Math.abs(endAngle - startAngle), 360);

  return sign * deltaAngle;
};

const renderLabelLineItem = (option: PieLabelLine, props: CurveProps) => {
  if (React.isValidElement(option)) {
    // @ts-expect-error we can't know if the type of props matches the element
    return React.cloneElement(option, props);
  }
  if (typeof option === 'function') {
    return option(props);
  }

  const className = clsx('recharts-pie-label-line', typeof option !== 'boolean' ? option.className : '');
  // React doesn't like it when we spread a key property onto an element
  const { key, ...otherProps } = props;
  return <Curve {...otherProps} type="linear" className={className} />;
};

const renderLabelItem = (option: PieLabel, props: PieLabelRenderProps, value: unknown, background: LabelBackground) => {
  if (React.isValidElement(option)) {
    // @ts-expect-error element cloning is not typed
    return React.cloneElement(option, props);
  }
  let label = value;
  if (typeof option === 'function') {
    label = option(props);
    if (React.isValidElement(label)) {
      return label;
    }
  }

  const className = clsx('recharts-pie-label-text', getClassNameFromUnknown(option));
  return (
    <Text {...props} alignmentBaseline="middle" className={className} background={background}>
      {/* @ts-expect-error we pass unknown but Text expects string | number */}
      {label}
    </Text>
  );
};

/**
 * Returns the props of the default Pie label, if the `label` prop sets them as an object.
 */
function getPieLabelObject(label: PieLabel): Partial<PieLabelRenderProps> | undefined {
  if (label == null || typeof label !== 'object' || React.isValidElement(label) || 'position' in label) {
    return undefined;
  }
  return label;
}

function PieLabels({
  sectors,
  props,
  showLabels,
}: {
  sectors: ReadonlyArray<PieSectorDataItem>;
  props: WithoutId<InternalProps>;
  showLabels: boolean;
}) {
  const resolveLabelTheme = useDataLabelThemeResolver();
  const { label, labelLine, dataKey } = props;
  if (!showLabels || !label || !sectors) {
    return null;
  }
  const pieProps = svgPropertiesNoEvents(props);
  const customLabelProps = svgPropertiesNoEventsFromUnknown(label);
  const labelObject = getPieLabelObject(label);
  const customLabelLineProps = svgPropertiesNoEventsFromUnknown(labelLine);
  const offsetRadius =
    (typeof label === 'object' &&
      'offsetRadius' in label &&
      typeof label.offsetRadius === 'number' &&
      label.offsetRadius) ||
    20;

  const labels = sectors.map((entry, i) => {
    const midAngle = (entry.startAngle + entry.endAngle) / 2;
    const endPoint = polarToCartesian(entry.cx, entry.cy, entry.outerRadius + offsetRadius, midAngle);
    const entryLabelProps = filterEntryPropsForLabels(entry);
    const labelProps: PieLabelRenderProps = {
      ...pieProps,
      ...entryLabelProps,
      // @ts-expect-error entry fill is a valid label color
      fill: entry.fill,
      // @ts-expect-error customLabelProps is contributing unknown props
      stroke: 'none',
      ...customLabelProps,
      index: i,
      textAnchor: getTextAnchor(endPoint.x, entry.cx),
      ...endPoint,
    };
    const themedLabelProps = applyLabelTheme(
      resolveLabelTheme?.(i),
      {
        fill: labelObject?.fill,
        style: labelObject?.style ?? labelProps.style,
        background: labelObject?.background,
      },
      labelProps.fill,
    );
    const finalLabelProps: PieLabelRenderProps = {
      ...labelProps,
      ...themedLabelProps,
    };
    const lineProps: CurveProps = {
      ...pieProps,
      ...entryLabelProps,
      // @ts-expect-error customLabelLineProps is contributing unknown props
      fill: 'none',
      // @ts-expect-error customLabelLineProps is contributing unknown props
      stroke: entry.fill,
      ...customLabelLineProps,
      index: i,
      points: [polarToCartesian(entry.cx, entry.cy, entry.outerRadius, midAngle), endPoint],
      key: 'line',
    };

    return (
      <ZIndexLayer
        zIndex={DefaultZIndexes.label}
        key={`label-${entry.startAngle}-${entry.endAngle}-${entry.midAngle}-${i}`}
      >
        <Layer>
          {labelLine && renderLabelLineItem(labelLine, lineProps)}
          {renderLabelItem(
            label,
            finalLabelProps,
            getValueByDataKey(entry.payload, dataKey, entry.value),
            themedLabelProps.background,
          )}
        </Layer>
      </ZIndexLayer>
    );
  });

  return <Layer className="recharts-pie-labels">{labels}</Layer>;
}

function PieLabelList({
  sectors,
  props,
  showLabels,
}: {
  sectors: ReadonlyArray<PieSectorDataItem>;
  props: WithoutId<InternalProps>;
  showLabels: boolean;
}) {
  const { label } = props;
  if (typeof label === 'object' && label != null && 'position' in label) {
    return <LabelListFromLabelProp label={label} />;
  }
  return <PieLabels sectors={sectors} props={props} showLabels={showLabels} />;
}

const hiddenOutline = { outline: 'none' };

function PieSector({
  option,
  shapeProps,
  onFocus,
  onBlur,
  ...layerProps
}: LayerProps & {
  option: ActiveShape<PieSectorShapeProps, SVGPathElement>;
  shapeProps: PieSectorShapeProps;
}) {
  const [focusTarget, setFocusTarget] = useState<'group' | 'path' | null>(null);
  const usesDefaultShape =
    option === defaultPieSectorShape || (typeof option !== 'function' && !isValidElement(option));
  const showFocusIndicator = usesDefaultShape && focusTarget !== null;
  const focusedShapeProps = useMemo(
    () => (showFocusIndicator ? { ...shapeProps, showFocusIndicator } : shapeProps),
    [shapeProps, showFocusIndicator],
  );
  const handleFocus = useCallback(
    (event: FocusEvent<SVGGElement>) => {
      if (event.target === event.currentTarget) {
        setFocusTarget('group');
      } else if (usesDefaultShape && event.target.classList.contains('recharts-sector')) {
        setFocusTarget('path');
      }
      onFocus?.(event);
    },
    [onFocus, usesDefaultShape],
  );
  const handleBlur = useCallback(
    (event: FocusEvent<SVGGElement>) => {
      setFocusTarget(null);
      onBlur?.(event);
    },
    [onBlur],
  );

  return (
    <Layer
      {...layerProps}
      style={showFocusIndicator && focusTarget === 'group' ? hiddenOutline : layerProps.style}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <Shape
        option={option === defaultPieSectorShape ? SectorWithFocusIndicator : option}
        DefaultShape={SectorWithFocusIndicator}
        shapeProps={focusedShapeProps}
      />
    </Layer>
  );
}

function PieSectors(props: PieSectorsProps) {
  const {
    sectors,
    activeShape,
    inactiveShape: inactiveShapeProp,
    allOtherPieProps,
    shape,
    id,
    animationElapsedTime,
    isAnimating,
    isEntrance,
    indexedActiveStyles,
  } = props;

  const activeIndex = useAppSelector(selectActiveTooltipIndex);
  const activeDataKey = useAppSelector(selectActiveTooltipDataKey);
  const activeGraphicalItemId = useAppSelector(selectActiveTooltipGraphicalItemId);
  const {
    onMouseEnter: onMouseEnterFromProps,
    onClick: onItemClickFromProps,
    onMouseLeave: onMouseLeaveFromProps,
    ...restOfAllOtherProps
  } = allOtherPieProps;

  const onMouseEnterFromContext = useMouseEnterItemDispatch(onMouseEnterFromProps, allOtherPieProps.dataKey, id);
  const onMouseLeaveFromContext = useMouseLeaveItemDispatch(onMouseLeaveFromProps);
  const onClickFromContext = useMouseClickItemDispatch(onItemClickFromProps, allOtherPieProps.dataKey, id);

  if (sectors == null || sectors.length === 0) {
    return null;
  }

  return (
    <>
      {sectors.map((entry: PieSectorDataItem, i: number) => {
        if (entry?.startAngle === 0 && entry?.endAngle === 0 && sectors.length !== 1) return null;

        // For Pie charts, when multiple Pies share the same dataKey, we need to ensure only the hovered Pie's sector is active.
        // We do this by checking if the active graphical item ID matches this Pie's ID.
        const graphicalItemMatches = activeGraphicalItemId == null || activeGraphicalItemId === id;

        const isActive =
          String(i) === activeIndex &&
          (activeDataKey == null || allOtherPieProps.dataKey === activeDataKey) &&
          graphicalItemMatches;
        const inactiveShape = activeIndex ? inactiveShapeProp : null;
        /*
         * Same as `activeBar` in Bar: `activeShape={true}` renders the `shape`,
         * so a custom `shape` renders the active sector too, and it decides on its own how the active state looks like.
         */
        let option: ActiveShape<PieSectorShapeProps, SVGPathElement> | ActiveShape<Readonly<PieSectorDataItem>>;
        let usesInactiveShape = false;
        if (isActive && activeShape) {
          option = activeShape === true ? shape : activeShape;
        } else if (inactiveShape != null) {
          option = inactiveShape;
          usesInactiveShape = true;
        } else {
          option = shape;
        }
        const sectorProps: PieSectorShapeProps = {
          ...entry,
          fill: allOtherPieProps.sectorPaintFills?.[i] ?? entry.fill,
          stroke: entry.stroke,
          tabIndex: -1,
          index: i,
          isActive,
          animationElapsedTime,
          isAnimating,
          isEntrance,
          [DATA_ITEM_INDEX_ATTRIBUTE_NAME]: i,
          [DATA_ITEM_GRAPHICAL_ITEM_ID_ATTRIBUTE_NAME]: id,
        };
        /*
         * The theme active styles only apply to the default sector, or to an `activeShape` object on top of it.
         * A custom `shape` or `activeShape` (function or element) receives none of them,
         * and neither does the deprecated `inactiveShape` when it renders the active sector.
         */
        const activeStyleOverrides =
          isActive && !usesInactiveShape
            ? getActiveStyleOverrides(
                option === defaultPieSectorShape ? true : option,
                indexedActiveStyles[i % indexedActiveStyles.length],
                entry.payload,
              )
            : undefined;
        const activeSectorProps: PieSectorShapeProps =
          activeStyleOverrides == null ? sectorProps : { ...sectorProps, ...activeStyleOverrides };

        return (
          <PieSector
            key={`sector-${entry?.startAngle}-${entry?.endAngle}-${entry.midAngle}-${i}`}
            tabIndex={-1}
            className="recharts-pie-sector"
            {...adaptEventsOfChild(restOfAllOtherProps, entry, i)}
            onMouseEnter={onMouseEnterFromContext(entry, i)}
            onMouseLeave={onMouseLeaveFromContext(entry, i)}
            onClick={onClickFromContext(entry, i)}
            option={option}
            shapeProps={activeSectorProps}
          />
        );
      })}
    </>
  );
}

// getValueByDataKey returns null as-is (the default applies only to undefined), so treat it like 0.
// See: https://github.com/recharts/recharts/issues/7965
function isNonZeroNumber(value: unknown): value is number {
  return isNumber(value) && value !== 0;
}

export function computePieSectors({
  pieSettings,
  displayedData,
  cells,
  offset,
}: {
  pieSettings: PieSettings;
  displayedData: ChartData;
  cells: ReadonlyArray<ReactElement> | undefined;
  offset: ChartOffsetInternal;
}): ReadonlyArray<PieSectorDataItem> | undefined {
  const { cornerRadius, startAngle, endAngle, dataKey, nameKey, tooltipType } = pieSettings;
  const minAngle = Math.abs(pieSettings.minAngle);
  const deltaAngle = parseDeltaAngle(startAngle, endAngle);
  const absDeltaAngle = Math.abs(deltaAngle);
  const notZeroItemCount = displayedData.filter(entry => isNonZeroNumber(getValueByDataKey(entry, dataKey, 0))).length;
  const paddingAngle = notZeroItemCount <= 1 ? 0 : (pieSettings.paddingAngle ?? 0);

  const firstNonZeroIndex = displayedData.findIndex(entry => isNonZeroNumber(getValueByDataKey(entry, dataKey, 0)));
  const totalPaddingAngle = (absDeltaAngle >= 360 ? notZeroItemCount : notZeroItemCount - 1) * paddingAngle;

  const sum = displayedData.reduce((result: number, entry: any) => {
    const val = getValueByDataKey(entry, dataKey, 0);
    return result + (isNumber(val) ? val : 0);
  }, 0);

  // Only apply minAngle redistribution when at least one non-zero segment's
  // natural angle falls below the minAngle threshold. Otherwise, minAngle
  // unnecessarily shifts all segments even when none need the boost.
  // See: https://github.com/recharts/recharts/issues/6814
  // The minimums must also fit next to the padding, otherwise the remaining angle goes negative
  // and the larger sectors would be drawn backwards.
  const needsMinAngleAdjustment =
    minAngle > 0 &&
    sum > 0 &&
    notZeroItemCount * minAngle <= absDeltaAngle - totalPaddingAngle &&
    displayedData.some(entry => {
      const val = getValueByDataKey(entry, dataKey, 0);
      const percent = (isNumber(val) ? val : 0) / sum;
      return isNonZeroNumber(val) && percent * (absDeltaAngle - totalPaddingAngle) < minAngle;
    });
  const effectiveMinAngle = needsMinAngleAdjustment ? minAngle : 0;

  const realTotalAngle = absDeltaAngle - notZeroItemCount * effectiveMinAngle - totalPaddingAngle;
  let sectors;

  if (sum > 0) {
    let prev: PieSectorDataItem;
    sectors = displayedData.map((entry: unknown, i: number) => {
      const val: number = getValueByDataKey(entry, dataKey, 0);
      const name: string = getValueByDataKey(entry, nameKey, i);
      const coordinate: PieCoordinate = parseCoordinateOfPie(pieSettings, offset, entry);
      const percent = (isNumber(val) ? val : 0) / sum;
      let tempStartAngle;

      // @ts-expect-error can't spread unknown
      const entryWithCellInfo: RealPieData = { ...entry, ...(cells && cells[i] && cells[i].props) };
      // `id` from a data entry is never spread on rendered elements to avoid duplicate DOM ids.
      // The raw entry, id included, stays available through `payload`.
      const entryWithoutId = { ...entryWithCellInfo };
      delete entryWithoutId.id;
      const entryFill = readEntryFill(entryWithCellInfo);
      const sectorColor = entryFill.color ?? pieSettings.fill;

      // Leading zero values take no space, so the first visible sector gets no padding in front of it.
      const isFirstAfterLeadingZeros = i > 0 && i === firstNonZeroIndex;
      const hasPadding = isNonZeroNumber(val) && !isFirstAfterLeadingZeros;

      if (i) {
        tempStartAngle = prev.endAngle + mathSign(deltaAngle) * paddingAngle * (hasPadding ? 1 : 0);
      } else {
        tempStartAngle = startAngle;
      }

      const tempEndAngle =
        tempStartAngle +
        mathSign(deltaAngle) * ((isNonZeroNumber(val) ? effectiveMinAngle : 0) + percent * realTotalAngle);
      const midAngle = (tempStartAngle + tempEndAngle) / 2;
      const middleRadius = (coordinate.innerRadius + coordinate.outerRadius) / 2;

      const tooltipPayload: TooltipPayload = [
        {
          name,
          value: val,
          payload: entryWithCellInfo,
          dataKey,
          type: tooltipType,
          color: sectorColor,
          fill: sectorColor,
          graphicalItemId: pieSettings.id,
        },
      ];
      const tooltipPosition = polarToCartesian(coordinate.cx, coordinate.cy, middleRadius, midAngle);

      prev = {
        ...pieSettings.presentationProps,
        percent,
        cornerRadius: typeof cornerRadius === 'string' ? parseFloat(cornerRadius) : cornerRadius,
        name,
        tooltipPayload,
        midAngle,
        middleRadius,
        tooltipPosition,
        ...entryWithoutId,
        // a fill object from the data paints the sector later; the sector itself keeps its base color
        ...(entryFill.fillObject == null ? undefined : { fill: sectorColor }),
        ...coordinate,
        value: val,
        dataKey,
        startAngle: tempStartAngle,
        endAngle: tempEndAngle,
        payload: entryWithCellInfo,
        paddingAngle: hasPadding ? mathSign(deltaAngle) * paddingAngle : 0,
      };
      return prev;
    });
  }
  return sectors;
}

function PieLabelListProvider({
  showLabels,
  sectors,
  children,
}: {
  showLabels: boolean;
  sectors: ReadonlyArray<PieSectorDataItem>;
  children: ReactNode;
}) {
  const labelListEntries: ReadonlyArray<PolarLabelListEntry> = useMemo(() => {
    if (!showLabels || !sectors) {
      return [];
    }
    return sectors.map((entry): PolarLabelListEntry => ({
      value: entry.value,
      payload: entry.payload,
      clockWise: false,
      parentViewBox: undefined,
      viewBox: {
        cx: entry.cx,
        cy: entry.cy,
        innerRadius: entry.innerRadius,
        outerRadius: entry.outerRadius,
        startAngle: entry.startAngle,
        endAngle: entry.endAngle,
        clockWise: false,
      },
      fill: entry.fill,
    }));
  }, [sectors, showLabels]);
  return (
    <PolarLabelListContextProvider value={showLabels ? labelListEntries : undefined}>
      {children}
    </PolarLabelListContextProvider>
  );
}

type WithoutId<T> = Omit<T, 'id'>;

type PieImplProps = WithIdRequired<PropsWithResolvedDefaults> & {
  graphicalItems: PieGraphicalItems;
  explicitStyleProps: PieStyleProps;
  pieFillObject: RechartsFill | undefined;
};

const defaultPieAnimateItems: AnimationInterpolateFn<PieSectorDataItem, PolarLayout> = (
  items,
  animationElapsedTime,
) => {
  if (items == null) return [];
  const stepData: PieSectorDataItem[] = [];
  const firstNonRemoved = items.find(item => item.status !== 'removed');
  let curAngle: number = firstNonRemoved ? firstNonRemoved.next.startAngle : 0;

  items.forEach((item, index) => {
    if (item.status === 'removed') return;

    if (item.status === 'matched') {
      /*
       * The padding angle can itself change between prev and next (for example when a segment's
       * value crosses zero, its padding drops to 0). Interpolate it the same way as the arc angle
       * itself, otherwise the gap snaps to its final value on the very first animation frame,
       * throwing off every angle computed afterwards, including the closing gap of the last sector.
       */
      const paddingAngle =
        index > 0
          ? interpolate(get(item.prev, 'paddingAngle', 0), get(item.next, 'paddingAngle', 0), animationElapsedTime)
          : 0;
      const angle = interpolate(
        item.prev.endAngle - item.prev.startAngle,
        item.next.endAngle - item.next.startAngle,
        animationElapsedTime,
      );
      const latest = { ...item.next, startAngle: curAngle + paddingAngle, endAngle: curAngle + angle + paddingAngle };
      stepData.push(latest);
      curAngle = latest.endAngle;
    } else {
      // added
      const paddingAngle = index > 0 ? get(item.next, 'paddingAngle', 0) : 0;
      const deltaAngle = interpolate(0, item.next.endAngle - item.next.startAngle, animationElapsedTime);
      const latest = {
        ...item.next,
        startAngle: curAngle + paddingAngle,
        endAngle: curAngle + deltaAngle + paddingAngle,
      };
      stepData.push(latest);
      curAngle = latest.endAngle;
    }
  });
  return stepData;
};

function SectorsWithAnimation({
  props,
  previousSectorsRef,
  id,
  graphicalItems,
  indexedActiveStyles,
}: {
  props: WithoutId<InternalProps>;
  previousSectorsRef: MutableRefObject<ReadonlyArray<PieSectorDataItem> | null>;
  id: GraphicalItemId;
  graphicalItems: PieGraphicalItems;
  indexedActiveStyles: ReadonlyArray<ColorStyles2D | undefined>;
}) {
  const { sectors, activeShape, inactiveShape, animationInterpolateFn } = props;
  const resolveLabelTheme = useIndexedLabelThemeResolver(graphicalItems);

  const { isAnimating, handleAnimationStart, handleAnimationEnd } = useAnimationCallbacks(
    props.onAnimationStart,
    props.onAnimationEnd,
  );

  const layout = usePolarChartLayout();

  if (layout == null) return null;

  const firstSector = sectors[0];

  return (
    <DataLabelThemeContextProvider value={resolveLabelTheme}>
      <DataLabelColorsContextProvider value={filledShapeLabelColors}>
        <PieLabelListProvider showLabels={!isAnimating} sectors={sectors}>
          <AnimatedItems
            animationInput={props}
            animationIdPrefix="recharts-pie-"
            items={sectors}
            previousItemsRef={previousSectorsRef}
            isAnimationActive={props.isAnimationActive}
            animationBegin={props.animationBegin}
            animationDuration={props.animationDuration}
            animationEasing={props.animationEasing}
            onAnimationStart={handleAnimationStart}
            onAnimationEnd={handleAnimationEnd}
            animationInterpolateFn={animationInterpolateFn}
            animationMatchBy={props.animationMatchBy}
            layout={layout}
          >
            {(stepData, animationElapsedTime, isEntrance) => (
              <Layer>
                <PieSectors
                  sectors={stepData}
                  activeShape={activeShape}
                  inactiveShape={inactiveShape}
                  allOtherPieProps={props}
                  shape={props.shape}
                  id={id}
                  indexedActiveStyles={indexedActiveStyles}
                  animationElapsedTime={animationElapsedTime}
                  isAnimating={isAnimating || animationElapsedTime < 1}
                  isEntrance={isEntrance}
                />
              </Layer>
            )}
          </AnimatedItems>
          <PieLabelList showLabels={!isAnimating} sectors={sectors} props={props} />
          <PolarLabelContextProvider
            cx={firstSector?.cx ?? 0}
            cy={firstSector?.cy ?? 0}
            innerRadius={firstSector?.innerRadius ?? 0}
            outerRadius={firstSector?.outerRadius ?? 0}
            startAngle={props.startAngle}
            endAngle={props.endAngle}
            clockWise={false}
          >
            {props.children}
          </PolarLabelContextProvider>
        </PieLabelListProvider>
      </DataLabelColorsContextProvider>
    </DataLabelThemeContextProvider>
  );
}

export const defaultPieProps = {
  animationBegin: 400,
  animationDuration: 1500,
  animationEasing: 'ease',
  animationInterpolateFn: defaultPieAnimateItems,
  animationMatchBy: matchAppend,
  cx: '50%',
  cy: '50%',
  dataKey: 'value',
  endAngle: 360,
  fill: '#808080',
  hide: false,
  innerRadius: 0,
  isAnimationActive: 'auto',
  label: false,
  labelLine: true,
  legendType: 'rect',
  minAngle: 0,
  nameKey: 'name',
  outerRadius: '80%',
  paddingAngle: 0,
  rootTabIndex: 0,
  shape: defaultPieSectorShape,
  startAngle: 0,
  stroke: '#fff',
  zIndex: DefaultZIndexes.area,
} as const satisfies Partial<Props>;

function PieImpl(props: PieImplProps) {
  const { id, graphicalItems, explicitStyleProps, pieFillObject, ...propsWithoutId } = props;
  const { hide, className, rootTabIndex } = props;
  const themeFillObjects = useThemeFillObjects();

  const cells = useMemo(() => findAllByType(props.children, Cell), [props.children]);
  // The theme active colors go with the theme colors, so a Pie with its own colors drops them in the active state too.
  const hasExplicitColors = hasOwnColors(explicitStyleProps);
  const indexedActiveStyles = useMemo(
    () => graphicalItems.map(style => (hasExplicitColors ? withoutColors(style.active) : style.active)),
    [graphicalItems, hasExplicitColors],
  );

  const sectors = useAppSelector(state => selectPieSectors(state, id, cells));

  const previousSectorsRef = useRef<ReadonlyArray<PieSectorDataItem> | null>(null);

  const layerClass = clsx('recharts-pie', className);

  if (hide || sectors == null) {
    previousSectorsRef.current = null;
    return <Layer tabIndex={rootTabIndex} className={layerClass} />;
  }

  const themedSectors = sectors.map((sector, index) =>
    getThemedPieSector(sector, index, graphicalItems, explicitStyleProps),
  );
  const sectorFillObjects = themedSectors.map((sector, index) =>
    getIndexedEntryFillObject(sector.payload, index, pieFillObject, themeFillObjects, hasExplicitColors),
  );
  const sectorPaintFills = sectorFillObjects.map((fillObject, index) =>
    fillObject == null ? undefined : getFillUrl(getEntryFillId(id, index)),
  );
  // The legacy default fill and stroke never apply together with a theme, and that is true in the Tooltip too.
  const isThemed = graphicalItems.length > 0;

  return (
    <ZIndexLayer zIndex={props.zIndex}>
      <SetPieTooltipEntrySettings
        dataKey={props.dataKey}
        nameKey={props.nameKey}
        sectors={themedSectors}
        stroke={isThemed ? explicitStyleProps.stroke : props.stroke}
        strokeWidth={isThemed ? explicitStyleProps.strokeWidth : props.strokeWidth}
        fill={isThemed ? explicitStyleProps.fill : props.fill}
        name={props.name}
        hide={props.hide}
        tooltipType={props.tooltipType}
        formatter={props.formatter}
        id={id}
        activeShape={props.activeShape}
      />
      <Layer tabIndex={rootTabIndex} className={layerClass}>
        {sectorFillObjects.some(fillObject => fillObject != null) && (
          <defs>
            {sectorFillObjects.map((fillObject, index) =>
              fillObject == null ? null : (
                <FillObjectDefinition
                  // the sector index is the identity of its definition
                  key={index}
                  id={getEntryFillId(id, index)}
                  fillObject={fillObject}
                  color={themedSectors[index]?.fill}
                />
              ),
            )}
          </defs>
        )}
        <SectorsWithAnimation
          props={{ ...propsWithoutId, sectors: themedSectors, sectorPaintFills }}
          previousSectorsRef={previousSectorsRef}
          id={id}
          graphicalItems={graphicalItems}
          indexedActiveStyles={indexedActiveStyles}
        />
      </Layer>
    </ZIndexLayer>
  );
}

type PropsWithResolvedDefaults = RequiresDefaultProps<StringFillProps, typeof defaultPieProps>;

/**
 * @consumes PolarChartContext
 * @provides LabelListContext
 * @provides CellReader
 */
function PieFn(propsWithFillObject: Props) {
  const { color: fillColor, fillObject: pieFillObject } = splitFill(propsWithFillObject.fill);
  // From here on, `fill` is the base color
  const outsideProps: StringFillProps = { ...propsWithFillObject, fill: fillColor };
  const props: PropsWithResolvedDefaults = resolveDefaultProps(outsideProps, defaultPieProps);
  const theme = useBackwardsCompatibleTheme<Partial<Pick<RechartsTheme, 'graphicalItems'>>>(
    (rechartsTheme: RechartsTheme) => ({ graphicalItems: rechartsTheme.graphicalItems }),
    {},
    undefined,
  );
  const explicitStyleProps: PieStyleProps = {
    fill: outsideProps.fill,
    fillOpacity: outsideProps.fillOpacity,
    stroke: outsideProps.stroke,
    strokeOpacity: outsideProps.strokeOpacity,
    strokeWidth: outsideProps.strokeWidth,
    strokeDasharray: outsideProps.strokeDasharray,
  };
  const { id: externalId, ...propsWithoutId } = props;
  const presentationProps: PiePresentationProps | null = svgPropertiesNoEvents(propsWithoutId);

  return (
    <RegisterGraphicalItemId id={externalId} type="pie">
      {id => (
        <>
          <SetPolarGraphicalItem
            type="pie"
            id={id}
            data={propsWithoutId.data}
            dataKey={propsWithoutId.dataKey}
            hide={propsWithoutId.hide}
            angleAxisId={0}
            radiusAxisId={0}
            name={propsWithoutId.name}
            nameKey={propsWithoutId.nameKey}
            tooltipType={propsWithoutId.tooltipType}
            legendType={propsWithoutId.legendType}
            fill={propsWithoutId.fill}
            cx={propsWithoutId.cx}
            cy={propsWithoutId.cy}
            startAngle={propsWithoutId.startAngle}
            endAngle={propsWithoutId.endAngle}
            paddingAngle={propsWithoutId.paddingAngle}
            minAngle={propsWithoutId.minAngle}
            innerRadius={propsWithoutId.innerRadius}
            outerRadius={propsWithoutId.outerRadius}
            cornerRadius={propsWithoutId.cornerRadius}
            presentationProps={presentationProps}
            maxRadius={props.maxRadius}
          />
          <SetPiePayloadLegend
            {...propsWithoutId}
            id={id}
            graphicalItems={getColorGraphicalItems(theme?.graphicalItems) ?? emptyGraphicalItems}
            explicitStyleProps={explicitStyleProps}
            pieFillObject={pieFillObject}
          />
          <PieImpl
            {...propsWithoutId}
            id={id}
            graphicalItems={getColorGraphicalItems(theme?.graphicalItems) ?? emptyGraphicalItems}
            explicitStyleProps={explicitStyleProps}
            pieFillObject={pieFillObject}
          />
        </>
      )}
    </RegisterGraphicalItemId>
  );
}
/**
 * @public
 */
export const Pie = PieFn as {
  <DataPointType = any, DataValueType = any>(outsideProps: Props<DataPointType, DataValueType>): ReactElement;
  (outsideProps: Props<any, any>): ReactElement;
};
// @ts-expect-error we need to set the displayName for debugging purposes
Pie.displayName = 'Pie';
