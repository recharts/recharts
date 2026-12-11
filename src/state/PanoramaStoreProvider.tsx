import * as React from 'react';
import { ReactNode, useContext, useState } from 'react';
import type { Action } from '@reduxjs/toolkit';
import { createSelector } from 'reselect';
import { RechartsReduxContext, RechartsReduxContextValue } from './RechartsReduxContext';
import { cartesianAxisReducer, XAxisSettings, YAxisSettings, AxisId } from './cartesianAxisSlice';
import type { RechartsRootState } from './store';

type AxisState = RechartsRootState['cartesianAxis'];

/*
 * The main chart's offset, and with it the position of the Brush, is computed from these settings.
 * The panorama has to see the same offset as the main chart, so it takes them from the main axis.
 * An axis that only exists in the panorama is hidden, so that it takes no space.
 */
function mergeXAxes(main: AxisState['xAxis'], panorama: AxisState['xAxis']): AxisState['xAxis'] {
  const result: Record<AxisId, XAxisSettings> = { ...main };
  Object.values(panorama).forEach((axis: XAxisSettings) => {
    const mainAxis = main[axis.id];
    if (mainAxis == null) {
      result[axis.id] = { ...axis, hide: true };
    } else {
      const { hide, mirror, orientation, height } = mainAxis;
      result[axis.id] = { ...axis, hide, mirror, orientation, height };
    }
  });
  return result;
}

function mergeYAxes(main: AxisState['yAxis'], panorama: AxisState['yAxis']): AxisState['yAxis'] {
  const result: Record<AxisId, YAxisSettings> = { ...main };
  Object.values(panorama).forEach((axis: YAxisSettings) => {
    const mainAxis = main[axis.id];
    if (mainAxis == null) {
      result[axis.id] = { ...axis, hide: true };
    } else {
      const { hide, mirror, orientation, width } = mainAxis;
      result[axis.id] = { ...axis, hide, mirror, orientation, width };
    }
  });
  return result;
}

function createPanoramaContext(root: RechartsReduxContextValue): RechartsReduxContextValue {
  let panoramaAxes: AxisState = cartesianAxisReducer(undefined, { type: '@@panorama/init' });
  const listeners = new Set<() => void>();

  const selectXAxes = createSelector(
    [(main: AxisState) => main.xAxis, (_: AxisState, panorama: AxisState) => panorama.xAxis],
    mergeXAxes,
  );
  const selectYAxes = createSelector(
    [(main: AxisState) => main.yAxis, (_: AxisState, panorama: AxisState) => panorama.yAxis],
    mergeYAxes,
  );
  const selectPanoramaState = createSelector(
    [(state: RechartsRootState) => state, (_: RechartsRootState, panorama: AxisState) => panorama],
    (state, panorama): RechartsRootState => ({
      ...state,
      cartesianAxis: {
        xAxis: selectXAxes(state.cartesianAxis, panorama),
        yAxis: selectYAxes(state.cartesianAxis, panorama),
        zAxis: { ...state.cartesianAxis.zAxis, ...panorama.zAxis },
      },
    }),
  );

  const store: RechartsReduxContextValue['store'] = {
    ...root.store,
    getState: () => selectPanoramaState(root.store.getState(), panoramaAxes),
    dispatch: <T extends Action>(action: T): T => {
      if (!action.type.startsWith('cartesianAxis/')) {
        return root.store.dispatch(action);
      }
      const nextAxes = cartesianAxisReducer(panoramaAxes, action);
      if (nextAxes !== panoramaAxes) {
        panoramaAxes = nextAxes;
        listeners.forEach(listener => listener());
      }
      return action;
    },
  };

  return {
    ...root,
    store,
    subscription: {
      ...root.subscription,
      addNestedSub: (listener: () => void) => {
        listeners.add(listener);
        const unsubscribe = root.subscription.addNestedSub(listener);
        return () => {
          listeners.delete(listener);
          unsubscribe();
        };
      },
    },
  };
}

function PanoramaStore({ root, children }: { root: RechartsReduxContextValue; children: ReactNode }) {
  const [context] = useState(() => createPanoramaContext(root));
  return <RechartsReduxContext.Provider value={context}>{children}</RechartsReduxContext.Provider>;
}

/**
 * The panorama reads the store of the main chart, but its axes must not overwrite the main axes.
 * So this keeps the axis settings from inside the panorama to itself:
 * the panorama sees them on top of the main chart's axes, and the main chart does not see them at all.
 */
export function PanoramaStoreProvider({ children }: { children: ReactNode }) {
  const root = useContext(RechartsReduxContext);
  if (root == null) {
    return children;
  }
  return <PanoramaStore root={root}>{children}</PanoramaStore>;
}
