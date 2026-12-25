import { isEqual, omit } from 'es-toolkit';
import { createSelector } from 'reselect';
import { ReferenceElementGeometry } from '../context/referenceElementContext';
import { CartesianViewBoxRequired, Coordinate } from '../util/types';
import {
  ReferenceTooltipPointer,
  ReferenceTooltips,
  ReferenceTooltipSettings,
  setReferenceTooltips,
} from './referenceElementsSlice';
import { AppDispatch, RechartsRootState } from './store';
import { leaveData, TooltipPayload } from './tooltipSlice';
import { arrayContentsAreEqualCheck } from './selectors/arrayEqualityCheck';
import { chooseAppropriateMouseInteraction } from './selectors/combiners/combineTooltipInteractionState';
import { selectPlotArea } from './selectors/selectPlotArea';

/** A thin line or a small dot reacts to the pointer in an area of at least this many pixels. */
const MIN_HIT_SIZE = 10;

const isBetween = (value: number, edge1: number, edge2: number): boolean =>
  Math.abs(value - (edge1 + edge2) / 2) <= Math.max(Math.abs(edge1 - edge2), MIN_HIT_SIZE) / 2;

const isHit = ({ x1, y1, x2, y2, radius }: ReferenceElementGeometry, { x, y }: Coordinate): boolean => {
  if (radius == null) {
    return x1 !== x2 && y1 !== y2 && isBetween(x, x1, x2) && isBetween(y, y1, y2);
  }
  const dx = x2 - x1;
  const dy = y2 - y1;
  const position = ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy || 1);
  const nearest = Math.min(Math.max(position, 0), 1);
  return Math.hypot(x - x1 - nearest * dx, y - y1 - nearest * dy) <= Math.max(radius, MIN_HIT_SIZE / 2);
};

const overlaps = (
  { x, y, width, height }: CartesianViewBoxRequired,
  { x1, y1, x2, y2, radius = 0 }: Pick<ReferenceElementGeometry, 'x1' | 'y1' | 'x2' | 'y2'> & { radius?: number },
): boolean =>
  Math.max(x1, x2) + radius >= x &&
  Math.min(x1, x2) - radius <= x + width &&
  Math.max(y1, y2) + radius >= y &&
  Math.min(y1, y2) - radius <= y + height;

const noSettings: ReferenceTooltips['settings'] = {};

const selectSettings = (state: RechartsRootState): ReferenceTooltips['settings'] =>
  state.referenceElements.tooltips?.settings ?? noSettings;

const isVisible = (
  { geometry }: ReferenceTooltipSettings,
  visibleArea: CartesianViewBoxRequired | undefined,
): boolean => !geometry.isClipped || (visibleArea != null && overlaps(visibleArea, geometry));

const findIds = (
  settings: ReferenceTooltips['settings'],
  plotArea: CartesianViewBoxRequired | undefined,
  { x, y }: Coordinate,
): ReadonlyArray<string> => {
  const isInPlotArea = plotArea != null && overlaps(plotArea, { x1: x, y1: y, x2: x, y2: y });
  return Object.entries(settings)
    .filter(
      ([, setting]) =>
        isHit(setting.geometry, { x, y }) &&
        isVisible(setting, plotArea) &&
        (isInPlotArea || !setting.geometry.isClipped),
    )
    .map(([id]) => id);
};

type SelectorArgs = Parameters<ReferenceTooltips['selectActive']>;

const selectPointer = (...[state, , trigger]: SelectorArgs): ReferenceTooltipPointer | undefined =>
  state.referenceElements.tooltips?.pointer[trigger];

const selectEntries = createSelector(
  [selectSettings, selectPlotArea, selectPointer],
  (settings, plotArea, pointer): TooltipPayload => {
    if (pointer == null) {
      return [];
    }
    const ids = pointer.clickedIds ?? findIds(settings, plotArea, pointer.coordinate);
    return ids.flatMap(id => (settings[id] != null && isVisible(settings[id], plotArea) ? settings[id].entry : []));
  },
  { memoizeOptions: { resultEqualityCheck: arrayContentsAreEqualCheck } },
);

const selectHasMouseData = (...[state, tooltipEventType, trigger, isDataShown]: SelectorArgs): boolean =>
  isDataShown &&
  tooltipEventType != null &&
  chooseAppropriateMouseInteraction(state.tooltip, tooltipEventType, trigger)?.active === true;

const selectCoordinate = (...args: SelectorArgs): Coordinate | undefined =>
  selectEntries(...args).length > 0 && !selectHasMouseData(...args) ? selectPointer(...args)?.coordinate : undefined;

const selectActive: ReferenceTooltips['selectActive'] = createSelector(
  [selectEntries, selectCoordinate],
  (entries, coordinate) => ({ entries, coordinate }),
);

const storesWithItemClick = new WeakSet<AppDispatch>();

const trackPointer: ReferenceTooltips['trackPointer'] = (
  { getState, dispatch },
  trigger,
  chartPointer,
  isAwayFromData = false,
) => {
  const state = getState();
  const { tooltips } = state.referenceElements;
  if (tooltips == null) {
    return;
  }
  const isItemClick = trigger === 'click' && storesWithItemClick.delete(dispatch);
  const coordinate = chartPointer && { x: chartPointer.relativeX, y: chartPointer.relativeY };
  const ids = coordinate ? findIds(tooltips.settings, selectPlotArea(state), coordinate) : [];
  if (ids.length > 0 && isAwayFromData && !isItemClick) {
    dispatch(leaveData(trigger));
  }
  const pointer = coordinate && { coordinate, clickedIds: trigger === 'click' ? ids : undefined };
  if (!isEqual(tooltips.pointer[trigger], pointer)) {
    dispatch(setReferenceTooltips({ ...tooltips, pointer: { ...tooltips.pointer, [trigger]: pointer } }));
  }
};

/** The click on the chart follows in the same event, unless the item has a handler that stops it. */
const trackItemClick: ReferenceTooltips['trackItemClick'] = storeApi => {
  trackPointer(storeApi, 'click', undefined);
  storesWithItemClick.add(storeApi.dispatch);
  queueMicrotask(() => storesWithItemClick.delete(storeApi.dispatch));
};

export const setReferenceTooltip = (state: RechartsRootState, id: string, settings: ReferenceTooltipSettings) =>
  setReferenceTooltips({
    pointer: {},
    trackPointer,
    trackItemClick,
    selectActive,
    ...state.referenceElements.tooltips,
    settings: { ...selectSettings(state), [id]: settings },
  });

export const removeReferenceTooltip = (tooltips: ReferenceTooltips, id: string) => {
  const settings = omit(tooltips.settings, [id]);
  return setReferenceTooltips(Object.keys(settings).length > 0 ? { ...tooltips, settings } : null);
};
