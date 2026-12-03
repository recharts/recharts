import React from 'react';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { AreaRevealShape } from '../../src';
import { RechartsStoreProvider } from '../../src/state/RechartsStoreProvider';

describe('AreaRevealShape', () => {
  it('should not overflow the call stack when revealing an area with a very large number of points', () => {
    const points = Array.from({ length: 200000 }, (_, i) => ({ x: i, y: i % 100 }));
    const { container } = render(
      <svg>
        <RechartsStoreProvider>
          <AreaRevealShape points={points} baseLine={100} isEntrance isAnimating animationElapsedTime={0.5} />
        </RechartsStoreProvider>
      </svg>,
    );
    const rect = container.querySelector('clipPath rect');
    // the largest y is 99, the baseline is 100, and the default stroke width adds 1
    expect(rect).toHaveAttribute('height', '101');
    expect(rect).toHaveAttribute('width', '99999.5');
  });

  it('should not overflow the call stack in a vertical layout with a very large number of points', () => {
    const points = Array.from({ length: 200000 }, (_, i) => ({ x: i % 100, y: i }));
    const baseLine = points.map(({ y }) => ({ x: 100, y }));
    const { container } = render(
      <svg>
        <RechartsStoreProvider>
          <AreaRevealShape
            points={points}
            baseLine={baseLine}
            layout="vertical"
            isEntrance
            isAnimating
            animationElapsedTime={0.5}
          />
        </RechartsStoreProvider>
      </svg>,
    );
    const rect = container.querySelector('clipPath rect');
    expect(rect).toHaveAttribute('width', '101');
    expect(rect).toHaveAttribute('height', '99999');
  });
});
