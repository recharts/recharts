import { Action, autoBatchEnhancer, combineReducers, configureStore, Dispatch, Reducer, Store } from '@reduxjs/toolkit';
import { optionsReducer } from './optionsSlice';
import { tooltipReducer } from './tooltipSlice';
import { tooltipTargetsReducer } from './tooltipTargetsSlice';
import { chartDataReducer } from './chartDataSlice';
import { chartLayoutReducer } from './layoutSlice';
import { createMouseMoveMiddleware, mouseClickMiddleware } from './mouseEventsMiddleware';
import { reduxDevtoolsJsonStringifyReplacer } from './reduxDevtoolsJsonStringifyReplacer';
import { cartesianAxisReducer } from './cartesianAxisSlice';
import { graphicalItemsReducer } from './graphicalItemsSlice';
import { referenceElementsReducer } from './referenceElementsSlice';
import { brushReducer } from './brushSlice';
import { legendReducer } from './legendSlice';
import { rootPropsReducer } from './rootPropsSlice';
import { polarAxisReducer } from './polarAxisSlice';
import { polarOptionsReducer } from './polarOptionsSlice';
import { keyboardEventsMiddleware } from './keyboardEventsMiddleware';
import { createExternalEventsMiddleware } from './externalEventsMiddleware';
import { createTouchEventMiddleware } from './touchEventsMiddleware';
import { errorBarReducer } from './errorBarSlice';
import { Global } from '../util/Global';
import { zIndexReducer } from './zIndexSlice';
import { eventSettingsReducer } from './eventSettingsSlice';
import { renderedTicksReducer } from './renderedTicksSlice';
import { zoomReducer } from './zoomSlice';

/**
 * The shape of the whole chart state. Exposing it would stop us from ever changing it.
 *
 * @internal
 */
export type RechartsRootState = {
  brush: ReturnType<typeof brushReducer>;
  cartesianAxis: ReturnType<typeof cartesianAxisReducer>;
  chartData: ReturnType<typeof chartDataReducer>;
  errorBars: ReturnType<typeof errorBarReducer>;
  eventSettings: ReturnType<typeof eventSettingsReducer>;
  graphicalItems: ReturnType<typeof graphicalItemsReducer>;
  layout: ReturnType<typeof chartLayoutReducer>;
  legend: ReturnType<typeof legendReducer>;
  options: ReturnType<typeof optionsReducer>;
  polarAxis: ReturnType<typeof polarAxisReducer>;
  polarOptions: ReturnType<typeof polarOptionsReducer>;
  referenceElements: ReturnType<typeof referenceElementsReducer>;
  renderedTicks: ReturnType<typeof renderedTicksReducer>;
  rootProps: ReturnType<typeof rootPropsReducer>;
  tooltip: ReturnType<typeof tooltipReducer>;
  tooltipTargets: ReturnType<typeof tooltipTargetsReducer>;
  zIndex: ReturnType<typeof zIndexReducer>;
  zoom: ReturnType<typeof zoomReducer>;
};

const rootReducer: Reducer<RechartsRootState> = combineReducers({
  brush: brushReducer,
  cartesianAxis: cartesianAxisReducer,
  chartData: chartDataReducer,
  errorBars: errorBarReducer,
  eventSettings: eventSettingsReducer,
  graphicalItems: graphicalItemsReducer,
  layout: chartLayoutReducer,
  legend: legendReducer,
  options: optionsReducer,
  polarAxis: polarAxisReducer,
  polarOptions: polarOptionsReducer,
  referenceElements: referenceElementsReducer,
  renderedTicks: renderedTicksReducer,
  rootProps: rootPropsReducer,
  tooltip: tooltipReducer,
  tooltipTargets: tooltipTargetsReducer,
  zIndex: zIndexReducer,
  zoom: zoomReducer,
});

function queueNotificationWithRequestAnimationFrame(notify: () => void): void {
  if (typeof window !== 'undefined' && window.requestAnimationFrame) {
    window.requestAnimationFrame(notify);
    return;
  }
  setTimeout(notify, 10);
}

export const createRechartsStore = (
  preloadedState?: Partial<RechartsRootState>,
  chartName: string = 'Chart',
): Store<RechartsRootState> => {
  return configureStore<RechartsRootState>({
    reducer: rootReducer,
    // redux-toolkit v1 types are unhappy with the preloadedState type. Remove the `as any` when bumping to v2
    preloadedState: preloadedState as any,
    // @ts-expect-error redux-toolkit v1 types are unhappy with the middleware array. Remove this comment when bumping to v2
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware({
        serializableCheck: false,
        immutableCheck: process.env.NODE_ENV === 'test',
      }).concat([
        mouseClickMiddleware.middleware,
        /*
         * The mouse move, external events, and touch middlewares keep their throttling state (pending frame,
         * timeout, latest event) in a closure, so every store needs its own instance.
         * Otherwise charts on the same page would cancel or overwrite each other's pending events.
         */
        createMouseMoveMiddleware().middleware,
        keyboardEventsMiddleware.middleware,
        createExternalEventsMiddleware().middleware,
        createTouchEventMiddleware().middleware,
      ]),
    /*
     * I can't find out how to satisfy typescript here.
     * We return `EnhancerArray<[StoreEnhancer<{}, {}>, StoreEnhancer]>` from this function,
     * but the types say we should return `EnhancerArray<StoreEnhancer<{}, {}>`.
     * Looks like it's badly inferred generics, but it won't allow me to provide the correct type manually either.
     * So let's just ignore the error for now.
     */
    // @ts-expect-error mismatched generics
    enhancers: getDefaultEnhancers => {
      let enhancers = getDefaultEnhancers;
      if (typeof getDefaultEnhancers === 'function') {
        /*
         * In RTK v2 this is always a function, but in v1 it is an array.
         * Because we have @types/redux-toolkit v1 as a dependency, typescript is going to flag this as an error.
         * We support both RTK v1 and v2, so we need to do this check.
         * https://redux-toolkit.js.org/usage/migrating-rtk-2#configurestoreenhancers-must-be-a-callback
         */
        // @ts-expect-error RTK v2 behaviour on RTK v1 types
        enhancers = getDefaultEnhancers();
      }
      return enhancers.concat(
        autoBatchEnhancer({ type: 'callback', queueNotification: queueNotificationWithRequestAnimationFrame }),
      );
    },
    devTools: Global.devToolsEnabled && {
      serialize: {
        replacer: reduxDevtoolsJsonStringifyReplacer,
      },
      name: `recharts-${chartName}`,
    },
  });
};

export type AppDispatch = Dispatch<Action>;
