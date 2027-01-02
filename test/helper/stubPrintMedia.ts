import { act } from '@testing-library/react';
import { vi } from 'vitest';

/**
 * jsdom has no `matchMedia` and no print layout. This adds a `matchMedia` where only the `print` query can match.
 * @returns a function that switches the page to its print layout and back, and the listeners that wait for it
 */
export function stubPrintMedia(): { setPrinting: (printing: boolean) => void; listeners: ReadonlySet<() => void> } {
  let isPrinting = false;
  const listeners = new Set<() => void>();
  vi.stubGlobal('matchMedia', (query: string) => ({
    get matches() {
      return query === 'print' && isPrinting;
    },
    addEventListener: (_type: 'change', listener: () => void) => query === 'print' && listeners.add(listener),
    removeEventListener: (_type: 'change', listener: () => void) => listeners.delete(listener),
  }));
  return {
    setPrinting: printing => {
      isPrinting = printing;
      // The browser does not notify listeners that were added while it dispatches the event
      const notified = Array.from(listeners);
      notified.forEach(listener => act(listener));
    },
    listeners,
  };
}
