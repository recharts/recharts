import React from 'react';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { act, render } from '@testing-library/react';
import { AnimationControllerProvider, Surface, Trapezoid } from '../../src';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { trim } from '../helper/trim';
import { mockGetTotalLength, restoreMockGetTotalLength } from '../helper/mockGetTotalLength';
import { assertNotNull } from '../helper/assertNotNull';
import { CompositeAnimationManager } from '../animation/CompositeAnimationManager';

function measurePolygonPathLength(d: string | null): number {
  if (!d) {
    return 0;
  }
  const points = Array.from(d.matchAll(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g), match => [
    Number(match[1]),
    Number(match[2]),
  ]);
  let length = 0;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i][0] - points[i - 1][0];
    const dy = points[i][1] - points[i - 1][1];
    length += Math.hypot(dx, dy);
  }
  return length;
}

async function withDynamicPathLength(run: () => Promise<void>): Promise<void> {
  restoreMockGetTotalLength();
  // @ts-expect-error jsdom SVGElement does not declare getTotalLength
  SVGElement.prototype.getTotalLength = function getTotalLength(this: SVGElement) {
    return measurePolygonPathLength(this.getAttribute('d'));
  };
  try {
    await run();
  } finally {
    restoreMockGetTotalLength();
    mockGetTotalLength(1234);
  }
}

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

    // Restarting the controller mid-flight must keep the painted 120 width immediately (before
    // advancing the restarted animation), and progress 0.5 lands at 130 (halfway between 120 and 140).
    clickButton(container, 'Change duration');
    expect(animationManager.isAnimating()).toBe(true);
    expect(getTrapezoidPath(container)).toBe('M 50,50L 170,50L 140,130L 80,130L 50,50 Z');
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

  it('rebases the start geometry when AnimationControllerProvider changes mid-transition', async () => {
    const firstManager = new CompositeAnimationManager();
    const secondManager = new CompositeAnimationManager();

    function TestHarness() {
      const [upperWidth, setUpperWidth] = React.useState(100);
      const [useSecondController, setUseSecondController] = React.useState(false);
      return (
        <AnimationControllerProvider value={useSecondController ? secondManager.factory : firstManager.factory}>
          <button type="button" onClick={() => setUpperWidth(140)}>
            Change width
          </button>
          <button type="button" onClick={() => setUseSecondController(true)}>
            Swap controller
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
              animationEasing="linear"
            />
          </Surface>
        </AnimationControllerProvider>
      );
    }

    const { container } = render(<TestHarness />);
    await firstManager.completeAnimation();

    clickButton(container, 'Change width');
    await firstManager.setAnimationProgress(0.5);
    const paintedAtMidpoint = 'M 50,50L 170,50L 140,130L 80,130L 50,50 Z';
    expect(getTrapezoidPath(container)).toBe(paintedAtMidpoint);

    // Replacing the controller mid-transition must keep the painted width (120) immediately and
    // on the new controller's zero-progress frame, so progress 0.5 lands at 130.
    clickButton(container, 'Swap controller');
    expect(secondManager.isAnimating()).toBe(true);
    expect(getTrapezoidPath(container)).toBe(paintedAtMidpoint);
    await secondManager.setAnimationProgress(0);
    expect(getTrapezoidPath(container)).toBe(paintedAtMidpoint);

    await secondManager.setAnimationProgress(0.5);
    expect(getTrapezoidPath(container)).toBe('M 50,50L 180,50L 145,130L 85,130L 50,50 Z');

    await secondManager.completeAnimation();
    expect(getTrapezoidPath(container)).toBe('M 50,50L 190,50L 150,130L 90,130L 50,50 Z');
  });

  it('refreshes stroke-dasharray to the target path length across multi-step transitions', async () => {
    await withDynamicPathLength(async () => {
      const renderTestCase = createSelectorTestCase(({ children }) => {
        const [width, setWidth] = React.useState(1000);
        return (
          <>
            <button type="button" onClick={() => setWidth(100)}>
              Set 100
            </button>
            <button type="button" onClick={() => setWidth(200)}>
              Set 200
            </button>
            <Surface width={1200} height={100}>
              <Trapezoid
                x={10}
                y={10}
                upperWidth={width}
                lowerWidth={width}
                height={10}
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
      await animationManager.finishAnimationInOneFrame();
      expect(getTrapezoid(container).getAttribute('style')).toContain('stroke-dasharray: 2020px 2020px');

      clickButton(container, 'Set 100');
      await animationManager.finishAnimationInOneFrame();
      expect(getTrapezoid(container).getAttribute('style')).toContain('stroke-dasharray: 220px 220px');

      clickButton(container, 'Set 200');
      await animationManager.finishAnimationInOneFrame();
      expect(getTrapezoid(container).getAttribute('style')).toContain('stroke-dasharray: 420px 420px');
    });
  });

  it('measures target path length and animates when growing from all-zero dimensions', async () => {
    await withDynamicPathLength(async () => {
      const renderTestCase = createSelectorTestCase(({ children }) => {
        const [size, setSize] = React.useState({ upperWidth: 0, lowerWidth: 0, height: 0 });
        return (
          <>
            <button type="button" onClick={() => setSize({ upperWidth: 100, lowerWidth: 100, height: 10 })}>
              Grow trapezoid
            </button>
            <Surface width={400} height={200}>
              <Trapezoid
                x={50}
                y={50}
                upperWidth={size.upperWidth}
                lowerWidth={size.lowerWidth}
                height={size.height}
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

      clickButton(container, 'Grow trapezoid');
      expect(container.querySelectorAll('.recharts-trapezoid')).toHaveLength(1);
      expect(animationManager.isAnimating()).toBe(true);

      await animationManager.setAnimationProgress(0.5);
      expect(getTrapezoidPath(container)).toBe('M 50,50L 100,50L 100,55L 50,55L 50,50 Z');

      await animationManager.completeAnimation();
      expect(getTrapezoidPath(container)).toBe('M 50,50L 150,50L 150,60L 50,60L 50,50 Z');
      expect(getTrapezoid(container).getAttribute('style')).toContain('stroke-dasharray: 220px 220px');
    });
  });

  it('ignores speculative suspended transition renders when updating an unrelated prop', async () => {
    const neverResolvingPromise = new Promise<void>(() => {});
    function SuspendWhenRequested({ suspend }: { suspend: boolean }) {
      if (suspend) {
        throw neverResolvingPromise;
      }
      return null;
    }

    const renderTestCase = createSelectorTestCase(({ children }) => {
      const [upperWidth, setUpperWidth] = React.useState(100);
      const [duration, setDuration] = React.useState(1000);
      const [suspend, setSuspend] = React.useState(false);
      const [fill, setFill] = React.useState('#ff7300');
      return (
        <>
          <button type="button" onClick={() => setUpperWidth(140)}>
            Change width
          </button>
          <button
            type="button"
            onClick={() => {
              React.startTransition(() => {
                setDuration(500);
                setSuspend(true);
              });
            }}
          >
            Start suspended duration change
          </button>
          <button
            type="button"
            onClick={() => {
              React.startTransition(() => {
                setUpperWidth(180);
                setSuspend(true);
              });
            }}
          >
            Start suspended geometry change
          </button>
          <button type="button" onClick={() => setFill('#0088fe')}>
            Change fill
          </button>
          <React.Suspense fallback={null}>
            <Surface width={400} height={400}>
              <Trapezoid
                x={50}
                y={50}
                upperWidth={upperWidth}
                lowerWidth={60}
                height={80}
                fill={fill}
                isUpdateAnimationActive
                animationDuration={duration}
                animationEasing="linear"
              />
              {children}
            </Surface>
            <SuspendWhenRequested suspend={suspend} />
          </React.Suspense>
        </>
      );
    });

    const { container, animationManager } = renderTestCase();
    await animationManager.completeAnimation();

    clickButton(container, 'Change width');
    await animationManager.setAnimationProgress(0.5);
    const midpointPath = 'M 50,50L 170,50L 140,130L 80,130L 50,50 Z';
    expect(getTrapezoidPath(container)).toBe(midpointPath);

    // Speculative transitions (duration or geometry) suspend and must not corrupt the committed timeline.
    clickButton(container, 'Start suspended duration change');
    clickButton(container, 'Start suspended geometry change');
    clickButton(container, 'Change fill');
    expect(getTrapezoid(container)).toHaveAttribute('fill', '#0088fe');
    expect(getTrapezoidPath(container)).toBe(midpointPath);

    // Advancing to 75% must continue on the original 100->140 timeline (width 130),
    // not a restarted animation rebased at 120 (which would land at 135).
    await animationManager.setAnimationProgress(0.75);
    expect(getTrapezoidPath(container)).toBe('M 50,50L 180,50L 145,130L 85,130L 50,50 Z');
  });

  it('does not enter a render loop when animationDuration or animationBegin is NaN', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <Surface width={400} height={400}>
        <Trapezoid
          x={50}
          y={50}
          upperWidth={100}
          lowerWidth={60}
          height={80}
          fill="#ff7300"
          isUpdateAnimationActive
          animationDuration={Number.NaN}
          animationBegin={Number.NaN}
        />
        {children}
      </Surface>
    ));

    const { container } = renderTestCase();
    expect(container.querySelectorAll('.recharts-trapezoid')).toHaveLength(1);
  });
});
