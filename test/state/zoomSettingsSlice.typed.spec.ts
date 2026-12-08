import { describe, it } from 'vitest';
import { defaultZoomTouchBindings } from '../../src/chart/zoom/touchGesture';
import { defaultZoomWheelBindings } from '../../src/chart/zoom/wheelGesture';
import { defaultZoomKeyboardBindings } from '../../src/chart/zoom/keyboardGesture';
import { setZoomGestureSettings, ZoomGestureKind } from '../../src/state/zoomSettingsSlice';
import type {
  ZoomGestureSettings,
  ZoomKeyboardGestureSettings,
  ZoomTouchGestureSettings,
  ZoomWheelGestureSettings,
} from '../../src/chart/zoom/zoomGestureSettings';

const wheel: ZoomWheelGestureSettings = {
  bindings: defaultZoomWheelBindings,
  axis: 'xy',
  maxZoom: 25,
  regions: ['plot'],
  zoomFactor: 1.15,
  panStep: 0.1,
};
const keyboard: ZoomKeyboardGestureSettings = {
  bindings: defaultZoomKeyboardBindings,
  axis: 'xy',
  maxZoom: 25,
  zoomFactor: 1.15,
  panStep: 0.1,
  ariaKeyShortcuts: '',
};
const touch: ZoomTouchGestureSettings = {
  bindings: defaultZoomTouchBindings,
  axis: 'xy',
  maxZoom: 25,
  regions: ['plot'],
  pinchThreshold: 12,
  zoomFactor: 1.15,
};

describe('setZoomGestureSettings types', () => {
  it('should accept the settings of the gesture it names', () => {
    setZoomGestureSettings({ id: 'a', kind: 'wheel', settings: wheel });
    setZoomGestureSettings({ id: 'a', kind: 'keyboard', settings: keyboard });
    setZoomGestureSettings({ id: 'a', kind: 'touch', settings: touch });
  });

  it('should reject null, which removeZoomGestureSettings is for', () => {
    // @ts-expect-error TypeScript is correct here - removing a gesture is a separate action
    setZoomGestureSettings({ id: 'a', kind: 'wheel', settings: null });
  });

  it('should reject the settings of a different gesture', () => {
    // @ts-expect-error TypeScript is correct here - touch settings are not wheel settings
    setZoomGestureSettings({ id: 'a', kind: 'wheel', settings: touch });
    // @ts-expect-error TypeScript is correct here - wheel settings are not keyboard settings
    setZoomGestureSettings({ id: 'a', kind: 'keyboard', settings: wheel });
  });

  it('should reject a kind that is not a gesture', () => {
    // @ts-expect-error TypeScript is correct here - there is no such gesture
    setZoomGestureSettings({ id: 'a', kind: 'scroll', settings: wheel });
  });

  it('should accept a generic kind with the matching settings', () => {
    function register<Kind extends ZoomGestureKind>(kind: Kind, settings: NonNullable<ZoomGestureSettings[Kind]>) {
      return setZoomGestureSettings({ id: 'a', kind, settings });
    }
    register('wheel', wheel);
    // @ts-expect-error TypeScript is correct here - touch settings are not wheel settings
    register('wheel', touch);
  });
});
