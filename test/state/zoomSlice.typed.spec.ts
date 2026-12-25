import { describe, it } from 'vitest';
import { defaultZoomTouchBindings } from '../../src/chart/zoom/touchGesture';
import { defaultZoomWheelBindings } from '../../src/chart/zoom/wheelGesture';
import { defaultZoomKeyboardBindings } from '../../src/chart/zoom/keyboardGesture';
import { setZoomGestureRegistration, ZoomGestureKind } from '../../src/state/zoomSlice';
import type {
  ZoomGestureSettings,
  ZoomKeyboardGestureSettings,
  ZoomTouchGestureSettings,
  ZoomWheelGestureSettings,
} from '../../src/chart/zoom/zoomGestureSettings';

const wheel: ZoomWheelGestureSettings = {
  bindings: defaultZoomWheelBindings,
  maxZoom: 25,
  regions: ['plot'],
  zoomFactor: 1.15,
  panStep: 0.1,
};
const keyboard: ZoomKeyboardGestureSettings = {
  bindings: defaultZoomKeyboardBindings,
  maxZoom: 25,
  zoomFactor: 1.15,
  panStep: 0.1,
  ariaKeyShortcuts: '',
};
const touch: ZoomTouchGestureSettings = {
  bindings: defaultZoomTouchBindings,
  maxZoom: 25,
  regions: ['plot'],
  pinchThreshold: 12,
  zoomFactor: 1.15,
};

describe('setZoomGestureRegistration types', () => {
  it('should accept the settings of the gesture it names', () => {
    setZoomGestureRegistration({ id: 'a', kind: 'wheel', settings: wheel });
    setZoomGestureRegistration({ id: 'a', kind: 'keyboard', settings: keyboard });
    setZoomGestureRegistration({ id: 'a', kind: 'touch', settings: touch });
  });

  it('should reject null, which removeZoomGestureRegistration is for', () => {
    // @ts-expect-error TypeScript is correct here - removing a gesture is a separate action
    setZoomGestureRegistration({ id: 'a', kind: 'wheel', settings: null });
  });

  it('should reject the settings of a different gesture', () => {
    // @ts-expect-error TypeScript is correct here - touch settings are not wheel settings
    setZoomGestureRegistration({ id: 'a', kind: 'wheel', settings: touch });
    // @ts-expect-error TypeScript is correct here - wheel settings are not keyboard settings
    setZoomGestureRegistration({ id: 'a', kind: 'keyboard', settings: wheel });
  });

  it('should reject a kind that is not a gesture', () => {
    // @ts-expect-error TypeScript is correct here - there is no such gesture
    setZoomGestureRegistration({ id: 'a', kind: 'scroll', settings: wheel });
  });

  it('should accept a generic kind with the matching settings', () => {
    function register<Kind extends ZoomGestureKind>(kind: Kind, settings: NonNullable<ZoomGestureSettings[Kind]>) {
      return setZoomGestureRegistration({ id: 'a', kind, settings });
    }
    register('wheel', wheel);
    // @ts-expect-error TypeScript is correct here - touch settings are not wheel settings
    register('wheel', touch);
  });
});
