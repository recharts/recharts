import { describe, expect, it, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import {
  createZoomAnimationRegistry,
  noZoomAnimation,
  useRegisterZoomAnimation,
  useZoomAnimation,
} from '../../src/animation/zoomAnimationRegistry';
import { zoomAwareAnimation } from '../../src/animation/zoomAwareAnimation';
import { IDENTITY_PROJECTION, ZoomProjection } from '../../src/util/zoom/projection';
import { AnimationItem } from '../../src/animation/matchBy';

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

describe('outside of a chart', () => {
  it('keeps the functions that do nothing zoom-related, whatever registers', () => {
    const { result } = renderHook(() => {
      useRegisterZoomAnimation(zoomAwareAnimation);
      return useZoomAnimation();
    });

    expect(result.current).toBe(noZoomAnimation);
  });
});

describe('zoomAwareAnimation.interpolator', () => {
  type Item = { x: number };
  // Doubles x: zoomed = 2 * unzoomed
  const projection: ZoomProjection = { x: { scale: 2, offset: 0 }, y: { scale: 1, offset: 0 } };
  const projectItems = (items: ReadonlyArray<Item>, p: ZoomProjection): ReadonlyArray<Item> =>
    items.map(item => ({ x: p.x.scale * item.x + p.x.offset }));

  it('hands a custom interpolator every kind of item in zoomed positions, and un-zooms its result', () => {
    const seen: Array<ReadonlyArray<AnimationItem<Item>> | null> = [];
    const interpolate = (items: ReadonlyArray<AnimationItem<Item>> | null): ReadonlyArray<Item> => {
      seen.push(items);
      return [{ x: 20 }];
    };
    const zoomAware = zoomAwareAnimation.interpolator(interpolate, undefined, projection, projectItems);

    const result = zoomAware(
      [
        { status: 'matched', prev: { x: 1 }, next: { x: 2 } },
        { status: 'added', next: { x: 3 } },
        { status: 'removed', prev: { x: 4 } },
      ],
      0.5,
      'horizontal',
    );

    expect(seen).toEqual([
      [
        { status: 'matched', prev: { x: 2 }, next: { x: 4 } },
        { status: 'added', next: { x: 6 } },
        { status: 'removed', prev: { x: 8 } },
      ],
    ]);
    expect(result).toEqual([{ x: 10 }]);
  });
});
