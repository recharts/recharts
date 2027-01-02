import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { isEqual } from 'es-toolkit';
import { useAppDispatch, useAppStateReader } from '../../state/hooks';
import { RechartsRootState } from '../../state/store';
import {
  removeZoomGestureRegistration,
  setAxisViewport,
  setZoom,
  setZoomGestureRegistration,
  ZoomDimension,
  ZoomGestureKind,
} from '../../state/zoomSlice';
import type { ZoomGestureSettings } from './zoomGestureSettings';
import type { AxisId } from '../../state/cartesianAxisSlice';
import {
  selectBottomAxesOffset,
  selectChartOffsetInternal,
  selectLeftAxesOffset,
  selectRightAxesOffset,
  selectTopAxesOffset,
} from '../../state/selectors/selectChartOffsetInternal';
import { selectAxisRangeWithReverse, selectCategoricalDimension } from '../../state/selectors/axisSelectors';
import { selectBrushDimensions } from '../../state/selectors/brushSelectors';
import { selectIsTooltipActive, selectActiveTooltipCoordinate } from '../../state/selectors/tooltipSelectors';
import { selectAllXAxes, selectAllYAxes } from '../../state/selectors/selectAllAxes';
import { mouseMoveAction } from '../../state/mouseEventsMiddleware';
import { mouseLeaveChart } from '../../state/tooltipSlice';
import { getHtmlElementScale } from '../../util/getRelativeCoordinate';
import { useChartElementHost } from '../../context/chartElementContext';
import { useId } from '../../util/useId';
import { useIsPanorama } from '../../context/PanoramaContext';
import {
  AxisViewport,
  changedZoomViewport,
  FULL_VIEWPORT,
  getViewportWidth,
  viewportsEqual,
} from '../../util/zoom/viewport';
import { clampRatio, clampViewport, isRangeFlipped } from '../../util/zoom/viewportMath';
import { panDimension, selectDimension, zoomDimension } from '../../util/zoom/zoomActions';
import { axisIncludes, SelectionRect, ZoomGestureApi, ZoomGestureInstaller } from './ZoomGestureApi';

/**
 * The axes whose direction the zoom gestures follow: one XAxis for the x dimension and one YAxis
 * for the y dimension.
 */
export type ZoomAxisIds = {
  readonly xAxisId: AxisId;
  readonly yAxisId: AxisId;
};

/**
 * Whether the axis `axisId` of a dimension is "flipped": its pixel range runs from high to low, i.e. the
 * domain grows toward the top / left of the screen. See {@link isRangeFlipped}.
 */
export function isDimensionFlipped(state: RechartsRootState, dimension: ZoomDimension, axisId: AxisId): boolean {
  const axisType = dimension === 'x' ? 'xAxis' : 'yAxis';
  return isRangeFlipped(selectAxisRangeWithReverse(state, axisType, axisId, false));
}

function hasAxis(state: RechartsRootState, dimension: ZoomDimension): boolean {
  return (dimension === 'x' ? selectAllXAxes(state) : selectAllYAxes(state)).length > 0;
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

const INTERACTION_ISLAND_ATTRIBUTE = 'data-recharts-zoom-interaction-island';

/** The id of the Brush that an element belongs to, or `null`. A Brush is an interaction island with its id as the value. */
function brushIdOf(state: RechartsRootState, target: EventTarget | null | undefined): string | null {
  if (!(target instanceof Element)) {
    return null;
  }
  const islandId = target.closest(`[${INTERACTION_ISLAND_ATTRIBUTE}]`)?.getAttribute(INTERACTION_ISLAND_ATTRIBUTE);
  return state.brush.find(({ id }) => id === islandId)?.id ?? null;
}

function createZoomGestureApi(
  element: HTMLElement,
  readState: () => RechartsRootState | undefined,
  dispatch: ReturnType<typeof useAppDispatch>,
  setSelection: (rect: SelectionRect | null) => void,
  getMaxZoom: () => number,
  { xAxisId, yAxisId }: ZoomAxisIds,
): ZoomGestureApi {
  const isFlipped = (state: RechartsRootState, dimension: ZoomDimension): boolean =>
    isDimensionFlipped(state, dimension, dimension === 'x' ? xAxisId : yAxisId);
  const offset = () => {
    const state = readState();
    return state == null ? undefined : selectChartOffsetInternal(state);
  };
  /*
   * The zoom state stores what it is given: clamp here, and skip a change that would only replace
   * the viewport with an equal one, so it neither renders the chart again nor reports a change.
   */
  const moveViewport = (state: RechartsRootState, dimension: ZoomDimension, viewport: AxisViewport): boolean => {
    const next = clampViewport(viewport);
    if (viewportsEqual(state.zoom.viewport[dimension], next)) {
      return false;
    }
    dispatch(setAxisViewport({ dimension, viewport: next }));
    return true;
  };
  const chartPixels = (clientX: number, clientY: number) => {
    // Like getRelativeCoordinate, but not rounded: these positions become fractions of the plot.
    const rect = element.getBoundingClientRect();
    const { scaleX, scaleY } = getHtmlElementScale(element, rect);
    return { x: (clientX - rect.left) / scaleX, y: (clientY - rect.top) / scaleY };
  };

  return {
    element,
    getOffset: offset,
    chartPixels,
    plotFractions: (clientX, clientY, target) => {
      const state = readState();
      const o = offset();
      if (state == null || o == null) {
        return null;
      }
      const p = chartPixels(clientX, clientY);
      const fx = (p.x - o.left) / o.width;
      const fy = (p.y - o.top) / o.height;
      const fractions = {
        x: clampRatio(isFlipped(state, 'x') ? 1 - fx : fx),
        y: clampRatio(isFlipped(state, 'y') ? 1 - fy : fy),
      };
      const brushId = brushIdOf(state, target);
      const dimension = selectCategoricalDimension(state);
      if (brushId != null && dimension != null) {
        const brush = selectBrushDimensions(state, brushId);
        const ratio = clampRatio((p.x - brush.x) / brush.width);
        const position = dimension === 'x' && isFlipped(state, 'x') ? 1 - ratio : ratio;
        const viewport = state.zoom.viewport[dimension];
        fractions[dimension] = clampRatio((position - viewport.start) / getViewportWidth(viewport));
      }
      return fractions;
    },
    plotPixels: (clientX, clientY) => {
      const o = offset();
      if (o == null) {
        return null;
      }
      const p = chartPixels(clientX, clientY);
      return {
        x: Math.min(Math.max(p.x, o.left), o.left + o.width),
        y: Math.min(Math.max(p.y, o.top), o.top + o.height),
      };
    },
    pointerRegion: (clientX, clientY, target) => {
      const state = readState();
      // Before the axes and the plot: a Brush can be over the plot, and its preview can have axes.
      if (state != null && brushIdOf(state, target) != null) {
        return 'brush';
      }
      const axis = axisDimension(target);
      if (state != null && axis != null && hasAxis(state, axis)) {
        return axis === 'x' ? 'xAxis' : 'yAxis';
      }
      const o = offset();
      if (o == null) {
        return 'outside';
      }
      const { x: px, y: py } = chartPixels(clientX, clientY);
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
    brushAxis: () => {
      const state = readState();
      if (state == null || selectCategoricalDimension(state) !== 'y') {
        return { region: 'xAxis', panRight: 1 };
      }
      return { region: 'yAxis', panRight: isFlipped(state, 'y') ? -1 : 1 };
    },
    zoomBy: (dimension, factor, plotFocus) => {
      const state = readState();
      if (state == null) {
        return false;
      }
      return moveViewport(
        state,
        dimension,
        zoomDimension(state.zoom.viewport[dimension], factor, plotFocus, getMaxZoom()),
      );
    },
    panBy: (dimension, delta) => {
      const state = readState();
      if (state == null) {
        return false;
      }
      // Screen right / down is positive; on a flipped axis that is toward the domain start.
      const sign = isFlipped(state, dimension) ? -1 : 1;
      return moveViewport(state, dimension, panDimension(state.zoom.viewport[dimension], sign * delta));
    },
    selectionToViewport: (dimension, from, to) => {
      const state = readState();
      return state == null ? null : selectDimension(state.zoom.viewport[dimension], from, to, getMaxZoom());
    },
    setAxisViewport: (dimension, viewport) => {
      const state = readState();
      if (state != null) {
        moveViewport(state, dimension, viewport);
      }
    },
    reset: axis => {
      const state = readState();
      if (state == null) {
        return;
      }
      const current = state.zoom.viewport;
      const changed = changedZoomViewport(current, {
        x: axisIncludes(axis, 'x') ? FULL_VIEWPORT : current.x,
        y: axisIncludes(axis, 'y') ? FULL_VIEWPORT : current.y,
      });
      if (changed != null) {
        dispatch(setZoom(changed));
      }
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
      const { scaleX, scaleY } = getHtmlElementScale(element, rect);
      dispatch(
        mouseMoveAction({
          clientX: rect.left + coordinate.x * scaleX,
          clientY: rect.top + coordinate.y * scaleY,
          currentTarget: element,
        }),
      );
    },
    clearPointerTooltip: () => {
      dispatch(mouseLeaveChart());
    },
    setSelection,
  };
}

/**
 * Builds the {@link ZoomGestureApi} that every gesture talks to, or `null` until the chart wrapper
 * element is available.
 *
 * It does not subscribe to the store: every method reads the current state when it is called, so
 * the api object (and the gesture listeners built on it) stays stable while the chart zooms, and a
 * gesture that changes the viewport twice in one event sees its own first change.
 *
 * `getMaxZoom` is read whenever a gesture zooms, so the api stays stable when the limit changes.
 * `axisIds` name the axes whose direction decides which way the gestures move each dimension.
 */
export function useZoomApi(
  setSelection: (rect: SelectionRect | null) => void,
  getMaxZoom: () => number,
  { xAxisId, yAxisId }: ZoomAxisIds,
): ZoomGestureApi | null {
  const host = useChartElementHost();
  const [element, setElement] = useState<HTMLDivElement | null>(() => host?.getElement() ?? null);
  const readState = useAppStateReader();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (host == null) {
      setElement(null);
      return undefined;
    }
    setElement(host.getElement());
    return host.subscribe(setElement);
  }, [host]);

  return useMemo<ZoomGestureApi | null>(
    () =>
      element == null
        ? null
        : createZoomGestureApi(element, readState, dispatch, setSelection, getMaxZoom, { xAxisId, yAxisId }),
    [element, readState, dispatch, setSelection, getMaxZoom, xAxisId, yAxisId],
  );
}

/**
 * Installs one gesture on the chart for as long as the calling component is mounted, and returns the
 * drag selection rectangle the gesture currently shows (or `null`). Inert on the Brush panorama.
 *
 * `config` may change on every render: the gesture reads the latest value at event time, so a new
 * config object never re-installs the listeners or interrupts a gesture in progress. `axisIds` may be
 * a new object on every render too: the listeners are installed again only when the ids change.
 */
export function useZoomGesture<Config extends { maxZoom: number }>(
  installer: ZoomGestureInstaller<Config>,
  config: Config,
  { xAxisId, yAxisId }: ZoomAxisIds,
): SelectionRect | null {
  const [selection, setSelection] = useState<SelectionRect | null>(null);
  const configRef = useRef(config);
  configRef.current = config;
  const getMaxZoom = useCallback(() => configRef.current.maxZoom, []);
  const host = useChartElementHost();
  const readState = useAppStateReader();
  const dispatch = useAppDispatch();
  const isPanorama = useIsPanorama();

  useEffect(() => {
    if (host == null || isPanorama) {
      return undefined;
    }
    let cleanup: (() => void) | undefined;
    const attach = (element: HTMLDivElement | null) => {
      cleanup?.();
      cleanup = undefined;
      if (element != null) {
        const api = createZoomGestureApi(element, readState, dispatch, setSelection, getMaxZoom, { xAxisId, yAxisId });
        cleanup = installer(api, () => configRef.current);
      }
    };
    attach(host.getElement());
    const unsubscribe = host.subscribe(attach);
    return () => {
      unsubscribe();
      cleanup?.();
    };
  }, [host, installer, isPanorama, readState, dispatch, getMaxZoom, xAxisId, yAxisId]);

  return selection;
}

/**
 * Registers the settings of an installed gesture in the store for as long as the calling component
 * is mounted, so the chart and the zoom hooks can read which gestures are installed and how they
 * are bound. Like the gestures themselves, it is inert on the Brush panorama.
 *
 * Changed settings replace the registration in place, and settings equal to the registered ones
 * change nothing, so `settings` may be a new object on every render.
 *
 * Each call registers under an id of its own, so when two components install the same gesture,
 * removing one leaves the other's settings registered.
 */
export function useZoomGestureRegistration<Kind extends ZoomGestureKind>(
  kind: Kind,
  settings: NonNullable<ZoomGestureSettings[Kind]>,
  { xAxisId, yAxisId }: ZoomAxisIds,
): void {
  // A new axis pair reinstalls the listeners, so the registration moves to the end and starts with a fresh matcher.
  const id = JSON.stringify([useId(), xAxisId, yAxisId]);
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  const isPanorama = useIsPanorama();

  useEffect(() => {
    if (isPanorama) {
      return;
    }
    const registration = { id, kind, settings };
    /*
     * Settings are often rebuilt from inline props on every render. Skipping equal ones keeps the
     * state, so components that read the gestures do not render again, and cannot loop.
     */
    if (!isEqual(readState()?.zoom.gestures[id], registration)) {
      dispatch(setZoomGestureRegistration(registration));
    }
  }, [dispatch, id, isPanorama, kind, readState, settings]);

  // Remove the old installation on unmount or axis change, never on a settings update.
  useEffect(() => {
    if (isPanorama) {
      return undefined;
    }
    return () => {
      dispatch(removeZoomGestureRegistration(id));
    };
  }, [dispatch, id, isPanorama]);
}
