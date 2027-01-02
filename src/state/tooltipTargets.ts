import { isEqual, omit } from 'es-toolkit';
import { createSelector } from 'reselect';
import { TooltipTrigger } from '../chart/types';
import { getHtmlElementScale } from '../util/getRelativeCoordinate';
import { Coordinate } from '../util/types';
import { DefaultZIndexes } from '../zIndex/DefaultZIndexes';
import { TooltipTargetPointer, TooltipTargets, TooltipTargetSettings, setTooltipTargets } from './tooltipTargetsSlice';
import { AppDispatch, RechartsRootState } from './store';
import { leaveData, TooltipPayload } from './tooltipSlice';
import { arrayContentsAreEqualCheck } from './selectors/arrayEqualityCheck';
import { chooseAppropriateMouseInteraction } from './selectors/combiners/combineTooltipInteractionState';

type SelectorArgs = Parameters<TooltipTargets['selectActive']>;

const noSettings: TooltipTargets['settings'] = {};

const selectSettings = (state: RechartsRootState): TooltipTargets['settings'] =>
  state.tooltipTargets?.settings ?? noSettings;

const selectPointer = (...[state, , trigger]: SelectorArgs): TooltipTargetPointer | undefined =>
  state.tooltipTargets?.pointer[trigger];

const canFindElements = (root: Node): root is Document | ShadowRoot => 'elementsFromPoint' in root;

const isInBox = ({ x, y }: Coordinate, { left, right, top, bottom }: DOMRect): boolean =>
  x >= left - 1 && x <= right + 1 && y >= top - 1 && y <= bottom + 1;

/**
 * Asks the browser, because only the browser knows where a shape is with its stroke, its clip path, transforms and CSS.
 * It also finds a shape behind other shapes, which events on the shape would not do.
 */
const findIds = (
  settings: ReadonlyArray<[id: string, settings: TooltipTargetSettings]>,
  coordinate: Coordinate,
): ReadonlyArray<string> => {
  const shapes = settings.flatMap(([id, { target }]) => {
    const element = target.getElement();
    return element ? [{ id, element, tolerance: target.tolerance }] : [];
  });
  const chart = shapes[0]?.element.closest<HTMLElement>('.recharts-wrapper');
  const root = chart?.getRootNode();
  if (chart == null || root == null || !canFindElements(root)) {
    return [];
  }
  const chartBox = chart.getBoundingClientRect();
  const { scaleX, scaleY } = getHtmlElementScale(chart, chartBox);
  const pointer = { x: chartBox.left + coordinate.x * scaleX, y: chartBox.top + coordinate.y * scaleY };

  const found = new Set<string>();
  const findAt = (point: Coordinate, candidates: typeof shapes) => {
    const elements = root.elementsFromPoint(point.x, point.y);
    // Another chart, or an element of the page, can be in front of this chart
    if (elements[0]?.closest('.recharts-wrapper') === chart) {
      candidates
        .filter(({ element }) => elements.some(other => element.contains(other)))
        .forEach(({ id }) => found.add(id));
    }
  };

  findAt(pointer, shapes);
  const thinShapes = shapes
    .filter(({ id, tolerance }) => tolerance >= 1 && !found.has(id))
    .map(shape => ({ ...shape, box: shape.element.getBoundingClientRect() }));
  for (let distance = 1; thinShapes.some(({ id, tolerance }) => distance <= tolerance && !found.has(id)); distance++) {
    [
      { x: pointer.x - distance, y: pointer.y },
      { x: pointer.x + distance, y: pointer.y },
      { x: pointer.x, y: pointer.y - distance },
      { x: pointer.x, y: pointer.y + distance },
    ].forEach(point => {
      const candidates = thinShapes.filter(
        ({ id, tolerance, box }) => distance <= tolerance && !found.has(id) && isInBox(point, box),
      );
      // In a chart with a lot of data, it takes long to find the elements at a point
      if (candidates.length > 0) {
        findAt(point, candidates);
      }
    });
  }
  return shapes.filter(({ id }) => found.has(id)).map(({ id }) => id);
};

const selectEntries = createSelector(
  [selectSettings, selectPointer],
  (settings, pointer): TooltipPayload => pointer?.ids.flatMap(id => settings[id]?.entry ?? []) ?? [],
  { memoizeOptions: { resultEqualityCheck: arrayContentsAreEqualCheck } },
);

const selectHasMouseData = (...[state, tooltipEventType, trigger, isDataShown]: SelectorArgs): boolean =>
  isDataShown &&
  tooltipEventType != null &&
  chooseAppropriateMouseInteraction(state.tooltip, tooltipEventType, trigger)?.active === true;

const selectCoordinate = (...args: SelectorArgs): Coordinate | undefined =>
  selectEntries(...args).length > 0 && !selectHasMouseData(...args) ? selectPointer(...args)?.coordinate : undefined;

const selectActive: TooltipTargets['selectActive'] = createSelector(
  [selectEntries, selectCoordinate],
  (entries, coordinate) => ({ entries, coordinate }),
);

const storesWithItemClick = new WeakSet<AppDispatch>();

const setPointer = (
  dispatch: AppDispatch,
  tooltipTargets: TooltipTargets,
  trigger: TooltipTrigger,
  pointer: TooltipTargetPointer | undefined,
) => {
  if (!isEqual(tooltipTargets.pointer[trigger], pointer)) {
    dispatch(setTooltipTargets({ ...tooltipTargets, pointer: { ...tooltipTargets.pointer, [trigger]: pointer } }));
  }
};

const trackPointer: TooltipTargets['trackPointer'] = (
  { getState, dispatch },
  trigger,
  chartPointer,
  isAwayFromData = false,
) => {
  const state = getState();
  const { tooltipTargets } = state;
  if (tooltipTargets == null) {
    return;
  }
  const isItemClick = trigger === 'click' && storesWithItemClick.delete(dispatch);
  const coordinate = chartPointer && { x: chartPointer.relativeX, y: chartPointer.relativeY };
  const ids = coordinate ? findIds(Object.entries(tooltipTargets.settings), coordinate) : [];
  if (ids.length > 0 && isAwayFromData && !isItemClick) {
    dispatch(leaveData(trigger));
  }
  setPointer(dispatch, tooltipTargets, trigger, coordinate && { coordinate, ids });
};

/** An active bar is not in its `.recharts-bar-rectangle` but in a layer of its own. */
const itemSelector = `.recharts-scatter-symbol, .recharts-bar-rectangle, .recharts-zIndex-layer_${DefaultZIndexes.activeBar}`;

const trackTouchedItem: TooltipTargets['trackTouchedItem'] = (storeApi, chartPointer, touchedElement) => {
  const isActiveItem =
    storeApi.getState().tooltip.itemInteraction.hover.active && touchedElement?.closest(itemSelector) != null;
  trackPointer(storeApi, 'hover', chartPointer, !isActiveItem);
};

/** As clicked data, clicked shapes stay selected when the chart changes. */
export const trackShape: TooltipTargets['trackShape'] = ({ getState, dispatch }, target) => {
  const tooltipTargets = getState()?.tooltipTargets;
  const pointer = tooltipTargets?.pointer.hover;
  if (tooltipTargets == null || pointer == null) {
    return;
  }
  const settings = Object.entries(tooltipTargets.settings);
  const settingsOfShape = settings.filter(([, { target: other }]) => other === target);
  if (settingsOfShape.length > 0) {
    const idsAtPointer = findIds(settingsOfShape, pointer.coordinate);
    const ids = settings
      .filter(([id, { target: other }]) => (other === target ? idsAtPointer : pointer.ids).includes(id))
      .map(([id]) => id);
    setPointer(dispatch, tooltipTargets, 'hover', { ...pointer, ids });
  }
};

/** The click on the chart follows in the same event, unless the item has a handler that stops it. */
const trackItemClick: TooltipTargets['trackItemClick'] = storeApi => {
  trackPointer(storeApi, 'click', undefined);
  storesWithItemClick.add(storeApi.dispatch);
  queueMicrotask(() => storesWithItemClick.delete(storeApi.dispatch));
};

export const setTooltipTarget = (state: RechartsRootState, id: string, settings: TooltipTargetSettings) =>
  setTooltipTargets({
    pointer: {},
    trackPointer,
    trackTouchedItem,
    trackItemClick,
    trackShape,
    selectActive,
    ...state.tooltipTargets,
    settings: { ...selectSettings(state), [id]: settings },
  });

export const removeTooltipTarget = (tooltipTargets: TooltipTargets, id: string) => {
  const settings = omit(tooltipTargets.settings, [id]);
  return setTooltipTargets(Object.keys(settings).length > 0 ? { ...tooltipTargets, settings } : null);
};
