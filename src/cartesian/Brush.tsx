import * as React from 'react';
import {
  PureComponent,
  ReactElement,
  ReactNode,
  SVGAttributes,
  SVGProps,
  TouchEvent,
  useCallback,
  useContext,
  useEffect,
  useMemo,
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
import { useChartData, useDataIndex } from '../context/chartDataContext';
import { BrushStartEndIndex, BrushUpdateDispatchContext, OnBrushUpdate } from '../context/brushUpdateContext';
import { useAppDispatch, useAppSelector } from '../state/hooks';
import { ChartData, setDataStartEndIndexes } from '../state/chartDataSlice';
import { BrushSettings, setBrushSettings } from '../state/brushSlice';
import { useUniqueId } from '../util/useUniqueId';
import { PanoramaContextProvider } from '../context/PanoramaContext';
import { BrushPanoramaSurface } from '../container/RootSurface';
import { selectBrushDimensions } from '../state/selectors/brushSelectors';
import { useBrushChartSynchronisation } from '../synchronisation/useChartSynchronisation';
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
   */
  startIndex?: number;
  /**
   * The default end index of brush.
   * If the option is not set, the end index will be calculated by the length of data.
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
   * The handler of changing the active scope of brush.
   */
  onChange?: OnBrushUpdate;
  /**
   * The handler called when the user finishes dragging a traveller or the
   * brush slide, receiving the final startIndex and endIndex.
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
      onKeyDown={e => {
        if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        onTravellerMoveKeyboard(e.key === 'ArrowRight' ? 1 : -1, id);
      }}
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

interface State {
  isTravellerMoving?: boolean;
  isTravellerFocused?: boolean;
  isSlideMoving?: boolean;
  startX: number;
  endX: number;
  slideMoveStartX: number;
  /**
   * The traveller being dragged. Only meaningful while `isTravellerMoving`.
   */
  movingTravellerId: BrushTravellerId;
  isTextActive?: boolean;
  brushMoveStartX: number;

  scale?: ScalePoint<number>;
  scaleValues: number[];

  prevData?: ChartData;
  prevWidth?: number;
  prevX?: number;
  prevTravellerWidth?: number;
  prevStartIndex?: number;
  prevEndIndex?: number;

  /**
   * Used to prevent re-setting of traveller position unless controlled via props.
   * This is not perfect as mouseout events will still cause the traveller to move position
   * but only when start/endIndex are controlled via props.
   * */
  prevStartIndexControlledFromProps?: number;
  prevEndIndexControlledFromProps?: number;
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
  startIndex,
  endIndex,
  x,
  width,
  travellerWidth,
}: {
  data: ChartData;
  startIndex: number;
  endIndex: number;
  x: number;
  width: number;
  travellerWidth: number;
}) => {
  const len = data.length;
  const scale = scalePoint<number>()
    .domain(range(0, len))
    .range([x, x + width - travellerWidth]);
  const scaleValues = scale
    .domain()
    .map(entry => scale(entry))
    .filter(isNotNil);

  return {
    isTextActive: false,
    isSlideMoving: false,
    isTravellerMoving: false,
    isTravellerFocused: false,
    startX: scale(startIndex),
    endX: scale(endIndex),
    scale,
    scaleValues,
  };
};

const isTouch = (e: TouchEvent<SVGElement> | React.MouseEvent<SVGElement>): e is TouchEvent<SVGElement> =>
  (e as TouchEvent<SVGElement>).changedTouches && !!(e as TouchEvent<SVGElement>).changedTouches.length;

type MouseOrTouchEvent = BrushPointerEvent;

type BrushWithStateProps = BrushInternalProps &
  PropertiesFromContext & { startIndexControlledFromProps?: number; endIndexControlledFromProps?: number };

/**
 * Draws the Brush: the background, the panorama, the slide between the travellers, the travellers
 * and the text next to them. The slicing Brush and the zoom mode Brush both draw with it; they differ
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

class BrushWithState extends PureComponent<BrushWithStateProps, State> {
  constructor(props: BrushWithStateProps) {
    super(props);

    this.travellerDragStartHandlers = {
      startX: this.handleTravellerDragStart.bind(this, 'startX'),
      endX: this.handleTravellerDragStart.bind(this, 'endX'),
    };

    this.state = {
      brushMoveStartX: 0,
      movingTravellerId: 'startX',
      endX: 0,
      startX: 0,
      slideMoveStartX: 0,
      scaleValues: [],
    };
  }

  leaveTimer: number | null | undefined;

  travellerDragStartHandlers: Record<BrushTravellerId, (event: MouseOrTouchEvent) => void>;

  static getDerivedStateFromProps(nextProps: BrushWithStateProps, prevState: State): Partial<State> | null {
    const {
      data,
      width,
      x,
      travellerWidth,
      startIndex,
      endIndex,
      startIndexControlledFromProps,
      endIndexControlledFromProps,
    } = nextProps;

    if (data !== prevState.prevData) {
      const clampIndex = (index: number) => (data.length > 0 ? Math.max(0, Math.min(index, data.length - 1)) : 0);
      const effectiveStartIndex =
        startIndexControlledFromProps != null ? clampIndex(startIndexControlledFromProps) : startIndex;
      const effectiveEndIndex =
        endIndexControlledFromProps != null ? clampIndex(endIndexControlledFromProps) : endIndex;
      return {
        prevData: data,
        prevTravellerWidth: travellerWidth,
        prevX: x,
        prevWidth: width,
        prevStartIndex: startIndex,
        prevEndIndex: endIndex,
        prevStartIndexControlledFromProps: startIndexControlledFromProps,
        prevEndIndexControlledFromProps: endIndexControlledFromProps,
        ...createScale({
          data,
          width,
          x,
          travellerWidth,
          startIndex: effectiveStartIndex,
          endIndex: effectiveEndIndex,
        }),
      };
    }
    const prevScale = prevState.scale;
    if (
      prevScale &&
      (width !== prevState.prevWidth || x !== prevState.prevX || travellerWidth !== prevState.prevTravellerWidth)
    ) {
      prevScale.range([x, x + width - travellerWidth]);

      const scaleValues = prevScale
        .domain()
        .map(entry => prevScale(entry))
        .filter(value => value != null);

      return {
        prevData: data,
        prevTravellerWidth: travellerWidth,
        prevX: x,
        prevWidth: width,
        prevStartIndex: startIndex,
        prevEndIndex: endIndex,
        startX: prevScale(nextProps.startIndex),
        endX: prevScale(nextProps.endIndex),
        scaleValues,
      };
    }

    if (
      !prevScale ||
      prevState.isSlideMoving ||
      prevState.isTravellerMoving ||
      prevState.isTravellerFocused ||
      prevState.isTextActive
    ) {
      // Leave index changes pending until the user finishes interacting with the handles.
      return null;
    }

    const indicesChanged = startIndex !== prevState.prevStartIndex || endIndex !== prevState.prevEndIndex;
    const update: Partial<State> = indicesChanged ? { prevStartIndex: startIndex, prevEndIndex: endIndex } : {};

    if (indicesChanged && prevState.scaleValues) {
      // A synced chart can update the Redux range without controlling this Brush's props.
      const currentRange = getIndex({
        startX: prevState.startX,
        endX: prevState.endX,
        data,
        gap: nextProps.gap,
        scaleValues: prevState.scaleValues,
      });
      if (startIndex !== currentRange.startIndex || endIndex !== currentRange.endIndex) {
        update.startX = prevScale(startIndex);
        update.endX = prevScale(endIndex);
      }
    }

    if (
      startIndexControlledFromProps != null &&
      prevState.prevStartIndexControlledFromProps !== startIndexControlledFromProps
    ) {
      update.startX = prevScale(startIndexControlledFromProps);
      update.prevStartIndexControlledFromProps = startIndexControlledFromProps;
    }

    if (
      endIndexControlledFromProps != null &&
      prevState.prevEndIndexControlledFromProps !== endIndexControlledFromProps
    ) {
      update.endX = prevScale(endIndexControlledFromProps);
      update.prevEndIndexControlledFromProps = endIndexControlledFromProps;
    }

    return Object.keys(update).length > 0 ? update : null;
  }

  componentWillUnmount() {
    if (this.leaveTimer) {
      clearTimeout(this.leaveTimer);
      this.leaveTimer = null;
    }

    this.detachDragEndListener();
  }

  handleDrag = (e: React.Touch | React.MouseEvent<SVGGElement> | MouseEvent) => {
    if (this.leaveTimer) {
      clearTimeout(this.leaveTimer);
      this.leaveTimer = null;
    }

    if (this.state.isTravellerMoving) {
      this.handleTravellerMove(e);
    } else if (this.state.isSlideMoving) {
      this.handleSlideDrag(e);
    }
  };

  handleTouchMove = (e: TouchEvent<SVGGElement>) => {
    const touch = e.changedTouches?.[0];
    if (touch != null) {
      this.handleDrag(touch);
    }
  };

  attachDragEndListener() {
    window.addEventListener('mouseup', this.handleDragEnd, true);
    window.addEventListener('touchend', this.handleDragEnd, true);
    window.addEventListener('mousemove', this.handleDrag, true);
  }

  detachDragEndListener() {
    window.removeEventListener('mouseup', this.handleDragEnd, true);
    window.removeEventListener('touchend', this.handleDragEnd, true);
    window.removeEventListener('mousemove', this.handleDrag, true);
  }

  handleDragEnd = () => {
    this.setState(
      {
        isTravellerMoving: false,
        isSlideMoving: false,
      },
      () => {
        const { endIndex, onDragEnd, startIndex } = this.props;
        onDragEnd?.({
          endIndex,
          startIndex,
        });
      },
    );
    this.detachDragEndListener();
  };

  handleLeaveWrapper = () => {
    if (this.state.isTravellerMoving || this.state.isSlideMoving) {
      this.leaveTimer = window.setTimeout(this.handleDragEnd, this.props.leaveTimeOut);
    }
  };

  handleEnterSlideOrTraveller = () => {
    this.setState({
      isTextActive: true,
    });
  };

  handleLeaveSlideOrTraveller = () => {
    this.setState({
      isTextActive: false,
    });
  };

  handleSlideDragStart = (e: MouseOrTouchEvent) => {
    const event = isTouch(e) ? e.changedTouches[0] : e;
    if (event == null) {
      return;
    }

    this.setState({
      isTravellerMoving: false,
      isSlideMoving: true,
      slideMoveStartX: event.pageX,
    });

    this.attachDragEndListener();
  };

  handleSlideDrag(e: React.Touch | React.MouseEvent<SVGGElement> | MouseEvent) {
    const { slideMoveStartX, startX, endX, scaleValues } = this.state;
    const { x, width, travellerWidth, startIndex, endIndex, onChange, data, gap } = this.props;
    let delta = e.pageX - slideMoveStartX;

    if (delta > 0) {
      delta = Math.min(delta, x + width - travellerWidth - endX, x + width - travellerWidth - startX);
    } else if (delta < 0) {
      delta = Math.max(delta, x - startX, x - endX);
    }
    const newIndex = getIndex({
      startX: startX + delta,
      endX: endX + delta,
      data,
      gap,
      scaleValues,
    });

    if (newIndex.startIndex !== startIndex || newIndex.endIndex !== endIndex) {
      onChange(newIndex);
    }

    this.setState({
      startX: startX + delta,
      endX: endX + delta,
      slideMoveStartX: e.pageX,
    });
  }

  handleTravellerDragStart(id: BrushTravellerId, e: MouseOrTouchEvent) {
    const event = isTouch(e) ? e.changedTouches[0] : e;
    if (event == null) {
      return;
    }

    this.setState({
      isSlideMoving: false,
      isTravellerMoving: true,
      movingTravellerId: id,
      brushMoveStartX: event.pageX,
    });

    this.attachDragEndListener();
  }

  handleTravellerMove(e: React.Touch | React.MouseEvent<SVGGElement> | MouseEvent) {
    const { brushMoveStartX, movingTravellerId, endX, startX, scaleValues } = this.state;
    const prevValue = this.state[movingTravellerId];

    const { x, width, travellerWidth, onChange, gap, data } = this.props;
    const params = { startX: this.state.startX, endX: this.state.endX, data, gap, scaleValues };

    let delta = e.pageX - brushMoveStartX;
    if (delta > 0) {
      delta = Math.min(delta, x + width - travellerWidth - prevValue);
    } else if (delta < 0) {
      delta = Math.max(delta, x - prevValue);
    }

    params[movingTravellerId] = prevValue + delta;

    const newIndex = getIndex(params);
    const { startIndex, endIndex } = newIndex;
    const isFullGap = () => {
      const lastIndex = data.length - 1;
      if (
        (movingTravellerId === 'startX' && (endX > startX ? startIndex % gap === 0 : endIndex % gap === 0)) ||
        (endX < startX && endIndex === lastIndex) ||
        (movingTravellerId === 'endX' && (endX > startX ? endIndex % gap === 0 : startIndex % gap === 0)) ||
        (endX > startX && endIndex === lastIndex)
      ) {
        return true;
      }
      return false;
    };

    this.setState(
      // @ts-expect-error not sure why typescript is not happy with this, partial update is fine in React
      {
        [movingTravellerId]: prevValue + delta,
        brushMoveStartX: e.pageX,
      },
      () => {
        if (isFullGap()) {
          onChange(newIndex);
        }
      },
    );
  }

  handleTravellerMoveKeyboard = (direction: 1 | -1, id: BrushTravellerId) => {
    const { data, gap, startIndex, endIndex } = this.props;
    // scaleValues are a list of coordinates. For example: [65, 250, 435, 620, 805, 990].
    const { scaleValues, startX, endX } = this.state;
    // unless we search for the closest scaleValue to the current coordinate
    // we need to move travelers via index when using the keyboard.
    // The travellers can be dragged past each other, so the left one holds startIndex whatever its id.
    const otherX = id === 'startX' ? endX : startX;
    const isLeftTraveller = id === 'startX' ? startX <= endX : endX < startX;
    const currentIndex = isLeftTraveller ? startIndex : endIndex;

    // Step to the next index on the `gap` grid, as dragging does. The last index stays reachable.
    const steppedIndex = currentIndex + direction;
    const newIndex = Math.min(
      (direction > 0 ? Math.ceil(steppedIndex / gap) : Math.floor(steppedIndex / gap)) * gap,
      data.length - 1,
    );
    // undefined when the new index is outside of the data
    const newScaleValue = scaleValues[newIndex];
    if (newScaleValue == null || newIndex === currentIndex) {
      return;
    }

    // Prevent travellers from being on top of each other or overlapping
    if (isLeftTraveller ? newScaleValue >= otherX : newScaleValue <= otherX) {
      return;
    }

    this.setState(
      // @ts-expect-error not sure why typescript is not happy with this, partial update is fine in React
      {
        [id]: newScaleValue,
      },
      () => {
        this.props.onChange(
          getIndex({
            startX: this.state.startX,
            endX: this.state.endX,
            data,
            gap,
            scaleValues,
          }),
        );
      },
    );
  };

  render() {
    const { x, y, width, data, startIndex, endIndex } = this.props;
    const { startX, endX, isTextActive, isSlideMoving, isTravellerMoving, isTravellerFocused } = this.state;
    // The travellers can be dragged past each other, so the left one holds startIndex whatever its id.
    const isStartTravellerLeft = startX <= endX;

    return (
      <BrushLayout
        props={this.props}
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
        isActive={isTextActive || isSlideMoving || isTravellerMoving || isTravellerFocused}
        onLeaveWrapper={this.handleLeaveWrapper}
        onTouchMove={this.handleTouchMove}
        onEnterSlideOrTraveller={this.handleEnterSlideOrTraveller}
        onLeaveSlideOrTraveller={this.handleLeaveSlideOrTraveller}
        onSlideDragStart={this.handleSlideDragStart}
        travellerDragStartHandlers={this.travellerDragStartHandlers}
        onTravellerMoveKeyboard={this.handleTravellerMoveKeyboard}
        onTravellerFocusChange={this.handleTravellerFocusChange}
      />
    );
  }

  handleTravellerFocusChange = (isTravellerFocused: boolean) => {
    this.setState({ isTravellerFocused });
  };
}

function BrushInternal(props: BrushInternalProps) {
  const dispatch = useAppDispatch();
  const chartData = useChartData();
  const dataIndexes = useDataIndex();
  const onChangeFromContext = useContext(BrushUpdateDispatchContext);
  const onChangeFromProps = props.onChange;
  const { startIndex: startIndexFromProps, endIndex: endIndexFromProps } = props;

  useEffect(() => {
    /*
     * start and end index can be controlled from props, and we need them to stay up-to-date in the Redux state too.
     * `chartData` is also a dependency here: whenever the chart data changes, `chartDataSlice` may reset
     * `dataStartIndex` / `dataEndIndex` back to the full range. If the indices are controlled from props,
     * this effect re-applies them so a controlled Brush selection is never silently clobbered by a data update.
     */
    dispatch(setDataStartEndIndexes({ startIndex: startIndexFromProps, endIndex: endIndexFromProps }));
  }, [dispatch, endIndexFromProps, startIndexFromProps, chartData]);

  useBrushChartSynchronisation();

  const onChange = useCallback(
    (nextState: BrushStartEndIndex) => {
      if (nextState.startIndex !== dataIndexes?.startIndex || nextState.endIndex !== dataIndexes.endIndex) {
        onChangeFromContext?.(nextState);
        onChangeFromProps?.(nextState);
        dispatch(setDataStartEndIndexes(nextState));
      }
    },
    [onChangeFromProps, onChangeFromContext, dispatch, dataIndexes],
  );

  const brushDimensions = useAppSelector(selectBrushDimensions);
  if (brushDimensions == null || dataIndexes == null || chartData == null || !chartData.length) {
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
    onChange,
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
 * moves smoothly between data points instead of slicing the data.
 */
function BrushZoomMode(props: BrushInternalProps & { registration: BrushZoomRegistration }) {
  const { registration, travellerWidth } = props;
  const dispatch = useAppDispatch();
  const chartData = useChartData();
  const brushDimensions = useAppSelector(selectBrushDimensions);
  const [isTextActive, setIsTextActive] = useState(false);
  const [isTravellerFocused, setIsTravellerFocused] = useState(false);
  const onEnterSlideOrTraveller = useCallback(() => setIsTextActive(true), []);
  const onLeaveSlideOrTraveller = useCallback(() => setIsTextActive(false), []);
  const dataLength = chartData?.length ?? 0;
  const dataStartIndex = useAppSelector(state => state.chartData.dataStartIndex);
  const dataEndIndex = useAppSelector(state => state.chartData.dataEndIndex);

  useEffect(() => {
    /*
     * The viewport decides what the chart shows, so the chart keeps all of its data. This runs again
     * when something else slices it, such as a slicing Brush in a chart with the same `syncId`.
     */
    if (dataLength > 0 && (dataStartIndex !== 0 || dataEndIndex !== dataLength - 1)) {
      dispatch(setDataStartEndIndexes({ startIndex: 0, endIndex: dataLength - 1 }));
    }
  }, [dispatch, dataLength, dataStartIndex, dataEndIndex]);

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
 * In a chart with `ZoomAndPan`, the Brush edits the zoom viewport of the x axis instead of slicing the
 * data: its window follows the viewport however it changes, and dragging the window or its travellers
 * pans and zooms smoothly between data points, up to `maxZoom` of `ZoomAndPan`. The data stays whole,
 * so `startIndex`, `endIndex`, `gap`, `onChange` and `onDragEnd` have no effect there; read the
 * viewport with `useZoom` instead.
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
