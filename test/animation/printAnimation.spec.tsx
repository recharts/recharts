import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render } from '@testing-library/react';
import { Bar, BarChart } from '../../src';
import { CSSTransitionAnimate } from '../../src/animation/CSSTransitionAnimate';
import { noop } from '../../src/util/DataUtils';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { expectLastCalledWith } from '../helper/expectLastCalledWith';
import { getAllBarPaths } from '../helper/expectBars';
import { mockHTMLElementGetter } from '../helper/mockHTMLElementProperty';
import { stubPrintMedia } from '../helper/stubPrintMedia';

describe('printing during an animation', () => {
  const onAnimationEnd = vi.fn();
  const renderTestCase = createSelectorTestCase(({ children }) => (
    <BarChart responsive height={100} data={[{ value: 1 }, { value: 2 }]}>
      <Bar dataKey="value" isAnimationActive animationEasing="linear" label onAnimationEnd={onAnimationEnd} />
      {children}
    </BarChart>
  ));
  const getBars = (container: Element) =>
    Array.from(getAllBarPaths(container)).map(bar => ({
      width: Number(bar.getAttribute('width')),
      height: Number(bar.getAttribute('height')),
    }));
  const getLabels = (container: Element) =>
    Array.from(container.querySelectorAll('.recharts-label')).map(label => label.textContent);

  let chartWidth: number;
  beforeEach(() => {
    chartWidth = 210;
    mockHTMLElementGetter('clientWidth', () => chartWidth);
    mockHTMLElementGetter('clientHeight', () => 100);
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = vi.fn();

        disconnect = vi.fn();
      },
    );
  });

  it('prints finished bars at the paper size, and then continues the animation', async () => {
    const { setPrinting } = stubPrintMedia();
    const { container, animationManager } = renderTestCase();
    await animationManager.setAnimationProgress(0.5);
    expect(getBars(container)).toEqual([
      { width: 80, height: 22.5 },
      { width: 80, height: 45 },
    ]);
    expect(getLabels(container)).toEqual([]);

    chartWidth = 110;
    // The outer act holds back every update that is not synchronous, as window.print() does
    act(() => {
      setPrinting(true);
      expect(getBars(container)).toEqual([
        { width: 40, height: 45 },
        { width: 40, height: 90 },
      ]);
      expect(getLabels(container)).toEqual(['1', '2']);
    });

    chartWidth = 210;
    setPrinting(false);
    expect(getLabels(container)).toEqual([]);
    await animationManager.completeAnimation();
    expect(getBars(container)).toEqual([
      { width: 80, height: 45 },
      { width: 80, height: 90 },
    ]);
    expect(getLabels(container)).toEqual(['1', '2']);
    expect(onAnimationEnd).toHaveBeenCalledTimes(1);
  });

  it('prints the end of a CSS transition', () => {
    const { setPrinting } = stubPrintMedia();
    const children = vi.fn();
    render(
      <CSSTransitionAnimate animationId="1" from="0" to="1" attributeName="opacity" canBegin={false}>
        {children}
      </CSSTransitionAnimate>,
    );
    expectLastCalledWith(children, { opacity: '0' });

    setPrinting(true);
    expectLastCalledWith(children, { opacity: '1' });

    setPrinting(false);
    expectLastCalledWith(children, { opacity: '0' });
  });

  it('prints the end of a CSS transition that mounts right before printing', () => {
    // This root runs effects as late as React 17 does, and logs that it is deprecated
    vi.spyOn(console, 'error').mockImplementation(noop);
    const { setPrinting } = stubPrintMedia();
    const children = vi.fn();
    act(() => {
      render(
        <CSSTransitionAnimate animationId="1" from="0" to="1" attributeName="opacity" canBegin={false}>
          {children}
        </CSSTransitionAnimate>,
        { legacyRoot: true },
      );
      expectLastCalledWith(children, { opacity: '0' });
      setPrinting(true);
      expectLastCalledWith(children, { opacity: '1' });
    });
  });
});
