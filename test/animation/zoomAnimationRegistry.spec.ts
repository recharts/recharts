import { describe, expect, it, vi } from 'vitest';
import { createZoomAnimationRegistry, noZoomAnimation } from '../../src/animation/zoomAnimationRegistry';
import { zoomAwareAnimation } from '../../src/animation/zoomAwareAnimation';
import { IDENTITY_PROJECTION } from '../../src/util/zoom/projection';

describe('createZoomAnimationRegistry', () => {
  it('starts with the functions that do nothing zoom-related', () => {
    expect(createZoomAnimationRegistry().get()).toBe(noZoomAnimation);
  });

  it('tells subscribers when the zoom-aware functions are registered, once', () => {
    const registry = createZoomAnimationRegistry();
    const onChange = vi.fn();
    registry.subscribe(onChange);

    registry.register(zoomAwareAnimation);
    registry.register(zoomAwareAnimation);

    expect(registry.get()).toBe(zoomAwareAnimation);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('stops telling a subscriber that unsubscribed', () => {
    const registry = createZoomAnimationRegistry();
    const onChange = vi.fn();
    const unsubscribe = registry.subscribe(onChange);

    unsubscribe();
    registry.register(zoomAwareAnimation);

    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('noZoomAnimation', () => {
  it('animates the geometry it is given, and remembers it for the zoom-aware step', () => {
    const geometry = [{ x: 1, y: 2 }];
    const input = {};
    const { animation, memory } = noZoomAnimation.step(null, geometry, input, IDENTITY_PROJECTION, g => g, undefined);

    expect(animation.animationInput).toBe(input);
    expect(animation.geometry).toBe(geometry);
    expect(animation.toZoomed(geometry, 0.5)).toBe(geometry);
    expect(memory).toEqual({ projection: IDENTITY_PROJECTION, rawInput: input, stableInput: input, geometry });
  });

  it('returns the interpolator and the measured line length as they are', () => {
    const interpolate = () => [];
    expect(noZoomAnimation.interpolator(interpolate, undefined, IDENTITY_PROJECTION, items => items)).toBe(interpolate);
    expect(noZoomAnimation.lineLengths(42, [], IDENTITY_PROJECTION, IDENTITY_PROJECTION, 'linear', false)).toEqual(
      expect.objectContaining({ unzoomed: 42, zoomed: 42 }),
    );
  });
});
