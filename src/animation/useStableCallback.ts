import { useCallback, useLayoutEffect, useRef } from 'react';

/**
 * Returns a function with a constant identity that always calls the latest `callback`.
 *
 * Use this for callbacks that an effect only calls and does not depend on. Putting such a callback into
 * the effect dependencies would restart the effect whenever the caller passes a new function,
 * which is what every inline `onAnimationEnd={() => ...}` does on each render.
 *
 * The ref is updated in a layout effect, so it already holds the latest committed callback
 * when any `useEffect` runs, or when an animation frame fires right after the commit.
 *
 * @param callback the function to call, may change on every render
 * @returns a function with a constant identity
 */
export function useStableCallback<Args extends ReadonlyArray<unknown>, Result>(
  callback: (...args: Args) => Result,
): (...args: Args) => Result {
  const callbackRef = useRef(callback);

  useLayoutEffect(() => {
    callbackRef.current = callback;
  });

  return useCallback((...args: Args) => callbackRef.current(...args), []);
}
