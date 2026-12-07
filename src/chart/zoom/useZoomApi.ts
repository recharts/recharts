import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useAppDispatch, useAppStateReader } from '../../state/hooks';
import { RechartsRootState } from '../../state/store';
import { setAxisViewport, setZoom, ZoomDimension } from '../../state/zoomSlice';
import { removeZoomGestureSettings, setZoomGestureSettings, ZoomGestureKind } from '../../state/zoomSettingsSlice';
import type { ZoomGestureSettings } from './zoomGestureSettings';
import { AxisId, defaultAxisId } from '../../state/cartesianAxisSlice';
import {
  selectBottomAxesOffset,
  selectChartOffsetInternal,
  selectLeftAxesOffset,
  selectRightAxesOffset,
  selectTopAxesOffset,
} from '../../state/selectors/selectChartOffsetInternal';
import { selectAxisRangeWithReverse } from '../../state/selectors/axisSelectors';
import { selectIsTooltipActive, selectActiveTooltipCoordinate } from '../../state/selectors/tooltipSelectors';
import { selectAllXAxes, selectAllYAxes } from '../../state/selectors/selectAllAxes';
import { selectSharedZoomLimits } from '../../state/selectors/zoomSelectors';
import { mouseMoveAction } from '../../state/mouseEventsMiddleware';
import { TooltipPortalContext } from '../../context/tooltipPortalContext';
import { useId } from '../../util/useId';
import { useIsPanorama } from '../../context/PanoramaContext';
import { AxisViewport, clampRatio, isRangeFlipped, viewportsEqual } from '../../util/zoom/viewport';
import { panDimension, resetDimensionWithLimits, selectDimension, zoomDimension } from '../../util/zoom/zoomActions';
import {
  axisIncludes,
  SelectionRect,
  ZOOM_SCROLLBAR_ATTR,
  ZoomGestureApi,
  ZoomGestureInstaller,
} from './ZoomGestureApi';

function primaryAxisId(axes: ReadonlyArray<{ id: AxisId }>): AxisId | undefined {
  return axes.some(axis => axis.id === defaultAxisId) ? defaultAxisId : axes[0]?.id;
}

/**
 * Whether a dimension's primary axis is "flipped": its pixel range runs from high to low, i.e. the
 * domain grows toward the top / left of the screen. See {@link isRangeFlipped}.
 */
function isDimensionFlipped(state: RechartsRootState, dimension: ZoomDimension): boolean {
  const axisType = dimension === 'x' ? 'xAxis' : 'yAxis';
  const id = primaryAxisId(dimension === 'x' ? selectAllXAxes(state) : selectAllYAxes(state));
  return id != null && isRangeFlipped(selectAxisRangeWithReverse(state, axisType, id, false));
}

function hasAxis(state: RechartsRootState, dimension: ZoomDimension): boolean {
  return (dimension === 'x' ? selectAllXAxes(state) : selectAllYAxes(state)).length > 0;
}

function scrollbarDimension(target: EventTarget | null | undefined): ZoomDimension | null {
  if (!(target instanceof Element)) {
    return null;
  }
  const value = target.closest(`[${ZOOM_SCROLLBAR_ATTR}]`)?.getAttribute(ZOOM_SCROLLBAR_ATTR);
  return value === 'x' || value === 'y' ? value : null;
}

function axisDimension(target: EventTarget | null | undefined): ZoomDimension | null {
  if (!(target instanceof Element)) {
    return null;
  }
  if (target.closest('.recharts-xAxis') != null) {
    return 'x';
  }
  if (target.closest('.recharts-yAxis') != null) {
    return 'y';
  }
  return null;
}

/**
 * Builds the {@link ZoomGestureApi} that every gesture talks to, or `null` until the chart wrapper
 * element is available.
 *
 * It does not subscribe to the store: every method reads the current state when it is called, so
 * the api object (and the gesture listeners built on it) stays stable while the chart zooms, and a
 * gesture that changes the viewport twice in one event sees its own first change.
 */
export function useZoomApi(setSelection: (rect: SelectionRect | null) => void): ZoomGestureApi | null {
  const element = useContext(TooltipPortalContext);
  const readState = useAppStateReader();
  const dispatch = useAppDispatch();

  return useMemo<ZoomGestureApi | null>(() => {
    if (element == null) {
      return null;
    }
    const offset = () => {
      const state = readState();
      return state == null ? undefined : selectChartOffsetInternal(state);
    };
    const moveViewport = (state: RechartsRootState, dimension: ZoomDimension, viewport: AxisViewport): boolean => {
      // The same comparison as the reducer, so that a change it would drop is not reported as one.
      if (viewportsEqual(state.zoom[dimension], viewport)) {
        return false;
      }
      dispatch(setAxisViewport({ dimension, viewport }));
      return true;
    };

    return {
      element,
      getOffset: offset,
      plotFractions: (clientX, clientY) => {
        const state = readState();
        const o = offset();
        if (state == null || o == null) {
          return null;
        }
        const rect = element.getBoundingClientRect();
        const fx = (clientX - rect.left - o.left) / o.width;
        const fy = (clientY - rect.top - o.top) / o.height;
        return {
          x: clampRatio(isDimensionFlipped(state, 'x') ? 1 - fx : fx),
          y: clampRatio(isDimensionFlipped(state, 'y') ? 1 - fy : fy),
        };
      },
      plotPixels: (clientX, clientY) => {
        const o = offset();
        if (o == null) {
          return null;
        }
        const rect = element.getBoundingClientRect();
        return {
          x: Math.min(Math.max(clientX - rect.left, o.left), o.left + o.width),
          y: Math.min(Math.max(clientY - rect.top, o.top), o.top + o.height),
        };
      },
      pointerRegion: (clientX, clientY, target) => {
        const scrollbar = scrollbarDimension(target);
        if (scrollbar != null) {
          return scrollbar === 'x' ? 'xScrollbar' : 'yScrollbar';
        }
        const state = readState();
        const axis = axisDimension(target);
        if (state != null && axis != null && hasAxis(state, axis)) {
          return axis === 'x' ? 'xAxis' : 'yAxis';
        }
        const o = offset();
        if (o == null) {
          return 'outside';
        }
        const rect = element.getBoundingClientRect();
        const px = clientX - rect.left;
        const py = clientY - rect.top;
        const plotRight = o.left + o.width;
        const plotBottom = o.top + o.height;
        if (px >= o.left && px <= plotRight && py >= o.top && py <= plotBottom) {
          return 'plot';
        }
        if (state == null) {
          return 'outside';
        }
        /*
         * The axis tick labels are rendered in their own z-index layer, outside the axis group, and
         * most of an axis band is empty SVG, so the event target cannot tell which axis the pointer
         * is over. Measure the bands from the axis sizes instead: they are the strips the axes
         * occupy around the plot. Margins around them stay outside, so the page still scrolls
         * there.
         */
        const topBand = selectTopAxesOffset(state);
        const bottomBand = selectBottomAxesOffset(state);
        const leftBand = selectLeftAxesOffset(state);
        const rightBand = selectRightAxesOffset(state);
        const inBand = (x0: number, x1: number, y0: number, y1: number): boolean =>
          px >= x0 && px <= x1 && py >= y0 && py <= y1;
        // The x axis bands span the plot plus the y axis corners, and the other way round.
        const bandLeft = o.left - leftBand;
        const bandRight = plotRight + rightBand;
        const bandTop = o.top - topBand;
        const bandBottom = plotBottom + bottomBand;
        if (inBand(bandLeft, bandRight, bandTop, o.top) || inBand(bandLeft, bandRight, plotBottom, bandBottom)) {
          return 'xAxis';
        }
        if (inBand(bandLeft, o.left, bandTop, bandBottom) || inBand(plotRight, bandRight, bandTop, bandBottom)) {
          return 'yAxis';
        }
        return 'outside';
      },
      zoomBy: (dimension, factor, plotFocus) => {
        const state = readState();
        if (state == null) {
          return false;
        }
        return moveViewport(
          state,
          dimension,
          zoomDimension(state.zoom[dimension], factor, plotFocus, selectSharedZoomLimits(state)),
        );
      },
      panBy: (dimension, delta) => {
        const state = readState();
        if (state == null) {
          return false;
        }
        // Screen right / down is positive; on a flipped axis that is toward the domain start.
        const sign = isDimensionFlipped(state, dimension) ? -1 : 1;
        return moveViewport(state, dimension, panDimension(state.zoom[dimension], sign * delta));
      },
      selectionToViewport: (dimension, from, to) => {
        const state = readState();
        return state == null ? null : selectDimension(state.zoom[dimension], from, to, selectSharedZoomLimits(state));
      },
      setAxisViewport: (dimension, viewport) => {
        dispatch(setAxisViewport({ dimension, viewport }));
      },
      reset: axis => {
        const state = readState();
        if (state == null) {
          return;
        }
        const floor = resetDimensionWithLimits(selectSharedZoomLimits(state));
        dispatch(
          setZoom({
            x: axisIncludes(axis, 'x') ? floor : state.zoom.x,
            y: axisIncludes(axis, 'y') ? floor : state.zoom.y,
          }),
        );
      },
      refreshPointer: (clientX, clientY) => {
        if (clientX != null && clientY != null) {
          dispatch(mouseMoveAction({ clientX, clientY, currentTarget: element }));
          return;
        }
        // A pan without a pointer event would freeze the cursor: re-dispatch a move at the active
        // tooltip coordinate, which follows its data point as the chart pans. Only an active tooltip:
        // the coordinate outlives the tooltip, and a move there would show it again.
        const state = readState();
        if (state == null || !selectIsTooltipActive(state)) {
          return;
        }
        const coordinate = selectActiveTooltipCoordinate(state);
        if (coordinate == null) {
          return;
        }
        // Apply the CSS scale of the chart, as getRelativeCoordinate divides it out of client coordinates.
        const rect = element.getBoundingClientRect();
        const scaleX = element.offsetWidth > 0 ? rect.width / element.offsetWidth : 1;
        const scaleY = element.offsetHeight > 0 ? rect.height / element.offsetHeight : 1;
        dispatch(
          mouseMoveAction({
            clientX: rect.left + coordinate.x * scaleX,
            clientY: rect.top + coordinate.y * scaleY,
            currentTarget: element,
          }),
        );
      },
      setSelection,
    };
  }, [element, readState, dispatch, setSelection]);
}

/**
 * Installs one gesture on the chart for as long as the calling component is mounted, and returns the
 * drag selection rectangle the gesture currently shows (or `null`). Inert on the Brush panorama.
 *
 * `config` may change on every render: the gesture reads the latest value at event time, so a new
 * config object never re-installs the listeners or interrupts a gesture in progress.
 */
export function useZoomGesture<Config>(installer: ZoomGestureInstaller<Config>, config: Config): SelectionRect | null {
  const [selection, setSelection] = useState<SelectionRect | null>(null);
  const api = useZoomApi(setSelection);
  const isPanorama = useIsPanorama();
  const configRef = useRef(config);
  configRef.current = config;

  useEffect(() => {
    if (api == null || isPanorama) {
      return undefined;
    }
    return installer(api, () => configRef.current);
  }, [api, installer, isPanorama]);

  return selection;
}

/**
 * Registers the settings of an installed gesture in the store for as long as the calling component
 * is mounted, so the chart and the zoom hooks can read which gestures are installed and how they
 * are bound. Like the gestures themselves, it is inert on the Brush panorama. `settings` should be
 * memoized: a new object registers again.
 *
 * Each call registers under an id of its own, so when two components install the same gesture,
 * removing one leaves the other's settings registered.
 */
export function useZoomGestureRegistration<Kind extends ZoomGestureKind>(
  kind: Kind,
  settings: NonNullable<ZoomGestureSettings[Kind]>,
): void {
  const id = useId();
  const dispatch = useAppDispatch();
  const isPanorama = useIsPanorama();

  useEffect(() => {
    if (isPanorama) {
      return undefined;
    }
    dispatch(setZoomGestureSettings({ id, kind, settings }));
    return () => {
      dispatch(removeZoomGestureSettings(id));
    };
  }, [dispatch, id, isPanorama, kind, settings]);
}
