import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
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
import { selectAxisRangeWithReverse } from '../../state/selectors/axisSelectors';
import {
  selectActiveTooltipCoordinate,
  selectActiveTooltipIndex,
  selectIsTooltipActive,
  selectTooltipCoordinateForIndex,
} from '../../state/selectors/tooltipSelectors';
import { selectChartLayout } from '../../context/chartLayoutContext';
import { TooltipIndex } from '../../state/tooltipSlice';
import { selectAllXAxes, selectAllYAxes } from '../../state/selectors/selectAllAxes';
import { mouseMoveAction } from '../../state/mouseEventsMiddleware';
import { TooltipPortalContext } from '../../context/tooltipPortalContext';
import { useId } from '../../util/useId';
import { useIsPanorama } from '../../context/PanoramaContext';
import { AxisViewport, changedZoomViewport, FULL_VIEWPORT, viewportsEqual } from '../../util/zoom/viewport';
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
  const element = useContext(TooltipPortalContext);
  const readState = useAppStateReader();
  const dispatch = useAppDispatch();

  return useMemo<ZoomGestureApi | null>(() => {
    if (element == null) {
      return null;
    }
    const isFlipped = (state: RechartsRootState, dimension: ZoomDimension): boolean =>
      isDimensionFlipped(state, dimension, dimension === 'x' ? xAxisId : yAxisId);
    const offset = () => {
      const state = readState();
      return state == null ? undefined : selectChartOffsetInternal(state);
    };
    let activeIndexBeforeViewportChange: TooltipIndex | undefined;
    const rememberActiveIndex = (state: RechartsRootState): void => {
      if (activeIndexBeforeViewportChange === undefined && selectIsTooltipActive(state)) {
        activeIndexBeforeViewportChange = selectActiveTooltipIndex(state) ?? undefined;
        queueMicrotask(() => {
          activeIndexBeforeViewportChange = undefined;
        });
      }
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
      rememberActiveIndex(state);
      dispatch(setAxisViewport({ dimension, viewport: next }));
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
          x: clampRatio(isFlipped(state, 'x') ? 1 - fx : fx),
          y: clampRatio(isFlipped(state, 'y') ? 1 - fy : fy),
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
          rememberActiveIndex(state);
          dispatch(setZoom(changed));
        }
      },
      refreshPointer: (clientX, clientY) => {
        if (clientX != null && clientY != null) {
          activeIndexBeforeViewportChange = undefined;
          dispatch(mouseMoveAction({ clientX, clientY, currentTarget: element }));
          return;
        }
        // A pan without a pointer event would freeze the cursor: re-dispatch a move at the active
        // tooltip coordinate, which follows its data point as the chart pans. Only an active tooltip:
        // the coordinate outlives the tooltip, and a move there would show it again.
        const state = readState();
        const rememberedIndex = activeIndexBeforeViewportChange;
        activeIndexBeforeViewportChange = undefined;
        if (state == null || !selectIsTooltipActive(state)) {
          return;
        }
        const currentCoordinate = selectActiveTooltipCoordinate(state);
        const indexCoordinate = selectTooltipCoordinateForIndex(state, rememberedIndex);
        let coordinate = currentCoordinate;
        if (indexCoordinate != null) {
          const layout = selectChartLayout(state);
          if (currentCoordinate != null && layout === 'horizontal') {
            coordinate = { x: indexCoordinate.x, y: currentCoordinate.y };
          } else if (currentCoordinate != null && layout === 'vertical') {
            coordinate = { x: currentCoordinate.x, y: indexCoordinate.y };
          } else {
            coordinate = indexCoordinate;
          }
        }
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
  }, [element, readState, dispatch, setSelection, getMaxZoom, xAxisId, yAxisId]);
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
  axisIds: ZoomAxisIds,
): SelectionRect | null {
  const [selection, setSelection] = useState<SelectionRect | null>(null);
  const configRef = useRef(config);
  configRef.current = config;
  const getMaxZoom = useCallback(() => configRef.current.maxZoom, []);
  const api = useZoomApi(setSelection, getMaxZoom, axisIds);
  const isPanorama = useIsPanorama();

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
): void {
  const id = useId();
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

  // Removes the registration on unmount only, not on every change of `settings`.
  useEffect(() => {
    if (isPanorama) {
      return undefined;
    }
    return () => {
      dispatch(removeZoomGestureRegistration(id));
    };
  }, [dispatch, id, isPanorama]);
}
