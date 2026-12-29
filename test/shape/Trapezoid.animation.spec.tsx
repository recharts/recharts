import React from 'react';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { act } from '@testing-library/react';
import { Surface, Trapezoid } from '../../src';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { trim } from '../helper/trim';
import { mockGetTotalLength, restoreMockGetTotalLength } from '../helper/mockGetTotalLength';
import { assertNotNull } from '../helper/assertNotNull';

function getTrapezoid(container: Element) {
  const trapezoids = container.querySelectorAll('.recharts-trapezoid');
  expect(trapezoids).toHaveLength(1);
  const trapezoid = trapezoids[0];
  assertNotNull(trapezoid);
  return trapezoid;
}

function getTrapezoidPath(container: Element) {
  const trapezoid = getTrapezoid(container);
  expect(trapezoid).toHaveAttribute('d');
  return trim(trapezoid.getAttribute('d'));
}

function clickButton(container: HTMLElement, label: string) {
  const button = Array.from(container.querySelectorAll('button')).find(b => b.textContent === label);
  assertNotNull(button);
  act(() => button.click());
}

describe('Trapezoid animation', () => {
  beforeAll(() => {
    mockGetTotalLength(1234);
  });

  afterAll(() => {
    restoreMockGetTotalLength();
  });

  it('does not restart a completed animation on unrelated prop changes', async () => {
    const renderTestCase = createSelectorTestCase(({ children }) => {
      const [fill, setFill] = React.useState('#ff7300');
      return (
        <>
          <button type="button" onClick={() => setFill('#0088fe')}>
            Change fill
          </button>
          <Surface width={400} height={400}>
            <Trapezoid x={50} y={50} upperWidth={100} lowerWidth={60} height={80} fill={fill} isUpdateAnimationActive />
            {children}
          </Surface>
        </>
      );
    });

    const { container, animationManager } = renderTestCase();
    expect(animationManager.isAnimating()).toBe(true);

    await animationManager.completeAnimation();
    expect(animationManager.isAnimating()).toBe(false);
    expect(getTrapezoid(container).getAttribute('style')).toContain('stroke-dasharray: 1234px 1234px');

    clickButton(container, 'Change fill');
    expect(animationManager.isAnimating()).toBe(false);
    expect(getTrapezoid(container)).toHaveAttribute('fill', '#0088fe');
    expect(getTrapezoid(container).getAttribute('style')).toContain('stroke-dasharray: 1234px 1234px');
  });

  it('keeps the start geometry across unrelated re-renders mid-transition', async () => {
    const renderTestCase = createSelectorTestCase(({ children }) => {
      const [upperWidth, setUpperWidth] = React.useState(100);
      const [fill, setFill] = React.useState('#ff7300');
      return (
        <>
          <button type="button" onClick={() => setUpperWidth(140)}>
            Change width
          </button>
          <button type="button" onClick={() => setFill('#0088fe')}>
            Change fill
          </button>
          <Surface width={400} height={400}>
            <Trapezoid
              x={50}
              y={50}
              upperWidth={upperWidth}
              lowerWidth={60}
              height={80}
              fill={fill}
              isUpdateAnimationActive
              animationEasing="linear"
            />
            {children}
          </Surface>
        </>
      );
    });

    const { container, animationManager } = renderTestCase();
    await animationManager.completeAnimation();

    clickButton(container, 'Change width');
    expect(animationManager.isAnimating()).toBe(true);

    await animationManager.setAnimationProgress(0.5);
    const midpointPath = getTrapezoidPath(container);
    expect(midpointPath).toBe('M 50,50L 170,50L 140,130L 80,130L 50,50 Z');

    // Unrelated re-render at the same progress must keep the exact same geometry and not restart.
    clickButton(container, 'Change fill');
    expect(animationManager.isAnimating()).toBe(true);
    expect(getTrapezoidPath(container)).toBe(midpointPath);

    await animationManager.completeAnimation();
    expect(getTrapezoidPath(container)).toBe('M 50,50L 190,50L 150,130L 90,130L 50,50 Z');
  });

  it('does not restart animation on sub-precision geometry changes', async () => {
    const renderTestCase = createSelectorTestCase(({ children }) => {
      const [upperWidth, setUpperWidth] = React.useState(100);
      return (
        <>
          <button type="button" onClick={() => setUpperWidth(100.00001)}>
            Tiny change
          </button>
          <Surface width={400} height={400}>
            <Trapezoid
              x={50}
              y={50}
              upperWidth={upperWidth}
              lowerWidth={60}
              height={80}
              fill="#ff7300"
              isUpdateAnimationActive
            />
            {children}
          </Surface>
        </>
      );
    });

    const { container, animationManager } = renderTestCase();
    await animationManager.completeAnimation();
    expect(animationManager.isAnimating()).toBe(false);

    clickButton(container, 'Tiny change');
    expect(animationManager.isAnimating()).toBe(false);
  });

  it('rebases the start geometry when animationDuration changes mid-transition', async () => {
    const renderTestCase = createSelectorTestCase(({ children }) => {
      const [upperWidth, setUpperWidth] = React.useState(100);
      const [duration, setDuration] = React.useState(1000);
      return (
        <>
          <button type="button" onClick={() => setUpperWidth(140)}>
            Change width
          </button>
          <button type="button" onClick={() => setDuration(500)}>
            Change duration
          </button>
          <Surface width={400} height={400}>
            <Trapezoid
              x={50}
              y={50}
              upperWidth={upperWidth}
              lowerWidth={60}
              height={80}
              fill="#ff7300"
              isUpdateAnimationActive
              animationDuration={duration}
              animationEasing="linear"
            />
            {children}
          </Surface>
        </>
      );
    });

    const { container, animationManager } = renderTestCase();
    await animationManager.completeAnimation();

    clickButton(container, 'Change width');
    await animationManager.setAnimationProgress(0.5);
    expect(getTrapezoidPath(container)).toBe('M 50,50L 170,50L 140,130L 80,130L 50,50 Z');

    // Restarting the controller mid-flight should start from the painted 120 width (midpoint),
    // so progress 0.5 of the restarted animation lands at 130 (halfway between 120 and 140).
    clickButton(container, 'Change duration');
    expect(animationManager.isAnimating()).toBe(true);
    await animationManager.setAnimationProgress(0.5);
    expect(getTrapezoidPath(container)).toBe('M 50,50L 180,50L 145,130L 85,130L 50,50 Z');
  });

  it('measures path length and uses synced geometry when enabling isUpdateAnimationActive after mount', async () => {
    const renderTestCase = createSelectorTestCase(({ children }) => {
      const [upperWidth, setUpperWidth] = React.useState(100);
      const [isUpdateAnimationActive, setIsUpdateAnimationActive] = React.useState(false);
      return (
        <>
          <button type="button" onClick={() => setUpperWidth(140)}>
            Set width 140
          </button>
          <button type="button" onClick={() => setIsUpdateAnimationActive(true)}>
            Enable animation
          </button>
          <button type="button" onClick={() => setUpperWidth(180)}>
            Set width 180
          </button>
          <Surface width={400} height={400}>
            <Trapezoid
              x={50}
              y={50}
              upperWidth={upperWidth}
              lowerWidth={60}
              height={80}
              fill="#ff7300"
              isUpdateAnimationActive={isUpdateAnimationActive}
              animationEasing="linear"
            />
            {children}
          </Surface>
        </>
      );
    });

    const { container, animationManager } = renderTestCase();
    expect(animationManager.isAnimating()).toBe(false);

    // Move geometry while animation is disabled.
    clickButton(container, 'Set width 140');
    expect(getTrapezoidPath(container)).toBe('M 50,50L 190,50L 150,130L 90,130L 50,50 Z');

    // Enabling animation after mount must measure totalLength and start from 140, not stale 100.
    clickButton(container, 'Enable animation');
    expect(animationManager.isAnimating()).toBe(true);
    await animationManager.setAnimationProgress(0.5);
    expect(getTrapezoidPath(container)).toBe('M 50,50L 190,50L 150,130L 90,130L 50,50 Z');
    await animationManager.completeAnimation();

    // Subsequent geometry change animates smoothly from 140 to 180 (midpoint 160).
    clickButton(container, 'Set width 180');
    expect(animationManager.isAnimating()).toBe(true);
    await animationManager.setAnimationProgress(0.5);
    expect(getTrapezoidPath(container)).toBe('M 50,50L 210,50L 160,130L 100,130L 50,50 Z');
  });

  it('measures path length when geometry transitions from zero height to non-zero height', async () => {
    const renderTestCase = createSelectorTestCase(({ children }) => {
      const [height, setHeight] = React.useState(0);
      return (
        <>
          <button type="button" onClick={() => setHeight(80)}>
            Grow height
          </button>
          <Surface width={400} height={400}>
            <Trapezoid
              x={50}
              y={50}
              upperWidth={100}
              lowerWidth={60}
              height={height}
              fill="#ff7300"
              isUpdateAnimationActive
              animationEasing="linear"
            />
            {children}
          </Surface>
        </>
      );
    });

    const { container, animationManager } = renderTestCase();
    expect(container.querySelectorAll('.recharts-trapezoid')).toHaveLength(0);
    expect(animationManager.isAnimating()).toBe(false);

    clickButton(container, 'Grow height');
    expect(container.querySelectorAll('.recharts-trapezoid')).toHaveLength(1);
    expect(animationManager.isAnimating()).toBe(true);

    await animationManager.setAnimationProgress(0.5);
    expect(getTrapezoidPath(container)).toBe('M 50,50L 150,50L 130,90L 70,90L 50,50 Z');

    await animationManager.completeAnimation();
    expect(getTrapezoidPath(container)).toBe('M 50,50L 150,50L 130,130L 70,130L 50,50 Z');
  });

  it('renders valid paths when recovering from invalid NaN geometry on mount', async () => {
    const renderTestCase = createSelectorTestCase(({ children }) => {
      const [height, setHeight] = React.useState(Number.NaN);
      return (
        <>
          <button type="button" onClick={() => setHeight(80)}>
            Set valid height
          </button>
          <Surface width={400} height={400}>
            <Trapezoid
              x={50}
              y={50}
              upperWidth={100}
              lowerWidth={60}
              height={height}
              fill="#ff7300"
              isUpdateAnimationActive
              animationEasing="linear"
            />
            {children}
          </Surface>
        </>
      );
    });

    const { container, animationManager } = renderTestCase();
    expect(container.querySelectorAll('.recharts-trapezoid')).toHaveLength(0);

    clickButton(container, 'Set valid height');
    expect(container.querySelectorAll('.recharts-trapezoid')).toHaveLength(1);
    expect(animationManager.isAnimating()).toBe(true);

    await animationManager.setAnimationProgress(0.5);
    expect(getTrapezoidPath(container)).toBe('M 50,50L 150,50L 130,130L 70,130L 50,50 Z');
  });
});
