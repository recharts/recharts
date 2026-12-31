import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { PolarAngleAxis, PolarRadiusAxis, RadialBar, RadialBarChart, Tooltip } from '../../../src';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { expectTooltipPayload } from '../../component/Tooltip/tooltipTestHelpers';

type Row = { id: string; v: number };

const data: ReadonlyArray<Row> = [
  { id: 'Jan', v: 1 },
  { id: 'Feb', v: 50 },
  { id: 'Mar', v: 4 },
];

describe('RadialBar tooltip when the category axis reads the id of the data entries', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mockGetBoundingClientRect({ width: 100, height: 100 });
    return () => {
      vi.useRealTimers();
    };
  });

  it.each([
    { name: 'a string', dataKey: 'id' },
    { name: 'a function', dataKey: (row: Row) => row.id },
  ])('should show the value in the centric layout when dataKey is $name', ({ dataKey }) => {
    const { container } = render(
      <RadialBarChart width={400} height={300} data={data}>
        <PolarRadiusAxis type="category" dataKey={dataKey} />
        <PolarAngleAxis type="number" />
        <Tooltip defaultIndex={1} />
        <RadialBar dataKey="v" isAnimationActive={false} />
      </RadialBarChart>,
    );
    expectTooltipPayload(container, 'Feb', ['v : 50']);
  });

  it('should show the value of the active category when categories repeat', () => {
    const { container } = render(
      <RadialBarChart width={400} height={300} data={[{ id: 'Jan', v: 7 }, ...data]}>
        <PolarRadiusAxis type="category" dataKey="id" allowDuplicatedCategory={false} />
        <PolarAngleAxis type="number" />
        <Tooltip defaultIndex={2} />
        <RadialBar dataKey="v" isAnimationActive={false} />
      </RadialBarChart>,
    );
    expectTooltipPayload(container, 'Mar', ['v : 4']);
  });

  it('should not render the id of the data entries', () => {
    const { container } = render(
      <RadialBarChart width={400} height={300} data={data}>
        <PolarRadiusAxis type="category" dataKey="id" />
        <PolarAngleAxis type="number" />
        <Tooltip defaultIndex={1} />
        <RadialBar dataKey="v" isAnimationActive={false} background activeShape={{ fill: 'red' }} />
      </RadialBarChart>,
    );
    expect(container.querySelectorAll('.recharts-radial-bar-sector').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('#Jan, #Feb, #Mar')).toHaveLength(0);
  });
});
