import * as React from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Line, LineChart, patterns } from '../../../src';
import { SelectionOverlay } from '../../../src/chart/zoom/SelectionOverlay';
import { SelectionRect } from '../../../src/chart/zoom/ZoomGestureApi';
import { RechartsTheme } from '../../../src/theme/RechartsTheme';
import { RechartsThemeProvider } from '../../../src/theme/RechartsThemeContext';
import { emptyTheme } from '../../../src/theme/emptyTheme';
import { lightTheme } from '../../../src/theme/lightTheme';
import { pattern } from '../../../src/fill/fillDefinitions';
import { assertNotNull } from '../../helper/assertNotNull';

const SELECTION: SelectionRect = { x: 10, y: 20, width: 30, height: 40 };

type OverlayProps = React.ComponentProps<typeof SelectionOverlay>;

/**
 * Renders the overlay in a plain SVG, optionally under a theme, and returns the rectangle it drew.
 * Outside of a chart, the overlay renders in place instead of in its z-index layer.
 */
function renderOverlay(props: OverlayProps, theme?: RechartsTheme) {
  const { container } = render(
    <RechartsThemeProvider value={theme}>
      <svg>
        <SelectionOverlay {...props} />
      </svg>
    </RechartsThemeProvider>,
  );
  return { rect: container.querySelector<SVGRectElement>('.recharts-zoom-selection'), container };
}

function renderVisibleOverlay(props: OverlayProps, theme?: RechartsTheme): SVGRectElement {
  const { rect } = renderOverlay(props, theme);
  assertNotNull(rect);
  return rect;
}

describe('SelectionOverlay', () => {
  it('renders nothing when there is no selection', () => {
    expect(renderOverlay({ selection: null }).rect).toBeNull();
  });

  it('positions the rectangle from the selection geometry', () => {
    const rect = renderVisibleOverlay({ selection: SELECTION });

    expect(rect).toHaveAttribute('x', '10');
    expect(rect).toHaveAttribute('y', '20');
    expect(rect).toHaveAttribute('width', '30');
    expect(rect).toHaveAttribute('height', '40');
  });

  it('does not intercept pointer events', () => {
    expect(renderVisibleOverlay({ selection: SELECTION }).style.pointerEvents).toBe('none');
  });

  it('renders a zero-sized rectangle at the drag origin', () => {
    const rect = renderVisibleOverlay({ selection: { x: 5, y: 6, width: 0, height: 0 } });

    expect(rect).toHaveAttribute('width', '0');
    expect(rect).toHaveAttribute('height', '0');
  });

  it('appends a custom className to the stable one', () => {
    const rect = renderVisibleOverlay({ selection: SELECTION, className: 'my-selection' });

    expect(rect).toHaveClass('recharts-zoom-selection');
    expect(rect).toHaveClass('my-selection');
  });

  describe('theme', () => {
    it('uses the legacy look without a theme', () => {
      const rect = renderVisibleOverlay({ selection: SELECTION });

      expect(rect).toHaveAttribute('fill', '#7878ff');
      expect(rect).toHaveAttribute('fill-opacity', '0.15');
      expect(rect).toHaveAttribute('stroke', '#5050c8');
      expect(rect).toHaveAttribute('stroke-opacity', '0.6');
    });

    it('uses the cursor styles of the theme', () => {
      const rect = renderVisibleOverlay({ selection: SELECTION }, lightTheme);

      expect(rect).toHaveAttribute('fill', '#e4e4e7');
      expect(rect).toHaveAttribute('fill-opacity', '0.7');
      expect(rect).toHaveAttribute('stroke', '#d4d4d8');
    });

    it('leaves the rectangle to browser defaults in a theme without cursor styles', () => {
      const rect = renderVisibleOverlay({ selection: SELECTION }, emptyTheme);

      expect(rect).not.toHaveAttribute('fill');
      expect(rect).not.toHaveAttribute('stroke');
    });

    it('draws the fill object of the cursor styles', () => {
      const theme: RechartsTheme = {
        ...lightTheme,
        cursor: { fill: { color: '#2b6cb0', definition: pattern(patterns.diagonal) } },
      };
      const { rect, container } = renderOverlay({ selection: SELECTION }, theme);
      assertNotNull(rect);

      const definition = container.querySelector('defs > [id^="recharts-zoom-selection-fill"]');
      assertNotNull(definition);
      expect(rect).toHaveAttribute('fill', `url(#${definition.id})`);
    });

    it('shrinks the pattern tiles to fit a narrow selection', () => {
      const theme: RechartsTheme = {
        ...lightTheme,
        cursor: { fill: { color: '#2b6cb0', definition: pattern(patterns.diagonal) } },
      };
      const narrow = renderOverlay({ selection: { x: 0, y: 0, width: 3, height: 200 } }, theme).container;
      const wide = renderOverlay({ selection: { x: 0, y: 0, width: 400, height: 200 } }, theme).container;

      expect(narrow.querySelector('pattern')?.getAttribute('patternTransform')).toMatch(/scale\(/);
      expect(wide.querySelector('pattern')?.getAttribute('patternTransform') ?? '').not.toMatch(/scale\(/);
    });

    it('lets a custom style win over the theme', () => {
      const rect = renderVisibleOverlay(
        { selection: SELECTION, style: { fill: 'red', strokeDasharray: '4 2' } },
        lightTheme,
      );

      expect(rect.style.fill).toBe('red');
      expect(rect.style.strokeDasharray).toBe('4 2');
      // Geometry is still driven by the selection.
      expect(rect).toHaveAttribute('x', '10');
    });
  });

  it('draws in the cursor layer of a chart, under the data', () => {
    const { container } = render(
      <LineChart width={300} height={200} data={[{ value: 1 }, { value: 2 }]}>
        <Line dataKey="value" isAnimationActive={false} />
        <SelectionOverlay selection={SELECTION} />
      </LineChart>,
    );
    const rect = container.querySelector('.recharts-zoom-selection');
    assertNotNull(rect);

    expect(rect.closest('.recharts-zIndex-layer_200')).not.toBeNull();
  });
});
