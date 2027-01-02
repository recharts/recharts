import { render } from '@testing-library/react';
import React from 'react';
import {
  getStringSize,
  clearStringCache,
  getStringCacheStats,
  configureTextMeasurement,
  getTextMeasurementConfig,
} from '../../src/util/DOMUtils';
import { mockGetBoundingClientRect } from '../helper/mockGetBoundingClientRect';

describe('DOMUtils', () => {
  beforeEach(() => {
    configureTextMeasurement({
      cacheSize: 2000,
      enableCache: true,
    });
    clearStringCache();
  });

  test('getStringSize() returns 0', () => {
    // @ts-expect-error typescript is correct here, but we are testing runtime behavior with invalid input
    expect(getStringSize(undefined)).toEqual({ width: 0, height: 0 });
  });

  test('getStringSize() with value returns mocked getBoundingClientRect values', () => {
    render(<span id="recharts_measurement_span">test</span>);
    mockGetBoundingClientRect({
      x: 200,
      y: 100,
      width: 25,
      height: 17,
      top: 10,
      right: 10,
      bottom: 10,
      left: 10,
    });

    expect(getStringSize('test')).toEqual({
      width: 25,
      height: 17,
    });
  });

  test('cache should store and retrieve values correctly', () => {
    render(<span id="recharts_measurement_span">test</span>);
    mockGetBoundingClientRect({
      width: 25,
      height: 17,
    });

    const result1 = getStringSize('test', { fontSize: '14px' });
    expect(result1).toEqual({ width: 25, height: 17 });
    expect(getStringCacheStats().size).toBe(1);

    const result2 = getStringSize('test', { fontSize: '14px' });
    expect(result2).toEqual({ width: 25, height: 17 });
    expect(getStringCacheStats().size).toBe(1);
  });

  test('clearStringCache should clear the cache', () => {
    render(<span id="recharts_measurement_span">test</span>);
    mockGetBoundingClientRect({
      width: 25,
      height: 17,
    });

    getStringSize('test');
    expect(getStringCacheStats().size).toBe(1);

    clearStringCache();
    expect(getStringCacheStats().size).toBe(0);
  });

  test('cache should handle different styles separately', () => {
    render(<span id="recharts_measurement_span">test</span>);
    mockGetBoundingClientRect({
      width: 25,
      height: 17,
    });

    getStringSize('test', { fontSize: '14px' });
    getStringSize('test', { fontSize: '16px' });

    expect(getStringCacheStats().size).toBe(2);
  });

  test('getStringSize() measures a unitless numeric fontSize in px', () => {
    const appliedFontSizes: string[] = [];
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function mock(this: Element) {
      const fontSize = this instanceof HTMLElement ? this.style.fontSize : '';
      appliedFontSizes.push(fontSize);
      const px = fontSize.endsWith('px') ? parseFloat(fontSize) : 16;
      return new DOMRect(0, 0, 4 * px, px);
    });

    expect(getStringSize('abcd', { fontSize: 30, letterSpacing: 2 })).toEqual({ width: 120, height: 30 });
    expect(appliedFontSizes).toEqual(['30px']);
    expect(document.getElementById('recharts_measurement_span')?.style.letterSpacing).toBe('2px');
  });

  test('a numeric fontSize and the same size in px share one cache entry', () => {
    render(<span id="recharts_measurement_span">test</span>);
    mockGetBoundingClientRect({ width: 25, height: 17 });

    getStringSize('test', { fontSize: 14 });
    getStringSize('test', { fontSize: '14px' });

    expect(getStringCacheStats().size).toBe(1);
  });

  test('measures different word spacing values and shares equivalent cache entries', () => {
    const measure = vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function mock(
      this: Element,
    ) {
      const spacing = this instanceof HTMLElement ? parseFloat(this.style.wordSpacing) : 0;
      return new DOMRect(0, 0, 20 + spacing, 17);
    });

    expect(getStringSize('a b', { wordSpacing: 2 }).width).toBe(22);
    expect(getStringSize('a b', { wordSpacing: 10 }).width).toBe(30);
    expect(getStringSize('a b', { wordSpacing: '10px' }).width).toBe(30);
    expect(measure).toHaveBeenCalledTimes(2);
  });

  test('getStringSize() does not change the style object it was given', () => {
    render(<span id="recharts_measurement_span">test</span>);
    mockGetBoundingClientRect({ width: 25, height: 17 });
    const style = { fontSize: 14 };

    getStringSize('test', style);

    expect(style).toEqual({ fontSize: 14 });
  });

  test('configureTextMeasurement should update configuration', () => {
    const newConfig = {
      cacheSize: 1000,
      enableCache: false,
    };

    configureTextMeasurement(newConfig);
    const config = getTextMeasurementConfig();

    expect(config.cacheSize).toBe(1000);
    expect(config.enableCache).toBe(false);
  });

  test('should not cache when caching is disabled', () => {
    configureTextMeasurement({ enableCache: false });

    render(<span id="recharts_measurement_span">test</span>);
    mockGetBoundingClientRect({
      width: 25,
      height: 17,
    });

    getStringSize('test');
    getStringSize('test');

    expect(getStringCacheStats().size).toBe(0);
  });

  afterAll(() => {
    configureTextMeasurement({
      cacheSize: 2000,
      enableCache: true,
    });
    clearStringCache();
  });
});
