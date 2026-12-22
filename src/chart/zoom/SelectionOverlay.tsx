import * as React from 'react';
import { CSSProperties } from 'react';
import { clsx } from '../../util/clsx';
import { getShapeBounds, useFillPaint } from '../../fill/fillDefinitions';
import { ColorStyles2D, useThemeFillObject, withFillColor } from '../../theme/themeFill';
import { useBackwardsCompatibleTheme } from '../../theme/useBackwardsCompatibleTheme';
import { ZIndexLayer } from '../../zIndex/ZIndexLayer';
import { DefaultZIndexes } from '../../zIndex/DefaultZIndexes';
import { SelectionRect } from './ZoomGestureApi';

type SelectionOverlayProps = {
  /** The rectangle to draw, or `null` when no selection is in progress. */
  selection: SelectionRect | null;
  /** Class added next to the stable `recharts-zoom-selection` class. */
  className?: string;
  /** Inline style of the rectangle. It wins over the theme. */
  style?: CSSProperties;
};

/**
 * The look of the selection in charts without a theme.
 */
const legacySelectionStyle: ColorStyles2D = {
  fill: '#7878ff',
  fillOpacity: 0.15,
  stroke: '#5050c8',
  strokeOpacity: 0.6,
};

const noExplicitStyle: ColorStyles2D = {};

/**
 * The drag selection rectangle. It is interaction feedback like the Tooltip cursor, so it takes the
 * `cursor` styles of the theme, fill objects included, and draws in the cursor layer, under the data.
 * `.recharts-zoom-selection` is stable for plain CSS.
 */
export function SelectionOverlay({ selection, className, style }: SelectionOverlayProps) {
  const themeStyle = useBackwardsCompatibleTheme(
    theme => withFillColor(theme.cursor),
    noExplicitStyle,
    legacySelectionStyle,
  );
  // the definition paints one rectangle, so a pattern can shrink its tiles to fit a narrow selection
  const { paint, definition } = useFillPaint(
    useThemeFillObject(theme => theme.cursor),
    themeStyle.fill,
    'recharts-zoom-selection-fill',
    getShapeBounds(selection?.width, selection?.height),
  );
  if (selection == null) {
    return null;
  }
  return (
    <ZIndexLayer zIndex={DefaultZIndexes.cursorRectangle}>
      {definition != null && <defs>{definition}</defs>}
      <rect
        className={clsx('recharts-zoom-selection', className)}
        x={selection.x}
        y={selection.y}
        width={selection.width}
        height={selection.height}
        {...themeStyle}
        fill={paint}
        style={{ pointerEvents: 'none', ...style }}
      />
    </ZIndexLayer>
  );
}
