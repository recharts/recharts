import React, { createRef } from 'react';
import { render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { LineDrawShape } from '../../src';
import { mockGetTotalLength, restoreMockGetTotalLength } from '../helper/mockGetTotalLength';

const points = [
  { x: 0, y: 0, value: 0, payload: {} },
  { x: 100, y: 0, value: 0, payload: {} },
];

describe('LineDrawShape', () => {
  beforeEach(() => {
    mockGetTotalLength(100);
  });

  afterEach(() => {
    restoreMockGetTotalLength();
  });

  it('settles on a visible length below zero, as an easing that dips back at the start gives', () => {
    const pathRef = createRef<SVGPathElement>();
    const shape = (visibleLength: number) => (
      <svg>
        <LineDrawShape
          points={points}
          pathRef={pathRef}
          visibleLength={visibleLength}
          isAnimating
          isEntrance
          animationElapsedTime={0.25}
        />
      </svg>
    );
    const { container, rerender } = render(shape(0));
    // the path is in the DOM now, measured at 100
    rerender(shape(-12.5));

    expect(container.querySelector('path')?.getAttribute('stroke-dasharray')).toBe('-12.5px 100px');
  });

  it('keeps a user dash pattern that has leading or trailing whitespace', () => {
    const pathRef = createRef<SVGPathElement>();
    const shape = (strokeDasharray: string) => (
      <svg>
        <LineDrawShape
          points={points}
          pathRef={pathRef}
          visibleLength={20}
          strokeDasharray={strokeDasharray}
          isAnimating
          isEntrance
          animationElapsedTime={0.2}
        />
      </svg>
    );
    const { container, rerender } = render(shape('5 5'));
    // the path is in the DOM now, measured at 100
    rerender(shape('5 5'));
    const expected = container.querySelector('path')?.getAttribute('stroke-dasharray');
    expect(expected).toBe('5px, 5px, 5px, 5px, 0px, 100px');

    rerender(shape(' 5 5 '));
    expect(container.querySelector('path')?.getAttribute('stroke-dasharray')).toBe(expected);
  });
});
