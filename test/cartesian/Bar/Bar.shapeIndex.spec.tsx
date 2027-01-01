import { fireEvent, render } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';
import { Bar, BarChart, Tooltip, XAxis, YAxis } from '../../../src';
import { assertNotNull } from '../../helper/assertNotNull';

describe('Bar shape indices when a bar is skipped', () => {
  const data = [
    { name: 'a', value: 5 },
    { name: 'b', value: null },
    { name: 'c', value: 4 },
    { name: 'd', value: 3 },
  ];

  it.each([false, true])('should pass the data index to shape with activeBar=%s', activeBar => {
    const { container } = render(
      <BarChart width={400} height={400} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Bar
          dataKey="value"
          isAnimationActive={false}
          activeBar={activeBar}
          shape={({ index }) => <rect className="custom-bar" data-index={index} />}
        />
      </BarChart>,
    );

    const bars = container.querySelectorAll('.custom-bar');
    expect(Array.from(bars, bar => bar.getAttribute('data-index'))).toEqual(['0', '2', '3']);
  });

  it('should pass the data index to background and activeBar', () => {
    const { container } = render(
      <BarChart width={400} height={400} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip shared={false} isAnimationActive={false} />
        <Bar
          dataKey="value"
          isAnimationActive={false}
          background={({ index }) => <rect className="custom-background" data-index={index} />}
          activeBar={({ index }) => <rect className="custom-active-bar" data-index={index} />}
        />
      </BarChart>,
    );

    const backgrounds = container.querySelectorAll('.custom-background');
    expect.soft(Array.from(backgrounds, bar => bar.getAttribute('data-index'))).toEqual(['0', '2', '3']);

    const secondBar = container.querySelectorAll('.recharts-bar-rectangle')[1];
    assertNotNull(secondBar);
    fireEvent.mouseEnter(secondBar);
    expect(container.querySelector('.custom-active-bar')).toHaveAttribute('data-index', '2');
  });
});
