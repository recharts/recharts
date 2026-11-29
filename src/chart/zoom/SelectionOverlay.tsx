import * as React from 'react';
import { CSSProperties, useContext } from 'react';
import { createPortal } from 'react-dom';
import { clsx } from '../../util/clsx';
import { TooltipPortalContext } from '../../context/tooltipPortalContext';
import { SelectionRect } from './ZoomGestureApi';

type SelectionOverlayProps = {
  /** The rectangle to draw, or `null` when no selection is in progress. */
  selection: SelectionRect | null;
  /** Class added next to the stable `recharts-zoom-selection` class. */
  className?: string;
  /** Inline style merged over the default look. */
  style?: CSSProperties;
};

/**
 * The drag selection rectangle, portalled into the chart wrapper so it sits over the SVG. The default
 * colors are inline, so `style` wins over them, and `.recharts-zoom-selection` is stable for plain CSS.
 */
export function SelectionOverlay({ selection, className, style }: SelectionOverlayProps) {
  const element = useContext(TooltipPortalContext);
  if (selection == null || element == null) {
    return null;
  }
  return createPortal(
    <div
      className={clsx('recharts-zoom-selection', className)}
      style={{
        position: 'absolute',
        left: selection.x,
        top: selection.y,
        width: selection.width,
        height: selection.height,
        background: 'rgba(120, 120, 255, 0.15)',
        border: '1px solid rgba(80, 80, 200, 0.6)',
        pointerEvents: 'none',
        ...style,
      }}
    />,
    element,
  );
}
