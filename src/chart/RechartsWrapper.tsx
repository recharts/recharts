import * as React from 'react';
import {
  CSSProperties,
  forwardRef,
  HTMLAttributes,
  MutableRefObject,
  ReactNode,
  Ref,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { clsx } from '../util/clsx';
import { mouseLeaveChart } from '../state/tooltipSlice';
import { useAppDispatch, useAppSelector } from '../state/hooks';
import { selectTooltipEventType } from '../state/selectors/selectTooltipEventType';
import { mouseClickAction, mouseMoveAction } from '../state/mouseEventsMiddleware';
import { useSynchronisedEventsFromOtherCharts } from '../synchronisation/useChartSynchronisation';
import { focusAction, keyDownAction, blurAction } from '../state/keyboardEventsMiddleware';
import { useReportScale } from '../util/useReportScale';
import { ExternalMouseEvents } from './types';
import { externalEventAction } from '../state/externalEventsMiddleware';
import { isPenPanTouch, touchEventAction, touchStartAction } from '../state/touchEventsMiddleware';
import { ChartElementContext, createChartElementHost, MutableChartElementHost } from '../context/chartElementContext';
import { TooltipPortalContext } from '../context/tooltipPortalContext';
import { LegendPortalContext } from '../context/legendPortalContext';
import { ReportChartSize } from '../context/chartLayoutContext';
import { useResponsiveContainerContext } from '../component/ResponsiveContainer';
import { Percent, Size } from '../util/types';
import { useRechartsTheme } from '../theme/RechartsThemeContext';
import { getElementSize, useElementSize } from '../util/useElementSize';

export type RechartsWrapperProps = ExternalMouseEvents & {
  children: ReactNode;
  width: number | Percent | undefined;
  height: number | Percent | undefined;
  /**
   * If true, then it will listen to container size changes and adapt the SVG chart accordingly.
   * If false, then it renders the chart at the specified width and height and will stay that way
   * even if the container size changes.
   */
  responsive: boolean;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLDivElement>;
  /**
   * Treemap is special snowflake that handles its own mouse events so
   * here is a flag to disable the dispatching of mouse events from RechartsWrapper.
   * If false, then this disables mouse click and touch event dispatching.
   * Mouse move events are still dispatched because they are needed for tooltip synchronization.
   * @default true
   */
  dispatchTouchEvents?: boolean;
};

/**
 * Chart elements such as a Brush or axis labels can be placed over the plot area. The pointer is then not pointing
 * at the data behind them, so it should not show the tooltip there. Any element with this attribute is treated so.
 * This attribute is a public behavior hook: custom elements may use it to ask for this behavior.
 */
function isOnPlotOverlay(target: EventTarget | null | undefined): boolean {
  return target instanceof Element && target.closest('[data-recharts-plot-overlay]') != null;
}

/**
 * The target of a touch is the element where it started, even after the finger moves away from it.
 * A finger that started on a draggable overlay, such as the Brush, is dragging it wherever it moves.
 * Otherwise only the element that is under the finger now matters.
 */
function isTouchOnPlotOverlay(e: React.TouchEvent<HTMLDivElement>): boolean {
  if (
    isOnPlotOverlay(e.target) &&
    e.target instanceof Element &&
    e.target.closest('[data-recharts-zoom-interaction-island]') != null
  ) {
    return true;
  }
  const touch = e.touches?.[0];
  return (
    touch != null && isOnPlotOverlay(e.currentTarget.ownerDocument.elementFromPoint?.(touch.clientX, touch.clientY))
  );
}

const EventSynchronizer = (): ReactNode => {
  useSynchronisedEventsFromOtherCharts();
  return null;
};

function getNumberOrZero(value: number | string | undefined): number {
  if (typeof value === 'number') {
    return value;
  }
  if (typeof value === 'string') {
    const parsed = parseFloat(value);
    if (!Number.isNaN(parsed)) {
      return parsed;
    }
  }
  return 0;
}

type WrapperDivProps = HTMLAttributes<HTMLDivElement> & {
  width: number | string | undefined;
  height: number | string | undefined;
};

type MeasuredDivProps = WrapperDivProps & {
  /**
   * If true, measures again whenever the div resizes. If false, measures once when the div mounts.
   */
  observe: boolean;
  /**
   * The width to report before the first measurement.
   */
  initialWidth: number;
  /**
   * The height to report before the first measurement.
   */
  initialHeight: number;
  /**
   * Called with the measured size every time the div resizes. Only if `observe` is true.
   */
  onMeasure?: (size: Size) => void;
};

/**
 * Renders the wrapper div, measures its content box, and reports that as the chart size.
 */
const MeasuredDiv = forwardRef<HTMLDivElement, MeasuredDivProps>(
  ({ observe, initialWidth, initialHeight, onMeasure, ...props }: MeasuredDivProps, ref): ReactNode => {
    const [size, setMeasuredElement] = useElementSize({
      box: 'content-box',
      initialSize: { width: initialWidth, height: initialHeight },
      observe,
      // Without ResizeObserver (for example in jsdom) keep the size from props instead of measuring zero
      measureWithoutResizeObserver: false,
      onResize: onMeasure,
    });

    const innerRef = useCallback(
      (node: HTMLDivElement | null) => {
        if (typeof ref === 'function') {
          ref(node);
        }
        setMeasuredElement(node);
      },
      [ref, setMeasuredElement],
    );

    return (
      <>
        <ReportChartSize width={size.width} height={size.height} />
        <div ref={innerRef} {...props} />
      </>
    );
  },
);

function hasOnlyOneSide({ width, height }: Size): boolean {
  return width > 0 !== height > 0;
}

const ResponsiveDiv = forwardRef<HTMLDivElement, WrapperDivProps>((props: WrapperDivProps, ref): ReactNode => {
  /*
   * A responsive chart takes its size from the wrapper, so the wrapper must not get its size from the chart.
   * Otherwise a flex or grid parent makes room for the SVG that is already there: it gets taller when
   * the chart gets wider, because the SVG keeps its aspect ratio, and it never gets shorter again.
   *
   * A wrapper that is left without a width or a height that way has nothing else to get it from, for example
   * `height: 100%` in a parent without a height. There the SVG has to keep the space.
   * Both are zero if the chart is hidden, and that says nothing about the layout.
   */
  const [isContained, setIsContained] = useState(true);
  const onMeasure = useCallback((size: Size) => {
    if (hasOnlyOneSide(size)) {
      setIsContained(false);
    }
  }, []);
  const elementRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (typeof ref === 'function') {
        ref(node);
      }
      elementRef.current = node;
    },
    [ref],
  );
  useLayoutEffect(() => {
    // The SVG doesn't keep the space either if the parent is closed, for example a sidebar without a width.
    if (
      !isContained &&
      elementRef.current != null &&
      hasOnlyOneSide(getElementSize(elementRef.current, 'content-box'))
    ) {
      setIsContained(true);
    }
  }, [isContained]);
  const style = useMemo<CSSProperties>(
    () => ({ contain: isContained ? 'size' : undefined, ...props.style }),
    [isContained, props.style],
  );

  return (
    <MeasuredDiv
      {...props}
      ref={innerRef}
      style={style}
      observe
      initialWidth={getNumberOrZero(props.style?.width)}
      initialHeight={getNumberOrZero(props.style?.height)}
      onMeasure={onMeasure}
    />
  );
});

const ReadSizeOnceDiv = forwardRef<HTMLDivElement, WrapperDivProps>((props: WrapperDivProps, ref): ReactNode => (
  <MeasuredDiv
    {...props}
    ref={ref}
    observe={false}
    initialWidth={getNumberOrZero(props.width)}
    initialHeight={getNumberOrZero(props.height)}
  />
));

type StaticDivProps = HTMLAttributes<HTMLDivElement> & {
  width: number;
  height: number;
};

/**
 * Is the given event target the chart's own surface?
 *
 * The main chart surface is the element that the keyboard accessibility layer makes focusable, and
 * Sankey renders its own surface the same way. The default legend also renders a surface of its
 * own, but that one is not focusable and never receives a key event.
 *
 * @param target the `target` of a keyboard event
 * @returns true when the event was aimed at the chart surface
 */
function isChartSurface(target: EventTarget | null): boolean {
  return target instanceof Element && target.matches('svg.recharts-surface');
}

const StaticDiv = forwardRef<HTMLDivElement, StaticDivProps>((props: StaticDivProps, ref): ReactNode => {
  const { width, height } = props;

  return (
    <>
      <ReportChartSize width={width} height={height} />
      <div ref={ref} {...props} />
    </>
  );
});

const NonResponsiveDiv = forwardRef<HTMLDivElement, WrapperDivProps>((props: WrapperDivProps, ref): ReactNode => {
  const { width, height } = props;
  // When width or height are percentages or CSS short names, read size from DOM once
  if (typeof width === 'string' || typeof height === 'string') {
    return <ReadSizeOnceDiv {...props} ref={ref} />;
  }
  // When both are numbers, use them directly
  if (typeof width === 'number' && typeof height === 'number') {
    return <StaticDiv {...props} width={width} height={height} ref={ref} />;
  }
  // When width/height are undefined, render wrapper div without reporting size
  // This results in no SVG being rendered (intentional for backwards compatibility)
  return (
    <>
      <ReportChartSize width={width} height={height} />
      <div ref={ref} {...props} />
    </>
  );
});

function getWrapperDivComponent(responsive: boolean) {
  return responsive ? ResponsiveDiv : NonResponsiveDiv;
}

export const RechartsWrapper = forwardRef<HTMLDivElement | null, RechartsWrapperProps>(
  (props: RechartsWrapperProps, ref: Ref<HTMLDivElement | null>) => {
    const {
      children,
      className,
      height: heightFromProps,
      onClick,
      onContextMenu,
      onDoubleClick,
      onMouseDown,
      onMouseEnter,
      onMouseLeave,
      onMouseMove,
      onMouseUp,
      onTouchEnd,
      onTouchMove,
      onTouchStart,
      style,
      width: widthFromProps,
      responsive,
      dispatchTouchEvents = true,
    } = props;
    const containerRef: MutableRefObject<HTMLDivElement | null> = useRef<HTMLDivElement>(null);
    const chartElementHostRef = useRef<MutableChartElementHost | null>(null);
    if (chartElementHostRef.current == null) {
      chartElementHostRef.current = createChartElementHost();
    }
    const chartElementHost = chartElementHostRef.current;
    const dispatch = useAppDispatch();
    const usesAxisHover = useAppSelector(
      state =>
        state.tooltip.settings.trigger === 'hover' &&
        selectTooltipEventType(state, state.tooltip.settings.shared) === 'axis',
    );
    const touchTap = useRef<AbortController | null>(null);
    useEffect(() => {
      return () => {
        touchTap.current?.abort();
        touchTap.current = null;
      };
    }, []);
    const accessibilityLayerIsEnabled = useAppSelector(state => state.rootProps.accessibilityLayer !== false);
    const [tooltipPortal, setTooltipPortal] = useState<HTMLElement | null>(null);
    const [legendPortal, setLegendPortal] = useState<HTMLElement | null>(null);

    const setScaleRef = useReportScale();
    const theme = useRechartsTheme();

    const responsiveContainerCalculations = useResponsiveContainerContext();
    const width = responsiveContainerCalculations?.width > 0 ? responsiveContainerCalculations.width : widthFromProps;
    const height =
      responsiveContainerCalculations?.height > 0 ? responsiveContainerCalculations.height : heightFromProps;

    const innerRef = useCallback(
      (node: HTMLDivElement | null) => {
        setScaleRef(node);
        if (typeof ref === 'function') {
          ref(node);
        }
        if (node != null) {
          setTooltipPortal(node);
          setLegendPortal(node);
          containerRef.current = node;
        }
        chartElementHost.setElement(node);
      },
      [setScaleRef, ref, setTooltipPortal, setLegendPortal, chartElementHost],
    );

    const myOnClick = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        if (isOnPlotOverlay(e.target)) {
          dispatch(externalEventAction({ handler: onClick, reactEvent: e }));
          return;
        }
        if (usesAxisHover && 'pointerType' in e.nativeEvent && e.nativeEvent.pointerType === 'touch') {
          // A tap can generate a mouseleave as the browser restores the mouse cursor's hover target.
          // Keep the tapped value until a pointer interaction outside the chart.
          const chart = e.currentTarget;
          touchTap.current?.abort();
          const controller = new AbortController();
          touchTap.current = controller;
          const releaseTap = (event: PointerEvent) => {
            if (event.composedPath().includes(chart)) {
              return;
            }
            controller.abort();
            touchTap.current = null;
            dispatch(mouseLeaveChart());
          };
          const options = { capture: true, signal: controller.signal };
          chart.ownerDocument.addEventListener('pointerdown', releaseTap, options);
          chart.ownerDocument.addEventListener('pointermove', releaseTap, options);
        }
        dispatch(mouseClickAction(e));
        dispatch(externalEventAction({ handler: onClick, reactEvent: e }));
      },
      [dispatch, onClick, usesAxisHover],
    );

    const myOnMouseEnter = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        // Prevented while a pen pans the chart, as for mousemove below.
        if (!e.defaultPrevented) {
          dispatch(isOnPlotOverlay(e.target) ? mouseLeaveChart() : mouseMoveAction(e));
        }
        dispatch(externalEventAction({ handler: onMouseEnter, reactEvent: e }));
      },
      [dispatch, onMouseEnter],
    );

    const myOnMouseLeave = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        if (!touchTap.current) {
          dispatch(mouseLeaveChart());
        }
        dispatch(externalEventAction({ handler: onMouseLeave, reactEvent: e }));
      },
      [dispatch, onMouseLeave],
    );

    const myOnMouseMove = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        // A move whose default is already prevented was handled closer to the target, such as by the
        // zoom pointer gesture while it pans, so it is not a tooltip move.
        if (!e.defaultPrevented) {
          dispatch(isOnPlotOverlay(e.target) ? mouseLeaveChart() : mouseMoveAction(e));
        }
        dispatch(externalEventAction({ handler: onMouseMove, reactEvent: e }));
      },
      [dispatch, onMouseMove],
    );

    const onFocus = useCallback(() => {
      dispatch(focusAction());
    }, [dispatch]);

    const onBlur = useCallback(() => {
      dispatch(blurAction());
    }, [dispatch]);

    const onKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLDivElement>) => {
        // The keyboard accessibility layer moves the tooltip on these keys, so consume their browser
        // default (page scroll on Safari) instead of letting both happen. When the layer is off the
        // middleware ignores the key, so leave the default untouched.
        //
        // Only consume the default when the key was aimed at the chart's own surface, because that is
        // the element the accessibility layer makes focusable. The wrapper also hosts custom children
        // (a custom legend, a custom tooltip, <Customized>) whose buttons, links and inputs live
        // inside this same div; swallowing Enter there would stop a focused button from activating.
        //
        // With Alt, Ctrl or Meta held the key is a browser or OS shortcut (Alt+ArrowLeft goes back,
        // Cmd+ArrowLeft too on macOS), so leave it alone entirely: no preventDefault and no tooltip move.
        //
        // A key whose default is already prevented was handled by a listener closer to the target,
        // such as the zoom keyboard gesture panning on Shift + arrow, so it is not a tooltip move.
        if (e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) {
          return;
        }
        if (
          accessibilityLayerIsEnabled &&
          isChartSurface(e.target) &&
          (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Enter')
        ) {
          e.preventDefault();
        }
        dispatch(keyDownAction(e.key));
      },
      [dispatch, accessibilityLayerIsEnabled],
    );

    const myOnContextMenu = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        dispatch(externalEventAction({ handler: onContextMenu, reactEvent: e }));
      },
      [dispatch, onContextMenu],
    );

    const myOnDoubleClick = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        dispatch(externalEventAction({ handler: onDoubleClick, reactEvent: e }));
      },
      [dispatch, onDoubleClick],
    );

    const myOnMouseDown = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        dispatch(externalEventAction({ handler: onMouseDown, reactEvent: e }));
      },
      [dispatch, onMouseDown],
    );

    const myOnMouseUp = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        dispatch(externalEventAction({ handler: onMouseUp, reactEvent: e }));
      },
      [dispatch, onMouseUp],
    );

    const myOnTouchStart = useCallback(
      (e: React.TouchEvent<HTMLDivElement>) => {
        if (dispatchTouchEvents) {
          dispatch(touchStartAction(e.touches.length));
        }
        dispatch(externalEventAction({ handler: onTouchStart, reactEvent: e }));
      },
      [dispatch, dispatchTouchEvents, onTouchStart],
    );

    /*
     * onTouchMove is special because it behaves different from mouse events.
     * Mouse events have 'enter' + 'leave' combo that notify us when the mouse is over
     * a certain element. Touch events don't have that; touch only gives us
     * start (finger down), end (finger up) and move (finger moving).
     * So we need to figure out which element the user is touching
     * ourselves. Fortunately, there's a convenient method for that:
     * https://developer.mozilla.org/en-US/docs/Web/API/Document/elementFromPoint
     */
    const myOnTouchMove = useCallback(
      (e: React.TouchEvent<HTMLDivElement>) => {
        if (dispatchTouchEvents && !isPenPanTouch(e.nativeEvent)) {
          const onOverlay = isTouchOnPlotOverlay(e);
          // The middleware shows no tooltip for two fingers, but it must know about them even over an overlay.
          if (!onOverlay || e.touches?.length > 1) {
            dispatch(touchEventAction(e));
          }
          if (onOverlay) {
            dispatch(mouseLeaveChart());
          }
        }
        dispatch(externalEventAction({ handler: onTouchMove, reactEvent: e }));
      },
      [dispatch, dispatchTouchEvents, onTouchMove],
    );

    const myOnTouchEnd = useCallback(
      (e: React.TouchEvent<HTMLDivElement>) => {
        dispatch(externalEventAction({ handler: onTouchEnd, reactEvent: e }));
      },
      [dispatch, onTouchEnd],
    );

    const WrapperDiv = getWrapperDivComponent(responsive);

    return (
      <TooltipPortalContext.Provider value={tooltipPortal}>
        <LegendPortalContext.Provider value={legendPortal}>
          <WrapperDiv
            width={width ?? style?.width ?? theme?.chart?.width}
            height={height ?? style?.height ?? theme?.chart?.height}
            className={clsx('recharts-wrapper', className)}
            style={{
              position: 'relative',
              cursor: 'default',
              /*
               * The theme overrides the defaults above, but not an explicit size or style.
               * The size is only included if it is set, so that `undefined` does not erase a size from the theme.
               */
              ...theme?.chart,
              ...(width == null ? {} : { width }),
              ...(height == null ? {} : { height }),
              ...style,
            }}
            onClick={myOnClick}
            onContextMenu={myOnContextMenu}
            onDoubleClick={myOnDoubleClick}
            onFocus={onFocus}
            onBlur={onBlur}
            onKeyDown={onKeyDown}
            onMouseDown={myOnMouseDown}
            onMouseEnter={myOnMouseEnter}
            onMouseLeave={myOnMouseLeave}
            onMouseMove={myOnMouseMove}
            onMouseUp={myOnMouseUp}
            onTouchEnd={myOnTouchEnd}
            onTouchMove={myOnTouchMove}
            onTouchStart={myOnTouchStart}
            ref={innerRef}
          >
            <ChartElementContext.Provider value={chartElementHost}>
              <EventSynchronizer />
              {children}
            </ChartElementContext.Provider>
          </WrapperDiv>
        </LegendPortalContext.Provider>
      </TooltipPortalContext.Provider>
    );
  },
);
