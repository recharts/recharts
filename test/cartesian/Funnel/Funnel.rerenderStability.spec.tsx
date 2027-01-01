import React, { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Cell, CellProps, Funnel, FunnelChart, LabelList, Legend, RechartsThemeProvider, Tooltip } from '../../../src';
import { PageData } from '../../_data';
import { createSelectorTestCase, rechartsTestRender } from '../../helper/createSelectorTestCase';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { RechartsRootState } from '../../../src/state/store';

const smallerData = PageData.slice(0, 2);

const onAnimationStart = vi.fn();
const onAnimationEnd = vi.fn();

const selectTooltipItemPayloads = (state: RechartsRootState): ReadonlyArray<unknown> =>
  state.tooltip.tooltipItemPayloads;
const selectLegendPayloads = (state: RechartsRootState): ReadonlyArray<unknown> => state.legend.payload;

function getLabels(container: Element): ReadonlyArray<string> {
  return Array.from(container.querySelectorAll('.recharts-label-list text')).map(text => text.textContent ?? '');
}

function getTrapezoidAttributes(container: Element, attribute: string): ReadonlyArray<string | null> {
  return Array.from(container.querySelectorAll('.recharts-funnel-trapezoid path')).map(path =>
    path.getAttribute(attribute),
  );
}

/**
 * The data reference never changes in these tests. Only the surrounding component re-renders,
 * which is what every app does when it holds state next to the chart.
 */
describe('Funnel should not re-animate when the surrounding component re-renders', () => {
  beforeEach(() => {
    onAnimationStart.mockClear();
    onAnimationEnd.mockClear();
    mockGetBoundingClientRect({ width: 100, height: 50 });
  });

  describe('without Cell children', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <FunnelChart width={400} height={400}>
        <Funnel
          data={smallerData}
          dataKey="pv"
          style={{ opacity: 0.5 }}
          onAnimationStart={onAnimationStart}
          onAnimationEnd={onAnimationEnd}
        >
          <LabelList dataKey="pv" />
        </Funnel>
        {children}
      </FunnelChart>
    ));

    it('should keep the labels rendered and not restart the animation', async () => {
      const { container, animationManager, rerenderSameComponent } = renderTestCase();
      await animationManager.completeAnimation();

      expect(getLabels(container)).toEqual(['2400', '4567']);
      expect(onAnimationStart).toHaveBeenCalledTimes(1);
      expect(onAnimationEnd).toHaveBeenCalledTimes(1);

      rerenderSameComponent();

      expect(getLabels(container)).toEqual(['2400', '4567']);
      expect(onAnimationStart).toHaveBeenCalledTimes(1);
      expect(onAnimationEnd).toHaveBeenCalledTimes(1);
    });
  });

  describe('with Legend and Tooltip', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <FunnelChart width={400} height={400}>
        <Funnel data={smallerData} dataKey="pv">
          <LabelList dataKey="pv" />
        </Funnel>
        <Legend />
        <Tooltip />
        {children}
      </FunnelChart>
    ));

    it.each([
      { name: 'tooltip', selector: selectTooltipItemPayloads },
      { name: 'legend', selector: selectLegendPayloads },
    ])('should not replace the $name payload in the store', async ({ selector }) => {
      const { spy, animationManager, rerenderSameComponent } = renderTestCase(selector);
      await animationManager.completeAnimation();
      const payloadBefore = spy.mock.lastCall?.[0];
      expect(payloadBefore).toHaveLength(1);

      rerenderSameComponent();

      expect(spy.mock.lastCall?.[0]).toBe(payloadBefore);
    });
  });

  describe('with a theme', () => {
    const theme = { graphicalItems: [{ fill: 'green' }, { fill: 'blue' }] };
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <RechartsThemeProvider value={theme}>
        <FunnelChart width={400} height={400}>
          <Funnel data={smallerData} dataKey="pv" onAnimationStart={onAnimationStart}>
            <LabelList dataKey="pv" />
          </Funnel>
          {children}
        </FunnelChart>
      </RechartsThemeProvider>
    ));

    it('should keep the labels rendered and not restart the animation', async () => {
      const { container, animationManager, rerenderSameComponent } = renderTestCase();
      await animationManager.completeAnimation();

      expect(getTrapezoidAttributes(container, 'fill')).toEqual(['green', 'blue']);
      expect(getLabels(container)).toEqual(['2400', '4567']);

      rerenderSameComponent();

      expect(getTrapezoidAttributes(container, 'fill')).toEqual(['green', 'blue']);
      expect(getLabels(container)).toEqual(['2400', '4567']);
      expect(onAnimationStart).toHaveBeenCalledTimes(1);
    });
  });

  describe('with props that change', () => {
    function FunnelChartWithCells({
      children,
      cells,
      stroke,
      isAnimationActive,
    }: {
      children?: ReactNode;
      cells: ReadonlyArray<CellProps>;
      stroke?: string;
      isAnimationActive?: boolean;
    }) {
      return (
        <FunnelChart width={400} height={400}>
          <Funnel
            data={smallerData}
            dataKey="pv"
            stroke={stroke}
            isAnimationActive={isAnimationActive}
            onAnimationStart={onAnimationStart}
          >
            <LabelList dataKey="pv" />
            {cells.map((cell, index) => (
              <Cell key={index} {...cell} />
            ))}
          </Funnel>
          {children}
        </FunnelChart>
      );
    }

    const renderTestCase = createSelectorTestCase(({ children }) => (
      <FunnelChartWithCells cells={[{ fill: 'green' }, { fill: 'blue' }]} stroke="black">
        {children}
      </FunnelChartWithCells>
    ));

    it('should keep the labels rendered when the Cells are the same', async () => {
      const { container, animationManager, rerenderSameComponent } = renderTestCase();
      await animationManager.completeAnimation();

      rerenderSameComponent();

      expect(getTrapezoidAttributes(container, 'fill')).toEqual(['green', 'blue']);
      expect(getLabels(container)).toEqual(['2400', '4567']);
      expect(onAnimationStart).toHaveBeenCalledTimes(1);
    });

    /*
     * These tests re-render the same component type, so that the new props reach the Funnel that is already mounted.
     * The `rerender` of `createSelectorTestCase` takes a new component, which mounts a new chart.
     */
    it('should still apply new Cell props', () => {
      const { container, rerender } = rechartsTestRender(
        <FunnelChartWithCells cells={[{ fill: 'green' }, { fill: 'blue' }]} stroke="black" isAnimationActive={false} />,
      );
      const chart = container.querySelector('.recharts-wrapper');
      expect(getTrapezoidAttributes(container, 'fill')).toEqual(['green', 'blue']);

      rerender(
        <FunnelChartWithCells
          cells={[{ fill: 'orange' }, { fill: 'purple' }]}
          stroke="black"
          isAnimationActive={false}
        />,
      );

      expect(container.querySelector('.recharts-wrapper')).toBe(chart);
      expect(getTrapezoidAttributes(container, 'fill')).toEqual(['orange', 'purple']);
    });

    it('should still apply new presentation props', () => {
      const cells = [{ fill: 'green' }, { fill: 'blue' }];
      const { container, rerender } = rechartsTestRender(
        <FunnelChartWithCells cells={cells} stroke="black" isAnimationActive={false} />,
      );
      const chart = container.querySelector('.recharts-wrapper');
      expect(getTrapezoidAttributes(container, 'stroke')).toEqual(['black', 'black']);

      rerender(<FunnelChartWithCells cells={cells} stroke="red" isAnimationActive={false} />);

      expect(container.querySelector('.recharts-wrapper')).toBe(chart);
      expect(getTrapezoidAttributes(container, 'stroke')).toEqual(['red', 'red']);
    });

    it('should apply the theme fill when a Cell stops passing an undefined fill', () => {
      const theme = { graphicalItems: [{ fill: 'green' }] };
      const { container, rerender } = rechartsTestRender(
        <RechartsThemeProvider value={theme}>
          <FunnelChartWithCells cells={[{ fill: undefined }, { fill: undefined }]} isAnimationActive={false} />
        </RechartsThemeProvider>,
      );
      expect(getTrapezoidAttributes(container, 'fill')).not.toContain('green');

      rerender(
        <RechartsThemeProvider value={theme}>
          <FunnelChartWithCells cells={[{}, {}]} isAnimationActive={false} />
        </RechartsThemeProvider>,
      );

      expect(getTrapezoidAttributes(container, 'fill')).toEqual(['green', 'green']);
    });
  });
});
