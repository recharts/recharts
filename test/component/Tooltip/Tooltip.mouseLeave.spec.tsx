import React, { ReactNode, useState } from 'react';
import { act, fireEvent } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Bar, BarChart, Tooltip, XAxis } from '../../../src';
import { PageData } from '../../_data';
import { assertNotNull } from '../../helper/assertNotNull';
import { createSelectorTestCase } from '../../helper/createSelectorTestCase';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { expectTooltipNotVisible, expectTooltipPayload, getTooltip, showTooltip } from './tooltipTestHelpers';
import { barChartMouseHoverTooltipSelector } from './tooltipMouseHoverSelectors';

/*
 * When the shape under the mouse is removed from the DOM, browsers do not send its `mouseout`,
 * so React never calls onMouseLeave. The events that say where the mouse went are `pointerover` on the next element,
 * and `pointerleave` on the root element if the mouse left the page.
 * jsdom does not track the mouse, so these tests fire the events that a browser sends.
 */
describe('Tooltip when the mouse leaves the chart without a mouseout event', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 100, height: 100 });
  });

  describe.each([
    { shared: true, selector: barChartMouseHoverTooltipSelector, label: 'Page C', content: ['uv : 300'] },
    { shared: false, selector: '.recharts-bar-rectangle', label: '', content: ['uv : 400'] },
  ])('in BarChart with activeBar and shared=$shared', ({ shared, selector, label, content }) => {
    const renderTestCase = createSelectorTestCase(({ children }: { children: ReactNode }) => (
      <BarChart width={400} height={400} data={PageData}>
        <XAxis dataKey="name" />
        <Bar dataKey="uv" isAnimationActive={false} activeBar={{ fill: 'red' }} />
        <Tooltip shared={shared} />
        {children}
      </BarChart>
    ));

    function hoverWith(container: Element, pointerType: string) {
      const target = container.querySelector(selector);
      assertNotNull(target);
      fireEvent.pointerOver(target, { pointerType });
      showTooltip(container, selector);
      act(() => {
        // activeBar waits one more animation frame before it changes the shape
        vi.runOnlyPendingTimers();
      });
      expectTooltipPayload(container, label, content);
    }

    it('should hide the tooltip and the active bar when the mouse enters an element outside of the chart', () => {
      const { container } = renderTestCase();
      hoverWith(container, 'mouse');
      expect(container.querySelectorAll('.recharts-active-bar')).toHaveLength(1);

      fireEvent.pointerOver(document.body, { pointerType: 'mouse' });

      expectTooltipNotVisible(container);
      expect(container.querySelectorAll('.recharts-active-bar')).toHaveLength(0);
    });

    it('should hide the tooltip when the mouse leaves the page', () => {
      const { container } = renderTestCase();
      hoverWith(container, 'mouse');

      // fireEvent.pointerLeave also fires `pointerout`, which is the event that browsers do not send here
      fireEvent(document.documentElement, new PointerEvent('pointerleave', { pointerType: 'mouse' }));

      expectTooltipNotVisible(container);
    });

    it('should keep the tooltip when the mouse enters another element inside of the chart', () => {
      const { container } = renderTestCase();
      hoverWith(container, 'mouse');

      const surface = container.querySelector('.recharts-surface');
      assertNotNull(surface);
      fireEvent.pointerOver(surface, { pointerType: 'mouse' });

      expectTooltipPayload(container, label, content);
    });

    it('should show the tooltip again when the mouse returns', () => {
      const { container } = renderTestCase();
      hoverWith(container, 'mouse');
      fireEvent.pointerOver(document.body, { pointerType: 'mouse' });
      expectTooltipNotVisible(container);

      hoverWith(container, 'mouse');
      fireEvent.pointerOver(document.body, { pointerType: 'mouse' });
      expectTooltipNotVisible(container);
    });

    it.each(['touch', 'pen'])(
      'should keep the tooltip when a %s ends while the mouse is over the chart',
      pointerType => {
        const { container } = renderTestCase();
        hoverWith(container, 'mouse');

        fireEvent.pointerOver(document.body, { pointerType });
        fireEvent(document.documentElement, new PointerEvent('pointerleave', { pointerType }));

        expectTooltipPayload(container, label, content);
      },
    );

    it('should not listen to the pointer after a touch', () => {
      const { container } = renderTestCase();
      hoverWith(container, 'touch');

      fireEvent.pointerOver(document.body, { pointerType: 'mouse' });

      expectTooltipPayload(container, label, content);
    });
  });

  it('should keep the tooltip when the mouse enters a Tooltip in a portal outside of the chart', () => {
    const ChartWithPortal = ({ children }: { children: ReactNode }) => {
      const [portal, setPortal] = useState<HTMLElement | null>(null);
      return (
        <>
          <BarChart width={400} height={400} data={PageData}>
            <XAxis dataKey="name" />
            <Bar dataKey="uv" isAnimationActive={false} activeBar={{ fill: 'red' }} />
            <Tooltip portal={portal} />
            {children}
          </BarChart>
          <div ref={setPortal} />
        </>
      );
    };
    const { container } = createSelectorTestCase(ChartWithPortal)();
    const wrapper = container.querySelector(barChartMouseHoverTooltipSelector);
    assertNotNull(wrapper);
    fireEvent.pointerOver(wrapper, { pointerType: 'mouse' });
    showTooltip(container, barChartMouseHoverTooltipSelector);

    fireEvent.pointerOver(getTooltip(container), { pointerType: 'mouse' });
    expectTooltipPayload(container, 'Page C', ['uv : 300']);

    fireEvent.pointerOver(document.body, { pointerType: 'mouse' });
    expectTooltipNotVisible(container);
  });

  describe('document listeners', () => {
    const renderAndEnter = () => {
      const addSpy = vi.spyOn(document, 'addEventListener');
      const { container, unmount } = createSelectorTestCase(({ children }: { children: ReactNode }) => (
        <BarChart width={400} height={400} data={PageData}>
          <Bar dataKey="uv" isAnimationActive={false} />
          {children}
        </BarChart>
      ))();
      const wrapper = container.querySelector(barChartMouseHoverTooltipSelector);
      assertNotNull(wrapper);
      const enter = () => {
        addSpy.mockClear();
        fireEvent.pointerOver(wrapper, { pointerType: 'mouse' });
        const options = addSpy.mock.calls.find(([type]) => type === 'pointerover')?.[2];
        if (typeof options !== 'object' || options.signal == null) {
          throw new Error('Expected a pointerover listener with a signal');
        }
        expect(options.signal.aborted).toBe(false);
        return options.signal;
      };
      return { enter, unmount };
    };

    it('should be removed when the mouse leaves', () => {
      const signal = renderAndEnter().enter();
      fireEvent.pointerOver(document.body, { pointerType: 'mouse' });
      expect(signal.aborted).toBe(true);
    });

    it('should be replaced when the mouse enters again', () => {
      const { enter } = renderAndEnter();
      const first = enter();
      const second = enter();
      expect(first.aborted).toBe(true);
      expect(second.aborted).toBe(false);
    });

    it('should be removed when the chart unmounts', () => {
      const { enter, unmount } = renderAndEnter();
      const signal = enter();
      act(() => {
        unmount();
      });
      expect(signal.aborted).toBe(true);
    });
  });
});
