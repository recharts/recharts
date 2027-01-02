import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { noop } from './DataUtils';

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
  const [isPrinting, setIsPrinting] = useState(
    () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('print')?.matches),
  );

  useEffect(() => subscribeToPrintMedia(setIsPrinting), []);

  return isPrinting;
}
