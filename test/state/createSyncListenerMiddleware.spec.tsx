import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import { createAction, isAnyOf } from '@reduxjs/toolkit';
import { Line, LineChart, Tooltip, XAxis, YAxis } from '../../src';
import { createRechartsStore } from '../../src/state/store';
import { setTooltipSettingsState } from '../../src/state/tooltipSlice';
import { createSyncListenerMiddleware } from '../../src/state/createSyncListenerMiddleware';
import { PageData } from '../_data';

describe('createSyncListenerMiddleware', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  /*
   * Next.js fails the prerender of a page that calls Math.random() during render,
   * and every chart creates its store during render.
   * https://github.com/recharts/recharts/issues/8651
   */
  it('should not call Math.random when a chart store is created', () => {
    const randomSpy = vi.spyOn(Math, 'random');
    createRechartsStore();
    expect(randomSpy).not.toHaveBeenCalled();
  });

  it('should not call Math.random when a chart renders', () => {
    const randomSpy = vi.spyOn(Math, 'random');
    render(
      <LineChart width={400} height={300} data={PageData}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line dataKey="uv" />
      </LineChart>,
    );
    expect(randomSpy).not.toHaveBeenCalled();
  });

  it('should call the effects of matching actions only, after the next middleware, in the order they were added', () => {
    const ping = createAction<number>('ping');
    const pong = createAction<string>('pong');
    const calls: Array<string> = [];
    const listenerMiddleware = createSyncListenerMiddleware();
    listenerMiddleware.startListening({
      actionCreator: ping,
      effect: (action, listenerApi) => {
        calls.push(`first ${action.payload} ${listenerApi.getState().tooltip.settings.trigger}`);
      },
    });
    listenerMiddleware.startListening({
      actionCreator: ping,
      effect: action => {
        calls.push(`second ${action.payload}`);
      },
    });
    listenerMiddleware.startListening({
      actionCreator: pong,
      effect: action => {
        calls.push(`pong ${action.payload}`);
      },
    });
    const store = createRechartsStore();
    const next = <A extends { type: string }>(action: A): A => {
      calls.push(`next ${action.type}`);
      return action;
    };
    const dispatch = listenerMiddleware.middleware({ getState: store.getState, dispatch: store.dispatch })(next);

    const action = ping(7);
    expect(dispatch(action)).toBe(action);
    expect(calls).toEqual(['next ping', 'first 7 hover', 'second 7']);

    dispatch(pong('a'));
    dispatch({ type: 'unrelated' });
    expect(calls).toEqual(['next ping', 'first 7 hover', 'second 7', 'next pong', 'pong a', 'next unrelated']);
  });

  it('should let an effect dispatch actions to the store', () => {
    const listenerMiddleware = createSyncListenerMiddleware();
    const ping = createAction<number>('ping');
    listenerMiddleware.startListening({
      actionCreator: ping,
      effect: (action, listenerApi) => {
        listenerApi.dispatch(setTooltipSettingsState({ ...listenerApi.getState().tooltip.settings, trigger: 'click' }));
      },
    });
    const store = createRechartsStore();
    const dispatch = listenerMiddleware.middleware({ getState: store.getState, dispatch: store.dispatch })(
      store.dispatch,
    );

    dispatch(ping(1));

    expect(store.getState().tooltip.settings.trigger).toBe('click');
  });

  it('should call the effect of a matcher listener for every action the matcher accepts', () => {
    const ping = createAction<number>('ping');
    const pong = createAction<number>('pong');
    const isPingOrPong = isAnyOf(ping, pong);
    const seen: Array<string> = [];
    const listenerMiddleware = createSyncListenerMiddleware();
    listenerMiddleware.startListening({
      matcher: isPingOrPong,
      effect: action => {
        seen.push(`${action.type} ${action.payload}`);
      },
    });
    const store = createRechartsStore();
    const dispatch = listenerMiddleware.middleware({ getState: store.getState, dispatch: store.dispatch })(
      store.dispatch,
    );

    dispatch(ping(1));
    dispatch(pong(2));
    dispatch({ type: 'unrelated' });

    expect(seen).toEqual(['ping 1', 'pong 2']);
  });

  it('should log an effect that throws, like the redux-toolkit listener middleware, and still run the other effects', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const ping = createAction<number>('ping');
    const error = new Error('boom');
    const calls: Array<string> = [];
    const listenerMiddleware = createSyncListenerMiddleware();
    listenerMiddleware.startListening({
      actionCreator: ping,
      effect: () => {
        throw error;
      },
    });
    listenerMiddleware.startListening({
      actionCreator: ping,
      effect: action => {
        calls.push(`second ${action.payload}`);
      },
    });
    const store = createRechartsStore();
    const dispatch = listenerMiddleware.middleware({ getState: store.getState, dispatch: store.dispatch })(
      store.dispatch,
    );
    const action = ping(3);

    expect(dispatch(action)).toBe(action);
    expect(calls).toEqual(['second 3']);
    expect(consoleSpy).toHaveBeenCalledTimes(1);
    expect(consoleSpy).toHaveBeenCalledWith('listenerMiddleware/error', error, { raisedBy: 'effect' });
  });

  it('should log, not throw, when a chart event handler throws', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const error = new Error('boom');
    const { container } = render(
      <LineChart
        width={400}
        height={300}
        data={PageData}
        onClick={() => {
          throw error;
        }}
      >
        <Line dataKey="uv" />
      </LineChart>,
    );
    const wrapper = container.querySelector('.recharts-wrapper');
    expect(wrapper).not.toBeNull();
    if (wrapper == null) {
      return;
    }

    expect(() => fireEvent.click(wrapper)).not.toThrow();

    expect(consoleSpy).toHaveBeenCalledWith('listenerMiddleware/error', error, { raisedBy: 'effect' });
  });
});
