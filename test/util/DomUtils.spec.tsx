import { render } from '@testing-library/react';
import React from 'react';
import {
  getStringSize,
  getStringSizes,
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

  describe('getStringSizes', () => {
    // jsdom has no layout: make the width follow the text, so the sizes can be told apart.
    const measureElement = vi.fn((element: Element) => ({
      width: (element.textContent ?? '').length * 10,
      height: 17,
    }));

    beforeEach(() => {
      measureElement.mockClear();
    });

    test('returns the sizes in the same order as the texts, and 0 for missing texts', () => {
      expect(getStringSizes(['a', 'abc', null, 12, undefined], {}, measureElement)).toEqual([
        { width: 10, height: 17 },
        { width: 30, height: 17 },
        { width: 0, height: 0 },
        { width: 20, height: 17 },
        { width: 0, height: 0 },
      ]);
    });

    test('measures every distinct uncached text once, and removes its spans afterwards', () => {
      getStringSize('cached');

      getStringSizes(['cached', 'x', 'y', 'x'], {}, measureElement);

      expect(measureElement).toHaveBeenCalledTimes(2);
      expect(document.querySelectorAll('.recharts_measurement_container')).toHaveLength(0);
    });

    test('fills the cache that getStringSize reads', () => {
      getStringSizes(['shared'], { fontSize: '14px' }, measureElement);

      expect(getStringCacheStats().size).toBe(1);
      expect(getStringSize('shared', { fontSize: '14px' })).toEqual({ width: 60, height: 17 });
    });

    test('measures each span in the document, inheriting the given style from its container', () => {
      const seen: Array<{
        text: string | null;
        font: string;
        letterSpacing: string;
        containerFontSize?: string;
        containerLetterSpacing?: string;
        isConnected: boolean;
      }> = [];
      measureElement.mockImplementation((element: Element) => {
        if (element instanceof HTMLElement) {
          seen.push({
            text: element.textContent,
            // Inherited explicitly, so a stylesheet rule such as `span { font-size: 10px }` cannot override it.
            font: element.style.font,
            letterSpacing: element.style.letterSpacing,
            containerFontSize: element.parentElement?.style.fontSize,
            containerLetterSpacing: element.parentElement?.style.letterSpacing,
            isConnected: element.isConnected,
          });
        }
        return { width: 0, height: 0 };
      });

      getStringSizes(['styled'], { fontSize: '14px', letterSpacing: '2px' }, measureElement);

      expect(seen).toEqual([
        {
          text: 'styled',
          font: 'inherit',
          letterSpacing: 'inherit',
          containerFontSize: '14px',
          containerLetterSpacing: '2px',
          isConnected: true,
        },
      ]);
    });
  });

  afterAll(() => {
    configureTextMeasurement({
      cacheSize: 2000,
      enableCache: true,
    });
    clearStringCache();
  });
});
