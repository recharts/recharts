import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  installKeyboardGesture,
  getKeyboardGestureKeyShortcuts,
  KeyboardGestureConfig,
  ZoomKeyboardShortcuts,
} from '../../../src/chart/zoom/keyboardGesture';
import { cleanupMockZoomApi, createMockZoomApi, MockZoomApi } from './zoomGestureTestHelpers';

const STEP = 1.15;
const PAN_STEP = 0.25;

const defaultConfig: KeyboardGestureConfig = { axis: 'xy', zoomFactor: STEP, panStep: PAN_STEP };

describe('getKeyboardGestureKeyShortcuts', () => {
  it('lists all shortcuts for axis xy', () => {
    expect(getKeyboardGestureKeyShortcuts('xy')).toBe(
      'Plus = - _ 0 Shift+ArrowLeft Shift+ArrowRight Shift+ArrowUp Shift+ArrowDown',
    );
  });

  it('lists only the horizontal pan keys for axis x', () => {
    expect(getKeyboardGestureKeyShortcuts('x')).toBe('Plus = - _ 0 Shift+ArrowLeft Shift+ArrowRight');
  });

  it('lists only the vertical pan keys for axis y', () => {
    expect(getKeyboardGestureKeyShortcuts('y')).toBe('Plus = - _ 0 Shift+ArrowUp Shift+ArrowDown');
  });

  it('spells the plus key Plus because + is the separator inside aria-keyshortcuts', () => {
    const shortcuts = getKeyboardGestureKeyShortcuts('x').split(' ');
    expect(shortcuts).not.toContain('+');
    expect(shortcuts).toContain('Plus');
  });

  it('lists configured shortcuts in place of the defaults of their action', () => {
    expect(getKeyboardGestureKeyShortcuts('x', { zoomIn: ['Alt+Plus'], panLeft: ['ArrowLeft', 'a'] })).toBe(
      'Alt+Plus - _ 0 ArrowLeft a Shift+ArrowRight',
    );
  });

  it('lists the configured shortcuts of every action', () => {
    expect(
      getKeyboardGestureKeyShortcuts('xy', {
        zoomIn: ['i'],
        zoomOut: ['o'],
        reset: ['r'],
        panLeft: ['a'],
        panRight: ['d'],
        panUp: ['w'],
        panDown: ['s'],
      }),
    ).toBe('i o r a d w s');
  });

  it('leaves out an action configured with no shortcuts', () => {
    expect(getKeyboardGestureKeyShortcuts('y', { reset: [] })).toBe('Plus = - _ Shift+ArrowUp Shift+ArrowDown');
  });

  it('leaves out the pan shortcuts of a dimension that is not configured', () => {
    expect(getKeyboardGestureKeyShortcuts('x', { panUp: ['w'], panDown: ['s'] })).toBe(
      'Plus = - _ 0 Shift+ArrowLeft Shift+ArrowRight',
    );
  });

  it('keeps the defaults of an action configured as undefined', () => {
    expect(getKeyboardGestureKeyShortcuts('x', { zoomIn: undefined })).toBe(
      'Plus = - _ 0 Shift+ArrowLeft Shift+ArrowRight',
    );
  });

  it.each(['', 'Hyper+Plus', 'Alt+', '+', 'Alt', 'Shift+Control', 'a b', 'Alt+ '])(
    'leaves out the malformed shortcut %j',
    shortcut => {
      expect(getKeyboardGestureKeyShortcuts('x', { zoomIn: [shortcut, 'Alt+Plus'] })).toBe(
        'Alt+Plus - _ 0 Shift+ArrowLeft Shift+ArrowRight',
      );
    },
  );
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

    it('zooms only the configured dimension', () => {
      install({ axis: 'x' });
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
    it('resets the configured dimensions on 0', () => {
      install({ axis: 'y' });
      const event = press('0');

      expect(api.reset).toHaveBeenCalledWith('y');
      expect(event.defaultPrevented).toBe(true);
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

    it('does not pan a dimension that is not configured, and leaves the key alone', () => {
      install({ axis: 'x' });
      const event = press('ArrowUp', { shiftKey: true });

      expect(api.panBy).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    });
  });

  describe('configured shortcuts', () => {
    it('zooms in on a configured shortcut that needs Alt', () => {
      install({ shortcuts: { zoomIn: ['Alt+Plus'] } });
      const event = press('+', { altKey: true });

      expect(api.zoomBy).toHaveBeenCalledWith('x', STEP, 0.5);
      expect(event.defaultPrevented).toBe(true);
    });

    it('replaces the default shortcuts of the configured action only', () => {
      install({ shortcuts: { zoomIn: ['Alt+Plus'] } });
      const plus = press('+');
      expect(api.zoomBy).not.toHaveBeenCalled();
      expect(plus.defaultPrevented).toBe(false);

      press('-');
      expect(api.zoomBy).toHaveBeenCalledWith('x', 1 / STEP, 0.5);
    });

    it.each([{}, { altKey: true, ctrlKey: true }, { metaKey: true }])(
      'needs exactly the modifiers the shortcut names (%o)',
      modifiers => {
        install({ shortcuts: { zoomIn: ['Alt+Plus'] } });
        press('+', modifiers);

        expect(api.zoomBy).not.toHaveBeenCalled();
      },
    );

    it('takes Control and Meta when a shortcut names them', () => {
      install({ shortcuts: { reset: ['Control+Meta+r'] } });
      press('r', { ctrlKey: true, metaKey: true });

      expect(api.reset).toHaveBeenCalledWith('xy');
    });

    it('ignores Shift on a character shortcut that does not name it', () => {
      install();
      press('+', { shiftKey: true });

      expect(api.zoomBy).toHaveBeenCalledWith('x', STEP, 0.5);
    });

    it('needs Shift when a character shortcut names it', () => {
      install({ shortcuts: { zoomIn: ['Shift+Z'] } });
      press('Z');
      expect(api.zoomBy).not.toHaveBeenCalled();

      press('Z', { shiftKey: true });
      expect(api.zoomBy).toHaveBeenCalledWith('x', STEP, 0.5);
    });

    it('pans on a plain arrow when a shortcut takes it, but not on Shift + that arrow', () => {
      install({ shortcuts: { panLeft: ['ArrowLeft'] } });
      press('ArrowLeft', { shiftKey: true });
      expect(api.panBy).not.toHaveBeenCalled();

      const event = press('ArrowLeft');
      expect(api.panBy).toHaveBeenCalledWith('x', -PAN_STEP);
      expect(event.defaultPrevented).toBe(true);
    });

    it('reads Space as the space bar', () => {
      install({ shortcuts: { reset: ['Space'] } });
      press(' ');

      expect(api.reset).toHaveBeenCalledWith('xy');
    });

    it('turns an action off with an empty list', () => {
      install({ shortcuts: { reset: [] } });
      const event = press('0');

      expect(api.reset).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    });

    it('keeps the default shortcuts of an action configured as undefined', () => {
      install({ shortcuts: { zoomIn: undefined } });
      press('+');

      expect(api.zoomBy).toHaveBeenCalled();
    });

    it('never matches a malformed shortcut', () => {
      install({ shortcuts: { zoomIn: ['Hyper+Plus', '+'] } });
      press('+');

      expect(api.zoomBy).not.toHaveBeenCalled();
    });

    it('reads the shortcuts again on every key press', () => {
      let shortcuts: ZoomKeyboardShortcuts = { reset: ['r'] };
      uninstall = installKeyboardGesture(api, () => ({ ...defaultConfig, shortcuts }));
      shortcuts = { reset: ['x'] };
      press('r');
      expect(api.reset).not.toHaveBeenCalled();

      press('x');
      expect(api.reset).toHaveBeenCalledWith('xy');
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
  });
});
