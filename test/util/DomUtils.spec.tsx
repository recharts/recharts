import { render } from '@testing-library/react';
import React from 'react';
import {
  getStringSize,
  clearStringCache,
  getStringCacheStats,
  configureTextMeasurement,
  getTextMeasurementConfig,
} from '../../src/util/DOMUtils';
import { assertNotNull } from '../helper/assertNotNull';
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

  describe('style of the measurement element', () => {
    const getSpan = (): HTMLElement => {
      const span = document.getElementById('recharts_measurement_span');
      assertNotNull(span);
      return span;
    };

    test('is set once for many texts that have the same style', () => {
      getStringSize('first', { fontSize: '14px' });
      const span = getSpan();
      const setFontSize = vi.spyOn(span.style, 'fontSize', 'set');

      getStringSize('second', { fontSize: '14px' });
      getStringSize('third', { fontSize: '14px' });
      expect(span.textContent).toBe('third');
      expect(setFontSize).toHaveBeenCalledTimes(0);

      getStringSize('third', { fontSize: '20px' });
      expect(setFontSize).toHaveBeenCalledTimes(1);
      expect(setFontSize).toHaveBeenCalledWith('20px');
    });

    test('is set again after another copy of Recharts has measured a text with the same element', () => {
      getStringSize('first', { fontSize: '14px' });
      const span = getSpan();
      span.style.fontSize = '30px';
      span.textContent = 'first';

      getStringSize('second', { fontSize: '14px' });
      expect(span.style.fontSize).toBe('14px');
      expect(span.textContent).toBe('second');
    });

    test('is set again when the same properties come in another order', () => {
      getStringSize('first', { font: '10px serif', fontSize: '20px' });
      expect(getSpan().style.fontSize).toBe('20px');
      getStringSize('second', { fontSize: '20px', font: '10px serif' });
      expect(getSpan().style.fontSize).toBe('10px');
    });

    test('is set again when the same style object has a new value', () => {
      const style = { fontSize: '14px' };
      getStringSize('first', style);
      style.fontSize = '20px';
      getStringSize('second', style);
      expect(getSpan().style.fontSize).toBe('20px');
    });

    test('is set on a new element after the old one was removed', () => {
      getStringSize('first', { fontSize: '14px' });
      const oldSpan = getSpan();
      oldSpan.remove();

      getStringSize('second', { fontSize: '14px' });
      expect(getSpan()).not.toBe(oldSpan);
      expect(getSpan().style.position).toBe('absolute');
      expect(getSpan().style.fontSize).toBe('14px');
    });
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
