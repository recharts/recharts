import { afterEach, describe, expect, it } from 'vitest';
import { axisIncludes, isInteractiveZoomTarget } from '../../../src/chart/zoom/ZoomGestureApi';

function createWrapper(surfaceContent = '<g id="mark"></g>'): HTMLElement {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `<svg class="recharts-surface">${surfaceContent}</svg>`;
  document.body.appendChild(wrapper);
  return wrapper;
}

describe('isInteractiveZoomTarget', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('returns false for a non-element target', () => {
    expect(isInteractiveZoomTarget(null)).toBe(false);
    expect(isInteractiveZoomTarget(window)).toBe(false);
  });

  it.each([
    ['<button></button>', 'button'],
    ['<a href="#x"></a>', 'a'],
    ['<input />', 'input'],
    ['<select></select>', 'select'],
    ['<textarea></textarea>', 'textarea'],
    ['<summary></summary>', 'summary'],
    ['<div contenteditable="true"></div>', 'div'],
    ['<div role="button"></div>', 'div'],
    ['<div role="slider"></div>', 'div'],
    ['<div data-recharts-zoom-scrollbar="x"></div>', 'div'],
    ['<div data-recharts-zoom-interaction-island="true"></div>', 'div'],
  ])('treats %s as interactive', (html, selector) => {
    const host = createWrapper();
    host.insertAdjacentHTML('beforeend', html);
    expect(isInteractiveZoomTarget(host.querySelector(selector))).toBe(true);
  });

  it('treats a descendant of an interactive element as interactive', () => {
    const host = createWrapper();
    host.insertAdjacentHTML('beforeend', '<button><span id="label"></span></button>');
    expect(isInteractiveZoomTarget(host.querySelector('#label'))).toBe(true);
  });

  it('does not treat a plain chart element as interactive', () => {
    const host = createWrapper();
    expect(isInteractiveZoomTarget(host.querySelector('#mark'))).toBe(false);
  });

  it('does not treat an anchor without href as interactive', () => {
    const host = createWrapper();
    host.insertAdjacentHTML('beforeend', '<a id="no-href"></a>');
    expect(isInteractiveZoomTarget(host.querySelector('#no-href'))).toBe(false);
  });
});

describe('axisIncludes', () => {
  it.each([
    ['xy', 'x', true],
    ['xy', 'y', true],
    ['x', 'x', true],
    ['x', 'y', false],
    ['y', 'x', false],
    ['y', 'y', true],
  ] as const)('%s includes %s: %s', (axis, dimension, expected) => {
    expect(axisIncludes(axis, dimension)).toBe(expected);
  });
});
