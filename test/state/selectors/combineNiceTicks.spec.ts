import { describe, expect, it } from 'vitest';
import {
  combineNiceTicks,
  combineNiceTicksInViewport,
  implicitXAxis,
  RenderableAxisSettings,
} from '../../../src/state/selectors/axisSelectors';
import { FULL_VIEWPORT } from '../../../src/util/zoom/viewport';
import { assertNotNull } from '../../helper/assertNotNull';

const createAxisSettings = (partial: Partial<RenderableAxisSettings>): RenderableAxisSettings => ({
  ...implicitXAxis,
  ...partial,
});

describe('combineNiceTicks', () => {
  it('returns undefined when niceTicks="none"', () => {
    const result = combineNiceTicks([0, 100], createAxisSettings({ type: 'number', niceTicks: 'none' }), 'linear');
    expect(result).toBeUndefined();
  });

  it('returns undefined for unsupported scale types', () => {
    const result = combineNiceTicks([0, 100], createAxisSettings({ type: 'number', niceTicks: 'auto' }), 'time');
    expect(result).toBeUndefined();
  });

  it('uses adaptive mode for auto + auto domain', () => {
    const axisDomain: [number, number] = [12, 468];
    const axisSettings = createAxisSettings({
      type: 'number',
      niceTicks: 'auto',
      tickCount: 5,
      allowDecimals: true,
      domain: ['auto', 'auto'],
    });

    const result = combineNiceTicks(axisDomain, axisSettings, 'linear');
    expect(result).toEqual([0, 150, 300, 450, 600]);
  });

  it('uses adaptive fixed-domain mode for auto + fixed domain', () => {
    const axisDomain: [number, number] = [0, 500];
    const axisSettings = createAxisSettings({
      type: 'number',
      niceTicks: 'auto',
      tickCount: 7,
      allowDecimals: false,
      domain: [0, 500],
    });

    const result = combineNiceTicks(axisDomain, axisSettings, 'linear');
    expect(result).toEqual([0, 85, 170, 255, 340, 425, 500]);
  });

  it('returns undefined in auto mode for non-number axis with fixed domain', () => {
    const axisSettings = createAxisSettings({
      type: 'category',
      niceTicks: 'auto',
      tickCount: 5,
      domain: [0, 500],
    });

    const result = combineNiceTicks([0, 500], axisSettings, 'linear');
    expect(result).toBeUndefined();
  });

  describe('linear scale', () => {
    it('uses adaptive algorithm when niceTicks="adaptive"', () => {
      const axisDomain: [number, number] = [12, 468];
      const axisSettings = createAxisSettings({
        type: 'number',
        niceTicks: 'adaptive',
        tickCount: 5,
        allowDecimals: true,
        domain: ['auto', 'auto'],
      });

      const result = combineNiceTicks(axisDomain, axisSettings, 'linear');
      expect(result).toEqual([0, 150, 300, 450, 600]);
    });

    it('uses snap125 algorithm when niceTicks="snap125"', () => {
      const axisDomain: [number, number] = [12, 468];
      const axisSettings = createAxisSettings({
        type: 'number',
        niceTicks: 'snap125',
        tickCount: 5,
        allowDecimals: true,
        domain: ['auto', 'auto'],
      });

      const result = combineNiceTicks(axisDomain, axisSettings, 'linear');
      expect(result).toEqual([0, 200, 400, 600, 800]);
    });
  });

  describe('log scale', () => {
    it('returns undefined when niceTicks="auto"', () => {
      const axisDomain: [number, number] = [1, 215];
      const axisSettings: RenderableAxisSettings = createAxisSettings({
        type: 'number',
        niceTicks: 'auto',
        tickCount: 5,
        allowDecimals: true,
        domain: undefined,
      });

      const logResult = combineNiceTicks(axisDomain, axisSettings, 'log');
      expect(logResult).toBeUndefined();
    });

    it('uses adaptive algorithm when niceTicks="adaptive"', () => {
      const axisDomain: [number, number] = [1, 215];
      const axisSettings: RenderableAxisSettings = createAxisSettings({
        type: 'number',
        niceTicks: 'adaptive',
        tickCount: 5,
        allowDecimals: true,
        domain: undefined,
      });

      const logResult = combineNiceTicks(axisDomain, axisSettings, 'log');
      expect(logResult).toEqual([0, 55, 110, 165, 220]);
    });

    it('uses snap125 algorithm when niceTicks="snap125"', () => {
      const axisDomain: [number, number] = [1, 215];
      const axisSettings: RenderableAxisSettings = createAxisSettings({
        type: 'number',
        niceTicks: 'snap125',
        tickCount: 5,
        allowDecimals: true,
        domain: undefined,
      });

      const logResult = combineNiceTicks(axisDomain, axisSettings, 'log');
      expect(logResult).toEqual([0, 100, 200, 300, 400]);
    });
  });

  describe('symlog scale', () => {
    it('returns undefined when niceTicks="auto"', () => {
      const axisDomain: [number, number] = [-834, 356];
      const axisSettings = createAxisSettings({
        type: 'number',
        niceTicks: 'auto',
        tickCount: 5,
        allowDecimals: true,
        domain: undefined,
      });

      const symlogResult = combineNiceTicks(axisDomain, axisSettings, 'symlog');
      expect(symlogResult).toBeUndefined();
    });

    it('uses adaptive algorithm when niceTicks="adaptive"', () => {
      const axisDomain: [number, number] = [-834, 356];
      const axisSettings = createAxisSettings({
        type: 'number',
        niceTicks: 'adaptive',
        tickCount: 5,
        allowDecimals: true,
        domain: undefined,
      });

      const symlogResult = combineNiceTicks(axisDomain, axisSettings, 'symlog');
      expect(symlogResult).toEqual([-1200, -800, -400, +0, 400]);
    });

    it('uses snap125 algorithm when niceTicks="snap125"', () => {
      const axisDomain: [number, number] = [-834, 356];
      const axisSettings = createAxisSettings({
        type: 'number',
        niceTicks: 'snap125',
        tickCount: 5,
        allowDecimals: true,
        domain: undefined,
      });

      const symlogResult = combineNiceTicks(axisDomain, axisSettings, 'symlog');
      expect(symlogResult).toEqual([-1000, -500, +0, 500, 1000]);
    });
  });

  it('returns undefined when tickCount is not set', () => {
    const axisSettings = createAxisSettings({
      type: 'number',
      niceTicks: 'snap125',
      tickCount: undefined,
      domain: ['auto', 'auto'],
    });

    const result = combineNiceTicks([0, 500], axisSettings, 'linear');
    expect(result).toBeUndefined();
  });
});

describe('combineNiceTicksInViewport', () => {
  const axisSettings = createAxisSettings({ type: 'number', tickCount: 5, allowDecimals: true });
  const niceTicks = [0, 250, 500, 750, 1000];

  it('keeps the ticks of an axis that is not zoomed, and of the panorama', () => {
    expect(combineNiceTicksInViewport(niceTicks, axisSettings, [0, 1000], FULL_VIEWPORT, false, 'linear')).toBe(
      niceTicks,
    );
    expect(
      combineNiceTicksInViewport(niceTicks, axisSettings, [0, 1000], { start: 0, end: 0.1 }, 'brush', 'linear'),
    ).toBe(niceTicks);
  });

  it('keeps an axis without nice ticks without them', () => {
    expect(
      combineNiceTicksInViewport(undefined, axisSettings, [0, 1000], { start: 0, end: 0.1 }, false, 'linear'),
    ).toBe(undefined);
  });

  it('makes round ticks for the visible part of the domain', () => {
    expect(
      combineNiceTicksInViewport(niceTicks, axisSettings, [0, 1000], { start: 0.1, end: 0.2 }, false, 'linear'),
    ).toEqual([100, 125, 150, 175, 200]);
  });

  it('keeps the same tick values while panning', () => {
    const ticks = combineNiceTicksInViewport(
      niceTicks,
      axisSettings,
      [0, 1000],
      { start: 0.11, end: 0.21 },
      false,
      'linear',
    );
    expect(ticks).toEqual([125, 150, 175, 200]);
    expect(
      combineNiceTicksInViewport(niceTicks, axisSettings, [0, 1000], { start: 0.112, end: 0.212 }, false, 'linear'),
    ).toEqual([125, 150, 175, 200]);
  });

  it('keeps the ticks of a scale that is not linear, where a part of the axis is another part of the domain', () => {
    const ticks = [1, 10, 100, 1000];
    expect(combineNiceTicksInViewport(ticks, axisSettings, [1, 1000], { start: 0, end: 0.5 }, false, 'log')).toBe(
      ticks,
    );
  });

  it('uses the snap125 algorithm when the axis asks for it', () => {
    const snap125 = createAxisSettings({ type: 'number', tickCount: 5, allowDecimals: true, niceTicks: 'snap125' });
    expect(combineNiceTicksInViewport([0, 100], snap125, [0, 100], { start: 0, end: 0.1 }, false, 'linear')).toEqual([
      0, 2.5, 5, 7.5, 10,
    ]);
  });

  it('keeps ticks apart when the values are much larger than the step, such as timestamps', () => {
    const start = 1700000000000;
    const domain: [number, number] = [start, start + 100];
    const ticks = combineNiceTicksInViewport([start], axisSettings, domain, { start: 0.1, end: 0.2 }, false, 'linear');
    expect(ticks).toEqual([start + 10, start + 13, start + 16, start + 19]);
  });

  it('does not show floating point errors', () => {
    expect(combineNiceTicksInViewport([0, 1], axisSettings, [0, 1], { start: 0, end: 0.4 }, false, 'linear')).toEqual([
      0, 0.1, 0.2, 0.3, 0.4,
    ]);
  });

  it('keeps ticks that are too small to round', () => {
    const domain: [number, number] = [0, 8e-111];
    const ticks = combineNiceTicksInViewport([0], axisSettings, domain, { start: 0.125, end: 0.25 }, false, 'linear');
    assertNotNull(ticks);
    expect(ticks.map(tick => Number((tick / 1e-111).toFixed(6)))).toEqual([1, 1.25, 1.5, 1.75, 2]);
  });

  it('ends when the step is too small to change the value', () => {
    const domain: [number, number] = [1e16, 1e16 + 100];
    const ticks = combineNiceTicksInViewport([1e16], axisSettings, domain, { start: 0, end: 0.04 }, false, 'linear');
    assertNotNull(ticks);
    expect(ticks.length).toBeLessThanOrEqual(5);
    expect(new Set(ticks).size).toBe(ticks.length);
  });

  it('should keep the ticks when panning adds a floating point error to the width of the viewport', () => {
    const steps = Array.from({ length: 90 }, (_, i) => {
      const start = 0.3 + (i * 0.2) / 400;
      const ticks = combineNiceTicksInViewport(
        [0],
        axisSettings,
        [0, 100],
        { start, end: start + 0.2 },
        false,
        'linear',
      );
      return Number(ticks?.[1]) - Number(ticks?.[0]);
    });
    expect(steps[0]).toBeGreaterThan(0);
    expect(new Set(steps).size).toBe(1);
  });

  it('should return whole blocks of ticks, up to the ends of the domain', () => {
    const inBlocks = (start: number, end: number) =>
      combineNiceTicksInViewport([0], axisSettings, [0, 1000], { start, end }, false, 'linear', 10);
    // The ticks are 25 apart, so the block of the 10th to the 19th tick starts at 250.
    const ticks = inBlocks(0.3, 0.4);
    expect(ticks?.[0]).toBe(250);
    expect(inBlocks(0.31, 0.41)).toEqual(ticks);
    expect(ticks?.length).toBe(10);
    expect(inBlocks(0.9, 1)?.at(-1)).toBe(1000);
    expect(inBlocks(0, 0.1)?.[0]).toBe(0);
  });
});
