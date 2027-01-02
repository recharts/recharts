import { useEffect, useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { noop } from './DataUtils';

/**
 * React 16 and 17 may run other effects only after the page has printed, which is too late for the paper.
 * React 16 to 18 warn about layout effects on the server.
 */
export const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * @returns `true` while the page has its print layout
 */
export function isPrintLayout(): boolean {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('print')?.matches);
}

/**
 * Calls the listener when the page switches to its print layout, and again when it switches back.
 * `beforeprint` is too early for measuring, because it fires before the print layout is applied.
 *
 * `window.print()` blocks the page, so an update that React only schedules would miss the paper.
 * That is why state updates from the listener render synchronously.
 *
 * @param listener receives `true` when the print layout starts, and `false` when it ends
 * @returns function that removes the listener
 */
export function subscribeToPrintMedia(listener: (isPrinting: boolean) => void): () => void {
  const mediaQuery = window.matchMedia?.('print');
  if (!mediaQuery?.addEventListener) {
    return noop;
  }
  const handleChange = () => flushSync(() => listener(mediaQuery.matches));
  mediaQuery.addEventListener('change', handleChange);
  return () => mediaQuery.removeEventListener('change', handleChange);
}

/**
 * Paper shows a single frame, so animated components use this to render their last one.
 * @returns `true` while the page has its print layout
 */
export function useIsPrinting(): boolean {
  const [isPrinting, setIsPrinting] = useState(isPrintLayout);

  useIsomorphicLayoutEffect(() => subscribeToPrintMedia(setIsPrinting), []);

  return isPrinting;
}
