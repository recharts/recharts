import * as React from 'react';
import {
  KeyboardEvent,
  ReactElement,
  ReactNode,
  SVGAttributes,
  SVGProps,
  TouchEvent,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { scalePoint, ScalePoint } from 'victory-vendor/d3-scale';
import { range } from 'es-toolkit';
import { Layer } from '../container/Layer';
import { Text } from '../component/Text';
import { getValueByDataKey } from '../util/ChartUtils';
import { isNumber, isNotNil } from '../util/DataUtils';
import { clsx } from '../util/clsx';
import { generatePrefixStyle } from '../util/CssPrefixUtils';
import { DataConsumer, Padding } from '../util/types';
import { useChartData } from '../context/chartDataContext';
import { BrushStartEndIndex, BrushUpdateDispatchContext, OnBrushUpdate } from '../context/brushUpdateContext';
import { useAppDispatch, useAppSelector, useAppStateReader } from '../state/hooks';
import { ChartData } from '../state/chartDataSlice';
import { setAxisViewport, setValueAxisFit } from '../state/zoomSlice';
import { selectCategoricalDimension } from '../state/selectors/axisSelectors';
import { selectIsOffScreen } from '../state/selectors/zoomOffScreenSelectors';
import { noZoomAnimation, ZoomAnimationRegistryContext } from '../animation/zoomAnimationRegistry';
import type { ZoomAnimation } from '../animation/zoomAnimationRegistry';
import { selectIsZoomSupported } from '../state/selectors/zoomSelectors';
import { selectDataPlacement, selectVisibleDataIndexes, valueAxisFit } from '../state/selectors/visibleDataSelectors';
import { DataPlacement, endIndexAfterDataChange, viewportOfDataIndexes } from '../util/zoom/dataIndexViewport';
import { viewportsEqual } from '../util/zoom/viewport';
import { BrushSettings, setBrushSettings } from '../state/brushSlice';
import { useUniqueId } from '../util/useUniqueId';
import { useBrushSelectionSynchronisation } from '../synchronisation/useChartSynchronisation';
import { PanoramaContextProvider } from '../context/PanoramaContext';
import { useGetChartScaleX } from '../context/chartElementContext';
import { BrushPanoramaSurface } from '../container/RootSurface';
import { selectBrushDimensions } from '../state/selectors/brushSelectors';
import { ColorStyles2D, useThemeFillObject, withFillColor } from '../theme/themeFill';
import { useBackwardsCompatibleTheme } from '../theme/useBackwardsCompatibleTheme';
import { useRechartsTheme } from '../theme/RechartsThemeContext';
import { RequiresDefaultProps, resolveDefaultProps } from '../util/resolveDefaultProps';
import { svgPropertiesNoEvents } from '../util/svgPropertiesNoEvents';
import { RechartsFill } from '../fill/RechartsFill';
import { splitFill, useFillPaint } from '../fill/fillDefinitions';
import {
  BrushPointerEvent,
  BrushTravellerId,
  BrushZoomRegistration,
  useBrushZoomRegistration,
  useBrushZoomRegistry,
} from './brushZoomRegistry';

/**
 * @since 3.11
 * @public
 */
export type BrushTravellerType = ReactElement<SVGElement> | ((props: TravellerProps) => ReactElement<SVGElement>);

// Why is this tickFormatter different from the other TickFormatters? This one allows to return numbers too for some reason.
type BrushTickFormatter = (value: any, index: number) => number | string;

type BrushStyleProps = Pick<ColorStyles2D, 'fill' | 'stroke'>;

/**
 * The type is exported only so that TypeScript can name it in the declaration files of projects
 * that wrap Recharts components. It is not part of the public API and may change in any release.
 *
 * @internal
 */
export interface BrushProps<DataPointType, DataValueType> extends DataConsumer<DataPointType, DataValueType> {
  /**
   * The fill of the brush background: a color, or a {@link RechartsFill} object with an SVG definition,
   * such as a pattern or a gradient. The travellers use the plain color.
   *
   * @example <Brush fill={{ color: '#fff', definition: pattern(patterns.diagonal) }} />
   */
  fill?: string | RechartsFill;
  /**
   * The x-coordinate of brush.
   * If left undefined, it will be computed from the chart's offset and margins.
   */
  x?: number;
  /**
   * The y-coordinate of brush.
   * If left undefined, it will be computed from the chart's offset and margins.
   */
  y?: number;
  /**
   * Vertical offset added to the brush's computed y-coordinate.
   */
  dy?: number;
  /**
   * Width of the brush in pixels.
   * If undefined, defaults to the chart width.
   */
  width?: number;
  /**
   * The SVG element's class name.
   */
  className?: string;
  /**
   * Custom accessible label applied to the brush's traveller handles. If
   * not provided, one is generated automatically from the data at the
   * current start and end index.
   */
  ariaLabel?: string;

  /**
   * Height of the brush in pixels.
   *
   * @defaultValue 40
   */
  height?: number;
  /**
   * The width of each traveller.
   *
   * @defaultValue 5
   */
  travellerWidth?: number;
  /**
   * Custom element or render function used to render each draggable handle
   * (the "traveller") at the start and end of the selection. Defaults to a
   * small rectangle with two vertical lines.
   */
  traveller?: BrushTravellerType;
  /**
   * Number of data points to skip between chart refreshes.
   *
   * In a chart with `ZoomAndPan`, dragging moves smoothly, and an arrow key moves a traveller to the
   * next data index that is a multiple of `gap`, or to the last one.
   *
   * @defaultValue 1
   */
  gap?: number;
  /**
   * Padding applied only to the small overview chart rendered inside the
   * brush (via `children`) has no effect on the brush's own position or
   * size.
   *
   * @defaultValue {"top":1,"right":1,"bottom":1,"left":1}
   */
  padding?: Padding;
  /**
   * The default start index of brush.
   * If the option is not set, the start index will be 0.
   *
   * In a chart with `ZoomAndPan`, the zoom viewport starts from this data point, and moves to it
   * when the prop changes to an index the Brush does not already show. If the option is not set, the
   * Brush keeps its first index when data is added or removed.
   */
  startIndex?: number;
  /**
   * The default end index of brush.
   * If the option is not set, the end index will be calculated by the length of data.
   * When data is added or removed, an end on the last data point stays on the last data point,
   * and any other end keeps its index.
   *
   * In a chart with `ZoomAndPan`, the zoom viewport ends at this data point, and moves to it
   * when the prop changes to an index the Brush does not already show.
   */
  endIndex?: number;
  /**
   * The formatter function of ticks.
   */
  tickFormatter?: BrushTickFormatter;
  /**
   * A small preview rendered inside the brush, showing an overview of the full dataset.
   * Add the graphical items to draw, for example a `Line` or an `Area`.
   * They may be wrapped in a custom component or a fragment, and conditional children
   * such as `{showPreview && <Area dataKey="value" />}` or `{null}` are allowed.
   *
   * The preview uses the main chart's data and layout,
   * and its size comes from the Brush `height` and `padding`.
   * A graphical item inside the preview can still have its own `data` prop, like it can in the main chart.
   * Nothing inside the preview changes the main chart: the preview items only affect the preview's own axes.
   * Axes inside the preview are ignored: they are not drawn and their props have no effect.
   * The preview uses the settings of the main chart's axis with the same ID, or the default settings if there is none.
   *
   * You can also wrap the items in a chart element such as `<AreaChart>`.
   * It makes no difference: the wrapping chart's own `data`, `width`, `height`, `margin` and `layout` props are ignored.
   *
   * @example <Brush><Area dataKey="value" /></Brush>
   */
  children?: ReactNode;
  /**
   * The handler of changing the active scope of brush. It receives the first and the last selected
   * data index whenever they change, whatever changed them: the Brush itself, `useZoom`, a chart with
   * the same `syncId`, or new data. It is not called for the initial indexes, nor for indexes that
   * `startIndex` and `endIndex` ask for.
   *
   * In a chart with `ZoomAndPan`, these are the first and the last data index visible in the zoom
   * viewport, and gestures change them too. A viewport between two data points reports the one nearest
   * to its middle.
   */
  onChange?: OnBrushUpdate;
  /**
   * The handler called when the user finishes dragging a traveller or the
   * brush slide, receiving the final startIndex and endIndex.
   *
   * In a chart with `ZoomAndPan`, these are the first and the last data index visible in the zoom viewport.
   */
  onDragEnd?: OnBrushUpdate;
  /**
   * Delay, in milliseconds, after the mouse leaves the brush, before an
   * in-progress drag interaction is ended.
   *
   * @defaultValue 1000
   */
  leaveTimeOut?: number;
  /**
   * When true, the start and end index labels are always visible. By
   * default, they only appear while the user is interacting with the brush
   * (dragging, hovering, or focused via keyboard).
   *
   * @defaultValue false
   */
  alwaysShowText?: boolean;
}

/**
 * @public
 */
export type Props<DataPointType = any, DataValueType = any> = Omit<
  SVGProps<SVGElement>,
  'onChange' | 'onDragEnd' | 'ref' | 'fill'
> &
  BrushProps<DataPointType, DataValueType>;

/**
 * Props after the fill is resolved: `fill` is a color or a `url(#…)`.
 */
type StringFillBrushProps = Omit<Props, 'fill'> & { fill?: string };

type InternalProps = Omit<SVGProps<SVGElement>, 'onChange' | 'onDragEnd' | 'ref' | 'fill'> &
  RequiresDefaultProps<StringFillBrushProps, typeof defaultBrushProps>;

type BrushInternalProps = InternalProps & {
  travellerStyleProps: BrushStyleProps;
  /**
   * The definition of the background fill object, if there is one.
   */
  fillDefinition?: ReactNode;
};

type PropertiesFromContext = {
  x: number;
  y: number;
  width: number;
  data: ChartData;
  startIndex: number;
  endIndex: number;
  onChange: OnBrushUpdate;
};

/**
 * What the travellers and the text read: the props, with the position and the selected indexes.
 */
type BrushLayoutProps = BrushInternalProps & {
  x: number;
  y: number;
  width: number;
  data: ChartData;
  startIndex: number;
  endIndex: number;
};

function DefaultTraveller(props: TravellerProps) {
  const { x, y, width, height, stroke } = props;
  const lineY = Math.floor(y + height / 2) - 1;

  return (
    <>
      <rect x={x} y={y} width={width} height={height} fill={stroke} stroke="none" />
      <line x1={x + 1} y1={lineY} x2={x + width - 1} y2={lineY} fill="none" stroke="#fff" />
      <line x1={x + 1} y1={lineY + 2} x2={x + width - 1} y2={lineY + 2} fill="none" stroke="#fff" />
    </>
  );
}

function Traveller(props: {
  travellerType: BrushTravellerType | undefined;
  travellerProps: TravellerProps;
  customTravellerProps: TravellerProps;
}) {
  const { customTravellerProps, travellerProps, travellerType } = props;

  if (React.isValidElement(travellerType)) {
    // @ts-expect-error element cloning disagrees with the types (and it should)
    return React.cloneElement(travellerType, customTravellerProps);
  }
  if (typeof travellerType === 'function') {
    return travellerType(customTravellerProps);
  }
  return <DefaultTraveller {...travellerProps} />;
}

function getNameFromUnknown(value: unknown): string | undefined {
  if (isNotNil(value) && typeof value === 'object' && 'name' in value && typeof value.name === 'string') {
    return value.name;
  }
  return undefined;
}

function getAriaLabelText(data: ReadonlyArray<unknown>, index: number, dataKey: Props['dataKey']): string | undefined {
  const name = getNameFromUnknown(data[index]);
  if (name != null) {
    return name;
  }
  if (dataKey == null) {
    return undefined;
  }
  const value = getValueByDataKey(data[index], dataKey);
  return isNotNil(value) ? String(value) : undefined;
}

function getAriaLabel(
  data: ReadonlyArray<unknown>,
  startIndex: number,
  endIndex: number,
  dataKey: Props['dataKey'],
): string | undefined {
  const start = getAriaLabelText(data, startIndex, dataKey);
  const end = getAriaLabelText(data, endIndex, dataKey);
  if (start == null || end == null) {
    return undefined;
  }
  return `Min value: ${start}, Max value: ${end}`;
}

function TravellerLayer({
  otherProps,
  travellerX,
  valueIndex,
  id,
  onMouseEnter,
  onMouseLeave,
  onMouseDown,
  onTouchStart,
  onTravellerMoveKeyboard,
  onFocus,
  onBlur,
}: {
  id: BrushTravellerId;
  travellerX: number;
  /**
   * Index of the data point this traveller sits on.
   */
  valueIndex: number;
  otherProps: BrushLayoutProps;
  onMouseEnter: (e: MouseOrTouchEvent) => void;
  onMouseLeave: (e: MouseOrTouchEvent) => void;
  onMouseDown: (e: MouseOrTouchEvent) => void;
  onTouchStart: (e: MouseOrTouchEvent) => void;
  onTravellerMoveKeyboard: (direction: -1 | 1, travellerId: BrushTravellerId) => void;
  onFocus: () => void;
  onBlur: () => void;
}) {
  const {
    y,
    x: xFromProps,
    travellerWidth,
    height,
    traveller,
    ariaLabel,
    data,
    startIndex,
    endIndex,
    dataKey,
  } = otherProps;
  const { travellerStyleProps } = otherProps;
  const x = Math.max(travellerX, xFromProps);
  const travellerProps: TravellerProps = {
    ...svgPropertiesNoEvents(otherProps),
    x,
    y,
    width: travellerWidth,
    height,
  };
  const customTravellerProps: TravellerProps = { ...travellerProps };
  if (travellerStyleProps.fill === undefined) {
    delete customTravellerProps.fill;
  } else {
    customTravellerProps.fill = travellerStyleProps.fill;
  }
  if (travellerStyleProps.stroke === undefined) {
    delete customTravellerProps.stroke;
  } else {
    customTravellerProps.stroke = travellerStyleProps.stroke;
  }

  const ariaLabelBrush = ariaLabel || getAriaLabel(data, startIndex, endIndex, dataKey);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<SVGGElement>) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      onTravellerMoveKeyboard(e.key === 'ArrowRight' ? 1 : -1, id);
    },
    [onTravellerMoveKeyboard, id],
  );

  return (
    <Layer
      tabIndex={0}
      role="slider"
      aria-label={ariaLabelBrush}
      aria-valuemin={0}
      aria-valuemax={data.length - 1}
      aria-valuenow={valueIndex}
      aria-valuetext={getAriaLabelText(data, valueIndex, dataKey)}
      className="recharts-brush-traveller"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      onKeyDown={handleKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
      style={{ cursor: 'col-resize' }}
    >
      <Traveller
        travellerType={traveller}
        travellerProps={travellerProps}
        customTravellerProps={customTravellerProps}
      />
    </Layer>
  );
}

type TextOfTickProps = {
  index: number;
  data: ChartData;
  dataKey: Props['dataKey'];
  tickFormatter: BrushTickFormatter | undefined;
};

/*
 * This one cannot be a React Component because React is not happy with it returning only string | number.
 * React wants a full React.JSX.Element but that is not compatible with Text component.
 */
function getTextOfTick(props: TextOfTickProps): number | string {
  const { index, data, tickFormatter, dataKey } = props;
  const text: string | number = getValueByDataKey(data[index], dataKey, index);

  return typeof tickFormatter === 'function' ? tickFormatter(text, index) : text;
}

function getIndexInRange(valueRange: number[], x: number) {
  const len = valueRange.length;
  let start = 0;
  let end = len - 1;

  while (end - start > 1) {
    const middle = Math.floor((start + end) / 2);
    const middleValue = valueRange[middle];

    if (middleValue != null && middleValue > x) {
      end = middle;
    } else {
      start = middle;
    }
  }

  const endValue = valueRange[end];
  return endValue != null && x >= endValue ? end : start;
}

function getIndex({
  startX,
  endX,
  scaleValues,
  gap,
  data,
}: {
  startX: number;
  endX: number;
  scaleValues: number[];
  gap: number;
  data: ChartData;
}): BrushStartEndIndex {
  const lastIndex = data.length - 1;
  const min = Math.min(startX, endX);
  const max = Math.max(startX, endX);
  const minIndex = getIndexInRange(scaleValues, min);
  const maxIndex = getIndexInRange(scaleValues, max);
  return {
    startIndex: minIndex - (minIndex % gap),
    endIndex: maxIndex === lastIndex ? lastIndex : maxIndex - (maxIndex % gap),
  };
}

function isSameIndexes(a: BrushStartEndIndex, b: BrushStartEndIndex): boolean {
  return a.startIndex === b.startIndex && a.endIndex === b.endIndex;
}

function Background({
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

function BrushText({
  startIndex,
  endIndex,
  y,
  height,
  travellerWidth,
  stroke,
  tickFormatter,
  dataKey,
  data,
  startX,
  endX,
}: {
  startIndex: number;
  endIndex: number;
  y: number;
  height: number;
  travellerWidth: number;
  stroke: string | undefined;
  tickFormatter: BrushTickFormatter | undefined;
  dataKey: Props['dataKey'];
  data: ChartData;
  startX: number;
  endX: number;
}) {
  const offset = 5;
  const attrs = {
    pointerEvents: 'none',
    fill: stroke,
  };

  return (
    <Layer className="recharts-brush-texts">
      <Text textAnchor="end" verticalAnchor="middle" x={Math.min(startX, endX) - offset} y={y + height / 2} {...attrs}>
        {getTextOfTick({ index: startIndex, tickFormatter, dataKey, data })}
      </Text>
      <Text
        textAnchor="start"
        verticalAnchor="middle"
        x={Math.max(startX, endX) + travellerWidth + offset}
        y={y + height / 2}
        {...attrs}
      >
        {getTextOfTick({ index: endIndex, tickFormatter, dataKey, data })}
      </Text>
    </Layer>
  );
}

function Slide({
  y,
  height,
  stroke,
  travellerWidth,
  startX,
  endX,
  onMouseEnter,
  onMouseLeave,
  onMouseDown,
  onTouchStart,
}: {
  y: number;
  height: number;
  stroke: string | undefined;
  travellerWidth: number;
  startX: number;
  endX: number;
  onMouseEnter: (e: MouseOrTouchEvent) => void;
  onMouseLeave: (e: MouseOrTouchEvent) => void;
  onMouseDown: (e: MouseOrTouchEvent) => void;
  onTouchStart: (e: MouseOrTouchEvent) => void;
}) {
  const x = Math.min(startX, endX) + travellerWidth;
  const width = Math.max(Math.abs(endX - startX) - travellerWidth, 0);

  return (
    <rect
      className="recharts-brush-slide"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      style={{ cursor: 'move' }}
      stroke="none"
      fill={stroke}
      fillOpacity={0.2}
      x={x}
      y={y}
      width={width}
      height={height}
    />
  );
}

type TravellerProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  fill?: SVGAttributes<SVGElement>['fill'];
  stroke?: SVGAttributes<SVGElement>['stroke'];
};

const createScale = ({
  data,
  x,
  width,
  travellerWidth,
}: {
  data: ChartData;
  x: number;
  width: number;
  travellerWidth: number;
}) => {
  const scale = scalePoint<number>()
    .domain(range(0, data.length))
    .range([x, x + width - travellerWidth]);
  const scaleValues = scale
    .domain()
    .map(entry => scale(entry))
    .filter(isNotNil);

  return { scale, scaleValues };
};

const isTouch = (e: TouchEvent<SVGElement> | React.MouseEvent<SVGElement>): e is TouchEvent<SVGElement> =>
  'changedTouches' in e && e.changedTouches != null && e.changedTouches.length > 0;

type MouseOrTouchEvent = BrushPointerEvent;

type BrushWithStateProps = BrushInternalProps &
  PropertiesFromContext & { startIndexControlledFromProps?: number; endIndexControlledFromProps?: number };

/**
 * Draws the Brush: the background, the panorama, the slide between the travellers, the travellers
 * and the text next to them. The Brush with and without `ZoomAndPan` both draw with it; they differ
 * in where the travellers are and in what dragging them does.
 */
function BrushLayout({
  props,
  x,
  y,
  width,
  data,
  startIndex,
  endIndex,
  startX,
  endX,
  startTravellerIndex,
  endTravellerIndex,
  isActive,
  onLeaveWrapper,
  onTouchMove,
  onEnterSlideOrTraveller,
  onLeaveSlideOrTraveller,
  onSlideDragStart,
  travellerDragStartHandlers,
  onTravellerMoveKeyboard,
  onTravellerFocusChange,
}: {
  props: BrushInternalProps;
  x: number;
  y: number;
  width: number;
  data: ChartData;
  /** Index of the first selected data point, shown next to the left traveller. */
  startIndex: number;
  /** Index of the last selected data point, shown next to the right traveller. */
  endIndex: number;
  /** Pixel position of the left edge of the `startX` traveller. */
  startX: number;
  /** Pixel position of the left edge of the `endX` traveller. */
  endX: number;
  /** Index of the data point the `startX` traveller sits on. */
  startTravellerIndex: number;
  /** Index of the data point the `endX` traveller sits on. */
  endTravellerIndex: number;
  /** Whether the user is interacting with the Brush, which shows the text. */
  isActive: boolean | undefined;
  onLeaveWrapper?: () => void;
  onTouchMove?: (e: TouchEvent<SVGGElement>) => void;
  onEnterSlideOrTraveller: () => void;
  onLeaveSlideOrTraveller: () => void;
  onSlideDragStart: (e: MouseOrTouchEvent) => void;
  travellerDragStartHandlers: Record<BrushTravellerId, (e: MouseOrTouchEvent) => void>;
  onTravellerMoveKeyboard: (direction: -1 | 1, travellerId: BrushTravellerId) => void;
  onTravellerFocusChange: (isFocused: boolean) => void;
}) {
  const {
    className,
    children,
    dy,
    height,
    alwaysShowText,
    fill,
    fillDefinition,
    stroke,
    travellerWidth,
    tickFormatter,
    dataKey,
  } = props;
  const calculatedY = y + (dy ?? 0);
  const travellerProps = useMemo(
    (): BrushLayoutProps => ({ ...props, x, y: calculatedY, width, data, startIndex, endIndex }),
    [props, x, calculatedY, width, data, startIndex, endIndex],
  );
  const onFocus = useCallback(() => onTravellerFocusChange(true), [onTravellerFocusChange]);
  const onBlur = useCallback(() => onTravellerFocusChange(false), [onTravellerFocusChange]);

  if (
    !data ||
    !data.length ||
    !isNumber(x) ||
    !isNumber(y) ||
    !isNumber(width) ||
    !isNumber(height) ||
    width <= 0 ||
    height <= 0
  ) {
    return null;
  }

  const layerClass = clsx('recharts-brush', className);
  const style = generatePrefixStyle('userSelect', 'none');

  return (
    <Layer className={layerClass} onMouseLeave={onLeaveWrapper} onTouchMove={onTouchMove} style={style}>
      {fillDefinition != null && <defs>{fillDefinition}</defs>}
      <Background x={x} y={calculatedY} width={width} height={height} fill={fill} stroke={stroke} />
      {React.Children.toArray(children).length > 0 && (
        <PanoramaContextProvider>
          <BrushPanoramaSurface y={calculatedY}>{children}</BrushPanoramaSurface>
        </PanoramaContextProvider>
      )}
      <Slide
        y={calculatedY}
        height={height}
        stroke={stroke}
        travellerWidth={travellerWidth}
        startX={startX}
        endX={endX}
        onMouseEnter={onEnterSlideOrTraveller}
        onMouseLeave={onLeaveSlideOrTraveller}
        onMouseDown={onSlideDragStart}
        onTouchStart={onSlideDragStart}
      />
      <TravellerLayer
        travellerX={startX}
        valueIndex={startTravellerIndex}
        id="startX"
        otherProps={travellerProps}
        onMouseEnter={onEnterSlideOrTraveller}
        onMouseLeave={onLeaveSlideOrTraveller}
        onMouseDown={travellerDragStartHandlers.startX}
        onTouchStart={travellerDragStartHandlers.startX}
        onTravellerMoveKeyboard={onTravellerMoveKeyboard}
        onFocus={onFocus}
        onBlur={onBlur}
      />
      <TravellerLayer
        travellerX={endX}
        valueIndex={endTravellerIndex}
        id="endX"
        otherProps={travellerProps}
        onMouseEnter={onEnterSlideOrTraveller}
        onMouseLeave={onLeaveSlideOrTraveller}
        onMouseDown={travellerDragStartHandlers.endX}
        onTouchStart={travellerDragStartHandlers.endX}
        onTravellerMoveKeyboard={onTravellerMoveKeyboard}
        onFocus={onFocus}
        onBlur={onBlur}
      />
      {(isActive || alwaysShowText) && (
        <BrushText
          startIndex={startIndex}
          endIndex={endIndex}
          y={calculatedY}
          height={height}
          travellerWidth={travellerWidth}
          stroke={stroke}
          tickFormatter={tickFormatter}
          dataKey={dataKey}
          data={data}
          startX={startX}
          endX={endX}
        />
      )}
    </Layer>
  );
}

/**
 * Where a traveller was last put by the user, by dragging or with the keyboard.
 * It is only valid for the scale and the controlled index it was made for: when the data, the size
 * or the controlled index of that traveller change, it goes back to its selected index.
 */
type SavedTravellerPosition = {
  x: number;
  scale: ScalePoint<number>;
  controlledIndex: number | undefined;
};

type UserPositions = Partial<Record<BrushTravellerId, SavedTravellerPosition>>;

/**
 * What the user is dragging, and where the travellers are while they drag.
 */
type DragState = {
  kind: 'slide' | 'traveller';
  /** The traveller being dragged. Only meaningful when `kind` is `traveller`. */
  travellerId: BrushTravellerId;
  /** Where the pointer was at the previous move, in page coordinates. */
  originX: number;
  startX: number;
  endX: number;
  /** The scale `startX` and `endX` are pixels of. */
  scale: ScalePoint<number>;
};

function BrushWithState(props: BrushWithStateProps) {
  const { x, y, width, data, startIndex, endIndex, travellerWidth } = props;

  const { scale, scaleValues } = useMemo(
    () => createScale({ data, x, width, travellerWidth }),
    [data, x, width, travellerWidth],
  );

  const [drag, setDrag] = useState<DragState | null>(null);
  const [userPositions, setUserPositions] = useState<UserPositions>({});
  const [isTextActive, setIsTextActive] = useState(false);
  const [isTravellerFocused, setIsTravellerFocused] = useState(false);

  /*
   * The drag handlers run from window listeners and timers, so they read the latest values from refs
   * instead of closing over the render they were created in.
   */
  const dragRef = useRef<DragState | null>(null);
  const getChartScaleX = useGetChartScaleX();
  const propsRef = useRef(props);
  const scaleValuesRef = useRef(scaleValues);
  const scaleRef = useRef(scale);
  const leaveTimerRef = useRef<number | null>(null);

  // The travellers stay where the user left them. Each one is saved for the controlled index it had then.
  const savePositions = useCallback((values: Partial<Record<BrushTravellerId, number>>, keepValid = false): void => {
    const { startIndexControlledFromProps, endIndexControlledFromProps } = propsRef.current;
    // React may run the state updater after another scale has committed, so the ref is read now
    const scaleOfValues = scaleRef.current;
    const save = (
      px: number | undefined,
      controlledIndex: number | undefined,
      prev: SavedTravellerPosition | undefined,
    ): SavedTravellerPosition | undefined => {
      if (keepValid && prev?.scale === scaleOfValues && prev.controlledIndex === controlledIndex) {
        return prev;
      }
      return px == null ? prev : { x: px, scale: scaleOfValues, controlledIndex };
    };
    setUserPositions(prev => ({
      startX: save(values.startX, startIndexControlledFromProps, prev.startX),
      endX: save(values.endX, endIndexControlledFromProps, prev.endX),
    }));
  }, []);

  const updateDrag = useCallback(
    (next: DragState | null): void => {
      dragRef.current = next;
      setDrag(next);
      if (next?.kind === 'slide') {
        savePositions({ startX: next.startX, endX: next.endX });
      } else if (next != null) {
        savePositions({ [next.travellerId]: next[next.travellerId] });
      }
    },
    [savePositions],
  );

  const clearLeaveTimer = useCallback(() => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const handleSlideDrag = useCallback(
    (current: DragState, e: React.Touch | React.MouseEvent<SVGGElement> | MouseEvent): void => {
      const {
        x: bx,
        width: bwidth,
        travellerWidth: tw,
        startIndex: si,
        endIndex: ei,
        onChange,
        data: d,
        gap,
      } = propsRef.current;
      const { startX, endX } = current;
      let delta = (e.pageX - current.originX) / getChartScaleX();

      if (delta > 0) {
        delta = Math.min(delta, bx + bwidth - tw - endX, bx + bwidth - tw - startX);
      } else if (delta < 0) {
        delta = Math.max(delta, bx - startX, bx - endX);
      }
      const newIndex = getIndex({
        startX: startX + delta,
        endX: endX + delta,
        data: d,
        gap,
        scaleValues: scaleValuesRef.current,
      });

      if (newIndex.startIndex !== si || newIndex.endIndex !== ei) {
        onChange(newIndex);
        // onChange may have ended the drag, which must not be restored
        if (dragRef.current !== current) {
          return;
        }
      }

      updateDrag({ ...current, startX: startX + delta, endX: endX + delta, originX: e.pageX });
    },
    [updateDrag, getChartScaleX],
  );

  const handleTravellerMove = useCallback(
    (current: DragState, e: React.Touch | React.MouseEvent<SVGGElement> | MouseEvent): void => {
      const { travellerId, startX, endX } = current;
      const prevValue = current[travellerId];
      const { x: bx, width: bwidth, travellerWidth: tw, onChange, gap, data: d } = propsRef.current;

      let delta = (e.pageX - current.originX) / getChartScaleX();
      if (delta > 0) {
        delta = Math.min(delta, bx + bwidth - tw - prevValue);
      } else if (delta < 0) {
        delta = Math.max(delta, bx - prevValue);
      }

      const newIndex = getIndex({
        startX,
        endX,
        data: d,
        gap,
        scaleValues: scaleValuesRef.current,
        [travellerId]: prevValue + delta,
      });
      const { startIndex: newStartIndex, endIndex: newEndIndex } = newIndex;
      const lastIndex = d.length - 1;
      const isFullGap =
        (travellerId === 'startX' && (endX > startX ? newStartIndex % gap === 0 : newEndIndex % gap === 0)) ||
        (endX < startX && newEndIndex === lastIndex) ||
        (travellerId === 'endX' && (endX > startX ? newEndIndex % gap === 0 : newStartIndex % gap === 0)) ||
        (endX > startX && newEndIndex === lastIndex);

      updateDrag({ ...current, [travellerId]: prevValue + delta, originX: e.pageX });
      if (isFullGap) {
        onChange(newIndex);
      }
    },
    [updateDrag, getChartScaleX],
  );

  const handleDrag = useCallback(
    (e: React.Touch | React.MouseEvent<SVGGElement> | MouseEvent): void => {
      clearLeaveTimer();
      let { current } = dragRef;
      if (current != null && current.scale !== scaleRef.current) {
        // the data or the size changed during the drag: the pixels belong to the old scale
        const { startIndex: si, endIndex: ei } = propsRef.current;
        current = {
          ...current,
          scale: scaleRef.current,
          startX: scaleRef.current(si) ?? 0,
          endX: scaleRef.current(ei) ?? 0,
        };
        dragRef.current = current;
        // the saved positions belonged to the old scale too, including the one of the traveller that is not moving
        savePositions({ startX: current.startX, endX: current.endX });
      }
      if (current?.kind === 'traveller') {
        handleTravellerMove(current, e);
      } else if (current?.kind === 'slide') {
        handleSlideDrag(current, e);
      }
    },
    [clearLeaveTimer, savePositions, handleSlideDrag, handleTravellerMove],
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent<SVGGElement>) => {
      const touch = e.changedTouches?.[0];
      if (touch != null) {
        handleDrag(touch);
      }
    },
    [handleDrag],
  );

  const handleDragEnd = useCallback(() => updateDrag(null), [updateDrag]);

  const isDragging = drag != null;

  // A layout effect, so the listeners exist before a quick release can happen.
  useLayoutEffect(() => {
    if (!isDragging) {
      return undefined;
    }
    window.addEventListener('mouseup', handleDragEnd, true);
    window.addEventListener('touchend', handleDragEnd, true);
    window.addEventListener('mousemove', handleDrag, true);
    return () => {
      window.removeEventListener('mouseup', handleDragEnd, true);
      window.removeEventListener('touchend', handleDragEnd, true);
      window.removeEventListener('mousemove', handleDrag, true);
    };
  }, [isDragging, handleDrag, handleDragEnd]);

  // Report the end of a drag once the final indexes have rendered.
  const wasDraggingRef = useRef(false);
  useEffect(() => {
    if (isDragging) {
      wasDraggingRef.current = true;
    } else if (wasDraggingRef.current) {
      wasDraggingRef.current = false;
      propsRef.current.onDragEnd?.({
        endIndex: propsRef.current.endIndex,
        startIndex: propsRef.current.startIndex,
      });
    }
  }, [isDragging]);

  useEffect(() => clearLeaveTimer, [clearLeaveTimer]);

  const handleLeaveWrapper = useCallback(() => {
    if (dragRef.current != null) {
      leaveTimerRef.current = window.setTimeout(handleDragEnd, propsRef.current.leaveTimeOut);
    }
  }, [handleDragEnd]);

  const handleEnterSlideOrTraveller = useCallback(() => setIsTextActive(true), []);
  const handleLeaveSlideOrTraveller = useCallback(() => setIsTextActive(false), []);

  const resolveSavedPosition = (
    saved: SavedTravellerPosition | undefined,
    controlledIndex: number | undefined,
  ): SavedTravellerPosition | undefined => {
    if (saved == null || saved.scale !== scale) {
      return undefined;
    }
    if (saved.controlledIndex === controlledIndex) {
      return saved;
    }
    // The controlled index changed. A drag may have reported other indexes since, so go to the controlled one.
    const controlledX = controlledIndex == null ? undefined : scale(controlledIndex);
    return controlledX == null ? undefined : { x: controlledX, scale, controlledIndex };
  };
  const resolvedStart = resolveSavedPosition(userPositions.startX, props.startIndexControlledFromProps);
  const resolvedEnd = resolveSavedPosition(userPositions.endX, props.endIndexControlledFromProps);
  /*
   * The selected indexes follow the zoom viewport, which can change from outside of the Brush: from
   * `useZoom`, or from a chart with the same `syncId`. When they change while nothing is dragged, and
   * the travellers no longer show them, the travellers go back to the selected indexes.
   */
  const [prevSelection, setPrevSelection] = useState<BrushStartEndIndex>({ startIndex, endIndex });
  const isSelectionChanged = !isSameIndexes(prevSelection, { startIndex, endIndex });
  const areSelectedAt = (startPosition: number, endPosition: number): boolean =>
    isSameIndexes(getIndex({ startX: startPosition, endX: endPosition, scaleValues, gap: props.gap, data }), {
      startIndex,
      endIndex,
    });
  /*
   * A change from outside during a drag stays pending until the drag ends, and only then moves the travellers.
   * A change that matches the dragged travellers comes from the drag itself.
   */
  if (isSelectionChanged && (drag == null || areSelectedAt(drag.startX, drag.endX))) {
    setPrevSelection({ startIndex, endIndex });
  }
  const isSavedSelectionShown =
    !isSelectionChanged ||
    drag != null ||
    (resolvedStart == null && resolvedEnd == null) ||
    areSelectedAt(resolvedStart?.x ?? scale(startIndex) ?? 0, resolvedEnd?.x ?? scale(endIndex) ?? 0);
  const savedStart = isSavedSelectionShown ? resolvedStart : undefined;
  const savedEnd = isSavedSelectionShown ? resolvedEnd : undefined;
  if (savedStart !== userPositions.startX || savedEnd !== userPositions.endX) {
    // Store the result, so an old position does not come back when the controlled index returns to its old value.
    setUserPositions({ startX: savedStart, endX: savedEnd });
  }
  // a drag started on another scale has its pixels rebased on its next move
  const activeDrag = drag != null && drag.scale === scale ? drag : null;
  const startX = activeDrag?.startX ?? savedStart?.x ?? scale(startIndex) ?? 0;
  const endX = activeDrag?.endX ?? savedEnd?.x ?? scale(endIndex) ?? 0;
  const positionsRef = useRef({ startX, endX });

  // Commit the render values here, so handlers and listeners never read values of a render that did not commit.
  useLayoutEffect(() => {
    propsRef.current = props;
    scaleValuesRef.current = scaleValues;
    scaleRef.current = scale;
    positionsRef.current = { startX, endX };
  });

  const handleSlideDragStart = useCallback(
    (e: MouseOrTouchEvent): void => {
      const event = isTouch(e) ? e.changedTouches[0] : e;
      if (event == null) {
        return;
      }
      // Both travellers stay where they are when the drag ends, each for the controlled index it has now.
      savePositions(positionsRef.current, true);
      updateDrag({
        kind: 'slide',
        travellerId: 'startX',
        originX: event.pageX,
        scale: scaleRef.current,
        ...positionsRef.current,
      });
    },
    [updateDrag, savePositions],
  );

  const travellerDragStartHandlers = useMemo(() => {
    const create =
      (travellerId: BrushTravellerId): ((e: MouseOrTouchEvent) => void) =>
      (e: MouseOrTouchEvent): void => {
        const event = isTouch(e) ? e.changedTouches[0] : e;
        if (event == null) {
          return;
        }
        savePositions(positionsRef.current, true);
        updateDrag({
          kind: 'traveller',
          travellerId,
          originX: event.pageX,
          scale: scaleRef.current,
          ...positionsRef.current,
        });
      };
    return { startX: create('startX'), endX: create('endX') };
  }, [updateDrag, savePositions]);

  const handleTravellerMoveKeyboard = useCallback(
    (direction: 1 | -1, id: BrushTravellerId): void => {
      const { data: d, gap, startIndex: si, endIndex: ei, onChange } = propsRef.current;
      const values = scaleValuesRef.current;
      const { startX: sx, endX: ex } = positionsRef.current;
      // unless we search for the closest scaleValue to the current coordinate
      // we need to move travelers via index when using the keyboard.
      // The travellers can be dragged past each other, so the left one holds startIndex whatever its id.
      const otherX = id === 'startX' ? ex : sx;
      const isLeftTraveller = id === 'startX' ? sx <= ex : ex < sx;
      const currentIndex = isLeftTraveller ? si : ei;

      // Step to the next index on the `gap` grid, as dragging does. The last index stays reachable.
      const steppedIndex = currentIndex + direction;
      const newIndex = Math.min(
        (direction > 0 ? Math.ceil(steppedIndex / gap) : Math.floor(steppedIndex / gap)) * gap,
        d.length - 1,
      );
      // undefined when the new index is outside of the data
      const newScaleValue = values[newIndex];
      if (newScaleValue == null || newIndex === currentIndex) {
        return;
      }

      // Prevent travellers from being on top of each other or overlapping
      if (isLeftTraveller ? newScaleValue >= otherX : newScaleValue <= otherX) {
        return;
      }

      const nextPositions = { startX: sx, endX: ex, [id]: newScaleValue };
      const activeDragNow = dragRef.current;
      if (activeDragNow != null) {
        // the next pointer move continues from the accepted position
        updateDrag({ ...activeDragNow, ...nextPositions, scale: scaleRef.current });
      }
      if (activeDragNow == null || activeDragNow.scale !== scaleRef.current) {
        // The other traveller stays where it is rendered, not on the index that this move reports for it.
        // During a drag it is saved already, and its rendered position may predate a controlled index change.
        savePositions(positionsRef.current, true);
      }
      savePositions({ [id]: newScaleValue });
      onChange(getIndex({ ...nextPositions, data: d, gap, scaleValues: values }));
    },
    [updateDrag, savePositions],
  );

  // The travellers can be dragged past each other, so the left one holds startIndex whatever its id.
  const isStartTravellerLeft = startX <= endX;

  return (
    <BrushLayout
      props={props}
      x={x}
      y={y}
      width={width}
      data={data}
      startIndex={startIndex}
      endIndex={endIndex}
      startX={startX}
      endX={endX}
      startTravellerIndex={isStartTravellerLeft ? startIndex : endIndex}
      endTravellerIndex={isStartTravellerLeft ? endIndex : startIndex}
      isActive={isTextActive || isDragging || isTravellerFocused}
      onLeaveWrapper={handleLeaveWrapper}
      onTouchMove={handleTouchMove}
      onEnterSlideOrTraveller={handleEnterSlideOrTraveller}
      onLeaveSlideOrTraveller={handleLeaveSlideOrTraveller}
      onSlideDragStart={handleSlideDragStart}
      travellerDragStartHandlers={travellerDragStartHandlers}
      onTravellerMoveKeyboard={handleTravellerMoveKeyboard}
      onTravellerFocusChange={setIsTravellerFocused}
    />
  );
}

/**
 * Shows the data from `startIndex` to `endIndex` by moving the zoom viewport of the categorical axis.
 * The viewport is the only zoom state; the indexes are read back from it. A viewport that already shows
 * these indexes stays where it is, so it does not snap to them.
 */
function useShowDataIndexes(): (indexes: BrushStartEndIndex) => void {
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  return useCallback(
    (indexes: BrushStartEndIndex) => {
      const state = readState();
      if (state == null) {
        return;
      }
      const placement = selectDataPlacement(state);
      const dimension = selectCategoricalDimension(state);
      if (placement == null || dimension == null || isSameIndexes(selectVisibleDataIndexes(state), indexes)) {
        return;
      }
      const viewport = viewportOfDataIndexes(placement, indexes);
      if (!viewportsEqual(state.zoom.viewport[dimension], viewport)) {
        dispatch(setAxisViewport({ dimension, viewport }));
      }
    },
    [dispatch, readState],
  );
}

/**
 * A Brush usually selects a small part of the data, so the series skip what is out of sight. The rest of the
 * zoom-aware animation stays out of the bundle: this Brush moves in steps, and series animate each of them.
 */
const skipOffScreen: ZoomAnimation = { ...noZoomAnimation, selectIsOffScreen };

const noDataIndexes: BrushStartEndIndex = { startIndex: 0, endIndex: 0 };

/**
 * The Brush of a chart without `ZoomAndPan`. It selects whole data points, like it always has: its
 * travellers stop on data points, `gap` applies, and `onChange` reports the indexes. What it selects
 * is the zoom viewport of the categorical axis, so the Brush follows that viewport however it changes.
 */
function BrushInternal(props: BrushInternalProps) {
  const chartData = useChartData();
  const dataIndexes = useAppSelector(selectVisibleDataIndexes) ?? noDataIndexes;
  const placement = useAppSelector(selectDataPlacement);
  const showDataIndexes = useShowDataIndexes();
  const readState = useAppStateReader();
  const onChangeFromContext = useContext(BrushUpdateDispatchContext);
  const { startIndex: startIndexFromProps, endIndex: endIndexFromProps, onChange: onChangeFromProps } = props;
  const dispatch = useAppDispatch();
  const hasValueAxisFit = useAppSelector(state => state.zoom.valueAxisFit != null);

  const brushZoomRegistry = useBrushZoomRegistry();
  useBrushSelectionSynchronisation();

  const zoomAnimationRegistry = useContext(ZoomAnimationRegistryContext);
  useLayoutEffect(() => {
    // `ZoomAndPan` and `useZoom` register functions that do this and more, so do not replace theirs.
    if (zoomAnimationRegistry.get() === noZoomAnimation) {
      zoomAnimationRegistry.register(skipOffScreen);
    }
  }, [zoomAnimationRegistry]);

  useLayoutEffect(() => {
    // The value axis fits the selected data, as it did when the Brush sliced the data.
    if (!hasValueAxisFit) {
      dispatch(setValueAxisFit(valueAxisFit));
    }
  }, [dispatch, hasValueAxisFit]);

  /*
   * `ZoomAndPan` registers in a layout effect, so a chart that has one still renders this Brush in its
   * first commit. Wait for the next render, which comes before the browser paints: if this Brush is
   * still here then, the viewport is its own to move.
   */
  const [isModeKnown, setIsModeKnown] = useState(false);
  useLayoutEffect(() => setIsModeKnown(true), []);

  /** The indexes last told to the app through `onChange`, or that its own props asked for. */
  const reported = useRef<BrushStartEndIndex | null>(null);
  /** What the indexes were last applied to. */
  const applied = useRef<{
    startIndex: number | undefined;
    endIndex: number | undefined;
    placement: DataPlacement;
    chartData: ChartData;
  } | null>(null);

  /*
   * One function, so that moving the viewport always comes before reporting:
   * - When the props change, or the data points move, the viewport moves to `startIndex` and `endIndex`.
   *   Without them, the selection keeps its first index, and new data only moves an end that was on the last point.
   *   A new array with its points in the same places moves nothing, so data written inline is fine.
   * - `onChange` reports the selected indexes whenever they change, whatever moved the viewport: the
   *   Brush, `useZoom` or a chart with the same `syncId`. Indexes that the props ask for are not reported.
   */
  const showAndReport = useCallback(
    (currentPlacement: DataPlacement | undefined, currentData: ChartData | undefined): void => {
      const state = readState();
      if (state == null || currentPlacement == null || currentData == null || currentData.length === 0) {
        // What was selected stays remembered, so that data coming back after it was empty continues from it.
        return;
      }
      // Read from the store: an earlier child can move the viewport before the render that shows it.
      if (reported.current == null) {
        reported.current = selectVisibleDataIndexes(state);
      }
      const previous = applied.current;
      applied.current = {
        startIndex: startIndexFromProps,
        endIndex: endIndexFromProps,
        placement: currentPlacement,
        chartData: currentData,
      };
      const isMoved = previous == null || previous.placement !== currentPlacement;
      const isDataChanged = previous != null && previous.chartData !== currentData;
      const isPropsChanged =
        previous == null || previous.startIndex !== startIndexFromProps || previous.endIndex !== endIndexFromProps;
      const isControlled = startIndexFromProps != null || endIndexFromProps != null;
      if (isControlled ? isPropsChanged || isMoved : isMoved && isDataChanged) {
        const lastIndex = currentData.length - 1;
        const start = Math.min(Math.max(startIndexFromProps ?? reported.current.startIndex, 0), lastIndex);
        const defaultEnd = isDataChanged
          ? endIndexAfterDataChange(reported.current.endIndex, previous.chartData.length, currentData.length)
          : lastIndex;
        // A `startIndex` past the kept end shows the data up to the last point.
        const end = Math.min(
          Math.max(endIndexFromProps ?? (defaultEnd < start ? lastIndex : defaultEnd), 0),
          lastIndex,
        );
        const requested = { startIndex: Math.min(start, end), endIndex: Math.max(start, end) };
        showDataIndexes(requested);
        if (isControlled) {
          // Not `requested`: when the data is not sorted along the axis, more points can be between the requested ones.
          reported.current = selectVisibleDataIndexes(readState() ?? state);
        }
      }
      const selected = selectVisibleDataIndexes(readState() ?? state);
      if (!isSameIndexes(reported.current, selected)) {
        reported.current = selected;
        onChangeFromContext?.(selected);
        onChangeFromProps?.(selected);
      }
    },
    [startIndexFromProps, endIndexFromProps, showDataIndexes, readState, onChangeFromContext, onChangeFromProps],
  );

  /*
   * The axes and the series get into the store in layout effects, and the data in an effect of a component that
   * comes before the chart's children. React runs all effects of a commit before it renders again, so here the store
   * has everything that the next render draws, and tells whether there is a `ZoomAndPan`. Moving the viewport now
   * makes that render draw only the selection. Without this, a chart that mounts or gets its data draws all of the
   * data first, only for the layout effect below to replace it. It runs after every render, to not miss new data.
   */
  useEffect(() => {
    const state = readState();
    if (state != null && brushZoomRegistry.get() == null) {
      showAndReport(selectDataPlacement(state), state.chartData.chartData);
    }
  });

  useLayoutEffect(() => {
    if (isModeKnown) {
      showAndReport(placement, chartData);
    }
    // `dataIndexes` is not read: it runs the effect again when the viewport moves.
  }, [isModeKnown, dataIndexes, placement, chartData, showAndReport]);

  const brushDimensions = useAppSelector(selectBrushDimensions);
  if (brushDimensions == null || chartData == null || !chartData.length) {
    return null;
  }

  const { startIndex, endIndex } = dataIndexes;
  const { x, y, width } = brushDimensions;

  const contextProperties: PropertiesFromContext = {
    data: chartData,
    x,
    y,
    width,
    startIndex,
    endIndex,
    // Moving the viewport is enough: the effect above reports the new indexes.
    onChange: showDataIndexes,
  };
  return (
    <BrushWithState
      {...props}
      {...contextProperties}
      startIndexControlledFromProps={startIndexFromProps ?? undefined}
      endIndexControlledFromProps={endIndexFromProps ?? undefined}
    />
  );
}

/**
 * The Brush of a chart with `ZoomAndPan`: an overview of all the data with a window over the zoom
 * viewport. It follows the viewport however it changes, and dragging it changes the viewport, which
 * moves smoothly between data points instead of stopping on them.
 */
function BrushZoomMode(props: BrushInternalProps & { registration: BrushZoomRegistration }) {
  const { registration, travellerWidth, startIndex, endIndex, gap, onChange, onDragEnd } = props;
  const chartData = useChartData();
  const brushDimensions = useAppSelector(selectBrushDimensions);
  const [isTextActive, setIsTextActive] = useState(false);
  const [isTravellerFocused, setIsTravellerFocused] = useState(false);
  const onEnterSlideOrTraveller = useCallback(() => setIsTextActive(true), []);
  const onLeaveSlideOrTraveller = useCallback(() => setIsTextActive(false), []);
  const dataLength = chartData?.length ?? 0;

  if (brushDimensions == null || chartData == null || dataLength === 0) {
    return null;
  }

  const { Editor, maxZoom, xAxisId } = registration;
  const { x, y, width } = brushDimensions;
  return (
    <Editor
      x={x}
      width={width}
      travellerWidth={travellerWidth}
      dataLength={dataLength}
      maxZoom={maxZoom}
      xAxisId={xAxisId}
      startIndex={startIndex}
      endIndex={endIndex}
      gap={gap}
      onChange={onChange}
      onDragEnd={onDragEnd}
    >
      {brushWindow => (
        <BrushLayout
          props={props}
          x={x}
          y={y}
          width={width}
          data={chartData}
          startIndex={brushWindow.startIndex}
          endIndex={brushWindow.endIndex}
          startX={brushWindow.startX}
          endX={brushWindow.endX}
          startTravellerIndex={brushWindow.startIndex}
          endTravellerIndex={brushWindow.endIndex}
          isActive={isTextActive || isTravellerFocused || brushWindow.isDragging}
          onEnterSlideOrTraveller={onEnterSlideOrTraveller}
          onLeaveSlideOrTraveller={onLeaveSlideOrTraveller}
          onSlideDragStart={brushWindow.onSlideDragStart}
          travellerDragStartHandlers={brushWindow.travellerDragStartHandlers}
          onTravellerMoveKeyboard={brushWindow.onTravellerMoveKeyboard}
          onTravellerFocusChange={setIsTravellerFocused}
        />
      )}
    </Editor>
  );
}

function BrushSettingsDispatcher({ geometry }: { geometry: BrushSettings }): null {
  const dispatch = useAppDispatch();
  const id = useUniqueId();
  useEffect(() => {
    dispatch(setBrushSettings({ id, settings: geometry }));
  }, [dispatch, id, geometry]);

  useEffect(
    () => () => {
      dispatch(setBrushSettings({ id, settings: null }));
    },
    [dispatch, id],
  );
  return null;
}

const defaultLegacyBrushThemeProps: BrushStyleProps = {
  fill: '#fff',
  stroke: '#666',
};

export const defaultBrushProps = {
  height: 40,
  travellerWidth: 5,
  gap: 1,
  padding: { top: 1, right: 1, bottom: 1, left: 1 },
  leaveTimeOut: 1000,
  alwaysShowText: false,
} as const satisfies Partial<Props>;

/**
 * Renders a scrollbar that allows the user to zoom and pan in the chart along its XAxis.
 * It also allows you to render a small overview of the chart inside the brush that is always visible
 * and shows the full data set so that the user can see where they are zoomed in.
 *
 * If a chart is synchronized with other charts using the `syncId` prop on the chart,
 * the brush will also synchronize the zooming and panning between all synchronized charts.
 *
 * The Brush zooms the chart: what it selects is the zoom viewport of the categorical axis, and the chart
 * keeps all of its data. Its window follows the viewport however it changes, including from `useZoom`
 * and from charts with the same `syncId`. In a chart that cannot zoom, such as a polar chart, the Brush
 * renders nothing.
 *
 * Without `ZoomAndPan`, the Brush selects whole data points: its travellers stop on them, `gap`
 * applies, `startIndex` and `endIndex` set the selection, and `onChange` reports it. The value axis
 * fits the data in the selection.
 *
 * In a chart with `ZoomAndPan`, dragging the window or its travellers pans and zooms smoothly between
 * data points along the x axis, up to `maxZoom` of `ZoomAndPan`, and the value axis keeps the domain
 * of all the data. `startIndex` and `endIndex` set the viewport, and `onChange` and `onDragEnd` report
 * the first and the last visible data index. Read the exact viewport with `useZoom`.
 *
 * @see {@link https://recharts.github.io/en-US/examples/BrushBarChart/ BarChart with Brush}
 * @see {@link https://recharts.github.io/en-US/examples/SynchronizedLineChart/ Synchronized Brush}
 *
 * @consumes CartesianChartContext
 * @public
 */
export function Brush<DataPointType = any, DataValueType = any>(
  propsWithFillObject: Props<DataPointType, DataValueType>,
) {
  // From here on, `fill` is the base color
  const outsideProps: Omit<Props, 'fill'> & { fill?: string } = {
    ...propsWithFillObject,
    fill: splitFill(propsWithFillObject.fill).color,
  };
  const activeTheme = useRechartsTheme();
  const themeProps = useBackwardsCompatibleTheme<BrushStyleProps>(
    theme => withFillColor(theme.brush),
    {
      fill: outsideProps.fill,
      stroke: outsideProps.stroke,
    },
    defaultLegacyBrushThemeProps,
  );
  // Without a fill of its own, the background paints with the fill object of the theme, if there is one
  const themeFillObject = useThemeFillObject(theme => theme.brush);
  const background = useFillPaint(propsWithFillObject.fill ?? themeFillObject, themeProps.fill, 'recharts-brush-fill');
  // the background paints with the definition
  const props = resolveDefaultProps({ ...outsideProps, ...themeProps, fill: background.paint }, defaultBrushProps);
  const { x, y, width, height, padding } = props;
  const { top, right, bottom, left } = padding;
  const geometry = useMemo<BrushSettings>(
    () => ({ x, y, width, height, padding: { top, right, bottom, left } }),
    [x, y, width, height, top, right, bottom, left],
  );
  const travellerStyleProps: BrushStyleProps =
    activeTheme == null
      ? themeProps
      : {
          fill: outsideProps.fill,
          stroke: outsideProps.stroke,
        };
  const zoomRegistration = useBrushZoomRegistration();
  const isZoomSupported = useAppSelector(selectIsZoomSupported);
  if (!isZoomSupported) {
    // There is no viewport to move, so do not show controls that do nothing, or reserve space for them.
    return null;
  }
  return (
    <>
      <BrushSettingsDispatcher geometry={geometry} />
      {zoomRegistration == null ? (
        <BrushInternal {...props} travellerStyleProps={travellerStyleProps} fillDefinition={background.definition} />
      ) : (
        <BrushZoomMode
          {...props}
          travellerStyleProps={travellerStyleProps}
          fillDefinition={background.definition}
          registration={zoomRegistration}
        />
      )}
    </>
  );
}
Brush.displayName = 'Brush';
