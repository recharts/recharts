import React, { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { act, render } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { hydrateRoot } from 'react-dom/client';
import { ClipPathProvider, useClipPathId } from '../../src/container/ClipPathProvider';
import { RechartsStoreProvider } from '../../src/state/RechartsStoreProvider';
import { RechartsRootState } from '../../src/state/store';
import { uniqueId } from '../../src/util/DataUtils';

const preloadedStateWithLayout: Partial<RechartsRootState> = {
  layout: {
    layoutType: 'horizontal',
    width: 500,
    height: 300,
    margin: { top: 5, right: 5, bottom: 5, left: 5 },
    scale: 1,
  },
};

function ClipPathIdConsumer({ onId }: { onId?: (id: string | undefined) => void }) {
  const clipPathId = useClipPathId();
  onId?.(clipPathId);
  return <g data-testid="consumer" clipPath={clipPathId ? `url(#${clipPathId})` : undefined} />;
}

function TestTree({ onId }: { onId?: (id: string | undefined) => void }) {
  return (
    <RechartsStoreProvider preloadedState={preloadedStateWithLayout}>
      <svg width={500} height={300}>
        <ClipPathProvider>
          <ClipPathIdConsumer onId={onId} />
        </ClipPathProvider>
      </svg>
    </RechartsStoreProvider>
  );
}

/**
 * In jsdom, `window` is defined so react-redux's Provider calls `useLayoutEffect` even inside `renderToString`,
 * which emits a React SSR warning. Suppress only that warning during the server-render step.
 */
function renderTreeToString(element: ReactElement): string {
  const unexpectedErrors: Array<unknown[]> = [];
  const spy = vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
    const first = typeof args[0] === 'string' ? args[0] : '';
    if (first.includes('useLayoutEffect does nothing on the server')) {
      return;
    }
    unexpectedErrors.push(args);
  });
  try {
    const html = renderToString(element);
    expect(unexpectedErrors).toEqual([]);
    return html;
  } finally {
    spy.mockRestore();
  }
}

describe('ClipPathProvider', () => {
  it('generates identical clipPath IDs across separate SSR renders', () => {
    const firstHtml = renderTreeToString(<TestTree />);
    const secondHtml = renderTreeToString(<TestTree />);

    expect(firstHtml).toMatch(/<clipPath id="recharts-.+-clip">/);
    expect(secondHtml).toBe(firstHtml);
  });

  it('hydrates without prop id mismatch warnings', () => {
    // Advance any module-level counters as happens on a server handling multiple requests
    renderTreeToString(<TestTree />);
    const serverHtml = renderTreeToString(<TestTree />);

    const container = document.createElement('div');
    container.innerHTML = serverHtml;
    document.body.appendChild(container);

    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const hydratedIds: Array<string | undefined> = [];

    let root: ReturnType<typeof hydrateRoot> | undefined;
    try {
      act(() => {
        root = hydrateRoot(container, <TestTree onId={id => hydratedIds.push(id)} />);
      });

      expect(consoleErrorSpy).not.toHaveBeenCalled();

      const clipPath = container.querySelector('clipPath');
      expect(clipPath).not.toBeNull();
      const clipPathId = clipPath?.getAttribute('id');
      expect(clipPathId).toMatch(/^recharts-.+-clip$/);
      expect(hydratedIds[hydratedIds.length - 1]).toBe(clipPathId);
    } finally {
      act(() => {
        root?.unmount();
      });
      consoleErrorSpy.mockRestore();
      container.remove();
    }
  });

  it('generates distinct clipPath IDs for sibling providers in the same tree', () => {
    const { container } = render(
      <div>
        <TestTree />
        <TestTree />
      </div>,
    );

    const clipPaths = container.querySelectorAll('clipPath');
    expect(clipPaths).toHaveLength(2);
    const firstId = clipPaths[0]?.getAttribute('id');
    const secondId = clipPaths[1]?.getAttribute('id');
    expect(firstId).toMatch(/^recharts-.+-clip$/);
    expect(secondId).toMatch(/^recharts-.+-clip$/);
    expect(firstId).not.toBe(secondId);
  });

  it('keeps the same clipPath ID across rerenders without advancing uniqueId', () => {
    const observedIds: Array<string | undefined> = [];
    const { rerender } = render(<TestTree onId={id => observedIds.push(id)} />);

    const counterBefore = Number(uniqueId('').replace(/\D/g, ''));
    rerender(<TestTree onId={id => observedIds.push(id)} />);
    const counterAfter = Number(uniqueId('').replace(/\D/g, ''));

    expect(observedIds).toHaveLength(2);
    expect(observedIds[0]).toBe(observedIds[1]);
    expect(counterAfter).toBe(counterBefore + 1);
  });

  it('renders nothing when plotArea is unavailable', () => {
    const { container } = render(
      <svg>
        <ClipPathProvider>
          <g data-testid="child" />
        </ClipPathProvider>
      </svg>,
    );

    expect(container.querySelector('clipPath')).toBeNull();
    expect(container.querySelector('[data-testid="child"]')).toBeNull();
  });
});
