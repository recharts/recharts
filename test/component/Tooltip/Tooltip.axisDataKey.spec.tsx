import React from 'react';
import { beforeEach, describe, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { Bar, BarChart, Tooltip, XAxis } from '../../../src';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { expectXAxisTicks } from '../../helper/expectAxisTicks';
import { expectTooltipPayload } from './tooltipTestHelpers';

describe('Tooltip payload with a falsy axis dataKey', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mockGetBoundingClientRect({ width: 100, height: 100 });
    return () => {
      vi.useRealTimers();
    };
  });

  const data = [
    { 0: 'Jan', v: 1 },
    { 0: 'Jan', v: 50 },
    { 0: 'Feb', v: 3 },
    { 0: 'Mar', v: 4 },
  ];

  const cases = [
    { defaultIndex: 0, label: 'Jan', value: 1 },
    { defaultIndex: 1, label: 'Feb', value: 3 },
    { defaultIndex: 2, label: 'Mar', value: 4 },
  ];

  it.each(cases)(
    'should show the row of the active category with dataKey={0} and defaultIndex=$defaultIndex',
    ({ defaultIndex, label, value }) => {
      const { container } = render(
        <BarChart width={400} height={300} data={data}>
          <XAxis dataKey={0} allowDuplicatedCategory={false} />
          <Tooltip defaultIndex={defaultIndex} />
          <Bar dataKey="v" isAnimationActive={false} />
        </BarChart>,
      );
      expectTooltipPayload(container, label, [`v : ${value}`]);
    },
  );

  it('should show the row at the active index when the axis dataKey is an empty string', () => {
    const { container } = render(
      <BarChart width={400} height={300} data={data}>
        <XAxis dataKey="" />
        <Tooltip defaultIndex={2} />
        <Bar dataKey="v" isAnimationActive={false} />
      </BarChart>,
    );
    expectTooltipPayload(container, '', ['v : 3']);
  });

  describe.each([0, ''])('with duplicated categories and dataKey=%j', dataKey => {
    it.each([
      { defaultIndex: 0, label: 'Jan', value: 1 },
      { defaultIndex: 1, label: 'Jan', value: 50 },
      { defaultIndex: 2, label: 'Feb', value: 3 },
      { defaultIndex: 3, label: 'Mar', value: 4 },
    ])(
      'should show categories on the axis, and the row at defaultIndex=$defaultIndex in the tooltip',
      ({ defaultIndex, label, value }) => {
        const { container } = render(
          <BarChart width={400} height={300} data={data.map(row => ({ [dataKey]: row[0], v: row.v }))}>
            <XAxis dataKey={dataKey} interval={0} />
            <Tooltip defaultIndex={defaultIndex} />
            <Bar dataKey="v" isAnimationActive={false} />
          </BarChart>,
        );
        expectXAxisTicks(container, [
          { textContent: 'Jan', x: '53.75', y: '273' },
          { textContent: 'Jan', x: '151.25', y: '273' },
          { textContent: 'Feb', x: '248.75', y: '273' },
          { textContent: 'Mar', x: '346.25', y: '273' },
        ]);
        expectTooltipPayload(container, label, [`v : ${value}`]);
      },
    );
  });
});
