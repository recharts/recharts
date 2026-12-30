import { createSelector } from 'reselect';
import {
  AxisRange,
  combineAxisTicks,
  combineNiceTicksInViewport,
  selectAxisRange,
  selectAxisRangeWithReverse,
  selectAxisScale,
  selectCategoricalDomain,
  selectCheckedAxisDomain,
  selectDuplicateDomain,
  selectNiceTicks,
  selectRealScaleType,
  selectRenderableAxisSettings,
  selectViewportForAxisType,
  selectZoomedAxisRangeWithReverse,
} from '../state/selectors/axisSelectors';
import { pickAxisType } from '../state/selectors/pickAxisType';
import { selectChartLayout } from '../context/chartLayoutContext';
import type { RechartsRootState } from '../state/store';
import type { AxisId } from '../state/cartesianAxisSlice';
import type { ChooseTicks, TickChoosers } from '../animation/zoomAnimationRegistry';
import type { CartesianTickItem, CartesianViewBoxRequired } from '../util/types';
import { isNumber } from '../util/DataUtils';
import { createTickSizeGetter, getTicks, GetTicksInput, LabelSizeCache } from './getTicks';
import type { PanoramaId } from '../context/PanoramaContext';

/**
 * An axis has room for only some of its ticks, and which ones it shows depends on where the counting starts.
 * If a zoomed axis counted from its first or last visible tick, panning would choose different ticks at every
 * step: the labels would stay in place and change their text. So a zoomed axis chooses from all its ticks, as
 * if the chart was wide enough to show the whole domain. That choice depends on how deep the zoom is, but not
 * on where it is, so when the chart pans, the ticks move together with the data.
 */

/** Rounding errors, and a line exactly on the edge, do not make a tick invisible. */
const TOLERANCE = 0.5;

/**
 * Choosing ticks goes through all of them, and measures many of their labels, which is slow with a lot of data.
 * So an axis with more ticks than this chooses only from the blocks of ticks that are at least partly visible.
 * A block starts at a fixed index, so panning inside of a block does not change the choice. The size is divisible
 * by all numbers up to 10, so an axis that shows every n-th tick often makes the same choice in every block.
 */
const BLOCK_SIZE = 5040;

/**
 * The ticks of a zoomed number axis get closer together the deeper the zoom is, so an axis can have millions.
 * Two blocks of this size, the most that the visible window reaches into, are one block of `BLOCK_SIZE`.
 */
const NUMBER_BLOCK_SIZE = BLOCK_SIZE / 2;

/** Enough for the labels of two blocks, in the two fonts that an axis can measure before and after it mounts. */
const MAX_CACHED_SIZES = 4 * BLOCK_SIZE;

function takeVisibleBlocks(
  ticks: ReadonlyArray<CartesianTickItem>,
  isInside: (tick: CartesianTickItem) => boolean,
): ReadonlyArray<CartesianTickItem> {
  if (ticks.length <= BLOCK_SIZE) {
    return ticks;
  }
  let first = -1;
  let last = -1;
  ticks.forEach((tick, i) => {
    if (isInside(tick)) {
      first = first === -1 ? i : first;
      last = i;
    }
  });
  if (first === -1) {
    return [];
  }
  return ticks.slice(Math.floor(first / BLOCK_SIZE) * BLOCK_SIZE, (Math.floor(last / BLOCK_SIZE) + 1) * BLOCK_SIZE);
}

const isHorizontal = ({ orientation }: GetTicksInput): boolean => orientation === 'top' || orientation === 'bottom';

/** Makes the view box larger by as much as the zoom stretches the axis. The space around the axis stays the same. */
function stretchViewBox(
  viewBox: CartesianViewBoxRequired,
  horizontal: boolean,
  range: AxisRange,
  zoomedRange: AxisRange,
): CartesianViewBoxRequired {
  const before = Math.min(...zoomedRange) - Math.min(...range);
  const after = Math.max(...zoomedRange) - Math.max(...range);
  return horizontal
    ? { ...viewBox, x: viewBox.x + before, width: viewBox.width + after - before }
    : { ...viewBox, y: viewBox.y + before, height: viewBox.height + after - before };
}

function combineTickChoosers(
  range: AxisRange | undefined,
  zoomedRange: AxisRange | undefined,
  sizeCache: LabelSizeCache,
): TickChoosers | undefined {
  // An axis that is not zoomed has the very same range.
  if (range == null || zoomedRange == null || range === zoomedRange) {
    return undefined;
  }
  const min = Math.min(...range) - TOLERANCE;
  const max = Math.max(...range) + TOLERANCE;
  const isInside = ({ coordinate }: CartesianTickItem) => coordinate >= min && coordinate <= max;

  const chooseGridTicks: ChooseTicks = (input, fontSize, letterSpacing) => {
    const { interval, ticks, viewBox } = input;
    if (ticks == null) {
      return [];
    }
    if (isNumber(interval)) {
      // Skipping more ticks than there are in the visible window would leave some windows without any.
      const first = ticks[0]?.coordinate ?? 0;
      const last = ticks[ticks.length - 1]?.coordinate ?? 0;
      const gapsPerPixel = (ticks.length - 1) / Math.abs(last - first);
      const visibleGaps = Math.floor(Math.abs(range[1] - range[0]) * gapsPerPixel + 1e-6);
      const step = ticks.length > 1 ? Math.min(interval + 1, Math.max(1, visibleGaps)) : 1;
      const chosen = getTicks({ ...input, interval: step - 1 }, fontSize, letterSpacing).filter(isInside);
      if (chosen.length > 0) {
        return chosen;
      }
      // Ticks set by the user can have any distance between them, so the step can still miss all the visible ones.
      return getTicks({ ...input, ticks: ticks.filter(isInside), interval: step - 1 }, fontSize, letterSpacing);
    }
    // Data that keeps changing would make the cache grow forever.
    if (sizeCache.size > MAX_CACHED_SIZES) {
      sizeCache.clear();
    }
    return getTicks(
      {
        ...input,
        ticks: takeVisibleBlocks(ticks, isInside),
        viewBox: stretchViewBox(viewBox, isHorizontal(input), range, zoomedRange),
      },
      fontSize,
      letterSpacing,
      sizeCache,
    ).filter(isInside);
  };

  const chooseAxisTicks: ChooseTicks = (input, fontSize, letterSpacing) => {
    const ticks = chooseGridTicks(input, fontSize, letterSpacing);
    if (isNumber(input.interval)) {
      return ticks;
    }
    // Like on an axis that is not zoomed, a label that would be cut off by the edge of the chart is not shown.
    const { viewBox } = input;
    const [start, size] = isHorizontal(input) ? [viewBox.x, viewBox.width] : [viewBox.y, viewBox.height];
    const getTickSize = createTickSizeGetter(input, fontSize, letterSpacing, sizeCache);
    const shown: CartesianTickItem[] = [];
    ticks.forEach(tick => {
      const center = tick.tickCoord ?? tick.coordinate;
      // The axis calls `tickFormatter` with the position among the labels it shows, so measure that same text.
      const reach = getTickSize(tick, shown.length) / 2 - TOLERANCE;
      if (center - reach >= start && center + reach <= start + size) {
        shown.push(tick);
      }
    });
    return shown;
  };

  return { chooseAxisTicks, chooseGridTicks };
}

/** How a zoomed axis, and its grid, choose which ticks to show. `undefined` when the axis is not zoomed. */
export const selectTickChoosers: (
  state: RechartsRootState,
  axisType: 'xAxis' | 'yAxis',
  axisId: AxisId,
  isPanorama: PanoramaId,
  sizeCache: LabelSizeCache,
) => TickChoosers | undefined = /* @__PURE__ */ createSelector(
  [
    selectAxisRangeWithReverse,
    selectZoomedAxisRangeWithReverse,
    (
      _state: RechartsRootState,
      _axisType: 'xAxis' | 'yAxis',
      _axisId: AxisId,
      _isPanorama: PanoramaId,
      sizeCache: LabelSizeCache,
    ) => sizeCache,
  ],
  combineTickChoosers,
);

const selectNiceTicksInBlocks: (
  state: RechartsRootState,
  axisType: 'xAxis' | 'yAxis',
  axisId: AxisId,
  isPanorama: PanoramaId,
) => ReadonlyArray<number> | undefined = /* @__PURE__ */ createSelector(
  [
    selectNiceTicks,
    selectRenderableAxisSettings,
    selectCheckedAxisDomain,
    selectViewportForAxisType,
    (_state: RechartsRootState, _axisType: 'xAxis' | 'yAxis', _axisId: AxisId, isPanorama: PanoramaId) => isPanorama,
    selectRealScaleType,
    () => NUMBER_BLOCK_SIZE,
  ],
  combineNiceTicksInViewport,
);

/**
 * The ticks of the axis, including those that zoom moved out of the plot area. A number axis has ticks only
 * for the visible part of its domain, so this adds the ticks around it.
 */
export const selectAllTicksOfAxis: (
  state: RechartsRootState,
  axisType: 'xAxis' | 'yAxis',
  axisId: AxisId,
  isPanorama: PanoramaId,
) => ReadonlyArray<CartesianTickItem> | undefined = /* @__PURE__ */ createSelector(
  [
    selectChartLayout,
    selectRenderableAxisSettings,
    selectRealScaleType,
    selectAxisScale,
    selectNiceTicksInBlocks,
    selectAxisRange,
    selectDuplicateDomain,
    selectCategoricalDomain,
    pickAxisType,
  ],
  combineAxisTicks,
);
