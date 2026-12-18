import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  defaultZoomKeyboardBindings,
  installKeyboardGesture,
  getKeyboardGestureAriaKeyShortcuts,
  KeyboardGestureConfig,
} from '../../../src/chart/zoom/keyboardGesture';
import { zoomBindingsX, zoomBindingsY } from '../../../src/chart/zoom/zoomBindingPresets';
import { cleanupMockZoomApi, createMockZoomApi, MockZoomApi } from './zoomGestureTestHelpers';

const STEP = 1.15;
const PAN_STEP = 0.25;

const defaultConfig: KeyboardGestureConfig = {
  bindings: defaultZoomKeyboardBindings,
  maxZoom: 25,
  zoomFactor: STEP,
  panStep: PAN_STEP,
};

describe('getKeyboardGestureAriaKeyShortcuts', () => {
  it('lists all shortcuts of the default bindings', () => {
    expect(getKeyboardGestureAriaKeyShortcuts(defaultZoomKeyboardBindings)).toBe(
      'Plus = - _ 0 Shift+ArrowLeft Shift+ArrowRight Shift+ArrowUp Shift+ArrowDown',
    );
  });

  it('lists only the horizontal pan keys of the x preset', () => {
    expect(getKeyboardGestureAriaKeyShortcuts(zoomBindingsX.keyboard)).toBe(
      'Plus = - _ 0 Shift+ArrowLeft Shift+ArrowRight',
    );
  });

  it('lists only the vertical pan keys of the y preset', () => {
    expect(getKeyboardGestureAriaKeyShortcuts(zoomBindingsY.keyboard)).toBe(
      'Plus = - _ 0 Shift+ArrowUp Shift+ArrowDown',
    );
  });

  it('spells the plus key Plus because + is the separator inside aria-keyshortcuts', () => {
    const shortcuts = getKeyboardGestureAriaKeyShortcuts(defaultZoomKeyboardBindings).split(' ');
    expect(shortcuts).not.toContain('+');
    expect(shortcuts).toContain('Plus');
  });

  it('advertises effective bindings and requires an aria key for layout-dependent characters', () => {
    const shortcuts = getKeyboardGestureAriaKeyShortcuts({
      ...defaultZoomKeyboardBindings,
      zoomIn: [
        { key: '+', modifiers: ['Shift'], ariaKey: '=' },
        { key: ' ' },
        { key: '@', modifiers: ['Alt'] },
        { key: '?', modifiers: ['Shift'], ariaKey: null },
      ],
      zoomOut: [],
    }).split(' ');

    expect(shortcuts).toContain('Shift+=');
    expect(shortcuts).toContain('Space');
    expect(shortcuts).not.toContain('Plus');
    expect(shortcuts).not.toContain('Alt+@');
    expect(shortcuts).not.toContain('Shift+?');
    expect(shortcuts).not.toContain('-');
  });
});

describe('installKeyboardGesture', () => {
  let api: MockZoomApi, uninstall: () => void;

  const install = (config: Partial<KeyboardGestureConfig> = {}): void => {
    uninstall = installKeyboardGesture(api, () => ({ ...defaultConfig, ...config }));
  };

  const press = (key: string, init: KeyboardEventInit = {}, target: Element = api.element): KeyboardEvent => {
    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init });
    target.dispatchEvent(event);
    return event;
  };

  beforeEach(() => {
    api = createMockZoomApi();
  });

  afterEach(() => {
    uninstall?.();
    cleanupMockZoomApi(api);
  });

  describe('zoom', () => {
    it.each(['+', '='])('zooms in around the middle of the plot on %s', key => {
      install();
      const event = press(key);

      expect(api.zoomBy).toHaveBeenCalledWith('x', STEP, 0.5);
      expect(api.zoomBy).toHaveBeenCalledWith('y', STEP, 0.5);
      expect(event.defaultPrevented).toBe(true);
    });

    it.each(['-', '_'])('zooms out on %s', key => {
      install();
      press(key);

      expect(api.zoomBy).toHaveBeenCalledWith('x', 1 / STEP, 0.5);
      expect(api.zoomBy).toHaveBeenCalledWith('y', 1 / STEP, 0.5);
    });

    it.each([
      ['+', STEP],
      ['=', STEP],
      ['-', 1 / STEP],
      ['_', 1 / STEP],
    ] as const)('also handles Shift + %s when a layout reports that key', (key, factor) => {
      install();
      press(key, { shiftKey: true });

      expect(api.zoomBy).toHaveBeenCalledWith('x', factor, 0.5);
    });

    it('zooms only the dimension of the binding', () => {
      install({ bindings: zoomBindingsX.keyboard });
      press('+');

      expect(api.zoomBy).toHaveBeenCalledWith('x', STEP, 0.5);
      expect(api.zoomBy).not.toHaveBeenCalledWith('y', expect.anything(), expect.anything());
    });

    it.each([{ ctrlKey: true }, { metaKey: true }])('leaves browser zoom shortcuts alone (%o)', modifier => {
      install();
      const event = press('+', modifier);

      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    });
  });

  describe('reset', () => {
    it('resets the dimension of the binding on 0', () => {
      install({ bindings: zoomBindingsY.keyboard });
      const event = press('0');

      expect(api.reset).toHaveBeenCalledWith('y');
      expect(event.defaultPrevented).toBe(true);
    });

    it('also resets on Shift + 0 when a layout reports that key', () => {
      install();
      press('0', { shiftKey: true });

      expect(api.reset).toHaveBeenCalledWith(['x', 'y']);
    });

    it('leaves Escape alone', () => {
      install();
      const event = press('Escape');

      expect(api.reset).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    });

    it('leaves Ctrl + 0 to the browser', () => {
      install();
      press('0', { ctrlKey: true });

      expect(api.reset).not.toHaveBeenCalled();
    });
  });

  describe('pan', () => {
    it.each([
      ['ArrowLeft', 'x', -PAN_STEP],
      ['ArrowRight', 'x', PAN_STEP],
      ['ArrowUp', 'y', -PAN_STEP],
      ['ArrowDown', 'y', PAN_STEP],
    ] as const)('pans in the screen direction of Shift + %s', (key, dimension, delta) => {
      install();
      const event = press(key, { shiftKey: true });

      expect(api.panBy).toHaveBeenCalledWith(dimension, delta);
      expect(event.defaultPrevented).toBe(true);
    });

    it('leaves plain arrows to the accessibility layer', () => {
      install();
      const event = press('ArrowRight');

      expect(api.panBy).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    });

    it.each([{ altKey: true }, { ctrlKey: true }, { metaKey: true }])(
      'leaves Shift + arrow with another modifier alone (%o)',
      modifier => {
        install();
        press('ArrowLeft', { shiftKey: true, ...modifier });

        expect(api.panBy).not.toHaveBeenCalled();
      },
    );

    it('leaves a pan key without a binding alone', () => {
      install({ bindings: zoomBindingsX.keyboard });
      const event = press('ArrowUp', { shiftKey: true });

      expect(api.panBy).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    });
  });

  describe('opt-outs', () => {
    it('ignores keys from interactive targets', () => {
      const input = document.createElement('input');
      api.element.appendChild(input);
      install();
      press('+', {}, input);

      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('does not steal shortcuts from a focused custom descendant', () => {
      const customControl = document.createElement('div');
      customControl.tabIndex = 0;
      api.element.appendChild(customControl);
      customControl.focus();
      install({ bindings: { ...defaultZoomKeyboardBindings, zoomIn: [{ key: 'z' }] } });
      const event = press('z', {}, customControl);

      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    });

    it('ignores a key another listener already handled', () => {
      const child = document.createElement('div');
      api.element.appendChild(child);
      child.addEventListener('keydown', event => event.preventDefault());
      install();
      press('+', {}, child);

      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('ignores other keys', () => {
      install();
      const event = press('a');

      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(api.panBy).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    });

    it('stops handling keys after cleanup', () => {
      install();
      uninstall();
      press('+');

      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('does not handle keys while an input method is composing', () => {
      install({ bindings: { ...defaultZoomKeyboardBindings, zoomIn: [{ key: 'a' }] } });
      const event = press('a', { isComposing: true });

      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    });
  });

  describe('custom bindings', () => {
    it('matches the key and modifiers exactly and retains omitted actions', () => {
      install({
        bindings: { ...defaultZoomKeyboardBindings, zoomIn: [{ key: 'z', modifiers: ['Alt'], ariaKey: 'z' }] },
      });

      expect(press('z').defaultPrevented).toBe(false);
      expect(press('z', { altKey: true, shiftKey: true }).defaultPrevented).toBe(false);
      expect(press('+').defaultPrevented).toBe(false);
      expect(press('z', { altKey: true }).defaultPrevented).toBe(true);
      expect(api.zoomBy).toHaveBeenCalledWith('x', STEP, 0.5);

      press('-');
      expect(api.zoomBy).toHaveBeenCalledWith('x', 1 / STEP, 0.5);
    });

    it('replaces every default binding with the bindings passed', () => {
      const bindings = {
        zoomIn: [{ key: '0' }],
        zoomOut: [],
        reset: [],
        panLeft: [],
        panRight: [],
        panUp: [],
        panDown: [],
      };
      install({ bindings });

      press('0');
      expect(api.zoomBy).toHaveBeenCalledWith('x', STEP, 0.5);
      expect(api.reset).not.toHaveBeenCalled();
      expect(press('+').defaultPrevented).toBe(false);
      expect(getKeyboardGestureAriaKeyShortcuts(bindings)).toBe('0');
    });

    it('treats a key bound by a spread default and a new binding as a conflict', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const bindings = { ...defaultZoomKeyboardBindings, zoomIn: [{ key: '0' }] };
      install({ bindings });

      expect(press('0').defaultPrevented).toBe(false);
      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(api.reset).not.toHaveBeenCalled();
      expect(getKeyboardGestureAriaKeyShortcuts(bindings).split(' ')).not.toContain('0');
      warn.mockRestore();
    });

    it('leaves conflicting explicit bindings unhandled and does not advertise them', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const bindings = { ...defaultZoomKeyboardBindings, zoomIn: [{ key: 'z' }], reset: [{ key: 'z' }] };
      install({ bindings });

      expect(press('z').defaultPrevented).toBe(false);
      expect(press('z').defaultPrevented).toBe(false);
      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(api.reset).not.toHaveBeenCalled();
      expect(getKeyboardGestureAriaKeyShortcuts(bindings).split(' ')).not.toContain('z');
      expect(warn).toHaveBeenCalledTimes(1);
      warn.mockRestore();
    });

    it('recognizes AltGraph without requiring the synthetic Control and Alt flags', () => {
      install({
        bindings: { ...defaultZoomKeyboardBindings, zoomIn: [{ key: '@', modifiers: ['AltGraph'], ariaKey: 'q' }] },
      });
      const event = new KeyboardEvent('keydown', {
        key: '@',
        ctrlKey: true,
        altKey: true,
        bubbles: true,
        cancelable: true,
      });
      Object.defineProperty(event, 'getModifierState', { value: (key: string) => key === 'AltGraph' });
      api.element.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(true);
      expect(api.zoomBy).toHaveBeenCalledWith('x', STEP, 0.5);
      expect(
        getKeyboardGestureAriaKeyShortcuts({
          ...defaultZoomKeyboardBindings,
          zoomIn: [{ key: '@', modifiers: ['AltGraph'], ariaKey: 'q' }],
        }),
      ).toContain('AltGraph+q');
    });
  });
});
