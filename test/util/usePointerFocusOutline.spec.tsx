import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import { Bar, BarChart, Customized } from '../../src';
import { assertNotNull } from '../helper/assertNotNull';

const originalMatches = Element.prototype.matches;

/**
 * jsdom has no pointer, so it says that every focused element matches `:focus-visible`.
 */
function mockFocusVisible(isFocusVisible: () => boolean) {
  vi.spyOn(Element.prototype, 'matches').mockImplementation(function matches(this: Element, selector: string) {
    return selector === ':focus-visible' ? isFocusVisible() : originalMatches.call(this, selector);
  });
}

function renderChart() {
  const { container } = render(
    <BarChart width={100} height={100} data={[{ value: 1 }]}>
      <Bar dataKey="value" isAnimationActive={false} />
      <Customized
        component={
          <foreignObject>
            <button type="button">HTML element</button>
          </foreignObject>
        }
      />
    </BarChart>,
  );
  const surface = container.querySelector<SVGElement>('.recharts-surface');
  assertNotNull(surface);
  const button = container.querySelector('button');
  assertNotNull(button);
  return { surface, button };
}

describe('usePointerFocusOutline', () => {
  const styleSheet = document.createElement('style');

  beforeEach(() => {
    // The default style of Chromium. It applies to HTML elements only with `:focus-visible`.
    styleSheet.textContent = 'svg:focus, button:focus { outline-style: auto; }';
    document.head.append(styleSheet);
  });

  afterEach(() => {
    styleSheet.remove();
  });

  it('should hide the default outline while the chart has pointer focus', () => {
    mockFocusVisible(() => false);
    const { surface } = renderChart();

    act(() => surface.focus());
    expect(surface.style.outlineStyle).toBe('none');

    act(() => surface.blur());
    expect(surface.style.outlineStyle).toBe('');
  });

  it('should keep the outline when the chart has keyboard focus', () => {
    mockFocusVisible(() => true);
    const { surface } = renderChart();

    act(() => surface.focus());
    expect(surface.style.outlineStyle).toBe('');
  });

  it('should show the outline again when a key press makes the focus visible', () => {
    let isFocusVisible = false;
    mockFocusVisible(() => isFocusVisible);
    const { surface } = renderChart();
    act(() => surface.focus());

    // Browsers do not make the focus visible for a modifier key
    fireEvent.keyDown(surface, { key: 'Control' });
    expect(surface.style.outlineStyle).toBe('none');

    isFocusVisible = true;
    fireEvent.keyDown(surface, { key: 'ArrowRight' });
    expect(surface.style.outlineStyle).toBe('');
  });

  it('should keep a focus style that comes from the application', () => {
    styleSheet.textContent = 'svg:focus { outline-style: solid; }';
    mockFocusVisible(() => false);
    const { surface } = renderChart();

    act(() => surface.focus());
    expect(surface.style.outlineStyle).toBe('');
  });

  it('should keep an inline outline that comes from the application', () => {
    mockFocusVisible(() => false);
    const { surface } = renderChart();
    surface.style.outlineStyle = 'auto';

    act(() => surface.focus());
    expect(surface.style.outlineStyle).toBe('auto');

    act(() => surface.blur());
    expect(surface.style.outlineStyle).toBe('auto');
  });

  it('should keep an inline outline that comes from the application and uses a CSS variable', () => {
    styleSheet.textContent += ':root { --ring: 2px auto red; }';
    mockFocusVisible(() => false);
    const { surface } = renderChart();
    surface.style.outline = 'var(--ring)';

    act(() => surface.focus());
    act(() => surface.blur());
    expect(surface.style.outline).toBe('var(--ring)');
  });

  it('should keep an inline outline that the application sets while the default outline is hidden', () => {
    mockFocusVisible(() => false);
    const { surface } = renderChart();
    act(() => surface.focus());
    expect(surface.style.outlineStyle).toBe('none');

    surface.style.outlineStyle = 'solid';
    act(() => surface.blur());
    expect(surface.style.outlineStyle).toBe('solid');
  });

  it('should keep the outline when the browser does not support :focus-visible', () => {
    mockFocusVisible(() => {
      throw new DOMException('not a valid selector', 'SyntaxError');
    });
    const { surface } = renderChart();

    act(() => surface.focus());
    expect(surface.style.outlineStyle).toBe('');
  });

  it('should not change HTML elements inside of the chart', () => {
    mockFocusVisible(() => false);
    const { button } = renderChart();

    act(() => button.focus());
    expect(button).toHaveFocus();
    expect(button.style.outlineStyle).toBe('');
  });
});
