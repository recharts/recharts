import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { DefaultTooltipContent, DefaultTooltipContentProps } from '../../src';

describe('DefaultTooltipContent', () => {
  const mockProps: DefaultTooltipContentProps = {
    accessibilityLayer: true,
    contentStyle: {},
    itemStyle: {},
    labelStyle: {},
    separator: ' : ',
    label: 2,
    payload: [
      {
        stroke: '#3182bd',
        fill: '#3182bd',
        fillOpacity: 0.6,
        dataKey: 'uv',
        name: 'uv',
        color: '#3182bd',
        value: 200,
        graphicalItemId: 'recharts-area-0',
      },
    ],
    itemSorter: d => d.name,
    labelFormatter: () => `mock labelFormatter`,
  };

  it('renders without crashing, finds div with default class attr', () => {
    const { container } = render(<DefaultTooltipContent {...mockProps} />);
    expect(container.querySelectorAll('div.recharts-default-tooltip').length).toBe(1);
  });

  it('does not render any name or value when tooltip formatter returns null', () => {
    const mockPropsWithFormatter = {
      ...mockProps,
      formatter: (): null => null,
    };
    const { container } = render(<DefaultTooltipContent {...mockPropsWithFormatter} />);
    const tooltip = container.querySelectorAll('div.recharts-default-tooltip');
    expect(tooltip.length).toBe(1);

    expect(tooltip[0]).toHaveTextContent('mock labelFormatter');
  });

  it('renders the value returned by the formatter as a recharts tooltip item', () => {
    const mockPropsWithFormatter = {
      ...mockProps,
      formatter: (): string => 'SOME VALUE',
    };
    const { container } = render(<DefaultTooltipContent {...mockPropsWithFormatter} />);
    const tooltip = container.querySelectorAll('div.recharts-default-tooltip');
    expect(tooltip.length).toBe(1);

    expect(tooltip[0]).toHaveTextContent('mock labelFormatteruv : SOME VALUE');
  });

  it('renders the name and value returned by the formatter as a recharts tooltip item', () => {
    const mockPropsWithFormatter = {
      ...mockProps,
      formatter: (): [string, string] => ['SOME VALUE', 'SOME NAME'],
    };
    const { container } = render(<DefaultTooltipContent {...mockPropsWithFormatter} />);
    const tooltip = container.querySelectorAll('div.recharts-default-tooltip');
    expect(tooltip.length).toBe(1);

    expect(tooltip[0]).toHaveTextContent('mock labelFormatterSOME NAME : SOME VALUE');
  });

  it('renders without crashing when payload contains null or undefined entries', () => {
    const mockPropsWithSparsePayload: DefaultTooltipContentProps = {
      ...mockProps,
      payload: [
        {
          stroke: '#3182bd',
          fill: '#3182bd',
          fillOpacity: 0.6,
          dataKey: 'uv',
          name: 'A',
          color: '#3182bd',
          value: 10,
          graphicalItemId: 'recharts-area-0',
        },
        undefined,
        null,
        {
          stroke: '#3182bd',
          fill: '#3182bd',
          fillOpacity: 0.6,
          dataKey: 'uv',
          name: 'B',
          color: '#3182bd',
          value: 20,
          graphicalItemId: 'recharts-area-1',
        },
      ] as any,
    };
    const { container } = render(<DefaultTooltipContent {...mockPropsWithSparsePayload} />);
    const tooltipItems = container.querySelectorAll('li.recharts-tooltip-item');
    expect(tooltipItems.length).toBe(2);
  });

  it('orders null sort keys after ordinary values and before undefined when itemSorter="value"', () => {
    const { container } = render(
      <DefaultTooltipContent
        {...mockProps}
        itemSorter="value"
        formatter={(val, name) => [String(val), String(name)]}
        payload={[
          {
            dataKey: 'undef',
            name: 'undef',
            value: undefined,
            graphicalItemId: 'recharts-area-0',
          },
          {
            dataKey: 'nil',
            name: 'nil',
            // @ts-expect-error testing null sort key
            value: null,
            graphicalItemId: 'recharts-area-1',
          },
          {
            dataKey: 'one',
            name: 'one',
            value: 1,
            graphicalItemId: 'recharts-area-2',
          },
        ]}
      />,
    );
    const names = Array.from(container.querySelectorAll('span.recharts-tooltip-item-name')).map(el => el.textContent);
    expect(names).toEqual(['one', 'nil', 'undef']);
  });

  it('renders a Date value as text, the same way as the label', () => {
    const date = new Date(2020, 0, 1);
    const { container } = render(
      <DefaultTooltipContent
        {...mockProps}
        payload={[
          {
            dataKey: 'day',
            name: 'day',
            // @ts-expect-error the types do not have Date, but the data can
            value: date,
            graphicalItemId: 'recharts-scatter-0',
          },
        ]}
      />,
    );
    expect(container.querySelector('.recharts-tooltip-item-value')).toHaveTextContent(String(date));
  });

  it('renders a range of Date values as text', () => {
    const start = new Date(2020, 0, 1);
    const end = new Date(2020, 1, 1);
    const { container } = render(
      <DefaultTooltipContent
        {...mockProps}
        payload={[
          {
            dataKey: 'period',
            name: 'period',
            // @ts-expect-error the types do not have Date, but the data can
            value: [start, end],
            graphicalItemId: 'recharts-bar-0',
          },
        ]}
      />,
    );
    expect(container.querySelector('.recharts-tooltip-item-value')).toHaveTextContent(`${start} ~ ${end}`);
  });

  it('passes the original Date to a custom formatter', () => {
    const date = new Date(2020, 0, 1);
    const formatter = vi.fn(() => 'formatted');
    const { container } = render(
      <DefaultTooltipContent
        {...mockProps}
        formatter={formatter}
        payload={[
          {
            dataKey: 'day',
            name: 'day',
            // @ts-expect-error the types do not have Date, but the data can
            value: date,
            graphicalItemId: 'recharts-scatter-0',
          },
        ]}
      />,
    );
    expect(formatter).toHaveBeenCalledWith(date, 'day', expect.anything(), 0, expect.anything());
    expect(container.querySelector('.recharts-tooltip-item-value')).toHaveTextContent('formatted');
  });
});
