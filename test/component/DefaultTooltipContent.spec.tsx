import React from 'react';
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

  it.each([
    { value: [0, 10], expectedText: 'Temperature : 0 ~ 10' },
    { value: [null, 5], expectedText: 'Temperature :  ~ 5' },
    { value: [5, null], expectedText: 'Temperature : 5 ~ ' },
    { value: [undefined, 5], expectedText: 'Temperature :  ~ 5' },
    { value: [5, undefined], expectedText: 'Temperature : 5 ~ ' },
    { value: [0, null], expectedText: 'Temperature : 0 ~ ' },
    { value: [null, 0], expectedText: 'Temperature :  ~ 0' },
  ])('keeps the series name when formatting range value $value', ({ value, expectedText }) => {
    const { container } = render(
      <DefaultTooltipContent
        {...mockProps}
        payload={[
          {
            dataKey: 'temp',
            name: 'Temperature',
            // @ts-expect-error testing range values with missing bounds
            value,
            graphicalItemId: 'recharts-area-0',
          },
        ]}
      />,
    );
    const item = container.querySelector('li.recharts-tooltip-item');
    expect(item?.textContent).toBe(expectedText);
  });

  it.each([{ value: [null, null] }, { value: [undefined, undefined] }, { value: [] }])(
    'omits the tooltip item when range value $value has no numeric or string bounds',
    ({ value }) => {
      const { container } = render(
        <DefaultTooltipContent
          {...mockProps}
          payload={[
            {
              dataKey: 'temp',
              name: 'Temperature',
              // @ts-expect-error testing range values with all bounds missing
              value,
              graphicalItemId: 'recharts-area-0',
            },
          ]}
        />,
      );
      expect(container.querySelectorAll('li.recharts-tooltip-item').length).toBe(0);
    },
  );
});
