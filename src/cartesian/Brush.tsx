import * as React from 'react';
import {
  KeyboardEvent,
  ReactElement,
  ReactNode,
  SVGAttributes,
  SVGProps,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Layer } from '../container/Layer';
import { Text } from '../component/Text';
import { getValueByDataKey } from '../util/ChartUtils';
import { isNumber, isNotNil } from '../util/DataUtils';
import { clsx } from '../util/clsx';
import { generatePrefixStyle } from '../util/CssPrefixUtils';
import { DataConsumer, Padding } from '../util/types';
import { useChartData } from '../context/chartDataContext';
import type { OnBrushUpdate } from '../context/brushUpdateContext';
import { useAppDispatch, useAppSelector } from '../state/hooks';
import { ChartData } from '../state/chartDataSlice';
import { setValueAxisFit } from '../state/zoomSlice';
import { useRegisterZoomAnimation } from '../animation/zoomAnimationRegistry';
import { zoomAwareAnimation } from '../animation/zoomAwareAnimation';
import { selectIsZoomSupported } from '../state/selectors/zoomSelectors';
import { valueAxisFit } from '../state/selectors/visibleDataSelectors';
import { BrushSettings, setBrushSettings } from '../state/brushSlice';
import { useUniqueId } from '../util/useUniqueId';
import { useBrushSelectionSynchronisation } from '../synchronisation/useChartSynchronisation';
import { PanoramaContextProvider } from '../context/PanoramaContext';
import { BrushPanoramaSurface } from '../container/RootSurface';
import { selectBrushDimensions } from '../state/selectors/brushSelectors';
import { ColorStyles2D, useThemeFillObject, withFillColor } from '../theme/themeFill';
import { useBackwardsCompatibleTheme } from '../theme/useBackwardsCompatibleTheme';
import { useRechartsTheme } from '../theme/RechartsThemeContext';
import { RequiresDefaultProps, resolveDefaultProps } from '../util/resolveDefaultProps';
import { svgPropertiesNoEvents } from '../util/svgPropertiesNoEvents';
import { RechartsFill } from '../fill/RechartsFill';
import { splitFill, useFillPaint } from '../fill/fillDefinitions';
import { getZIndexFromUnknown } from '../zIndex/getZIndexFromUnknown';
import { ZIndexLayer } from '../zIndex/ZIndexLayer';
import { BrushPointerEvent, BrushTravellerId, useBrushIndexes, useBrushWindow } from './useBrushWindow';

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
   *
   * Pass an object to give the start and end traveller separate labels that
   * stay the same as the values change. Any traveller without its own label
   * falls back to the generated label.
   *
   * @example <Brush ariaLabel={{ start: 'Start date', end: 'End date' }} />
   */
  ariaLabel?: string | { start?: string; end?: string };

  /**
   * Height of the brush in pixels.
   * If undefined, defaults to 40 for a horizontal brush.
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
   * How far an arrow key moves a traveller: to the next data index that is a multiple of `gap`, or to
   * the last one. Dragging is always smooth.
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
   * The zoom viewport starts from this data point, and moves to it when the prop changes to an index
   * the Brush does not already show. If the option is not set, the Brush keeps its first index when
   * data is added or removed.
   */
  startIndex?: number;
  /**
   * The default end index of brush.
   * If the option is not set, the end index will be calculated by the length of data.
   * When data is added or removed, an end on the last data point stays on the last data point,
   * and any other end keeps its index.
   *
   * The zoom viewport ends at this data point, and moves to it when the prop changes to an index the
   * Brush does not already show.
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
   * The handler of changing the active scope of brush. It receives the first and the last visible
   * data index whenever they change, whatever changed them: the Brush itself, a zoom gesture, `useZoom`,
   * a chart with the same `syncId`, or new data. It is not called for the initial indexes, nor for indexes that
   * `startIndex` and `endIndex` ask for.
   *
   * A bar counts as visible when part of it is. A viewport between two data points reports the one
   * nearest to its middle.
   */
  onChange?: OnBrushUpdate;
  /**
   * The handler called when the user finishes dragging a traveller or the
   * brush slide, receiving the first and the last visible data index.
   */
  onDragEnd?: OnBrushUpdate;
  /**
   * This prop has no effect: a drag continues outside of the brush until the pointer is released.
   *
   * @deprecated has no effect, remove it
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
  /**
   * Z-Index of this component and its children. The higher the value,
   * the more on top it will be rendered.
   * Components with higher zIndex will appear in front of components with lower zIndex.
   * If undefined or 0, the content is rendered in the default layer without portals.
   *
   * @since 3.12
   * @defaultValue 0
   * @see {@link https://recharts.github.io/en-US/guide/zIndex/ Z-Index and layers guide}
   */
  zIndex?: number;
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
  /**
   * Identifies this Brush in the store. Not the `id` prop, which users can repeat.
   */
  brushId: string;
  travellerStyleProps: BrushStyleProps;
  /**
   * The definition of the background fill object, if there is one.
   */
  fillDefinition?: ReactNode;
};

/**
 * What the travellers and the text read: the props, with the position and the selected indexes.
 */
type BrushLayoutProps = BrushInternalProps & {
  x: number;
  y: number;
  width: number;
  height: number;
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

function getTickLabels(
  data: ChartData,
  index: number,
  dataKey: Props['dataKey'],
  tickFormatter: BrushTickFormatter | undefined,
): { text: string | number; ariaText: string | undefined } {
  const value = getValueByDataKey(data[index], dataKey);
  const text = value === undefined ? index : value;
  if (typeof tickFormatter === 'function') {
    const formatted = tickFormatter(text, index);
    return { text: formatted, ariaText: String(formatted) };
  }
  const ariaText = getNameFromUnknown(data[index]) ?? (isNotNil(value) ? String(value) : undefined);
  return { text, ariaText };
}

function getAriaLabel(start: string | undefined, end: string | undefined): string | undefined {
  if (start == null || end == null) {
    return undefined;
  }
  return `Min value: ${start}, Max value: ${end}`;
}

function getTravellerAriaLabel(
  ariaLabel: Props['ariaLabel'],
  traveller: 'start' | 'end',
  start: string | undefined,
  end: string | undefined,
): string | undefined {
  const customLabel = typeof ariaLabel === 'string' ? ariaLabel : ariaLabel?.[traveller];
  return customLabel || getAriaLabel(start, end);
}

function TravellerLayer({
  otherProps,
  isFocused,
  travellerX,
  valueIndex,
  valueText,
  ariaLabel,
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
  /**
   * Whether this traveller had the keyboard focus last.
   */
  isFocused: boolean;
  valueText: string | undefined;
  ariaLabel: string | undefined;
  otherProps: BrushLayoutProps;
  onMouseEnter: (e: BrushPointerEvent) => void;
  onMouseLeave: (e: BrushPointerEvent) => void;
  onMouseDown: (e: BrushPointerEvent) => void;
  onTouchStart: (e: BrushPointerEvent) => void;
  onTravellerMoveKeyboard: (direction: -1 | 1, travellerId: BrushTravellerId) => void;
  onFocus: (id: BrushTravellerId) => void;
  onBlur: (id: BrushTravellerId) => void;
}) {
  const { y, x: xFromProps, travellerWidth, height, traveller, data, travellerStyleProps } = otherProps;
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

  const ref = useRef<SVGGElement>(null);
  const wasFocusedBeforeMount = useRef(isFocused);
  useLayoutEffect(() => {
    const element = ref.current;
    /*
     * Moving to another zIndex layer replaces the DOM elements, and the browser then drops the focus to the body.
     * If the focus is anywhere else, the user has moved on, so leave it there, and forget that the traveller had it:
     * a removed element does not always get a blur event.
     */
    if (!wasFocusedBeforeMount.current || element == null) {
      return;
    }
    const { activeElement, body } = element.ownerDocument;
    if (activeElement === body) {
      element.focus({ preventScroll: true });
    } else if (!element.contains(activeElement)) {
      onBlur(id);
    }
  }, [onBlur, id]);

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

  const handleFocus = useCallback(() => onFocus(id), [onFocus, id]);
  const handleBlur = useCallback(() => onBlur(id), [onBlur, id]);

  return (
    <Layer
      ref={ref}
      tabIndex={0}
      role="slider"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={data.length - 1}
      aria-valuenow={valueIndex}
      aria-valuetext={valueText}
      className="recharts-brush-traveller"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      onBlur={handleBlur}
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
  startText,
  endText,
  y,
  height,
  travellerWidth,
  stroke,
  startX,
  endX,
}: {
  startText: string | number;
  endText: string | number;
  y: number;
  height: number;
  travellerWidth: number;
  stroke: string | undefined;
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
      <Text textAnchor="end" verticalAnchor="middle" x={startX - offset} y={y + height / 2} {...attrs}>
        {startText}
      </Text>
      <Text textAnchor="start" verticalAnchor="middle" x={endX + travellerWidth + offset} y={y + height / 2} {...attrs}>
        {endText}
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
  onMouseEnter: (e: BrushPointerEvent) => void;
  onMouseLeave: (e: BrushPointerEvent) => void;
  onMouseDown: (e: BrushPointerEvent) => void;
  onTouchStart: (e: BrushPointerEvent) => void;
}) {
  const x = startX + travellerWidth;
  const width = Math.max(endX - startX - travellerWidth, 0);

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

/** Makes the value axis fit the visible data, as it did when the Brush sliced the data. The zoom gestures overrule it. */
function useFitValueAxis(): void {
  const dispatch = useAppDispatch();
  const hasValueAxisFit = useAppSelector(state => state.zoom.valueAxisFit != null);
  useLayoutEffect(() => {
    if (!hasValueAxisFit) {
      dispatch(setValueAxisFit(valueAxisFit));
    }
  }, [dispatch, hasValueAxisFit]);
}

const noData: ChartData = [];
const noDimensions = { x: 0, y: 0, width: 0, height: 0 };

function BrushInternal(props: BrushInternalProps) {
  const {
    brushId,
    className,
    children,
    dy,
    alwaysShowText,
    fill,
    fillDefinition,
    stroke,
    travellerWidth,
    tickFormatter,
    dataKey,
    gap,
    onChange,
    onDragEnd,
  } = props;
  const data = useChartData();
  const { x, y, width, height } = useAppSelector(state => selectBrushDimensions(state, brushId)) ?? noDimensions;
  const calculatedY = y + (dy ?? 0);
  const [isTextActive, setIsTextActive] = useState(false);
  const showText = useCallback(() => setIsTextActive(true), []);
  const hideText = useCallback(() => setIsTextActive(false), []);
  const [focusedTraveller, setFocusedTraveller] = useState<BrushTravellerId | null>(null);
  // Only the traveller that has the focus can give it up: the other one may have taken it in the meantime.
  const onBlur = useCallback(
    (id: BrushTravellerId) => setFocusedTraveller(current => (current === id ? null : current)),
    [],
  );

  useRegisterZoomAnimation(zoomAwareAnimation);
  useBrushSelectionSynchronisation();
  useFitValueAxis();
  useBrushIndexes({ startIndex: props.startIndex, endIndex: props.endIndex, onChange });
  const {
    startX,
    endX,
    leftIndex,
    rightIndex,
    isDragging,
    onSlideDragStart,
    travellerDragStartHandlers,
    onTravellerMoveKeyboard,
  } = useBrushWindow({ x, width: Math.max(width - travellerWidth, 0), gap, onDragEnd });

  const travellerProps = useMemo(
    (): BrushLayoutProps => ({
      ...props,
      x,
      y: calculatedY,
      width,
      height,
      data: data ?? noData,
      startIndex: leftIndex,
      endIndex: rightIndex,
    }),
    [props, x, calculatedY, width, height, data, leftIndex, rightIndex],
  );

  if (
    data == null ||
    data.length === 0 ||
    !isNumber(x) ||
    !isNumber(y) ||
    !isNumber(width) ||
    !isNumber(height) ||
    width <= 0 ||
    height <= 0
  ) {
    // The travellers are gone for good, unlike on a zIndex change, so their focus must not come back with them.
    if (focusedTraveller != null) {
      setFocusedTraveller(null);
    }
    return null;
  }

  const start = getTickLabels(data, leftIndex, dataKey, tickFormatter);
  const end = getTickLabels(data, rightIndex, dataKey, tickFormatter);
  const startAriaLabel = getTravellerAriaLabel(props.ariaLabel, 'start', start.ariaText, end.ariaText);
  const endAriaLabel = getTravellerAriaLabel(props.ariaLabel, 'end', start.ariaText, end.ariaText);
  const style = generatePrefixStyle('userSelect', 'none');

  return (
    <ZIndexLayer zIndex={getZIndexFromUnknown(props, 0)}>
      <Layer
        className={clsx('recharts-brush', className)}
        style={style}
        // A Brush can be placed over the plot area, where a drag on it must not start a zoom gesture of the chart too,
        // and where the pointer must not show the tooltip of the data behind it. The value tells the zoom gestures with
        // the 'brush' region which Brush is under the pointer.
        data-recharts-zoom-interaction-island={brushId}
        data-recharts-plot-overlay
      >
        {fillDefinition != null && <defs>{fillDefinition}</defs>}
        <Background x={x} y={calculatedY} width={width} height={height} fill={fill} stroke={stroke} />
        {React.Children.toArray(children).length > 0 && (
          <PanoramaContextProvider brushId={brushId}>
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
          onMouseEnter={showText}
          onMouseLeave={hideText}
          onMouseDown={onSlideDragStart}
          onTouchStart={onSlideDragStart}
        />
        <TravellerLayer
          travellerX={startX}
          valueIndex={leftIndex}
          valueText={start.ariaText}
          ariaLabel={startAriaLabel}
          id="startX"
          isFocused={focusedTraveller === 'startX'}
          otherProps={travellerProps}
          onMouseEnter={showText}
          onMouseLeave={hideText}
          onMouseDown={travellerDragStartHandlers.startX}
          onTouchStart={travellerDragStartHandlers.startX}
          onTravellerMoveKeyboard={onTravellerMoveKeyboard}
          onFocus={setFocusedTraveller}
          onBlur={onBlur}
        />
        <TravellerLayer
          travellerX={endX}
          valueIndex={rightIndex}
          valueText={end.ariaText}
          ariaLabel={endAriaLabel}
          id="endX"
          isFocused={focusedTraveller === 'endX'}
          otherProps={travellerProps}
          onMouseEnter={showText}
          onMouseLeave={hideText}
          onMouseDown={travellerDragStartHandlers.endX}
          onTouchStart={travellerDragStartHandlers.endX}
          onTravellerMoveKeyboard={onTravellerMoveKeyboard}
          onFocus={setFocusedTraveller}
          onBlur={onBlur}
        />
        {(isTextActive || isDragging || focusedTraveller != null || alwaysShowText) && (
          <BrushText
            startText={start.text}
            endText={end.text}
            y={calculatedY}
            height={height}
            travellerWidth={travellerWidth}
            stroke={stroke}
            startX={startX}
            endX={endX}
          />
        )}
      </Layer>
    </ZIndexLayer>
  );
}

function BrushSettingsDispatcher({ id, geometry }: { id: string; geometry: BrushSettings }): null {
  const dispatch = useAppDispatch();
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
  travellerWidth: 5,
  gap: 1,
  padding: { top: 1, right: 1, bottom: 1, left: 1 },
  alwaysShowText: false,
  zIndex: 0,
} as const satisfies Partial<Props>;

/**
 * Renders a scrollbar that allows the user to zoom and pan in the chart along its categorical axis: the XAxis, or the YAxis with `layout="vertical"`.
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
 * Dragging the window pans, and dragging its travellers zooms, smoothly between data points. `startIndex`
 * and `endIndex` move the viewport to whole data points, and `onChange` and `onDragEnd` report the first
 * and the last visible data index. Read the exact viewport with `useZoom`.
 *
 * When the Brush unmounts, the chart shows all the data again, unless something else can change the selection at that
 * moment: another Brush, `ZoomAndPan` with a gesture for the same axis, or a Brush in a chart with the same `syncId`.
 * Then the selection stays, also when `ZoomAndPan` unmounts later. Zoom set by `useZoom` stays too.
 *
 * A chart can have more than one Brush, each with its own place, size and preview. Brushes for the same axis show
 * and move the same viewport, so set `startIndex` and `endIndex` on only one of them.
 *
 * The value axis fits the visible data. Add `ZoomAndPan`, or one of its gestures such as `ZoomWheel`, to the
 * chart to keep the domain of all the data instead; the Brush then zooms in up to its `maxZoom`.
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
  const brushId = useUniqueId();
  const isZoomSupported = useAppSelector(selectIsZoomSupported);
  if (!isZoomSupported) {
    // There is no viewport to move, so do not show controls that do nothing, or reserve space for them.
    return null;
  }
  return (
    <>
      <BrushSettingsDispatcher id={brushId} geometry={geometry} />
      <BrushInternal
        {...props}
        brushId={brushId}
        travellerStyleProps={travellerStyleProps}
        fillDefinition={background.definition}
      />
    </>
  );
}
Brush.displayName = 'Brush';
