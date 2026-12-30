import * as React from 'react';
import { KeyboardEvent, ReactNode, SVGProps, useCallback, useState } from 'react';
import { Layer } from '../container/Layer';
import { Text } from '../component/Text';
import { isNumber } from '../util/DataUtils';
import { clsx } from '../util/clsx';
import { generatePrefixStyle } from '../util/CssPrefixUtils';
import { Padding } from '../util/types';
import { useAppDispatch, useAppSelector } from '../state/hooks';
import { selectChartOffsetInternal } from '../state/selectors/selectChartOffsetInternal';
import { selectIsZoomSupported } from '../state/selectors/zoomSelectors';
import { selectChartHeight, selectChartWidth, selectMargin } from '../state/selectors/containerSelectors';
import { mouseLeaveChart } from '../state/tooltipSlice';
import { AxisId, defaultAxisId } from '../state/cartesianAxisSlice';
import { useRegisterZoomAnimation } from '../animation/zoomAnimationRegistry';
import { zoomAwareAnimation } from '../animation/zoomAwareAnimation';
import { ColorStyles2D, useThemeFillObject, withFillColor } from '../theme/themeFill';
import { useBackwardsCompatibleTheme } from '../theme/useBackwardsCompatibleTheme';
import { useRechartsTheme } from '../theme/RechartsThemeContext';
import { RequiresDefaultProps, resolveDefaultProps } from '../util/resolveDefaultProps';
import { svgPropertiesNoEvents } from '../util/svgPropertiesNoEvents';
import { RechartsFill } from '../fill/RechartsFill';
import { splitFill, useFillPaint } from '../fill/fillDefinitions';
import { ZIndexLayer, ZIndexable } from '../zIndex/ZIndexLayer';
import { DefaultTraveller, OverviewBackground, TravellerProps } from './overviewPrimitives';
import { MinimapPreview } from './MinimapPreview';
import { MinimapPointerEvent, MinimapTravellerId, useMinimapWindow } from './useMinimapWindow';

const HORIZONTAL_TRAVELLER_STYLE = { cursor: 'col-resize', touchAction: 'none' as const };
const VERTICAL_TRAVELLER_STYLE = { cursor: 'row-resize', touchAction: 'none' as const };
const SLIDE_STYLE = { cursor: 'move', touchAction: 'none' as const };
const TEXT_ATTRS = { pointerEvents: 'none' as const };
const MINIMAP_LAYER_STYLE = { ...generatePrefixStyle('userSelect', 'none'), touchAction: 'none' as const };

/**
 * Which dimension a {@link Minimap} zooms and is drawn along.
 *
 * @experimental
 * @public
 */
export type MinimapAxis = 'x' | 'y';

type MinimapStyleProps = Pick<ColorStyles2D, 'fill' | 'stroke'>;

/**
 * Props for {@link Minimap}.
 *
 * @experimental
 * @public
 */
export interface MinimapProps
  extends Omit<SVGProps<SVGElement>, 'onChange' | 'onDragEnd' | 'ref' | 'fill'>, ZIndexable {
  /**
   * Which dimension the Minimap zooms and is drawn along.
   * Defaults to the chart's categorical axis: `'x'`, or `'y'` when `layout="vertical"`.
   */
  axis?: MinimapAxis;
  /**
   * The id of the XAxis whose direction these gestures follow: on a reversed axis, panning to the
   * right moves toward the start of the data. Pass it whenever that XAxis has an `xAxisId`
   * other than the default, even if it is the only one.
   * @defaultValue 0
   */
  xAxisId?: AxisId;
  /**
   * The id of the YAxis whose direction these controls follow. Pass it whenever that YAxis has a
   * `yAxisId` other than the default, even if it is the only one.
   * @defaultValue 0
   */
  yAxisId?: AxisId;
  /**
   * The x-coordinate of minimap.
   * If left undefined, it will be computed from the chart's offset and margins.
   */
  x?: number;
  /**
   * The y-coordinate of minimap.
   * If left undefined, it will be computed from the chart's offset and margins.
   */
  y?: number;
  /**
   * Width of the minimap in pixels.
   * If undefined, defaults to the chart width for `axis="x"` or `40` for `axis="y"`.
   */
  width?: number;
  /**
   * Height of the minimap in pixels.
   * If undefined, defaults to `40` for `axis="x"` or the chart height for `axis="y"`.
   */
  height?: number;
  /**
   * The fill of the minimap background: a color, or a {@link RechartsFill} object with an SVG definition,
   * such as a pattern or a gradient. The travellers use the plain color.
   */
  fill?: string | RechartsFill;
  /**
   * The width of each traveller.
   * @defaultValue 5
   */
  travellerWidth?: number;
  /**
   * Custom render function used to render each draggable handle
   * (the "traveller") at the start and end of the selection. Defaults to a
   * small rectangle with two lines.
   */
  traveller?: (props: TravellerProps) => React.ReactElement<SVGElement>;
  /**
   * Padding applied only to the small overview chart rendered inside the
   * minimap (via `children`) has no effect on the minimap's own position or size.
   * @defaultValue {"top":1,"right":1,"bottom":1,"left":1}
   */
  padding?: Padding;
  /**
   * The formatter function of ticks.
   */
  tickFormatter?: (value: unknown) => number | string;
  /**
   * When true, the start and end edge labels are always visible. By
   * default, they only appear while the user is interacting with the minimap
   * (dragging, hovering, or focused via keyboard).
   * @defaultValue false
   */
  alwaysShowText?: boolean;
  /**
   * Custom accessible label applied to the minimap's traveller handles.
   */
  ariaLabel?: string;
  /**
   * Preview graphical items rendered inside the Minimap over the full unzoomed domain.
   */
  children?: ReactNode;
}

type StringFillMinimapProps = Omit<MinimapProps, 'fill'> & { fill?: string };

type InternalProps = RequiresDefaultProps<StringFillMinimapProps, typeof defaultMinimapProps> & {
  travellerStyleProps: MinimapStyleProps;
  fillDefinition?: ReactNode;
};

const DEFAULT_THICKNESS = 40;

export const defaultMinimapProps = {
  xAxisId: defaultAxisId,
  yAxisId: defaultAxisId,
  travellerWidth: 5,
  padding: { top: 1, right: 1, bottom: 1, left: 1 },
  alwaysShowText: false,
  zIndex: 0,
} as const satisfies Partial<MinimapProps>;

const defaultLegacyMinimapThemeProps: MinimapStyleProps = {
  fill: '#fff',
  stroke: '#666',
};

function MinimapTravellerLayer({
  id,
  isHorizontal,
  position,
  x,
  y,
  width,
  height,
  travellerWidth,
  traveller,
  travellerStyleProps,
  ariaLabel,
  ariaValueNow,
  ariaValueText,
  svgProps,
  onMouseEnter,
  onMouseLeave,
  onMouseDown,
  onTouchStart,
  onKeyDown,
  onFocus,
  onBlur,
}: {
  id: MinimapTravellerId;
  isHorizontal: boolean;
  position: number;
  x: number;
  y: number;
  width: number;
  height: number;
  travellerWidth: number;
  traveller: ((props: TravellerProps) => React.ReactElement<SVGElement>) | undefined;
  travellerStyleProps: MinimapStyleProps;
  ariaLabel: string | undefined;
  ariaValueNow: number;
  ariaValueText: string;
  svgProps: SVGProps<SVGElement>;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onMouseDown: (event: MinimapPointerEvent) => void;
  onTouchStart: (event: MinimapPointerEvent) => void;
  onKeyDown: (event: KeyboardEvent<SVGGElement>) => void;
  onFocus: () => void;
  onBlur: () => void;
}) {
  const travellerProps: TravellerProps = {
    ...svgProps,
    x: isHorizontal ? Math.max(position, x) : x,
    y: isHorizontal ? y : Math.max(position, y),
    width: isHorizontal ? travellerWidth : width,
    height: isHorizontal ? height : travellerWidth,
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

  return (
    <Layer
      tabIndex={0}
      role="slider"
      aria-label={ariaLabel}
      aria-orientation={isHorizontal ? 'horizontal' : 'vertical'}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={ariaValueNow}
      aria-valuetext={ariaValueText}
      data-recharts-minimap-traveller={id}
      className="recharts-minimap-traveller"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
      style={isHorizontal ? HORIZONTAL_TRAVELLER_STYLE : VERTICAL_TRAVELLER_STYLE}
    >
      {typeof traveller === 'function' ? (
        traveller(customTravellerProps)
      ) : (
        <DefaultTraveller
          x={travellerProps.x}
          y={travellerProps.y}
          width={travellerProps.width}
          height={travellerProps.height}
          fill={travellerProps.fill}
          stroke={travellerProps.stroke}
          orientation={isHorizontal ? 'horizontal' : 'vertical'}
        />
      )}
    </Layer>
  );
}

function MinimapInternal(props: InternalProps) {
  const {
    axis: axisProp,
    xAxisId,
    yAxisId,
    x: xProp,
    y: yProp,
    width: widthProp,
    height: heightProp,
    padding,
    fill,
    fillDefinition,
    stroke,
    travellerWidth,
    traveller,
    travellerStyleProps,
    tickFormatter,
    alwaysShowText,
    ariaLabel,
    className,
    zIndex,
    children,
  } = props;

  const dispatch = useAppDispatch();
  useRegisterZoomAnimation(zoomAwareAnimation);
  const layout = useAppSelector(state => state.layout.layoutType) ?? 'horizontal';
  const offset = useAppSelector(selectChartOffsetInternal);
  const margin = useAppSelector(selectMargin);
  const chartWidth = useAppSelector(selectChartWidth) ?? 0;
  const chartHeight = useAppSelector(selectChartHeight) ?? 0;

  const axis: MinimapAxis = axisProp ?? (layout === 'vertical' ? 'y' : 'x');
  const isHorizontal = axis === 'x';
  const axisId = isHorizontal ? xAxisId : yAxisId;

  const defaultWidth = isHorizontal ? (offset?.width ?? 0) : DEFAULT_THICKNESS;
  const defaultHeight = isHorizontal ? DEFAULT_THICKNESS : (offset?.height ?? 0);
  const width = isNumber(widthProp) ? widthProp : defaultWidth;
  const height = isNumber(heightProp) ? heightProp : defaultHeight;
  const defaultX = isHorizontal
    ? (offset?.left ?? 0)
    : Math.max(0, Math.min((offset?.left ?? 0) + (offset?.width ?? 0), chartWidth - width - (margin?.right ?? 0)));
  const defaultY = isHorizontal
    ? Math.max(0, Math.min((offset?.top ?? 0) + (offset?.height ?? 0), chartHeight - height - (margin?.bottom ?? 0)))
    : (offset?.top ?? 0);
  const x = isNumber(xProp) ? xProp : defaultX;
  const y = isNumber(yProp) ? yProp : defaultY;

  const trackStart = isHorizontal ? x : y;
  const trackLength = Math.max((isHorizontal ? width : height) - travellerWidth, 0);

  const {
    startPos,
    endPos,
    startFraction,
    endFraction,
    startLabel,
    endLabel,
    isDragging,
    onSlideDragStart,
    travellerDragStartHandlers,
    onTravellerMoveKeyboard,
  } = useMinimapWindow({
    dimension: axis,
    axisId,
    start: trackStart,
    length: trackLength,
    tickFormatter,
  });

  const [isTextActive, setIsTextActive] = useState(false);
  const [isTravellerFocused, setIsTravellerFocused] = useState(false);
  const showText = useCallback(() => setIsTextActive(true), []);
  const hideText = useCallback(() => setIsTextActive(false), []);
  const onFocus = useCallback(() => setIsTravellerFocused(true), []);
  const onBlur = useCallback(() => setIsTravellerFocused(false), []);

  const clearChartTooltip = useCallback(
    (event: React.SyntheticEvent<SVGGElement>) => {
      event.stopPropagation();
      dispatch(mouseLeaveChart());
    },
    [dispatch],
  );

  const makeKeyDownHandler = useCallback(
    (id: MinimapTravellerId) => (event: KeyboardEvent<SVGGElement>) => {
      if (event.key === 'Home') {
        event.preventDefault();
        event.stopPropagation();
        onTravellerMoveKeyboard('home', id);
        return;
      }
      if (event.key === 'End') {
        event.preventDefault();
        event.stopPropagation();
        onTravellerMoveKeyboard('end', id);
        return;
      }
      const prevKey = isHorizontal ? 'ArrowLeft' : 'ArrowUp';
      const nextKey = isHorizontal ? 'ArrowRight' : 'ArrowDown';
      if (event.key === prevKey || event.key === nextKey) {
        event.preventDefault();
        event.stopPropagation();
        onTravellerMoveKeyboard(event.key === nextKey ? 1 : -1, id);
      }
    },
    [isHorizontal, onTravellerMoveKeyboard],
  );

  const handleStartKeyDown = useCallback(
    (event: KeyboardEvent<SVGGElement>) => makeKeyDownHandler('start')(event),
    [makeKeyDownHandler],
  );
  const handleEndKeyDown = useCallback(
    (event: KeyboardEvent<SVGGElement>) => makeKeyDownHandler('end')(event),
    [makeKeyDownHandler],
  );

  if (width <= 0 || height <= 0) {
    return null;
  }

  const svgProps = svgPropertiesNoEvents(props);
  const slideX = isHorizontal ? startPos + travellerWidth : x;
  const slideY = isHorizontal ? y : startPos + travellerWidth;
  const slideWidth = isHorizontal ? Math.max(endPos - startPos - travellerWidth, 0) : width;
  const slideHeight = isHorizontal ? height : Math.max(endPos - startPos - travellerWidth, 0);
  const textOffset = 5;
  const hasChildren = React.Children.toArray(children).length > 0;
  const showLabels = isTextActive || isDragging || isTravellerFocused || alwaysShowText;
  const startAriaLabel = ariaLabel ?? `Minimap ${axis} start handle`;
  const endAriaLabel = ariaLabel ?? `Minimap ${axis} end handle`;

  return (
    <ZIndexLayer zIndex={zIndex}>
      <Layer
        className={clsx('recharts-minimap', `recharts-minimap-${axis}`, className)}
        data-recharts-zoom-interaction-island=""
        style={MINIMAP_LAYER_STYLE}
        onMouseEnter={clearChartTooltip}
        onMouseMove={clearChartTooltip}
        onTouchStart={clearChartTooltip}
        onTouchMove={clearChartTooltip}
        onTouchEnd={clearChartTooltip}
        onClick={clearChartTooltip}
      >
        {fillDefinition != null && <defs>{fillDefinition}</defs>}
        <OverviewBackground x={x} y={y} width={width} height={height} fill={fill} stroke={stroke} />
        {hasChildren && (
          <MinimapPreview x={x} y={y} width={width} height={height} padding={padding}>
            {children}
          </MinimapPreview>
        )}
        <rect
          className="recharts-minimap-slide"
          onMouseEnter={showText}
          onMouseLeave={hideText}
          onMouseDown={onSlideDragStart}
          onTouchStart={onSlideDragStart}
          style={SLIDE_STYLE}
          stroke="none"
          fill={stroke}
          fillOpacity={0.2}
          x={slideX}
          y={slideY}
          width={slideWidth}
          height={slideHeight}
        />
        <MinimapTravellerLayer
          id="start"
          isHorizontal={isHorizontal}
          position={startPos}
          x={x}
          y={y}
          width={width}
          height={height}
          travellerWidth={travellerWidth}
          traveller={traveller}
          travellerStyleProps={travellerStyleProps}
          ariaLabel={startAriaLabel}
          ariaValueNow={Math.round(startFraction * 100)}
          ariaValueText={String(startLabel)}
          svgProps={svgProps}
          onMouseEnter={showText}
          onMouseLeave={hideText}
          onMouseDown={travellerDragStartHandlers.start}
          onTouchStart={travellerDragStartHandlers.start}
          onKeyDown={handleStartKeyDown}
          onFocus={onFocus}
          onBlur={onBlur}
        />
        <MinimapTravellerLayer
          id="end"
          isHorizontal={isHorizontal}
          position={endPos}
          x={x}
          y={y}
          width={width}
          height={height}
          travellerWidth={travellerWidth}
          traveller={traveller}
          travellerStyleProps={travellerStyleProps}
          ariaLabel={endAriaLabel}
          ariaValueNow={Math.round(endFraction * 100)}
          ariaValueText={String(endLabel)}
          svgProps={svgProps}
          onMouseEnter={showText}
          onMouseLeave={hideText}
          onMouseDown={travellerDragStartHandlers.end}
          onTouchStart={travellerDragStartHandlers.end}
          onKeyDown={handleEndKeyDown}
          onFocus={onFocus}
          onBlur={onBlur}
        />
        {showLabels && (
          <Layer className="recharts-minimap-texts">
            {isHorizontal ? (
              <>
                <Text
                  textAnchor="end"
                  verticalAnchor="middle"
                  x={startPos - textOffset}
                  y={y + height / 2}
                  fill={stroke}
                  {...TEXT_ATTRS}
                >
                  {startLabel}
                </Text>
                <Text
                  textAnchor="start"
                  verticalAnchor="middle"
                  x={endPos + travellerWidth + textOffset}
                  y={y + height / 2}
                  fill={stroke}
                  {...TEXT_ATTRS}
                >
                  {endLabel}
                </Text>
              </>
            ) : (
              <>
                <Text
                  textAnchor="middle"
                  verticalAnchor="end"
                  x={x + width / 2}
                  y={startPos - textOffset}
                  fill={stroke}
                  {...TEXT_ATTRS}
                >
                  {startLabel}
                </Text>
                <Text
                  textAnchor="middle"
                  verticalAnchor="start"
                  x={x + width / 2}
                  y={endPos + travellerWidth + textOffset}
                  fill={stroke}
                  {...TEXT_ATTRS}
                >
                  {endLabel}
                </Text>
              </>
            )}
          </Layer>
        )}
      </Layer>
    </ZIndexLayer>
  );
}

/**
 * Renders a zoom overview window for a cartesian chart along its `x` or `y` axis.
 * Dragging the window pans and dragging its handles zooms the chart's zoom viewport directly
 * without relying on data indexes.
 *
 * Works with or without `ZoomAndPan` in the chart, supports multiple Minimaps (e.g. one for `x`
 * and one for `y`) each with its own preview, and renders nothing in charts that cannot zoom.
 *
 * @consumes CartesianChartContext
 * @experimental
 * @public
 */
export function Minimap(propsWithFillObject: MinimapProps) {
  const outsideProps: StringFillMinimapProps = {
    ...propsWithFillObject,
    fill: splitFill(propsWithFillObject.fill).color,
  };
  const activeTheme = useRechartsTheme();
  const themeProps = useBackwardsCompatibleTheme<MinimapStyleProps>(
    theme => withFillColor(theme.brush),
    {
      fill: outsideProps.fill,
      stroke: outsideProps.stroke,
    },
    defaultLegacyMinimapThemeProps,
  );
  const themeFillObject = useThemeFillObject(theme => theme.brush);
  const background = useFillPaint(
    propsWithFillObject.fill ?? themeFillObject,
    themeProps.fill,
    'recharts-minimap-fill',
  );
  const props = resolveDefaultProps({ ...outsideProps, ...themeProps, fill: background.paint }, defaultMinimapProps);
  const travellerStyleProps: MinimapStyleProps =
    activeTheme == null
      ? themeProps
      : {
          fill: outsideProps.fill,
          stroke: outsideProps.stroke,
        };
  const isZoomSupported = useAppSelector(selectIsZoomSupported);
  if (!isZoomSupported) {
    return null;
  }
  return (
    <MinimapInternal {...props} travellerStyleProps={travellerStyleProps} fillDefinition={background.definition} />
  );
}
Minimap.displayName = 'Minimap';
