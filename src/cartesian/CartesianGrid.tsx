import * as React from 'react';
import { ReactElement, SVGProps } from 'react';

import { warn } from '../util/LogUtils';
import { isNumber } from '../util/DataUtils';
import { CartesianTickItem, ChartOffsetInternal } from '../util/types';

import { AxisPropsNeededForTicksGenerator, getCoordinatesOfGrid, getTicksOfAxis } from '../util/ChartUtils';
import { getTicks, GetTicksInput } from './getTicks';
import { defaultCartesianAxisProps } from './CartesianAxis';
import { useChartHeight, useChartWidth, useOffsetInternal } from '../context/chartLayoutContext';
import { AxisId } from '../state/cartesianAxisSlice';
import {
  selectAxisPropsNeededForCartesianGridTicksGenerator,
  selectTicksOfAxis,
} from '../state/selectors/axisSelectors';
import { selectIsZoomed } from '../state/selectors/zoomSelectors';
import { useAppSelector } from '../state/hooks';
import { ChooseTicks, useTickChoosers, useZoomAnimation } from '../animation/zoomAnimationRegistry';
import { RechartsRootState } from '../state/store';
import { usePanoramaId } from '../context/PanoramaContext';
import { useUniqueId } from '../util/useUniqueId';
import { useClipPathId } from '../container/ClipPathProvider';
import { isFullViewport } from '../util/zoom/viewport';
import { RequiresDefaultProps, resolveDefaultProps } from '../util/resolveDefaultProps';
import { svgPropertiesNoEvents } from '../util/svgPropertiesNoEvents';
import { isPositiveNumber } from '../util/isWellBehavedNumber';
import { areScalesApproximatelyEqual, areValueArraysApproximatelyEqual } from '../util/propsAreEqual';
import { ZIndexable, ZIndexLayer } from '../zIndex/ZIndexLayer';
import { DefaultZIndexes } from '../zIndex/DefaultZIndexes';
import { ColorStyles2D, useThemeFillObject, withFillColor } from '../theme/themeFill';
import { useBackwardsCompatibleTheme } from '../theme/useBackwardsCompatibleTheme';
import { RechartsFill } from '../fill/RechartsFill';
import { splitFill, useFillPaint, useFillPaints } from '../fill/fillDefinitions';

/**
 * The <CartesianGrid horizontal
 * @since 3.11
 * @public
 */
export type GridLineTypeFunctionProps = Omit<LineItemProps, 'key'> & {
  // React does not pass the key through when calling cloneElement - so it might be undefined when cloning
  key: LineItemProps['key'] | undefined;
  // offset is not present in LineItemProps, but it is read from context and then passed to the GridLineType function and element
  offset: ChartOffsetInternal;
};

export type AxisPropsForCartesianGridTicksGeneration = AxisPropsNeededForTicksGenerator &
  Omit<GetTicksInput, 'ticks' | 'viewBox'>;

/**
 * @since 3.11
 * @public
 */
export type GridLineType =
  | SVGProps<SVGLineElement>
  | ReactElement<SVGElement>
  | ((props: GridLineTypeFunctionProps) => ReactElement<SVGElement>)
  | boolean;

export type HorizontalCoordinatesGenerator = (
  props: {
    yAxis: AxisPropsForCartesianGridTicksGeneration | undefined;
    width: number;
    height: number;
    offset: ChartOffsetInternal;
  },
  syncWithTicks: boolean,
) => number[];

export type VerticalCoordinatesGenerator = (
  props: {
    xAxis: AxisPropsForCartesianGridTicksGeneration | undefined;
    width: number;
    height: number;
    offset: ChartOffsetInternal;
  },
  syncWithTicks: boolean,
) => number[];

interface CartesianGridProps extends ZIndexable {
  /**
   * The width of grid. If undefined, covers the full width of the chart plot area.
   */
  width?: number;
  /**
   * The height of grid. If undefined, covers the full height of the chart plot area.
   */
  height?: number;
  /**
   * A function that generates the y-coordinates of all horizontal lines.
   *
   * @see {@link https://codesandbox.io/p/sandbox/cartesian-grid-with-coordinate-generators-my38cg?file=%2Fsrc%2FApp.tsx Cartesian grid with coordinate generators}
   */
  horizontalCoordinatesGenerator?: HorizontalCoordinatesGenerator;
  /**
   * A function that generates the x-coordinates of all vertical lines.
   *
   * @see {@link https://codesandbox.io/p/sandbox/cartesian-grid-with-coordinate-generators-my38cg?file=%2Fsrc%2FApp.tsx Cartesian grid with coordinate generators}
   */
  verticalCoordinatesGenerator?: VerticalCoordinatesGenerator;
  /**
   * The x-coordinate of grid.
   * If left undefined, it will be computed from the chart's offset and margins.
   */
  x?: number;
  /**
   * The y-coordinate of grid.
   * If left undefined, it will be computed from the chart's offset and margins.
   */
  y?: number;
  /**
   * If set false, no horizontal grid lines will be drawn.
   *
   * @defaultValue true
   */
  horizontal?: GridLineType;
  /**
   * If set false, no vertical grid lines will be drawn.
   *
   * @defaultValue true
   */
  vertical?: GridLineType;
  /**
   * Array of coordinates in pixels where to draw horizontal grid lines.
   * Has priority over syncWithTicks and horizontalValues.
   *
   * @defaultValue []
   */
  horizontalPoints?: number[];
  /**
   * Array of coordinates in pixels where to draw vertical grid lines.
   * Has priority over syncWithTicks and verticalValues.
   *
   * @defaultValue []
   */
  verticalPoints?: number[];
  /**
   * The background used to fill the space between grid lines: a color, or a {@link RechartsFill} object
   * with an SVG definition, such as a pattern or a gradient.
   *
   * @example <CartesianGrid fill="red" />
   * @example <CartesianGrid fill="#ccc" />
   * @example <CartesianGrid fill={{ color: '#eee', definition: pattern(patterns.dots) }} />
   */
  fill?: string | RechartsFill;
  /**
   * The opacity of the background used to fill the space between grid lines
   *
   * @example <CartesianGrid fill="red" fillOpacity={0.6} />
   */
  fillOpacity?: number | string;
  /**
   * Defines background color of stripes.
   *
   * The values from this array will be passed in as the `fill` property in a `rect` SVG element.
   * For possible values see: https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/fill#rect
   * A value can also be a {@link RechartsFill} object, such as a pattern.
   *
   * In case there are more stripes than colors, the colors will start from beginning.
   * So for example: verticalFill['yellow', 'black'] produces a pattern of yellow|black|yellow|black
   *
   * If this is undefined, or an empty array, then there is no background fill.
   * Note: Grid lines will be rendered above these background stripes.
   *
   * @defaultValue []
   */
  verticalFill?: Array<string | RechartsFill>;
  /**
   * Defines background color of stripes.
   *
   * The values from this array will be passed in as the `fill` property in a `rect` SVG element.
   * For possible values see: https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/fill#rect
   * A value can also be a {@link RechartsFill} object, such as a pattern.
   *
   * In case there are more stripes than colors, the colors will start from beginning.
   * So for example: horizontalFill['yellow', 'black'] produces a pattern of yellow|black|yellow|black
   *
   * If this is undefined, or an empty array, then there is no background fill.
   * Note: Grid lines will be rendered above these background stripes.
   *
   * @defaultValue []
   */
  horizontalFill?: Array<string | RechartsFill>;
  /**
   * If true, only the lines that correspond to the axes ticks values will be drawn.
   * If false, extra lines could be added for each axis (at min and max coordinates), if there will not such ticks.
   * horizontalPoints, verticalPoints, horizontalValues, verticalValues have priority over syncWithTicks.
   *
   * @defaultValue false
   */
  syncWithTicks?: boolean;
  /**
   * Array of values, where horizontal lines will be drawn. Numbers or strings, in dependence on axis type.
   * Has priority over syncWithTicks but not over horizontalPoints.
   */
  horizontalValues?: number[] | string[];
  /**
   * Array of values, where vertical lines will be drawn. Numbers or strings, in dependence on axis type.
   * Has priority over syncWithTicks but not over verticalPoints.
   */
  verticalValues?: number[] | string[];
  /**
   * The pattern of dashes and gaps used to paint the lines of the grid
   *
   * @example <CartesianGrid strokeDasharray="3 3" />
   * @example <CartesianGrid strokeDasharray={[5, 5, 1, 5]} />
   * @example <CartesianGrid strokeDasharray="5 5 1 5" />
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/stroke-dasharray stroke-dasharray on MDN}
   */
  strokeDasharray?: string | number | ReadonlyArray<number>;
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
   * @defaultValue -100
   */
  zIndex?: number;
}

// We exclude strokeDasharray here because Recharts allows array of numbers while DOM does not
type AcceptedSvgProps = Omit<SVGProps<SVGLineElement>, 'offset' | 'strokeDasharray' | 'fill'>;

/**
 * @public
 */
export type Props = AcceptedSvgProps & CartesianGridProps;

/**
 * Grid props after the fills are resolved: `fill` is the base color, and the stripes are colors or `url(#…)`.
 */
type StringFillGridProps = Omit<CartesianGridProps, 'fill' | 'horizontalFill' | 'verticalFill'> & {
  fill?: string;
  horizontalFill?: string[];
  verticalFill?: string[];
};

type CartesianGridInternalProps = AcceptedSvgProps &
  RequiresDefaultProps<StringFillGridProps, typeof defaultCartesianGridProps> & {
    // x,y,width,height are not declared directly in default props but are resolved using offset, if undefined
    x: number;
    y: number;
    width: number;
    height: number;
  };

const Background = (
  props: Pick<AcceptedSvgProps, 'fillOpacity' | 'x' | 'y' | 'width' | 'height' | 'ry'> & { fill: string | undefined },
) => {
  const { fill } = props;

  if (!fill || fill === 'none') {
    return null;
  }

  const { fillOpacity, x, y, width, height, ry } = props;

  return (
    <rect
      x={x}
      y={y}
      ry={ry}
      width={width}
      height={height}
      stroke="none"
      fill={fill}
      fillOpacity={fillOpacity}
      className="recharts-cartesian-grid-bg"
    />
  );
};

type LineItemProps = Props & {
  offset: ChartOffsetInternal;
  xAxis: undefined | AxisPropsForCartesianGridTicksGeneration;
  yAxis: undefined | AxisPropsForCartesianGridTicksGeneration;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  key: string;
  index: number;
};

function LineItem({ option, lineItemProps }: { option: GridLineType; lineItemProps: LineItemProps }) {
  let lineItem;

  if (React.isValidElement(option)) {
    // @ts-expect-error TypeScript does not see the props type when cloning an element
    lineItem = React.cloneElement(option, lineItemProps);
  } else if (typeof option === 'function') {
    lineItem = option(lineItemProps);
  } else {
    const { x1, y1, x2, y2, key, ...others } = lineItemProps;
    const { offset: __, ...restOfFilteredProps } = svgPropertiesNoEvents(others) ?? {};
    const strokeDasharray: string | number | undefined = Array.isArray(restOfFilteredProps.strokeDasharray)
      ? restOfFilteredProps.strokeDasharray.join(',')
      : restOfFilteredProps.strokeDasharray;
    lineItem = (
      <line
        {...restOfFilteredProps}
        strokeDasharray={strokeDasharray}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        fill="none"
        key={key}
      />
    );
  }

  return lineItem;
}

type GridLinesProps = CartesianGridInternalProps & {
  offset: GridLineTypeFunctionProps['offset'];
  xAxis: GridLineTypeFunctionProps['xAxis'];
  yAxis: GridLineTypeFunctionProps['yAxis'];
};

function HorizontalGridLines(props: GridLinesProps) {
  const { x, width, horizontal = true, horizontalPoints } = props;

  if (!horizontal || !horizontalPoints || !horizontalPoints.length) {
    return null;
  }

  const { xAxisId, yAxisId, ...otherLineItemProps } = props;

  const items = horizontalPoints.map((entry, i) => {
    const lineItemProps: LineItemProps = {
      ...otherLineItemProps,
      x1: x,
      y1: entry,
      x2: x + width,
      y2: entry,
      key: `line-${i}`,
      index: i,
    };

    return <LineItem key={`line-${i}`} option={horizontal} lineItemProps={lineItemProps} />;
  });

  return <g className="recharts-cartesian-grid-horizontal">{items}</g>;
}

function VerticalGridLines(props: GridLinesProps) {
  const { y, height, vertical = true, verticalPoints } = props;

  if (!vertical || !verticalPoints || !verticalPoints.length) {
    return null;
  }

  const { xAxisId, yAxisId, ...otherLineItemProps } = props;

  const items = verticalPoints.map((entry, i) => {
    const lineItemProps: LineItemProps = {
      ...otherLineItemProps,
      x1: entry,
      y1: y,
      x2: entry,
      y2: y + height,
      key: `line-${i}`,
      index: i,
    };

    return <LineItem option={vertical} lineItemProps={lineItemProps} key={`line-${i}`} />;
  });

  return <g className="recharts-cartesian-grid-vertical">{items}</g>;
}

function HorizontalStripes(props: CartesianGridInternalProps) {
  const { horizontalFill, fillOpacity, x, y, width, height, horizontalPoints, horizontal = true } = props;
  if (!horizontal || !horizontalFill || !horizontalFill.length || horizontalPoints == null) {
    return null;
  }

  const roundedSortedHorizontalPoints = horizontalPoints.map(e => Math.round(e + y - y)).sort((a, b) => a - b);
  // Why is this condition `!==` instead of `<=` ?
  if (y !== roundedSortedHorizontalPoints[0]) {
    roundedSortedHorizontalPoints.unshift(0);
  }

  const items = roundedSortedHorizontalPoints.map((entry, i) => {
    // Why do we strip only the last stripe if it is invisible, and not all invisible stripes?
    const nextPoint = roundedSortedHorizontalPoints[i + 1];
    const lastStripe = nextPoint == null;
    const lineHeight = lastStripe ? y + height - entry : nextPoint - entry;
    if (lineHeight <= 0) {
      return null;
    }
    const colorIndex = i % horizontalFill.length;
    return (
      <rect
        key={`react-${i}`}
        y={entry}
        x={x}
        height={lineHeight}
        width={width}
        stroke="none"
        fill={horizontalFill[colorIndex]}
        fillOpacity={fillOpacity}
        className="recharts-cartesian-grid-bg"
      />
    );
  });

  return <g className="recharts-cartesian-gridstripes-horizontal">{items}</g>;
}

function VerticalStripes(props: CartesianGridInternalProps) {
  const { vertical = true, verticalFill, fillOpacity, x, y, width, height, verticalPoints } = props;
  if (!vertical || !verticalFill || !verticalFill.length) {
    return null;
  }

  const roundedSortedVerticalPoints = verticalPoints.map(e => Math.round(e + x - x)).sort((a, b) => a - b);

  if (x !== roundedSortedVerticalPoints[0]) {
    roundedSortedVerticalPoints.unshift(0);
  }

  const items = roundedSortedVerticalPoints.map((entry, i) => {
    const nextPoint = roundedSortedVerticalPoints[i + 1];
    const lastStripe = nextPoint == null;
    const lineWidth = lastStripe ? x + width - entry : nextPoint - entry;

    if (lineWidth <= 0) {
      return null;
    }
    const colorIndex = i % verticalFill.length;
    return (
      <rect
        key={`react-${i}`}
        x={entry}
        y={y}
        width={lineWidth}
        height={height}
        stroke="none"
        fill={verticalFill[colorIndex]}
        fillOpacity={fillOpacity}
        className="recharts-cartesian-grid-bg"
      />
    );
  });

  return <g className="recharts-cartesian-gridstripes-vertical">{items}</g>;
}

type TickFontStyle = { fontSize?: string; letterSpacing?: string };

/**
 * Reads fontSize/letterSpacing from an axis's `tick` prop when it is a plain
 * style object (e.g. `tick={{ fontSize: 30 }}`). Unlike CartesianAxis, the grid
 * has no DOM to measure, so function/element ticks are not covered.
 */
function getTickFontStyle(tick: unknown): TickFontStyle {
  if (tick == null || typeof tick !== 'object' || React.isValidElement(tick)) {
    return {};
  }
  const fontSize =
    'fontSize' in tick && tick.fontSize != null ? `${tick.fontSize}`.replace(/^(\d+(\.\d+)?)$/, '$1px') : undefined;
  const letterSpacing = 'letterSpacing' in tick && tick.letterSpacing != null ? String(tick.letterSpacing) : undefined;
  return { fontSize, letterSpacing };
}

/**
 * `horizontalValues` and `verticalValues` say where to draw the lines, so none of them is left out because of the labels
 * of the axis: the lines do not depend on whether the axis shows ticks, or whether their labels would overlap.
 * Only the lines outside of the chart are left out, same as the ticks.
 */
const chooseAllTicksInChart: ChooseTicks = ({ ticks, viewBox, orientation }) => {
  const size = orientation === 'top' || orientation === 'bottom' ? viewBox.width : viewBox.height;
  return ticks?.filter(({ coordinate }) => coordinate >= 0 && coordinate <= size) ?? [];
};

const createDefaultVerticalCoordinatesGenerator =
  (chooseTicks: ChooseTicks, axisTicks: ReadonlyArray<CartesianTickItem> | undefined): VerticalCoordinatesGenerator =>
  ({ xAxis, width, height, offset }, syncWithTicks) => {
    const { fontSize, letterSpacing } = getTickFontStyle(xAxis?.tick);
    return getCoordinatesOfGrid(
      chooseTicks(
        {
          ...defaultCartesianAxisProps,
          ...xAxis,
          ticks: axisTicks ?? getTicksOfAxis(xAxis, true),
          viewBox: { x: 0, y: 0, width, height },
        },
        fontSize,
        letterSpacing,
      ),
      offset.left,
      offset.left + offset.width,
      syncWithTicks,
    );
  };
const createDefaultHorizontalCoordinatesGenerator =
  (chooseTicks: ChooseTicks, axisTicks: ReadonlyArray<CartesianTickItem> | undefined): HorizontalCoordinatesGenerator =>
  ({ yAxis, width, height, offset }, syncWithTicks) => {
    const { fontSize, letterSpacing } = getTickFontStyle(yAxis?.tick);
    return getCoordinatesOfGrid(
      chooseTicks(
        {
          ...defaultCartesianAxisProps,
          ...yAxis,
          ticks: axisTicks ?? getTicksOfAxis(yAxis, true),
          viewBox: { x: 0, y: 0, width, height },
        },
        fontSize,
        letterSpacing,
      ),
      offset.top,
      offset.top + offset.height,
      syncWithTicks,
    );
  };

/**
 * A zoomed axis has different ticks than its domain alone would give: a number axis makes them for the part of
 * the domain that is visible. So the grid of a zoomed axis takes the very same ticks as the axis.
 *
 * @returns `undefined` when the axis is not zoomed: then its ticks follow from its settings
 */
function useTicksOfZoomedAxis(
  axisType: 'xAxis' | 'yAxis',
  axisId: AxisId,
  zoomed: boolean,
): ReadonlyArray<CartesianTickItem> | undefined {
  const { selectTicks = selectTicksOfAxis } = useZoomAnimation();
  const isPanorama = usePanoramaId();
  // The panorama of a Brush shows the whole domain, however far the chart is zoomed.
  return useAppSelector(state =>
    zoomed && !isPanorama ? selectTicks(state, axisType, axisId, isPanorama) : undefined,
  );
}

function areGridAxisScalesEqual(
  a: AxisPropsForCartesianGridTicksGeneration['scale'],
  b: AxisPropsForCartesianGridTicksGeneration['scale'],
  realScaleType: AxisPropsForCartesianGridTicksGeneration['realScaleType'],
): boolean {
  if (a === b) {
    return true;
  }
  if (realScaleType == null) {
    return false;
  }
  return areScalesApproximatelyEqual(a, b);
}

function areGridAxisPropsEqual(
  a: AxisPropsForCartesianGridTicksGeneration | undefined,
  b: AxisPropsForCartesianGridTicksGeneration | undefined,
): boolean {
  if (a === b) {
    return true;
  }
  if (a == null || b == null) {
    return false;
  }
  return (
    a.angle === b.angle &&
    a.axisType === b.axisType &&
    a.interval === b.interval &&
    a.isCategorical === b.isCategorical &&
    a.minTickGap === b.minTickGap &&
    a.orientation === b.orientation &&
    a.realScaleType === b.realScaleType &&
    a.tick === b.tick &&
    a.tickCount === b.tickCount &&
    a.tickFormatter === b.tickFormatter &&
    a.type === b.type &&
    a.unit === b.unit &&
    areValueArraysApproximatelyEqual(a.categoricalDomain, b.categoricalDomain) &&
    areValueArraysApproximatelyEqual(a.duplicateDomain, b.duplicateDomain) &&
    areValueArraysApproximatelyEqual(a.niceTicks, b.niceTicks) &&
    areValueArraysApproximatelyEqual(a.range, b.range) &&
    areValueArraysApproximatelyEqual(a.ticks, b.ticks) &&
    areGridAxisScalesEqual(a.scale, b.scale, a.realScaleType)
  );
}

export const defaultCartesianGridProps = {
  horizontal: true,
  vertical: true,
  // The ordinates of horizontal grid lines
  horizontalPoints: [],
  // The abscissas of vertical grid lines
  verticalPoints: [],

  // The fill of colors of grid lines
  verticalFill: [],
  horizontalFill: [],
  xAxisId: 0,
  yAxisId: 0,
  syncWithTicks: false,
  zIndex: DefaultZIndexes.grid,
} as const satisfies Partial<Props>;

const defaultLegacyGridThemeProps: ColorStyles2D = {
  fill: 'none',
  stroke: '#ccc',
};

/**
 * One dimension of the clip area of the grid lines: the plot area when the dimension is zoomed, otherwise
 * the plot area and the grid together, padded by half their size on both sides.
 */
function linesClipSpan(
  zoomed: boolean,
  plotStart: number,
  plotSize: number,
  gridStart: number,
  gridSize: number,
): [start: number, size: number] {
  if (zoomed) {
    return [plotStart, plotSize];
  }
  const start = Math.min(plotStart, gridStart);
  const size = Math.max(plotStart + plotSize, gridStart + gridSize) - start;
  return [start - size / 2, size * 2];
}

/**
 * Renders background grid with lines and fill colors in a Cartesian chart.
 *
 * @consumes CartesianChartContext
 * @public
 */
export function CartesianGrid(propsWithFillObjects: Props) {
  const chartWidth = useChartWidth();
  const chartHeight = useChartHeight();
  const offset = useOffsetInternal();
  const horizontalStripes = useFillPaints(
    propsWithFillObjects.horizontalFill,
    'recharts-cartesian-grid-horizontal-fill',
  );
  const verticalStripes = useFillPaints(propsWithFillObjects.verticalFill, 'recharts-cartesian-grid-vertical-fill');
  // From here on, `fill` is the base color, and the stripes are colors or `url(#…)`
  const props: Omit<Props, 'fill' | 'horizontalFill' | 'verticalFill'> & StringFillGridProps = {
    ...propsWithFillObjects,
    fill: splitFill(propsWithFillObjects.fill).color,
    horizontalFill: propsWithFillObjects.horizontalFill == null ? undefined : horizontalStripes.paints,
    verticalFill: propsWithFillObjects.verticalFill == null ? undefined : verticalStripes.paints,
  };
  const propsIncludingDefaults: CartesianGridInternalProps = {
    ...resolveDefaultProps(props, defaultCartesianGridProps),
    x: isNumber(props.x) ? props.x : offset.left,
    y: isNumber(props.y) ? props.y : offset.top,
    width: isNumber(props.width) ? props.width : offset.width,
    height: isNumber(props.height) ? props.height : offset.height,
  };

  const { xAxisId, yAxisId, x, y, width, height, syncWithTicks, horizontalValues, verticalValues } =
    propsIncludingDefaults;

  const isPanorama = usePanoramaId();
  const isZoomed = useAppSelector(selectIsZoomed);
  const zoomedX = useAppSelector(state => !isFullViewport(state.zoom.viewport.x)) ?? false;
  const zoomedY = useAppSelector(state => !isFullViewport(state.zoom.viewport.y)) ?? false;
  const xTickChoosers = useTickChoosers('xAxis', xAxisId);
  const yTickChoosers = useTickChoosers('yAxis', yAxisId);
  const zoomedXAxisTicks = useTicksOfZoomedAxis('xAxis', xAxisId, zoomedX);
  const zoomedYAxisTicks = useTicksOfZoomedAxis('yAxis', yAxisId, zoomedY);
  const plotClipPathId = useClipPathId();
  const gridLinesClipPathId = useUniqueId('recharts-grid-lines-clip');
  const selectXAxis = React.useCallback(
    (state: RechartsRootState) =>
      selectAxisPropsNeededForCartesianGridTicksGenerator(state, 'xAxis', xAxisId, isPanorama),
    [isPanorama, xAxisId],
  );
  const selectYAxis = React.useCallback(
    (state: RechartsRootState) =>
      selectAxisPropsNeededForCartesianGridTicksGenerator(state, 'yAxis', yAxisId, isPanorama),
    [isPanorama, yAxisId],
  );
  const xAxis = useAppSelector<AxisPropsForCartesianGridTicksGeneration | undefined>(
    selectXAxis,
    areGridAxisPropsEqual,
  );
  const yAxis = useAppSelector<AxisPropsForCartesianGridTicksGeneration | undefined>(
    selectYAxis,
    areGridAxisPropsEqual,
  );

  const themeProps = useBackwardsCompatibleTheme(
    theme => withFillColor(theme.grid),
    propsIncludingDefaults,
    defaultLegacyGridThemeProps,
  );
  // Without a fill of its own, the grid paints with the fill object of the theme, if there is one
  const themeFillObject = useThemeFillObject(theme => theme.grid);
  const background = useFillPaint(
    propsWithFillObjects.fill ?? themeFillObject,
    themeProps.fill,
    'recharts-cartesian-grid-fill',
  );

  if (!isPositiveNumber(width) || !isPositiveNumber(height) || !isNumber(x) || !isNumber(y)) {
    return null;
  }

  /*
   * verticalCoordinatesGenerator and horizontalCoordinatesGenerator are defined
   * outside the propsIncludingDefaults because they were never part of the original props
   * and they were never passed as a prop down to horizontal/vertical custom elements.
   * If we add these two to propsIncludingDefaults then we are changing public API.
   * Not a bad thing per se but also not necessary.
   */
  const verticalCoordinatesGenerator =
    propsIncludingDefaults.verticalCoordinatesGenerator ||
    createDefaultVerticalCoordinatesGenerator(
      verticalValues?.length ? chooseAllTicksInChart : (xTickChoosers?.chooseGridTicks ?? getTicks),
      verticalValues?.length ? undefined : zoomedXAxisTicks,
    );

  const horizontalCoordinatesGenerator =
    propsIncludingDefaults.horizontalCoordinatesGenerator ||
    createDefaultHorizontalCoordinatesGenerator(
      horizontalValues?.length ? chooseAllTicksInChart : (yTickChoosers?.chooseGridTicks ?? getTicks),
      horizontalValues?.length ? undefined : zoomedYAxisTicks,
    );

  let { horizontalPoints, verticalPoints } = propsIncludingDefaults;

  // No horizontal points are specified
  if ((!horizontalPoints || !horizontalPoints.length) && typeof horizontalCoordinatesGenerator === 'function') {
    const isHorizontalValues = horizontalValues && horizontalValues.length;

    const generatorResult = horizontalCoordinatesGenerator(
      {
        yAxis: yAxis
          ? {
              ...yAxis,
              ticks: isHorizontalValues ? horizontalValues : yAxis.ticks,
            }
          : undefined,
        width: chartWidth ?? width,
        height: chartHeight ?? height,
        offset,
      },
      isHorizontalValues ? true : syncWithTicks,
    );

    warn(
      Array.isArray(generatorResult),
      `horizontalCoordinatesGenerator should return Array but instead it returned [${typeof generatorResult}]`,
    );
    if (Array.isArray(generatorResult)) {
      horizontalPoints = generatorResult;
    }
  }

  // No vertical points are specified
  if ((!verticalPoints || !verticalPoints.length) && typeof verticalCoordinatesGenerator === 'function') {
    const isVerticalValues = verticalValues && verticalValues.length;
    const generatorResult = verticalCoordinatesGenerator(
      {
        xAxis: xAxis
          ? {
              ...xAxis,
              ticks: isVerticalValues ? verticalValues : xAxis.ticks,
            }
          : undefined,
        width: chartWidth ?? width,
        height: chartHeight ?? height,
        offset,
      },
      isVerticalValues ? true : syncWithTicks,
    );
    warn(
      Array.isArray(generatorResult),
      `verticalCoordinatesGenerator should return Array but instead it returned [${typeof generatorResult}]`,
    );
    if (Array.isArray(generatorResult)) {
      verticalPoints = generatorResult;
    }
  }

  /*
   * When zoomed, the generators place grid lines across the stretched range, so most land outside
   * the plotting area. The filter is a coarse cull so a deep zoom doesn't render hundreds of
   * invisible lines; the clip path below cuts the survivors exactly at the plot edge, whatever
   * their stroke width.
   */
  if (isZoomed) {
    horizontalPoints = horizontalPoints?.filter(p => p >= y - 0.5 && p <= y + height + 0.5);
    verticalPoints = verticalPoints?.filter(p => p >= x - 0.5 && p <= x + width + 0.5);
  }

  /*
   * The background and the stripes are clipped to the plot area, as everything else in a zoomed chart.
   * The grid lines are clipped to the plot area only along the zoomed dimensions: the lines along the
   * plot edges of a dimension that is not zoomed keep their whole stroke, as they do without zoom.
   * Both groups render with or without zoom, so zooming changes only their clip path and does not
   * remount the lines or stripes, including any custom elements that render them.
   */
  const linesClipX = linesClipSpan(zoomedX, offset.left, offset.width, x, width);
  const linesClipY = linesClipSpan(zoomedY, offset.top, offset.height, y, height);

  return (
    <ZIndexLayer zIndex={propsIncludingDefaults.zIndex}>
      <g className="recharts-cartesian-grid">
        {isZoomed && (
          <defs>
            <clipPath id={gridLinesClipPathId}>
              <rect x={linesClipX[0]} y={linesClipY[0]} width={linesClipX[1]} height={linesClipY[1]} />
            </clipPath>
          </defs>
        )}
        {(background.definition != null ||
          horizontalStripes.definitions != null ||
          verticalStripes.definitions != null) && (
          <defs>
            {background.definition}
            {horizontalStripes.definitions}
            {verticalStripes.definitions}
          </defs>
        )}
        <g clipPath={isZoomed && plotClipPathId != null ? `url(#${plotClipPathId})` : undefined}>
          <Background
            fill={background.paint}
            fillOpacity={themeProps.fillOpacity}
            x={propsIncludingDefaults.x}
            y={propsIncludingDefaults.y}
            width={propsIncludingDefaults.width}
            height={propsIncludingDefaults.height}
            ry={propsIncludingDefaults.ry}
          />

          <HorizontalStripes {...propsIncludingDefaults} horizontalPoints={horizontalPoints} />
          <VerticalStripes {...propsIncludingDefaults} verticalPoints={verticalPoints} />
        </g>

        <g clipPath={isZoomed ? `url(#${gridLinesClipPathId})` : undefined}>
          <HorizontalGridLines
            {...propsIncludingDefaults}
            {...themeProps}
            offset={offset}
            horizontalPoints={horizontalPoints}
            xAxis={xAxis}
            yAxis={yAxis}
          />

          <VerticalGridLines
            {...propsIncludingDefaults}
            {...themeProps}
            offset={offset}
            verticalPoints={verticalPoints}
            xAxis={xAxis}
            yAxis={yAxis}
          />
        </g>
      </g>
    </ZIndexLayer>
  );
}

CartesianGrid.displayName = 'CartesianGrid';
