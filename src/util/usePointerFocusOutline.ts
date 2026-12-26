import { useMemo, useRef } from 'react';

function isFocusVisible(element: Element): boolean {
  try {
    return element.matches(':focus-visible');
  } catch {
    // This browser does not support `:focus-visible`, so there is no way to tell. Keep the outline.
    return true;
  }
}

/**
 * Compares the outline with the one that the browser would draw without any styles from the application.
 */
function isDefaultOutline(element: SVGElement): boolean {
  const { style } = element;
  // With `outline: var(--name)` only the shorthand has a value. With separate properties it can be empty.
  if (style.outline || style.outlineStyle || style.outlineWidth || style.outlineColor) {
    return false;
  }
  const { outline, outlineStyle } = getComputedStyle(element);
  if (outlineStyle !== 'auto') {
    return false;
  }
  style.setProperty('outline', 'revert');
  const { outline: defaultOutline } = getComputedStyle(element);
  style.removeProperty('outline');
  return outline === defaultOutline;
}

type PointerFocusOutline = {
  /**
   * Call this when an element receives focus, and when it receives a key press while focused.
   */
  update: (focusedElement: EventTarget) => void;
  /**
   * Call this when the element loses focus.
   */
  reset: () => void;
};

/**
 * Browsers draw their default focus outline on an HTML element only if it matches `:focus-visible`: when it was
 * focused with the keyboard, or when the user pressed a key after clicking it. Chromium draws the outline on SVG
 * elements for every focus, so clicking or tapping a chart puts a box around it.
 *
 * This hides the outline of SVG elements that do not match `:focus-visible`, so that they behave like HTML elements.
 * It only hides the default outline. Focus styles that come from the application stay as they are.
 */
export function usePointerFocusOutline(): PointerFocusOutline {
  const elementWithHiddenOutline = useRef<SVGElement | null>(null);

  return useMemo(() => {
    const reset = () => {
      const style = elementWithHiddenOutline.current?.style;
      // While the default outline is hidden, the application can set its own one, such as `outline: none`. Keep that.
      if (style?.outlineStyle === 'none' && style.outline !== 'none') {
        style.removeProperty('outline-style');
      }
      elementWithHiddenOutline.current = null;
    };
    const update = (focusedElement: EventTarget) => {
      reset();
      if (focusedElement instanceof SVGElement && !isFocusVisible(focusedElement) && isDefaultOutline(focusedElement)) {
        focusedElement.style.setProperty('outline-style', 'none');
        elementWithHiddenOutline.current = focusedElement;
      }
    };
    return { update, reset };
  }, []);
}
