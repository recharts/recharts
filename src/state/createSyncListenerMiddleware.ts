import { Middleware, MiddlewareAPI } from '@reduxjs/toolkit';
import { AppDispatch, RechartsRootState } from './store';

export type SyncListenerApi = MiddlewareAPI<AppDispatch, RechartsRootState>;

type SyncListenerEffect<A> = (action: A, listenerApi: SyncListenerApi) => void;

/*
 * `match` uses method syntax, so that the action creators of both redux-toolkit v1 (which take an Action)
 * and v2 (which take unknown) fit.
 */
type SyncListenerForActionCreator<A> = {
  actionCreator: { match(action: unknown): action is A };
  effect: SyncListenerEffect<A>;
};

type SyncListenerForMatcher<A> = {
  matcher: (action: unknown) => action is A;
  effect: SyncListenerEffect<A>;
};

export type SyncListenerMiddleware = {
  middleware: Middleware<object, RechartsRootState>;
  startListening: {
    <A>(listener: SyncListenerForActionCreator<A>): void;
    <A>(listener: SyncListenerForMatcher<A>): void;
  };
};

/**
 * A small, synchronous replacement for redux-toolkit's `createListenerMiddleware`.
 *
 * redux-toolkit gives every listener a random id (`nanoid`, which calls `Math.random()`) when it starts listening.
 * Every chart creates its own store, and some middlewares, while it renders, and Next.js fails the prerender
 * of any page that reads `Math.random()` during render. This one keeps its listeners in a plain array instead.
 *
 * Like the listener middleware, effects run after the reducers have handled the action, in the order they were added,
 * and an effect that throws is logged with `console.error` without stopping the other effects or the dispatch.
 *
 * @returns a middleware with its own listeners
 */
export function createSyncListenerMiddleware(): SyncListenerMiddleware {
  const listeners: Array<(action: unknown, listenerApi: SyncListenerApi) => void> = [];
  function startListening<A>(listener: SyncListenerForActionCreator<A> | SyncListenerForMatcher<A>): void {
    listeners.push((action, listenerApi) => {
      if ('actionCreator' in listener) {
        if (listener.actionCreator.match(action)) {
          listener.effect(action, listenerApi);
        }
      } else if (listener.matcher(action)) {
        listener.effect(action, listenerApi);
      }
    });
  }
  return {
    startListening,
    middleware: listenerApi => next => action => {
      const result = next(action);
      listeners.forEach(listener => {
        try {
          listener(action, listenerApi);
        } catch (error) {
          // the same message as redux-toolkit's listener middleware
          // eslint-disable-next-line no-console
          console.error('listenerMiddleware/error', error, { raisedBy: 'effect' });
        }
      });
      return result;
    },
  };
}
