import * as React from 'react';
import { render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { SelectionOverlay } from '../../../src/chart/zoom/SelectionOverlay';
import { SelectionRect } from '../../../src/chart/zoom/ZoomGestureApi';
import { TooltipPortalContext } from '../../../src/context/tooltipPortalContext';
import { assertNotNull } from '../../helper/assertNotNull';

const SELECTION: SelectionRect = { x: 10, y: 20, width: 30, height: 40 };

type OverlayLook = { className?: string; style?: React.CSSProperties };

function Overlay({
  selection,
  element,
  look = {},
}: {
  selection: SelectionRect | null;
  element: HTMLElement | null;
  look?: OverlayLook;
}) {
  return (
    <TooltipPortalContext.Provider value={element}>
      <SelectionOverlay selection={selection} className={look.className} style={look.style} />
    </TooltipPortalContext.Provider>
  );
}

describe('SelectionOverlay', () => {
  let host: HTMLElement;

  const renderOverlay = (
    selection: SelectionRect | null,
    element: HTMLElement | null = host,
    look?: OverlayLook,
  ): HTMLElement | null => {
    render(<Overlay selection={selection} element={element} look={look} />);
    return host.querySelector<HTMLElement>('.recharts-zoom-selection');
  };

  const renderVisibleOverlay = (selection: SelectionRect, look?: OverlayLook): HTMLElement => {
    const rect = renderOverlay(selection, host, look);
    assertNotNull(rect);
    return rect;
  };

  beforeEach(() => {
    host = document.createElement('div');
    document.body.appendChild(host);
  });

  afterEach(() => {
    host.remove();
  });

  it('renders nothing when there is no selection', () => {
    expect(renderOverlay(null)).toBeNull();
  });

  it('renders nothing when the wrapper element is not mounted yet', () => {
    render(<Overlay selection={SELECTION} element={null} />);
    expect(document.querySelector('.recharts-zoom-selection')).toBeNull();
  });

  it('portals the rectangle into the chart wrapper element', () => {
    const rect = renderVisibleOverlay(SELECTION);

    expect(rect.parentElement).toBe(host);
  });

  it('positions the rectangle from the selection geometry', () => {
    const rect = renderVisibleOverlay(SELECTION);

    expect(rect.style.position).toBe('absolute');
    expect(rect.style.left).toBe('10px');
    expect(rect.style.top).toBe('20px');
    expect(rect.style.width).toBe('30px');
    expect(rect.style.height).toBe('40px');
  });

  it('does not intercept pointer events', () => {
    expect(renderVisibleOverlay(SELECTION).style.pointerEvents).toBe('none');
  });

  it('renders a zero-sized rectangle at the drag origin', () => {
    const rect = renderVisibleOverlay({ x: 5, y: 6, width: 0, height: 0 });

    expect(rect.style.width).toBe('0px');
    expect(rect.style.height).toBe('0px');
  });

  it('appends a custom className to the stable one', () => {
    const rect = renderVisibleOverlay(SELECTION, { className: 'my-selection' });

    expect(rect).toHaveClass('recharts-zoom-selection');
    expect(rect).toHaveClass('my-selection');
  });

  it('lets a custom style override the defaults', () => {
    const rect = renderVisibleOverlay(SELECTION, { style: { background: 'red', border: '2px dashed red' } });

    expect(rect.style.background).toBe('red');
    expect(rect.style.borderWidth).toBe('2px');
    expect(rect.style.borderStyle).toBe('dashed');
    // Geometry is still driven by the selection.
    expect(rect.style.left).toBe('10px');
  });
});
