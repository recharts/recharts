import React from 'react';
import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Area, AreaChart, Legend, XAxis } from '../../../src';

const data = [
  { name: 'A', value: 10 },
  { name: 'B', value: 20 },
];

describe('XAxis outside label', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('keeps the label within the chart when the legend is hidden', () => {
    const { getBoundingClientRect } = Element.prototype;
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function measureLabel(this: Element) {
      if (this.tagName === 'text' && this.textContent === 'Time') {
        return new DOMRect(0, 0, 40, 12);
      }
      return getBoundingClientRect.call(this);
    });
    const { rerender } = render(
      <AreaChart width={400} height={300} data={data}>
        <XAxis dataKey="name" label={{ value: 'Time', position: 'bottom' }} />
        <Area dataKey="value" />
        <Legend />
      </AreaChart>,
    );

    expect(Number(screen.getByText('Time').closest('text')?.getAttribute('y'))).toBeLessThan(300);

    rerender(
      <AreaChart width={400} height={300} data={data}>
        <XAxis dataKey="name" label={{ value: 'Time', position: 'bottom' }} />
        <Area dataKey="value" />
      </AreaChart>,
    );

    const label = screen.getByText('Time').closest('text');
    expect(label).not.toBeNull();
    expect(Number(label?.getAttribute('y'))).toBeLessThan(300);
  });

  it('reserves space for a top label and releases it when the label is removed', () => {
    const { getBoundingClientRect } = Element.prototype;
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function measureLabel(this: Element) {
      if (this.tagName === 'text' && this.textContent === 'Time') {
        return new DOMRect(0, 0, 40, 12);
      }
      return getBoundingClientRect.call(this);
    });

    const { container, rerender } = render(
      <AreaChart width={400} height={300} data={data}>
        <XAxis dataKey="name" orientation="top" label={{ value: 'Time', position: 'top', offset: 8 }} />
        <Area dataKey="value" />
      </AreaChart>,
    );
    const label = screen.getByText('Time').closest('text');
    expect(Number(label?.getAttribute('y'))).toBeGreaterThanOrEqual(12);
    const axisLine = () => container.querySelector('.recharts-xAxis line');
    const labeledY = Number(axisLine()?.getAttribute('y1'));

    rerender(
      <AreaChart width={400} height={300} data={data}>
        <XAxis dataKey="name" orientation="top" />
        <Area dataKey="value" />
      </AreaChart>,
    );
    expect(Number(axisLine()?.getAttribute('y1'))).toBeLessThan(labeledY);
  });

  it('reserves outside label space with automatic axis height', () => {
    const { getBoundingClientRect } = Element.prototype;
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function measureLabel(this: Element) {
      if (this.tagName === 'text' && this.textContent === 'Time') {
        return new DOMRect(0, 0, 40, 12);
      }
      return getBoundingClientRect.call(this);
    });

    render(
      <AreaChart width={400} height={300} data={data}>
        <XAxis dataKey="name" height="auto" label={{ value: 'Time', position: 'bottom' }} />
        <Area dataKey="value" />
      </AreaChart>,
    );

    expect(Number(screen.getByText('Time').closest('text')?.getAttribute('y')) + 12).toBeLessThanOrEqual(300);
  });
});
