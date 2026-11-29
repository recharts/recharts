import * as React from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SelectionOverlay } from '../../../src/chart/zoom/SelectionOverlay';
import { SelectionRect } from '../../../src/chart/zoom/ZoomGestureApi';
import { TooltipPortalContext } from '../../../src/context/tooltipPortalContext';
import { assertNotNull } from '../../helper/assertNotNull';

const SELECTION: SelectionRect = { x: 10, y: 20, width: 30, height: 40 };

type OverlayProps = React.ComponentProps<typeof SelectionOverlay>;

/**
 * Renders the overlay with `portalTarget` as the chart wrapper element, and returns the rectangle it
 * portalled there. The target does not need to be attached to the document.
 */
function renderOverlay(props: OverlayProps, portalTarget: HTMLElement | null = document.createElement('div')) {
  render(
    <TooltipPortalContext.Provider value={portalTarget}>
      <SelectionOverlay {...props} />
    </TooltipPortalContext.Provider>,
  );
  return portalTarget?.querySelector<HTMLElement>('.recharts-zoom-selection') ?? null;
}

function renderVisibleOverlay(props: OverlayProps): HTMLElement {
  const rect = renderOverlay(props);
  assertNotNull(rect);
  return rect;
}

describe('SelectionOverlay', () => {
  it('renders nothing when there is no selection', () => {
    expect(renderOverlay({ selection: null })).toBeNull();
  });

  it('renders nothing when the wrapper element is not mounted yet', () => {
    renderOverlay({ selection: SELECTION }, null);

    expect(document.querySelector('.recharts-zoom-selection')).toBeNull();
  });

  it('portals the rectangle into the chart wrapper element', () => {
    const portalTarget = document.createElement('div');
    renderOverlay({ selection: SELECTION }, portalTarget);

    expect(portalTarget.firstElementChild).toHaveClass('recharts-zoom-selection');
  });

  it('positions the rectangle from the selection geometry', () => {
    const rect = renderVisibleOverlay({ selection: SELECTION });

    expect(rect.style.position).toBe('absolute');
    expect(rect.style.left).toBe('10px');
    expect(rect.style.top).toBe('20px');
    expect(rect.style.width).toBe('30px');
    expect(rect.style.height).toBe('40px');
  });

  it('does not intercept pointer events', () => {
    expect(renderVisibleOverlay({ selection: SELECTION }).style.pointerEvents).toBe('none');
  });

  it('renders a zero-sized rectangle at the drag origin', () => {
    const rect = renderVisibleOverlay({ selection: { x: 5, y: 6, width: 0, height: 0 } });

    expect(rect.style.width).toBe('0px');
    expect(rect.style.height).toBe('0px');
  });

  it('appends a custom className to the stable one', () => {
    const rect = renderVisibleOverlay({ selection: SELECTION, className: 'my-selection' });

    expect(rect).toHaveClass('recharts-zoom-selection');
    expect(rect).toHaveClass('my-selection');
  });

  it('lets a custom style override the defaults', () => {
    const rect = renderVisibleOverlay({ selection: SELECTION, style: { background: 'red', border: '2px dashed red' } });

    expect(rect.style.background).toBe('red');
    expect(rect.style.borderWidth).toBe('2px');
    expect(rect.style.borderStyle).toBe('dashed');
    // Geometry is still driven by the selection.
    expect(rect.style.left).toBe('10px');
  });
});
