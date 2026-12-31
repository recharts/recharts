import React, { useState } from 'react';
import { describe, expect, it, test, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import {
  Area,
  Bar,
  BarChart,
  Brush,
  BrushProps,
  ComposedChart,
  Customized,
  Line,
  LineChart,
  ReferenceLine,
  XAxis,
  YAxis,
} from '../../src';
import { assertNotNull } from '../helper/assertNotNull';
import * as brushSlice from '../../src/state/brushSlice';
import { useAppSelector } from '../../src/state/hooks';
import {
  selectAxisDomain,
  selectAxisRangeWithReverse,
  selectDisplayedData,
} from '../../src/state/selectors/axisSelectors';
import { selectVisibleDataIndexes } from '../../src/state/selectors/visibleDataSelectors';
import { selectTooltipAxisTicks } from '../../src/state/selectors/tooltipSelectors';
import { pageData } from '../../storybook/stories/data';
import { useChartLayout, useViewBox } from '../../src/context/chartLayoutContext';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { usePanoramaId } from '../../src/context/PanoramaContext';
import { RechartsRootState } from '../../src/state/store';
import { expectBrush } from '../helper/expectBrush';
import { mockChartScale } from '../helper/mockChartScale';
import { expectYAxisTicks } from '../helper/expectAxisTicks';
import { expectLastCalledWith } from '../helper/expectLastCalledWith';
import { userEventSetup } from '../helper/userEventSetup';

describe('<Brush />', () => {
  const data = [
    { date: '2023-01-01', value: 10, name: 'A' },
    { date: '2023-01-02', value: 20, name: 'B' },
    { date: '2023-01-03', value: 10, name: 'C' },
    { date: '2023-01-04', value: 30, name: 'D' },
    { date: '2023-01-05', value: 50, name: 'E' },
    { date: '2023-01-06', value: 10, name: 'F' },
    { date: '2023-01-07', value: 30, name: 'G' },
    { date: '2023-01-08', value: 20, name: 'H' },
    { date: '2023-01-09', value: 10, name: 'I' },
    { date: '2023-01-10', value: 70, name: 'J' },
    { date: '2023-01-11', value: 40, name: 'K' },
    { date: '2023-01-12', value: 20, name: 'L' },
    { date: '2023-01-13', value: 10, name: 'M' },
    { date: '2023-01-14', value: 10, name: 'N' },
  ];

  it('only publishes changes to brush geometry and clears settings on unmount', () => {
    const publish = vi.spyOn(brushSlice, 'setBrushSettings');
    const chart = (chartWidth: number, startIndex: number, props?: BrushProps) => (
      <LineChart width={chartWidth} height={200} data={data}>
        <Brush startIndex={startIndex} padding={{ top: 1, right: 2, bottom: 3, left: 4 }} {...props} />
      </LineChart>
    );
    const { container, rerender, unmount } = render(chart(400, 0));
    const background = () => container.querySelector('.recharts-brush > rect');
    expect(background()).toHaveAttribute('width', '390');
    publish.mockClear();
    rerender(chart(600, 2));
    expect(background()).toHaveAttribute('width', '590');
    expect(publish).not.toHaveBeenCalled();

    const geometry = { x: 25, y: 30, width: 250, height: 45, padding: { top: 4, right: 3, bottom: 2, left: 1 } };
    rerender(chart(600, 2, geometry));
    expect(publish).toHaveBeenCalledExactlyOnceWith({ id: expect.any(String), settings: geometry });
    expect(background()).toHaveAttribute('width', '250');
    expect(background()).toHaveAttribute('x', '25');
    unmount();
    expect(publish).toHaveBeenCalledTimes(2);
    expect(publish).toHaveBeenLastCalledWith({ id: publish.mock.calls[0][0].id, settings: null });
  });

  it('restores the remaining Brush geometry when a second Brush unmounts', () => {
    const chart = (showSecond: boolean) => (
      <LineChart width={400} height={200} data={data}>
        <Brush x={10} width={280} />
        {showSecond && <Brush x={20} width={300} dy={-70} />}
      </LineChart>
    );
    const { container, rerender } = render(chart(true));
    const backgrounds = () => container.querySelectorAll('.recharts-brush > rect:first-child');
    expect(backgrounds()).toHaveLength(2);
    rerender(chart(false));
    expect(backgrounds()).toHaveLength(1);
    expect(backgrounds()[0]).toHaveAttribute('x', '10');
    expect(backgrounds()[0]).toHaveAttribute('width', '280');
  });

  describe('with a conditional panorama', () => {
    it.each([false, true])('should render when showPreview is %s', showPreview => {
      const { container } = render(
        <LineChart width={400} height={200} data={data}>
          <Brush>
            {showPreview && (
              <LineChart>
                <Line dataKey="value" isAnimationActive={false} />
              </LineChart>
            )}
          </Brush>
        </LineChart>,
      );

      expect(container.querySelectorAll('.recharts-brush-traveller')).toHaveLength(2);
      expect(container.querySelectorAll('.recharts-brush .recharts-line')).toHaveLength(showPreview ? 1 : 0);
    });
  });

  describe('with panorama children that cloneElement cannot handle', () => {
    it('should still render the panorama when a second null child is present', () => {
      const { container } = render(
        <LineChart width={400} height={200} data={data}>
          <Brush>
            <LineChart>
              <Line dataKey="value" isAnimationActive={false} />
            </LineChart>
            {null}
          </Brush>
        </LineChart>,
      );

      expect(container.querySelectorAll('.recharts-brush .recharts-line')).toHaveLength(1);
    });

    it('should render the panorama when the chart is wrapped in a fragment', () => {
      const { container } = render(
        <LineChart width={400} height={200} data={data}>
          <Brush>
            <>
              <LineChart>
                <Line dataKey="value" isAnimationActive={false} />
              </LineChart>
            </>
          </Brush>
        </LineChart>,
      );

      expect(container.querySelectorAll('.recharts-brush .recharts-line')).toHaveLength(1);
      expect(container.querySelectorAll('.recharts-brush div')).toHaveLength(0);
    });

    it('should render a panorama chart wrapped in a custom component without an HTML div', () => {
      const PanoramaWrapper = () => (
        <LineChart>
          <Line dataKey="value" isAnimationActive={false} />
        </LineChart>
      );

      const { container } = render(
        <LineChart width={400} height={200} data={data}>
          <Brush>
            <PanoramaWrapper />
          </Brush>
        </LineChart>,
      );

      expect(container.querySelectorAll('.recharts-brush .recharts-line')).toHaveLength(1);
      expect(container.querySelectorAll('.recharts-brush div')).toHaveLength(0);
    });
  });

  describe('with panorama', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart width={400} height={100} data={data}>
        <Line dataKey="value" dot isAnimationActive={false} />
        <Brush dataKey="value" x={100} y={50} width={400} height={40}>
          <LineChart>
            <Line dataKey="value" dot isAnimationActive={false} />
          </LineChart>
        </Brush>
        {children}
      </LineChart>
    ));

    function selectAllDotsInMainChart(container: Element) {
      return container.querySelectorAll('.recharts-line-dot:not(.recharts-brush *)');
    }

    function selectAllDotsInPanorama(container: Element) {
      return container.querySelectorAll('.recharts-brush .recharts-line-dot');
    }

    it('moves the first panorama point when only left padding changes', () => {
      const chart = (left: number) => (
        <LineChart width={400} height={200} data={data}>
          <Brush width={300} padding={{ top: 0, right: 7, bottom: 0, left }}>
            <LineChart>
              <Line dataKey="value" dot isAnimationActive={false} />
            </LineChart>
          </Brush>
        </LineChart>
      );
      const { container, rerender } = render(chart(5));
      expect(selectAllDotsInPanorama(container)[0]).toHaveAttribute('cx', '5');
      rerender(chart(25));
      const dots = selectAllDotsInPanorama(container);
      expect(dots[0]).toHaveAttribute('cx', '25');
      expect(dots[dots.length - 1]).toHaveAttribute('cx', '293');
    });

    it('should render two lines, one for the big chart another in the panorama', () => {
      const { container } = renderTestCase();

      const dotsInPanorama = selectAllDotsInPanorama(container);
      expect(dotsInPanorama).toHaveLength(data.length);

      const dotsInMainChart = selectAllDotsInMainChart(container);
      expect(dotsInMainChart).toHaveLength(data.length);
    });

    it('should move the dots before the selection out of the main chart after moving the slider, but keep all dots in the panorama visible', () => {
      const { container, spy } = renderTestCase(selectVisibleDataIndexes);

      expectLastCalledWith(spy, { startIndex: 0, endIndex: data.length - 1 });

      const slider = container.querySelector('.recharts-brush-traveller') as SVGRectElement;
      fireEvent.mouseDown(slider);
      fireEvent.mouseMove(slider, { clientX: 200 });
      fireEvent.mouseUp(slider);

      expectLastCalledWith(spy, { startIndex: 7, endIndex: data.length - 1 });

      const dotsInPanorama = selectAllDotsInPanorama(container);
      expect(dotsInPanorama).toHaveLength(data.length);

      // The main chart skips the dots far outside of the plot area, and its clip path hides the ones close to it.
      const dotsInMainChart = selectAllDotsInMainChart(container);
      expect(dotsInMainChart.length).toBeLessThan(data.length);
      const plotLeft = 5;
      const visibleDots = Array.from(dotsInMainChart).filter(dot => Number(dot.getAttribute('cx')) >= plotLeft - 0.5);
      expect(visibleDots).toHaveLength(data.length - 7);
    });
  });

  test('Render 2 travelers and 1 slide in simple Brush', async () => {
    const { container } = render(
      <BarChart width={400} height={100} data={data}>
        <Brush dataKey="value" x={100} y={50} width={400} height={40} />
      </BarChart>,
    );

    expectBrush(container, {
      height: '40',
      width: '400',
      x: '100',
      y: '50',
    });

    const allTravellers = container.querySelectorAll('.recharts-brush-traveller');
    expect(allTravellers).toHaveLength(2);
    expect(container.querySelectorAll('.recharts-brush-slide')).toHaveLength(1);

    const traveller1 = allTravellers[0];
    expect(traveller1.getAttributeNames()).toEqual([
      'class',
      'tabindex',
      'role',
      'aria-label',
      'aria-valuemin',
      'aria-valuemax',
      'aria-valuenow',
      'aria-valuetext',
      'style',
    ]);
    expect(traveller1.getAttribute('class')).toBe('recharts-layer recharts-brush-traveller');
    expect(traveller1.getAttribute('tabindex')).toBe('0');
    expect(traveller1.getAttribute('role')).toBe('slider');
    // sic! the label says "value" but it actually renders `name` property, not the dataKey, why?
    expect(traveller1.getAttribute('aria-label')).toBe('Min value: A, Max value: N');
    expect(traveller1.getAttribute('aria-valuemin')).toBe('0');
    expect(traveller1.getAttribute('aria-valuemax')).toBe('13');
    expect(traveller1.getAttribute('aria-valuenow')).toBe('0');
    expect(traveller1.getAttribute('aria-valuetext')).toBe('A');
    expect(traveller1.getAttribute('style')).toBe('cursor: col-resize;');
    await expect(traveller1.innerHTML).toMatchFileSnapshot('snapshots/brush-traveller1.svg');

    const traveller2 = allTravellers[1];
    expect(traveller2.getAttributeNames()).toEqual([
      'class',
      'tabindex',
      'role',
      'aria-label',
      'aria-valuemin',
      'aria-valuemax',
      'aria-valuenow',
      'aria-valuetext',
      'style',
    ]);
    expect(traveller2.getAttribute('class')).toBe('recharts-layer recharts-brush-traveller');
    expect(traveller2.getAttribute('tabindex')).toBe('0');
    expect(traveller2.getAttribute('role')).toBe('slider');
    // sic! the label says "value" but it actually renders `name` property, not the dataKey, why?
    expect(traveller2.getAttribute('aria-label')).toBe('Min value: A, Max value: N');
    expect(traveller2.getAttribute('aria-valuemin')).toBe('0');
    expect(traveller2.getAttribute('aria-valuemax')).toBe('13');
    expect(traveller2.getAttribute('aria-valuenow')).toBe('13');
    expect(traveller2.getAttribute('aria-valuetext')).toBe('N');
    expect(traveller2.getAttribute('style')).toBe('cursor: col-resize;');
    await expect(traveller2.innerHTML).toMatchFileSnapshot('snapshots/brush-traveller2.svg');
  });

  test('custom traveller Element should receive extra sneaky props', () => {
    const { container } = render(
      <BarChart width={400} height={100} data={data}>
        <Brush
          dataKey="value"
          x={100}
          y={50}
          width={400}
          height={40}
          traveller={<div data-testid="custom-traveller-element" />}
        />
      </BarChart>,
    );

    expectBrush(container, {
      height: '40',
      width: '400',
      x: '100',
      y: '50',
    });

    const customTraveller = container.querySelector('[data-testid="custom-traveller-element"]');
    assertNotNull(customTraveller);
    expect(customTraveller).toBeInTheDocument();
    expect(customTraveller).toBeVisible();
    expect(customTraveller.getAttributeNames()).toEqual(['data-testid', 'x', 'y', 'width', 'height', 'fill', 'stroke']);
    expect(customTraveller.getAttribute('data-testid')).toBe('custom-traveller-element');
    expect(customTraveller.getAttribute('x')).toBe('100');
    expect(customTraveller.getAttribute('y')).toBe('50');
    expect(customTraveller.getAttribute('width')).toBe('5');
    expect(customTraveller.getAttribute('height')).toBe('40');
    expect(customTraveller.getAttribute('fill')).toBe('#fff');
    expect(customTraveller.getAttribute('stroke')).toBe('#666');
  });

  test('custom traveller component receives props', () => {
    const spy = vi.fn();
    const CustomTraveller = (props: unknown) => {
      spy(props);
      return <div data-testid="custom-traveller-element" />;
    };
    const { container } = render(
      <BarChart width={400} height={100} data={data}>
        <Brush
          dataKey="value"
          x={100}
          y={50}
          width={400}
          height={40}
          fill="#abc"
          stroke="#def"
          traveller={CustomTraveller}
        />
      </BarChart>,
    );
    const customTraveller = container.querySelector('[data-testid="custom-traveller-element"]');
    expect(customTraveller).toBeInTheDocument();
    expect(customTraveller).toBeVisible();
    expect(spy).toHaveBeenCalledTimes(2);
    expect(spy).toHaveBeenNthCalledWith(1, {
      x: 100,
      y: 50,
      width: 5,
      height: 40,
      fill: '#abc',
      stroke: '#def',
    });
    expect(spy).toHaveBeenNthCalledWith(2, {
      x: 495,
      y: 50,
      width: 5,
      height: 40,
      fill: '#abc',
      stroke: '#def',
    });
  });

  test('Should not filter out the value 0 in scaleValues and cause indices to be off by 1', async () => {
    const { container } = render(
      <ComposedChart width={200} height={100} data={data.slice(0, 6)} margin={{ left: 0, right: 0, top: 0, bottom: 0 }}>
        <Brush>
          <LineChart>
            <Line dataKey="name" dot isAnimationActive={false} />
          </LineChart>
        </Brush>
      </ComposedChart>,
    );
    const traveller = container.querySelectorAll('.recharts-brush-traveller')[1] as SVGGElement;
    expect(traveller).toBeDefined();
    fireEvent.focus(traveller);

    const text = container.querySelector('.recharts-brush-texts text[text-anchor="start"]') as SVGGElement;
    expect(text.textContent).toBe('5');

    fireEvent.keyDown(traveller, {
      key: 'ArrowLeft',
    });
    await waitFor(() => {
      expect(text.textContent).toBe('4');
    });
    fireEvent.keyDown(traveller, {
      key: 'ArrowRight',
    });

    await waitFor(() => {
      // there are 6 data points, left and then right should have index 5
      expect(text.textContent).toBe('5');
    });
  });

  test("Don't render any travellers or slide when data is empty in simple Brush", () => {
    const { container } = render(
      <BarChart width={400} height={100} data={[]}>
        <Brush x={100} y={50} width={400} height={40} />
      </BarChart>,
    );
    expect(container.querySelectorAll('.recharts-brush-traveller')).toHaveLength(0);
    expect(container.querySelectorAll('.recharts-brush-slide')).toHaveLength(0);
  });

  test('Renders Brush in a custom component', () => {
    const CustomBrush = (props: BrushProps) => {
      return <Brush {...props} />;
    };

    const { container } = render(
      <BarChart width={400} height={100} data={[]}>
        <CustomBrush x={100} y={50} width={400} height={40} />
      </BarChart>,
    );
    expect(container.querySelectorAll('.recharts-brush-traveller')).toHaveLength(0);
    expect(container.querySelectorAll('.recharts-brush-slide')).toHaveLength(0);
  });

  test('Render panorama when specified LineChart as child', () => {
    const { container } = render(
      <BarChart width={400} height={100} data={data}>
        <Brush x={90} y={40} width={300} height={50}>
          <LineChart>
            <Line dataKey="value" />
          </LineChart>
        </Brush>
      </BarChart>,
    );

    expectBrush(container, {
      height: '50',
      width: '300',
      x: '90',
      y: '40',
    });

    expect(container.querySelectorAll('.recharts-line')).toHaveLength(1);
  });

  test('mouse over on traveller will trigger the brush text display', () => {
    // wrap brush with a bar chart to make brush traveler work
    const { container } = render(
      <BarChart width={500} height={100} data={data}>
        <Brush dataKey="date" height={90} stroke="#8884d8" />
      </BarChart>,
    );

    expectBrush(container, {
      height: '90',
      width: '490',
      x: '5',
      y: '5',
    });

    const brushSlide = container.querySelector('.recharts-brush-slide') as SVGRectElement;
    fireEvent.mouseOver(brushSlide, { pageX: 0, pageY: 0 });

    expect(container.querySelectorAll('.recharts-brush-texts')).toHaveLength(1);
    expect(screen.getAllByText(data[0].date)).toHaveLength(1);
    expect(screen.getAllByText(data[data.length - 1].date)).toHaveLength(1);
  });

  test('mouse down on traveller will trigger the brush text display, and mouse move out will hide the brush text', () => {
    // wrap brush with a bar chart to make brush traveler work
    const { container } = render(
      <BarChart
        width={500}
        height={100}
        data={data}
        margin={{
          right: 100,
          left: 100,
        }}
      >
        <Brush dataKey="date" height={90} stroke="#8884d8" />
      </BarChart>,
    );

    expectBrush(container, {
      height: '90',
      width: '300',
      x: '100',
      y: '10',
    });

    const brushSlide = container.querySelector('.recharts-brush-slide');
    assertNotNull(brushSlide);
    fireEvent.mouseDown(brushSlide);

    expect(container.querySelectorAll('.recharts-brush-texts')).toHaveLength(1);
    expect(screen.getAllByText(data[0].date)).toHaveLength(1);
    expect(screen.getAllByText(data[data.length - 1].date)).toHaveLength(1);

    fireEvent.mouseUp(window);

    expect(container.querySelectorAll('.recharts-brush-texts')).toHaveLength(0);
  });

  test('render text when alwaysShowText is true', () => {
    const { container } = render(
      <BarChart width={500} height={100} data={data}>
        <Brush x={100} y={50} width={400} height={40} alwaysShowText />
      </BarChart>,
    );

    expect(container.querySelectorAll('.recharts-layer.recharts-brush-texts')).toHaveLength(1);
  });

  test('a synchronized brush follows the other brush handle while idle', () => {
    const onTargetChange = vi.fn();
    function SynchronizedCharts() {
      return (
        <>
          <div data-testid="source-chart">
            <LineChart width={400} height={100} data={data} syncId="brush-handles">
              <Line dataKey="value" isAnimationActive={false} />
              <Brush dataKey="name" />
            </LineChart>
          </div>
          <div data-testid="target-chart">
            <LineChart width={400} height={100} data={data} syncId="brush-handles">
              <Line dataKey="value" isAnimationActive={false} />
              <Brush dataKey="name" onChange={onTargetChange} />
            </LineChart>
          </div>
        </>
      );
    }

    const { rerender } = render(<SynchronizedCharts />);
    const source = screen.getByTestId('source-chart').querySelector('.recharts-brush-traveller');
    const target = screen.getByTestId('target-chart').querySelector('.recharts-brush-traveller');
    assertNotNull(source);
    assertNotNull(target);

    const sourceHandle = source.querySelector('rect');
    const targetHandle = target.querySelector('rect');
    assertNotNull(sourceHandle);
    assertNotNull(targetHandle);

    const startX = targetHandle.getAttribute('x');
    expect(source.getAttribute('aria-valuenow')).toBe('0');
    fireEvent.mouseDown(source, { clientX: 5 });
    fireEvent.mouseMove(source, { clientX: 205 });

    expect(Number(sourceHandle.getAttribute('x'))).toBeCloseTo(205);
    expect(source.getAttribute('aria-valuenow')).not.toBe('0');
    expect(target.getAttribute('aria-valuenow')).toBe(source.getAttribute('aria-valuenow'));
    expect(targetHandle.getAttribute('x')).not.toBe(startX);

    fireEvent.mouseUp(window);
    expect(Number(sourceHandle.getAttribute('x'))).toBeCloseTo(205);

    // onChange also reports indexes that arrive from a synchronized chart
    expect(onTargetChange).toHaveBeenCalledTimes(1);
    const syncedX = targetHandle.getAttribute('x');
    rerender(<SynchronizedCharts />);
    expect(Number(sourceHandle.getAttribute('x'))).toBeCloseTo(205);
    expect(targetHandle.getAttribute('x')).toBe(syncedX);
    expect(onTargetChange).toHaveBeenCalledTimes(1);
  });

  describe('in a chart scaled with CSS', () => {
    const renderScaled = (scale: number) => {
      const { container } = render(
        <LineChart width={400} height={300} data={data}>
          <Line dataKey="value" isAnimationActive={false} />
          <Brush x={0} width={400} travellerWidth={10} startIndex={2} endIndex={6} />
        </LineChart>,
      );
      mockChartScale(container, scale);
      const xs = () =>
        Array.from(container.querySelectorAll('.recharts-brush-traveller rect'), rect =>
          Number(rect.getAttribute('x')),
        );
      return { container, xs };
    };

    it.each([0.5, 1, 2])('moves a traveller by the distance the pointer moved on the chart at scale %s', scale => {
      const { container, xs } = renderScaled(scale);
      const [startBefore, endBefore] = xs();
      assertNotNull(startBefore);
      const traveller = container.querySelector('.recharts-brush-traveller');
      assertNotNull(traveller);

      fireEvent.mouseDown(traveller, { clientX: 100 });
      fireEvent.mouseMove(window, { clientX: 100 + 20 * scale });
      // A second move, because each one is measured from the one before
      fireEvent.mouseMove(window, { clientX: 100 + 40 * scale });

      expect(xs()[0]).toBeCloseTo(startBefore + 40);
      expect(xs()[1]).toBe(endBefore);
    });

    it.each([0.5, 1, 2])('moves the slide by the distance the pointer moved on the chart at scale %s', scale => {
      const { container, xs } = renderScaled(scale);
      const [startBefore, endBefore] = xs();
      assertNotNull(startBefore);
      assertNotNull(endBefore);
      const slide = container.querySelector('.recharts-brush-slide');
      assertNotNull(slide);

      fireEvent.mouseDown(slide, { clientX: 100 });
      fireEvent.mouseMove(window, { clientX: 100 + 20 * scale });
      fireEvent.mouseMove(window, { clientX: 100 + 40 * scale });

      expect(xs()[0]).toBeCloseTo(startBefore + 40);
      expect(xs()[1]).toBeCloseTo(endBefore + 40);
    });
  });

  describe('Brush a11y features', () => {
    test('Brush travellers should be marked up correctly', () => {
      const { container } = render(
        <BarChart width={400} height={100} data={data}>
          <Brush dataKey="value" x={100} y={50} width={400} height={40} />
        </BarChart>,
      );

      const travellers = container.querySelectorAll('.recharts-brush-traveller');
      expect(travellers).toHaveLength(2);
      travellers.forEach(travellerElement => {
        // tabIndex=0 is necessary for a keyboard user to tab to an element.
        // If this fails, the component ceases to be accessible in any way.
        expect(travellerElement).toHaveProperty('tabIndex', 0);
      });
    });

    test('Brush text should appear while travellers are in focus', async () => {
      const { container } = render(
        <BarChart width={400} height={100} data={data}>
          <Brush dataKey="value" x={100} y={50} width={400} height={40} />
        </BarChart>,
      );

      // By default, no text should appear
      expect(container.querySelector('.recharts-brush-texts')).toBeNull();

      // After focusing on a traveller, the text should appear
      const traveller = container.querySelector('.recharts-brush-traveller') as SVGGElement;
      fireEvent.focus(traveller);

      await waitFor(() => {
        expect(container.querySelector('.recharts-brush-texts')).not.toBeNull();
      });

      // After blurring that traveller, the text should disappear again
      fireEvent.blur(traveller);

      await waitFor(() => {
        expect(container.querySelector('.recharts-brush-texts')).toBeNull();
      });
    });

    test('Travellers should move when valid keyboard events are fired', async () => {
      const { container } = render(
        <BarChart width={400} height={100} data={data}>
          <Brush dataKey="value" x={100} y={50} width={400} height={40} />
        </BarChart>,
      );

      const traveller = container.querySelector('.recharts-brush-traveller') as SVGGElement;
      fireEvent.focus(traveller);

      await waitFor(() => {
        expect(container.querySelector('.recharts-brush-texts')).not.toBeNull();
      });

      const text = container.querySelector('.recharts-brush-texts text[text-anchor="end"]') as SVGGElement;
      expect(text?.textContent).toBe('10');

      fireEvent.keyDown(traveller, {
        key: 'ArrowRight',
      });
      await waitFor(() => {
        expect(text.textContent).toBe('20');
      });

      fireEvent.keyDown(traveller, {
        key: 'ArrowLeft',
      });
      await waitFor(() => {
        expect(text.textContent).toBe('10');
      });
    });

    test('Travellers should move by `gap` data points with the keyboard', () => {
      const onChange = vi.fn();
      const { container } = render(
        <BarChart width={400} height={100} data={data}>
          <Brush dataKey="value" x={100} y={50} width={400} height={40} gap={2} onChange={onChange} />
        </BarChart>,
      );

      const [leftTraveller, rightTraveller] = Array.from(container.querySelectorAll('.recharts-brush-traveller'));
      assertNotNull(leftTraveller);
      assertNotNull(rightTraveller);

      fireEvent.keyDown(leftTraveller, { key: 'ArrowRight' });
      expectLastCalledWith(onChange, { startIndex: 2, endIndex: 13 });
      fireEvent.keyDown(leftTraveller, { key: 'ArrowRight' });
      expectLastCalledWith(onChange, { startIndex: 4, endIndex: 13 });
      fireEvent.keyDown(leftTraveller, { key: 'ArrowLeft' });
      expectLastCalledWith(onChange, { startIndex: 2, endIndex: 13 });

      // the last index is not on the gap grid, but it stays reachable, as when dragging
      fireEvent.keyDown(rightTraveller, { key: 'ArrowLeft' });
      expectLastCalledWith(onChange, { startIndex: 2, endIndex: 12 });
      fireEvent.keyDown(rightTraveller, { key: 'ArrowLeft' });
      expectLastCalledWith(onChange, { startIndex: 2, endIndex: 10 });
      fireEvent.keyDown(rightTraveller, { key: 'ArrowRight' });
      fireEvent.keyDown(rightTraveller, { key: 'ArrowRight' });
      expectLastCalledWith(onChange, { startIndex: 2, endIndex: 13 });
    });

    test('Travellers should move when valid keyboard events are fired AFTER mouse interaction', async () => {
      const { container } = render(
        <BarChart width={400} height={100} data={data}>
          <Brush dataKey="value" x={100} y={50} width={400} height={40} />
        </BarChart>,
      );

      const traveller = container.querySelector('.recharts-brush-traveller') as SVGGElement;

      fireEvent.mouseDown(traveller);
      fireEvent.mouseMove(traveller, { clientX: 20 });
      fireEvent.mouseUp(traveller);

      fireEvent.focus(traveller);

      await waitFor(() => {
        expect(container.querySelector('.recharts-brush-texts')).not.toBeNull();
      });

      const text = container.querySelector('.recharts-brush-texts text[text-anchor="end"]') as SVGGElement;
      expect(text?.textContent).toBe('10');

      fireEvent.keyDown(traveller, {
        key: 'ArrowRight',
      });
      await waitFor(() => {
        expect(text.textContent).toBe('20');
      });

      fireEvent.keyDown(traveller, {
        key: 'ArrowLeft',
      });
      await waitFor(() => {
        expect(text.textContent).toBe('10');
      });
    });

    test('Travellers should move by one step with the keyboard after being dragged onto each other', () => {
      const onChange = vi.fn();
      const { container } = render(
        <BarChart width={400} height={100} data={data}>
          <Brush
            dataKey="value"
            x={100}
            y={50}
            width={400}
            height={40}
            startIndex={2}
            endIndex={6}
            onChange={onChange}
          />
        </BarChart>,
      );

      const [leftTraveller, rightTraveller] = Array.from(container.querySelectorAll('.recharts-brush-traveller'));
      assertNotNull(leftTraveller);
      assertNotNull(rightTraveller);

      fireEvent.mouseDown(leftTraveller);
      fireEvent.mouseMove(leftTraveller, { clientX: 250 });
      fireEvent.mouseUp(leftTraveller);
      expectLastCalledWith(onChange, { startIndex: 6, endIndex: 6 });

      fireEvent.keyDown(leftTraveller, { key: 'ArrowLeft' });
      expectLastCalledWith(onChange, { startIndex: 5, endIndex: 6 });

      fireEvent.keyDown(rightTraveller, { key: 'ArrowRight' });
      expectLastCalledWith(onChange, { startIndex: 5, endIndex: 7 });
    });

    test('Travellers should report the data index they sit on as their slider value', () => {
      const { container } = render(
        <BarChart width={400} height={100} data={data}>
          <Brush dataKey="value" x={100} y={50} width={400} height={40} startIndex={2} endIndex={6} />
        </BarChart>,
      );

      const [leftTraveller, rightTraveller] = Array.from(container.querySelectorAll('.recharts-brush-traveller'));
      assertNotNull(leftTraveller);
      assertNotNull(rightTraveller);
      const valuesOf = (traveller: Element) => [
        traveller.getAttribute('aria-valuenow'),
        traveller.getAttribute('aria-valuetext'),
      ];
      expect(valuesOf(leftTraveller)).toEqual(['2', 'C']);
      expect(valuesOf(rightTraveller)).toEqual(['6', 'G']);

      fireEvent.keyDown(leftTraveller, { key: 'ArrowRight' });
      expect(valuesOf(leftTraveller)).toEqual(['3', 'D']);

      // the left traveller stops at the right one
      fireEvent.mouseDown(leftTraveller);
      fireEvent.mouseMove(leftTraveller, { clientX: 250 });
      fireEvent.mouseUp(leftTraveller);
      expect(valuesOf(leftTraveller)).toEqual(['6', 'G']);
      expect(valuesOf(rightTraveller)).toEqual(['6', 'G']);
    });

    const ControlledPanoramicBrush = () => {
      const [startIndex, setStartIndex] = useState<number | undefined>(3);
      const [endIndex, setEndIndex] = useState<number | undefined>(data.length - 1);

      return (
        <>
          <ComposedChart data={data} height={400} width={400}>
            <Line dataKey="value" isAnimationActive={false} />
            <ReferenceLine y={30} />

            <Brush
              startIndex={startIndex}
              endIndex={endIndex}
              onChange={e => {
                setEndIndex(e.endIndex);
                setStartIndex(e.startIndex);
              }}
              alwaysShowText
            >
              <ComposedChart>
                <Line dataKey="value" isAnimationActive={false} />
                <ReferenceLine y={30} />
              </ComposedChart>
            </Brush>
          </ComposedChart>
          <input
            type="number"
            aria-label="startIndex"
            value={startIndex}
            onChange={evt => {
              const num = Number(evt.target.value);
              if (Number.isInteger(num)) setStartIndex(num);
            }}
          />
          <input
            aria-label="endIndex"
            value={endIndex}
            onChange={evt => {
              const num = Number(evt.target.value);
              if (Number.isInteger(num)) setEndIndex(num);
            }}
          />
        </>
      );
    };

    test('Travellers should move and chart should update when brush start and end indexes are controlled', async () => {
      const user = userEventSetup();
      const { container } = render(<ControlledPanoramicBrush />);
      assertNotNull(container);

      const traveller = container.querySelector('.recharts-brush-traveller') as SVGGElement;
      fireEvent.focus(traveller);

      const startIndexInput = screen.getByLabelText<HTMLInputElement>('startIndex');
      const endIndexInput = screen.getByLabelText<HTMLInputElement>('endIndex');

      await user.clear(startIndexInput);
      await user.type(startIndexInput, '2');
      await user.clear(endIndexInput);
      await user.type(endIndexInput, '5');

      const brushTexts = container.getElementsByClassName('recharts-brush-texts').item(0)?.children;
      assertNotNull(brushTexts);
      expect(brushTexts.item(0)).toBeInTheDocument();

      expect(brushTexts.item(0)?.textContent).toContain('2');
      expect(brushTexts.item(1)?.textContent).toContain('5');
    });

    test('Should render panorama in brush', async () => {
      const { container } = render(<ControlledPanoramicBrush />);

      const svgs = container.getElementsByTagName('svg');
      expect(svgs).toHaveLength(2);

      const lines = container.getElementsByClassName('recharts-line');
      expect(lines).toHaveLength(2);

      const referenceLines = container.getElementsByClassName('recharts-reference-line-line');
      expect(referenceLines).toHaveLength(2);

      const chartReferenceLineY1 = referenceLines[0].getAttribute('y1');
      const chartReferenceLineY2 = referenceLines[0].getAttribute('y2');

      const panoReferenceLineY1 = referenceLines[1].getAttribute('y1');
      const panoReferenceLineY2 = referenceLines[1].getAttribute('y2');

      // reference lines should be created on different scales and therefore have different values
      expect(chartReferenceLineY1).not.toEqual(panoReferenceLineY1);
      expect(chartReferenceLineY2).not.toEqual(panoReferenceLineY2);
    });
  });

  describe('dragging the slide when start/endIndex are controlled from props', () => {
    test('should not snap the slide back to its original position on mouseup', () => {
      // startIndex/endIndex are controlled from props but without an onChange handler,
      // so they stay fixed for the duration of the drag - same as a drag that never crosses
      // a data index boundary, which is the common case for small mouse movements.
      const { container } = render(
        <BarChart width={400} height={100} data={data}>
          <Brush dataKey="value" x={100} y={50} width={400} height={40} startIndex={3} endIndex={6} />
        </BarChart>,
      );

      const slide = container.querySelector('.recharts-brush-slide') as SVGRectElement;
      const travellers = () => container.querySelectorAll('.recharts-brush-traveller');
      const positionsOf = (elements: NodeListOf<Element>) =>
        Array.from(elements).map(el => el.querySelector('rect')?.getAttribute('x'));

      fireEvent.mouseDown(slide, { clientX: 200 });
      fireEvent.mouseMove(slide, { clientX: 220 });
      const positionsWhileDragging = positionsOf(travellers());

      fireEvent.mouseUp(slide);
      const positionsAfterMouseUp = positionsOf(travellers());

      expect(positionsAfterMouseUp).toEqual(positionsWhileDragging);
    });
  });

  describe('the traveller that the user is not moving', () => {
    // 11 bars on a 100px range, starting at x=100
    const elevenPoints = Array.from({ length: 11 }, (_, value) => ({ value }));
    const chart = (width: number, startIndex = 3) => (
      <BarChart width={400} height={100} data={elevenPoints}>
        <Brush x={100} y={50} width={width} height={40} gap={2} startIndex={startIndex} endIndex={8} />
      </BarChart>
    );
    const runTimers = () =>
      act(() => {
        vi.runOnlyPendingTimers();
      });
    const travellerPositions = (container: Element) =>
      Array.from(container.querySelectorAll('.recharts-brush-traveller rect')).map(rect =>
        Number(Number(rect.getAttribute('x')).toFixed(2)),
      );
    const barEdge = (edge: number, width = 100) => Number((100 + (edge / elevenPoints.length) * width).toFixed(2));
    const getEndTraveller = (container: Element) => {
      const traveller = container.querySelectorAll('.recharts-brush-traveller')[1];
      assertNotNull(traveller);
      return traveller;
    };

    test('should stay in place when the other one is moved with the keyboard', () => {
      const { container } = render(chart(105));
      runTimers();
      expect(travellerPositions(container)).toEqual([barEdge(3), barEdge(9)]);

      fireEvent.keyDown(getEndTraveller(container), { key: 'ArrowRight' });
      runTimers();
      expect(travellerPositions(container)).toEqual([barEdge(3), 200]);
    });

    test('should stay in place after the other one is dragged, when the Brush resized during the drag', () => {
      const { container, rerender } = render(chart(105));
      runTimers();

      fireEvent.mouseDown(getEndTraveller(container));
      rerender(chart(205));
      runTimers();
      expect(travellerPositions(container)).toEqual([barEdge(3, 200), barEdge(9, 200)]);

      fireEvent.mouseMove(window, { clientX: -1 });
      runTimers();
      expect(travellerPositions(container)).toEqual([barEdge(3, 200), barEdge(9, 200) - 1]);

      fireEvent.mouseUp(window);
      runTimers();
      expect(travellerPositions(container)).toEqual([barEdge(3, 200), barEdge(9, 200) - 1]);
    });

    test('should move to its new controlled index when that changed during the drag', () => {
      const { container, rerender } = render(chart(105));
      runTimers();

      fireEvent.mouseDown(getEndTraveller(container));
      rerender(chart(105, 5));
      runTimers();

      fireEvent.mouseMove(window, { clientX: -1 });
      runTimers();
      fireEvent.mouseUp(window);
      runTimers();
      expect(travellerPositions(container)[0]).toBe(barEdge(5));
    });
  });

  describe('dragging a traveller when start/endIndex are controlled with useState in onChange', () => {
    // https://github.com/recharts/recharts/issues/2672
    const ControlledBrush = () => {
      const [range, setRange] = useState({ startIndex: 0, endIndex: data.length - 1 });

      return (
        <>
          <BarChart width={400} height={100} data={data}>
            <Bar dataKey="value" isAnimationActive={false} />
            <Brush
              dataKey="value"
              x={100}
              y={50}
              width={400}
              height={40}
              startIndex={range.startIndex}
              endIndex={range.endIndex}
              onChange={({ startIndex, endIndex }) => setRange({ startIndex, endIndex })}
            />
          </BarChart>
          <output aria-label="selected range">{`${range.startIndex}-${range.endIndex}`}</output>
        </>
      );
    };

    test('should keep following the mouse past several data points instead of resetting', () => {
      const { container } = render(<ControlledBrush />);
      const traveller = container.querySelector('.recharts-brush-traveller');
      assertNotNull(traveller);
      const selectedRange = screen.getByLabelText('selected range');
      const selectedStartIndex = (): number => {
        const match = /^(\d+)-\d+$/.exec(selectedRange.textContent ?? '');
        if (!match) {
          throw new Error(`Expected the selected range to be "start-end", got "${selectedRange.textContent}"`);
        }
        return Number(match[1]);
      };

      fireEvent.mouseDown(traveller);
      const startIndexes: number[] = [];
      for (const clientX of [50, 100, 150, 200]) {
        fireEvent.mouseMove(traveller, { clientX });
        startIndexes.push(selectedStartIndex());
      }
      fireEvent.mouseUp(traveller);

      // Every move passes more data points, so the start index follows the mouse instead of
      // snapping back to its initial value after the first onChange.
      expect(startIndexes).toEqual([1, 3, 5, 7]);
      // Same selection as the uncontrolled Brush dragged by the same distance (see 'with panorama').
      expect(selectedRange).toHaveTextContent(`7-${data.length - 1}`);
    });
  });

  describe('panorama and state integration', () => {
    describe('props of the main chart', () => {
      const settingsOfMainChart = [
        { name: 'barGap', selector: (state: RechartsRootState) => state.rootProps.barGap, expected: 17 },
        {
          name: 'stackOffset',
          selector: (state: RechartsRootState) => state.rootProps.stackOffset,
          expected: 'expand',
        },
        { name: 'syncId', selector: (state: RechartsRootState) => state.rootProps.syncId, expected: 'main' },
        {
          name: 'throttleDelay',
          selector: (state: RechartsRootState) => state.eventSettings.throttleDelay,
          expected: 50,
        },
      ];

      describe('with a panorama chart that has default props', () => {
        const renderTestCase = createSelectorTestCase(({ children }) => (
          <BarChart
            width={400}
            height={300}
            data={pageData}
            barGap={17}
            stackOffset="expand"
            syncId="main"
            throttleDelay={50}
          >
            <Bar dataKey="uv" />
            <Brush>
              <LineChart>
                <Line dataKey="uv" />
              </LineChart>
            </Brush>
            {children}
          </BarChart>
        ));

        it.each(settingsOfMainChart)('should keep $name of the main chart', ({ selector, expected }) => {
          const { spy } = renderTestCase(selector);
          expectLastCalledWith(spy, expected);
        });
      });

      describe('with a panorama chart that has props of its own', () => {
        const renderTestCase = createSelectorTestCase(({ children }) => (
          <BarChart
            width={400}
            height={300}
            data={pageData}
            barGap={17}
            stackOffset="expand"
            syncId="main"
            throttleDelay={50}
          >
            <Bar dataKey="uv" />
            <Brush>
              <BarChart barGap={3} stackOffset="silhouette" syncId="panorama" throttleDelay={10}>
                <Bar dataKey="uv" />
              </BarChart>
            </Brush>
            {children}
          </BarChart>
        ));

        it.each(settingsOfMainChart)('should keep $name of the main chart', ({ selector, expected }) => {
          const { spy } = renderTestCase(selector);
          expectLastCalledWith(spy, expected);
        });
      });
    });

    it('should select data from the parent chart', () => {
      const rootDataSpy = vi.fn();
      const panoramaDataSpy = vi.fn();

      const RootComp = (): null => {
        const isPanorama = usePanoramaId();
        rootDataSpy(useAppSelector(state => selectDisplayedData(state, 'xAxis', 0, isPanorama)));
        return null;
      };

      const PanoramaComp = (): null => {
        const isPanorama = usePanoramaId();
        panoramaDataSpy(useAppSelector(state => selectDisplayedData(state, 'xAxis', 1, isPanorama)));
        return null;
      };

      const { container } = render(
        <ComposedChart height={100} width={200} margin={{ top: 10, right: 20, left: 30, bottom: 40 }} data={pageData}>
          <Customized component={<RootComp />} />
          <Brush>
            <ComposedChart>
              <Customized component={<PanoramaComp />} />
            </ComposedChart>
          </Brush>
        </ComposedChart>,
      );

      expectBrush(container, {
        height: '40',
        width: '150',
        x: '30',
        y: '20',
      });

      expect(rootDataSpy).toHaveBeenLastCalledWith(pageData);
      expect(panoramaDataSpy).toHaveBeenLastCalledWith(pageData);
    });

    it('should ignore the data, size, margin and layout props of the panorama chart', () => {
      const panoramaDataSpy = vi.fn();
      const panoramaViewBoxSpy = vi.fn();
      const panoramaLayoutSpy = vi.fn();

      const PanoramaComp = (): null => {
        const panoramaId = usePanoramaId();
        panoramaDataSpy(useAppSelector(state => selectDisplayedData(state, 'xAxis', 0, panoramaId)));
        panoramaViewBoxSpy(useViewBox());
        panoramaLayoutSpy(useChartLayout());
        return null;
      };

      render(
        <ComposedChart height={300} width={500} data={pageData} margin={{ top: 11, right: 22, left: 33, bottom: 44 }}>
          <Brush>
            <ComposedChart
              data={pageData.slice(0, 2)}
              width={50}
              height={50}
              margin={{ top: 5, right: 5, bottom: 5, left: 5 }}
              layout="vertical"
            >
              <Customized component={<PanoramaComp />} />
            </ComposedChart>
          </Brush>
        </ComposedChart>,
      );

      expect(panoramaDataSpy).toHaveBeenLastCalledWith(pageData);
      expect(panoramaViewBoxSpy).toHaveBeenLastCalledWith({ height: 38, width: 443, x: 1, y: 1 });
      expect(panoramaLayoutSpy).toHaveBeenLastCalledWith('horizontal');
    });

    it('should have its own viewBox, and its own YAxis range', () => {
      const rootViewBoxSpy = vi.fn();
      const rootYAxisRangeSpy = vi.fn();
      const panoramaViewBoxSpy = vi.fn();
      const panoramaYAxisRangeSpy = vi.fn();

      const RootComp = (): null => {
        rootViewBoxSpy(useViewBox());
        rootYAxisRangeSpy(useAppSelector(state => selectAxisRangeWithReverse(state, 'yAxis', 0, false)));
        return null;
      };

      const PanoramaComp = (): null => {
        const panoramaId = usePanoramaId();
        panoramaViewBoxSpy(useViewBox());
        panoramaYAxisRangeSpy(useAppSelector(state => selectAxisRangeWithReverse(state, 'yAxis', 0, panoramaId)));
        return null;
      };

      const { container } = render(
        <ComposedChart height={300} width={500} data={pageData} margin={{ top: 11, right: 22, left: 33, bottom: 44 }}>
          <Customized component={<RootComp />} />
          <Brush>
            <ComposedChart>
              <Customized component={<PanoramaComp />} />
            </ComposedChart>
          </Brush>
        </ComposedChart>,
      );

      expectBrush(container, {
        height: '40',
        width: '445',
        x: '33',
        y: '216',
      });

      expect(rootViewBoxSpy).toHaveBeenLastCalledWith({
        height: 205,
        width: 445,
        x: 33,
        y: 11,
      });
      expect(panoramaViewBoxSpy).toHaveBeenLastCalledWith({
        height: 38,
        width: 443,
        x: 1,
        y: 1,
      });

      expect(rootYAxisRangeSpy).toHaveBeenLastCalledWith([216, 11]);
      expect(panoramaYAxisRangeSpy).toHaveBeenLastCalledWith([39, 1]);
    });

    it('should not let graphical items inside the panorama change the main chart', () => {
      const panoramaItemData = [
        { name: 'X', other: 1 },
        { name: 'Y', other: 99999 },
      ];
      const rootXDomainSpy = vi.fn();
      const rootYDomainSpy = vi.fn();
      const tooltipTicksSpy = vi.fn();
      const panoramaXDomainSpy = vi.fn();
      const panoramaYDomainSpy = vi.fn();

      const RootComp = (): null => {
        rootXDomainSpy(useAppSelector(state => selectAxisDomain(state, 'xAxis', 0, false)));
        rootYDomainSpy(useAppSelector(state => selectAxisDomain(state, 'yAxis', 0, false)));
        tooltipTicksSpy(useAppSelector(state => selectTooltipAxisTicks(state)?.map(tick => tick.value)));
        return null;
      };

      const PanoramaComp = (): null => {
        const panoramaId = usePanoramaId();
        panoramaXDomainSpy(useAppSelector(state => selectAxisDomain(state, 'xAxis', 0, panoramaId)));
        panoramaYDomainSpy(useAppSelector(state => selectAxisDomain(state, 'yAxis', 0, panoramaId)));
        return null;
      };

      render(
        <ComposedChart height={300} width={500} data={pageData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Line dataKey="uv" />
          <Customized component={<RootComp />} />
          <Brush>
            <ComposedChart>
              <Line data={panoramaItemData} dataKey="other" />
              <Customized component={<PanoramaComp />} />
            </ComposedChart>
          </Brush>
        </ComposedChart>,
      );

      const pageNames = pageData.map(entry => entry.name);
      expect(rootXDomainSpy).toHaveBeenLastCalledWith(pageNames);
      expect(rootYDomainSpy).toHaveBeenLastCalledWith([0, 1520]);
      expect(tooltipTicksSpy).toHaveBeenLastCalledWith(pageNames);
      expect(panoramaXDomainSpy).toHaveBeenLastCalledWith(['X', 'Y']);
      expect(panoramaYDomainSpy).toHaveBeenLastCalledWith([0, 99999]);
    });

    it('should not stack the panorama areas on top of the main chart areas', () => {
      const rootYDomainSpy = vi.fn();
      const panoramaYDomainSpy = vi.fn();

      const RootComp = (): null => {
        rootYDomainSpy(useAppSelector(state => selectAxisDomain(state, 'yAxis', 0, false)));
        return null;
      };

      const PanoramaComp = (): null => {
        const panoramaId = usePanoramaId();
        panoramaYDomainSpy(useAppSelector(state => selectAxisDomain(state, 'yAxis', 0, panoramaId)));
        return null;
      };

      render(
        <ComposedChart height={300} width={500} data={pageData}>
          <YAxis />
          <Area dataKey="uv" stackId="a" />
          <Area dataKey="pv" stackId="a" />
          <Customized component={<RootComp />} />
          <Brush>
            <ComposedChart>
              <Area dataKey="uv" stackId="a" />
              <Area dataKey="pv" stackId="a" />
              <Customized component={<PanoramaComp />} />
            </ComposedChart>
          </Brush>
        </ComposedChart>,
      );

      expect(rootYDomainSpy).toHaveBeenLastCalledWith([0, 2680]);
      expect(panoramaYDomainSpy).toHaveBeenLastCalledWith([0, 2680]);
    });
  });

  describe('controlled startIndex and endIndex across data updates', () => {
    // Keeping this as a stable component reference (not re-created per render) matters:
    // if the component type identity changed between renders, React would unmount and
    // remount the whole chart instead of re-rendering it, which would defeat the purpose
    // of this test (a genuine parent re-render with a new `data` array, not a remount).
    function ControlledBrushWithChangingData({ children }: { children: React.ReactNode }) {
      const [chartData, setChartData] = useState(data);
      return (
        <>
          <BarChart width={400} height={100} data={chartData}>
            {children}
            <Brush dataKey="value" startIndex={2} endIndex={5} x={100} y={50} width={400} height={40} />
          </BarChart>
          <button type="button" onClick={() => setChartData(data.map(entry => ({ ...entry })))}>
            change data
          </button>
        </>
      );
    }

    it('should preserve the controlled startIndex and endIndex when the data array identity changes but the length stays the same', () => {
      const renderTestCase = createSelectorTestCase(ControlledBrushWithChangingData);
      const { spy, container } = renderTestCase(selectVisibleDataIndexes);

      expectLastCalledWith(spy, { startIndex: 2, endIndex: 5 });

      // Simulate a parent re-render that creates a brand new array instance
      // (e.g. a fresh fetch or a non-memoized map) with the same length.
      const button = container.querySelector('button') as HTMLButtonElement;
      act(() => {
        fireEvent.click(button);
        vi.runOnlyPendingTimers();
      });

      expectLastCalledWith(spy, { startIndex: 2, endIndex: 5 });
    });

    it('should keep controlled traveller handle positions and keyboard step after data refresh', () => {
      const onChange = vi.fn();
      const initialData = [{ value: 10 }, { value: 20 }, { value: 30 }, { value: 40 }];

      function RefreshingChart() {
        const [chartData, setChartData] = useState(initialData);
        return (
          <>
            <LineChart width={400} height={200} data={chartData}>
              <Line dataKey="value" isAnimationActive={false} />
              <Brush startIndex={0} endIndex={2} onChange={onChange} />
            </LineChart>
            <button type="button" onClick={() => setChartData(current => [...current])}>
              Refresh data
            </button>
          </>
        );
      }

      const { container, getByRole } = render(<RefreshingChart />);
      const slidersBefore = container.querySelectorAll('.recharts-brush-traveller');
      expect(slidersBefore).toHaveLength(2);
      // The traveller itself is a group without an x attribute: the rectangle inside of it holds the position.
      const initialEndRect = slidersBefore[1]?.querySelector('rect');
      assertNotNull(initialEndRect);
      const initialEndX = initialEndRect.getAttribute('x');
      assertNotNull(initialEndX);
      expect(slidersBefore[0]?.getAttribute('aria-valuenow')).toBe('0');
      expect(slidersBefore[1]?.getAttribute('aria-valuenow')).toBe('2');

      act(() => {
        fireEvent.click(getByRole('button', { name: 'Refresh data' }));
        vi.runOnlyPendingTimers();
      });

      const slidersAfter = container.querySelectorAll('.recharts-brush-traveller');
      expect(slidersAfter[0]?.getAttribute('aria-valuenow')).toBe('0');
      expect(slidersAfter[1]?.getAttribute('aria-valuenow')).toBe('2');
      expect(slidersAfter[1]?.querySelector('rect')?.getAttribute('x')).toBe(initialEndX);

      onChange.mockClear();
      const startTraveller = slidersAfter[0];
      if (!startTraveller) {
        throw new Error('Expected start traveller element');
      }
      act(() => {
        fireEvent.focus(startTraveller);
        fireEvent.keyDown(startTraveller, { key: 'ArrowRight' });
      });
      expect(onChange).toHaveBeenCalledWith({ startIndex: 1, endIndex: 2 });
    });
  });

  describe('uncontrolled startIndex and endIndex across data updates', () => {
    function UncontrolledBrushWithChangingData() {
      const [chartData, setChartData] = useState(data.slice(0, 4));
      return (
        <>
          <BarChart width={400} height={100} data={chartData}>
            <Brush dataKey="value" x={100} y={50} width={400} height={40} />
          </BarChart>
          <button type="button" onClick={() => setChartData([...chartData, data[4]])}>
            change data
          </button>
        </>
      );
    }

    it('should preserve a manually selected range when new chart data arrives', () => {
      const { container } = render(<UncontrolledBrushWithChangingData />);
      const [leftTraveller, rightTraveller] = Array.from(container.querySelectorAll('.recharts-brush-traveller'));
      assertNotNull(leftTraveller);
      assertNotNull(rightTraveller);

      fireEvent.keyDown(leftTraveller, { key: 'ArrowRight' });
      fireEvent.keyDown(rightTraveller, { key: 'ArrowLeft' });
      expect(leftTraveller.getAttribute('aria-valuenow')).toBe('1');
      expect(rightTraveller.getAttribute('aria-valuenow')).toBe('2');

      fireEvent.click(screen.getByRole('button', { name: 'change data' }));

      expect(leftTraveller.getAttribute('aria-valuenow')).toBe('1');
      expect(rightTraveller.getAttribute('aria-valuenow')).toBe('2');
    });
  });

  describe('startIndex and endIndex that are outside of the data', () => {
    test('should render finite positions instead of NaN', () => {
      const { container } = render(
        <LineChart width={400} height={100} data={data}>
          <Line dataKey="value" isAnimationActive={false} />
          <Brush dataKey="value" startIndex={-3} endIndex={100} />
        </LineChart>,
      );

      const brushAttributes = Array.from(container.querySelectorAll('.recharts-brush *')).flatMap(element =>
        Array.from(element.attributes).map(attribute => attribute.value),
      );
      expect(brushAttributes.filter(value => value.includes('NaN'))).toEqual([]);
      expect(container.querySelectorAll('.recharts-line-dot')).toHaveLength(data.length);
    });
  });

  describe('interactions', () => {
    // 14 bars between x=100 and x=495
    const barWidth = 395 / 14;
    function renderBrush(props: BrushProps = {}) {
      const onChange = vi.fn();
      const onDragEnd = vi.fn();
      const result = render(
        <BarChart width={400} height={100} data={data}>
          <Brush
            dataKey="value"
            x={100}
            y={50}
            width={400}
            height={40}
            onChange={onChange}
            onDragEnd={onDragEnd}
            {...props}
          />
        </BarChart>,
      );
      const { container } = result;
      const brush = container.querySelector('.recharts-brush');
      const slide = container.querySelector('.recharts-brush-slide');
      const [startTraveller, endTraveller] = Array.from(container.querySelectorAll('.recharts-brush-traveller'));
      assertNotNull(brush);
      assertNotNull(slide);
      assertNotNull(startTraveller);
      assertNotNull(endTraveller);
      return { ...result, brush, slide, startTraveller, endTraveller, onChange, onDragEnd };
    }

    const brushTexts = (container: Element) => container.querySelector('.recharts-brush-texts');

    describe('with the mouse', () => {
      test.each([1, 2])('should ignore mouse button %i on the slide and travellers', button => {
        const { slide, startTraveller, endTraveller, onChange, onDragEnd } = renderBrush({
          startIndex: 3,
          endIndex: 6,
        });

        for (const target of [slide, startTraveller, endTraveller]) {
          fireEvent.mouseDown(target, { button, clientX: 200 });
          fireEvent.mouseMove(window, { clientX: 200 + barWidth });
          fireEvent.mouseUp(window, { button });
        }

        expect(onChange).not.toHaveBeenCalled();
        expect(onDragEnd).not.toHaveBeenCalled();
      });

      test('should keep dragging with the primary button when another button is pressed and released', () => {
        const { slide, startTraveller, onDragEnd } = renderBrush({ startIndex: 3, endIndex: 6 });

        fireEvent.mouseDown(slide, { button: 0, clientX: 200 });
        fireEvent.mouseDown(startTraveller, { button: 2, clientX: 200 });
        fireEvent.mouseUp(window, { button: 2 });
        expect(onDragEnd).not.toHaveBeenCalled();

        fireEvent.mouseMove(window, { clientX: 200 + barWidth });
        fireEvent.mouseUp(window, { button: 0 });
        expect(onDragEnd).toHaveBeenCalledExactlyOnceWith({ startIndex: 4, endIndex: 7 });
      });

      test('should move the selection when the slide is dragged in either direction', () => {
        const { slide, onChange } = renderBrush({ startIndex: 3, endIndex: 6 });

        fireEvent.mouseDown(slide, { clientX: 200 });
        fireEvent.mouseMove(window, { clientX: 200 - barWidth });
        expectLastCalledWith(onChange, { startIndex: 2, endIndex: 5 });

        fireEvent.mouseMove(window, { clientX: 200 + barWidth });
        expectLastCalledWith(onChange, { startIndex: 4, endIndex: 7 });
      });

      test('should stop the slide at both ends of the brush', () => {
        const { slide, onChange } = renderBrush({ startIndex: 3, endIndex: 6 });

        fireEvent.mouseDown(slide, { clientX: 200 });
        fireEvent.mouseMove(window, { clientX: -1000 });
        expectLastCalledWith(onChange, { startIndex: 0, endIndex: 3 });

        fireEvent.mouseMove(window, { clientX: 1000 });
        expectLastCalledWith(onChange, { startIndex: 10, endIndex: 13 });
      });

      test('should not call onChange when the mouse moves vertically', () => {
        const { slide, onChange } = renderBrush({ startIndex: 3, endIndex: 6 });

        fireEvent.mouseDown(slide, { clientX: 200, clientY: 60 });
        fireEvent.mouseMove(window, { clientX: 200, clientY: 80 });

        expect(onChange).not.toHaveBeenCalled();
      });

      test('should show the texts only while hovering over the slide', () => {
        const { container, slide } = renderBrush();

        fireEvent.mouseEnter(slide);
        expect(brushTexts(container)).not.toBeNull();

        fireEvent.mouseLeave(slide);
        expect(brushTexts(container)).toBeNull();
      });

      test('should stop the start traveller at the end one, and follow it back', () => {
        const { startTraveller, onChange } = renderBrush({ startIndex: 2, endIndex: 6 });

        fireEvent.mouseDown(startTraveller, { clientX: 0 });
        fireEvent.mouseMove(window, { clientX: 250 });
        expectLastCalledWith(onChange, { startIndex: 6, endIndex: 6 });

        fireEvent.mouseMove(window, { clientX: barWidth });
        expectLastCalledWith(onChange, { startIndex: 3, endIndex: 6 });
      });

      test('should stop the end traveller at the start one, and follow it back', () => {
        const { endTraveller, onChange } = renderBrush({ startIndex: 6, endIndex: 10 });

        fireEvent.mouseDown(endTraveller, { clientX: 300 });
        fireEvent.mouseMove(window, { clientX: 100 });
        expectLastCalledWith(onChange, { startIndex: 6, endIndex: 6 });

        fireEvent.mouseMove(window, { clientX: 300 - barWidth });
        expectLastCalledWith(onChange, { startIndex: 6, endIndex: 9 });
      });

      test('should let the end traveller reach the last index when it is not on the gap grid', () => {
        const { endTraveller, onChange } = renderBrush({ gap: 2, startIndex: 2, endIndex: 12 });

        fireEvent.mouseDown(endTraveller, { clientX: 400 });
        fireEvent.mouseMove(window, { clientX: 500 });

        expectLastCalledWith(onChange, { startIndex: 2, endIndex: 13 });
      });

      test('should not call onChange when a traveller is pressed but not moved', () => {
        const { startTraveller, onChange } = renderBrush({ gap: 2, startIndex: 13, endIndex: 13 });

        fireEvent.mouseDown(startTraveller, { clientX: 200 });
        fireEvent.mouseMove(window, { clientX: 200 });

        expect(onChange).not.toHaveBeenCalled();
      });
    });

    describe('with touch', () => {
      test('should drag a traveller and end the drag on touchend', () => {
        const { startTraveller, onChange, onDragEnd } = renderBrush();

        fireEvent.touchStart(startTraveller, { changedTouches: [{ pageX: 100 }] });
        fireEvent.touchMove(startTraveller, { changedTouches: [{ pageX: 161 }] });
        expectLastCalledWith(onChange, { startIndex: 2, endIndex: 13 });

        fireEvent.touchEnd(window);
        expect(onDragEnd).toHaveBeenCalledExactlyOnceWith({ startIndex: 2, endIndex: 13 });
      });

      test('should drag the slide', () => {
        const { slide, onChange } = renderBrush({ startIndex: 3, endIndex: 6 });

        fireEvent.touchStart(slide, { changedTouches: [{ pageX: 200 }] });
        fireEvent.touchMove(slide, { changedTouches: [{ pageX: 200 + barWidth }] });

        expectLastCalledWith(onChange, { startIndex: 4, endIndex: 7 });
      });

      test('should ignore a touchmove without any changed touches', () => {
        const { startTraveller, onChange } = renderBrush();

        fireEvent.touchStart(startTraveller, { changedTouches: [{ pageX: 100 }] });
        fireEvent.touchMove(startTraveller, { changedTouches: [] });

        expect(onChange).not.toHaveBeenCalled();
      });

      test('should ignore a touchmove that did not start on the slide or a traveller', () => {
        const { brush, onChange } = renderBrush();

        fireEvent.touchMove(brush, { changedTouches: [{ pageX: 161 }] });

        expect(onChange).not.toHaveBeenCalled();
      });
    });

    test('should keep dragging when the mouse leaves the brush, until it is released', () => {
      const { brush, startTraveller, onChange, onDragEnd } = renderBrush();

      fireEvent.mouseDown(startTraveller, { clientX: 100 });
      fireEvent.mouseLeave(brush);
      fireEvent.mouseMove(window, { clientX: 161 });
      expectLastCalledWith(onChange, { startIndex: 2, endIndex: 13 });
      expect(onDragEnd).not.toHaveBeenCalled();

      fireEvent.mouseUp(window);
      expect(onDragEnd).toHaveBeenCalledExactlyOnceWith({ startIndex: 2, endIndex: 13 });
    });

    describe('with the keyboard', () => {
      test('should leave keys other than the left and right arrows to the browser', () => {
        const { startTraveller, onChange } = renderBrush();

        const notPrevented = fireEvent.keyDown(startTraveller, { key: 'Tab' });

        expect(notPrevented).toBe(true);
        expect(onChange).not.toHaveBeenCalled();
      });

      test('should not move the travellers outside of the data', () => {
        const { startTraveller, endTraveller, onChange } = renderBrush();

        fireEvent.keyDown(startTraveller, { key: 'ArrowLeft' });
        fireEvent.keyDown(endTraveller, { key: 'ArrowRight' });

        expect(onChange).not.toHaveBeenCalled();
      });

      test('should not move a traveller on top of the other one', () => {
        const { startTraveller, endTraveller, onChange } = renderBrush({ startIndex: 3, endIndex: 3 });

        fireEvent.keyDown(startTraveller, { key: 'ArrowRight' });
        fireEvent.keyDown(endTraveller, { key: 'ArrowLeft' });

        expect(onChange).not.toHaveBeenCalled();
      });

      test('should hide the texts when the end traveller loses focus', () => {
        const { container, endTraveller } = renderBrush();

        fireEvent.focus(endTraveller);
        expect(brushTexts(container)).not.toBeNull();

        fireEvent.blur(endTraveller);
        expect(brushTexts(container)).toBeNull();
      });
    });

    describe('when startIndex and endIndex props change', () => {
      test.each([
        { startIndex: 4, endIndex: 6 },
        { startIndex: 3, endIndex: 9 },
      ])('should move the travellers to $startIndex and $endIndex', ({ startIndex, endIndex }) => {
        const chart = (props: BrushProps) => (
          <BarChart width={400} height={100} data={data}>
            <Brush dataKey="value" {...props} />
          </BarChart>
        );
        const { container, rerender } = render(chart({ startIndex: 3, endIndex: 6 }));
        const positions = () =>
          Array.from(container.querySelectorAll('.recharts-brush-traveller rect'), rect => rect.getAttribute('x'));
        const initialPositions = positions();

        rerender(chart({ startIndex, endIndex }));
        const { container: expected } = render(chart({ startIndex, endIndex }));

        expect(positions()).not.toEqual(initialPositions);
        expect(positions()).toEqual(
          Array.from(expected.querySelectorAll('.recharts-brush-traveller rect'), rect => rect.getAttribute('x')),
        );
      });
    });

    describe('labels', () => {
      test('should format the texts with tickFormatter', () => {
        const { container } = renderBrush({
          alwaysShowText: true,
          tickFormatter: (value, index) => `${index}: ${value}`,
        });

        expect(brushTexts(container)?.children[0]).toHaveTextContent('0: 10');
        expect(brushTexts(container)?.children[1]).toHaveTextContent('13: 10');
      });

      test('should announce the formatted dates as the travellers move', () => {
        const dates = [10, 13, 14, 15].map(day => ({ date: Date.UTC(2025, 0, day) }));
        const { getAllByRole } = render(
          <BarChart width={400} height={100} data={dates}>
            <Brush dataKey="date" tickFormatter={value => new Date(value).toISOString().slice(0, 10)} />
          </BarChart>,
        );
        const [start, end] = getAllByRole('slider');

        fireEvent.keyDown(start, { key: 'ArrowRight' });

        expect(start).toHaveAttribute('aria-valuenow', '1');
        expect(start).toHaveAttribute('aria-valuetext', '2025-01-13');
        expect(end).toHaveAttribute('aria-valuetext', '2025-01-15');
        expect(start).toHaveAttribute('aria-label', 'Min value: 2025-01-13, Max value: 2025-01-15');
      });

      test('should keep a custom range label while formatting each traveller value', () => {
        const { startTraveller, endTraveller } = renderBrush({
          ariaLabel: 'Selected range',
          tickFormatter: (value, index) => `${index}: ${value}`,
        });

        expect(startTraveller).toHaveAttribute('aria-label', 'Selected range');
        expect(startTraveller).toHaveAttribute('aria-valuetext', '0: 10');
        expect(endTraveller).toHaveAttribute('aria-valuetext', '13: 10');
      });

      test('should keep a string ariaLabel on both travellers while moving them with the keyboard', () => {
        const { startTraveller, endTraveller } = renderBrush({
          ariaLabel: 'Selected range',
        });

        expect(startTraveller).toHaveAttribute('aria-label', 'Selected range');
        expect(endTraveller).toHaveAttribute('aria-label', 'Selected range');

        fireEvent.keyDown(startTraveller, { key: 'ArrowRight' });
        expect(startTraveller).toHaveAttribute('aria-valuenow', '1');
        expect(startTraveller).toHaveAttribute('aria-valuetext', 'B');
        expect(startTraveller).toHaveAttribute('aria-label', 'Selected range');
        expect(endTraveller).toHaveAttribute('aria-valuenow', '13');
        expect(endTraveller).toHaveAttribute('aria-label', 'Selected range');

        fireEvent.keyDown(endTraveller, { key: 'ArrowLeft' });
        expect(endTraveller).toHaveAttribute('aria-valuenow', '12');
        expect(endTraveller).toHaveAttribute('aria-valuetext', 'M');
        expect(startTraveller).toHaveAttribute('aria-label', 'Selected range');
        expect(endTraveller).toHaveAttribute('aria-label', 'Selected range');
      });

      test('should label the start and end travellers separately and keep the labels while moving them', () => {
        const { startTraveller, endTraveller } = renderBrush({
          ariaLabel: { start: 'Start date', end: 'End date' },
        });

        expect(startTraveller).toHaveAttribute('aria-label', 'Start date');
        expect(endTraveller).toHaveAttribute('aria-label', 'End date');

        fireEvent.keyDown(startTraveller, { key: 'ArrowRight' });
        expect(startTraveller).toHaveAttribute('aria-valuenow', '1');
        expect(startTraveller).toHaveAttribute('aria-valuetext', 'B');
        expect(startTraveller).toHaveAttribute('aria-label', 'Start date');
        expect(endTraveller).toHaveAttribute('aria-valuenow', '13');
        expect(endTraveller).toHaveAttribute('aria-label', 'End date');

        fireEvent.keyDown(endTraveller, { key: 'ArrowLeft' });
        expect(endTraveller).toHaveAttribute('aria-valuenow', '12');
        expect(endTraveller).toHaveAttribute('aria-valuetext', 'M');
        expect(startTraveller).toHaveAttribute('aria-valuenow', '1');
        expect(startTraveller).toHaveAttribute('aria-label', 'Start date');
        expect(endTraveller).toHaveAttribute('aria-label', 'End date');
      });

      test('should fall back to the generated label for the end traveller when only the start ariaLabel is given', () => {
        const { startTraveller, endTraveller } = renderBrush({
          ariaLabel: { start: 'Start date' },
        });

        expect(startTraveller).toHaveAttribute('aria-label', 'Start date');
        expect(endTraveller).toHaveAttribute('aria-label', 'Min value: A, Max value: N');

        fireEvent.keyDown(startTraveller, { key: 'ArrowRight' });
        expect(startTraveller).toHaveAttribute('aria-label', 'Start date');
        expect(startTraveller).toHaveAttribute('aria-valuenow', '1');
        expect(endTraveller).toHaveAttribute('aria-label', 'Min value: B, Max value: N');

        fireEvent.keyDown(endTraveller, { key: 'ArrowLeft' });
        expect(endTraveller).toHaveAttribute('aria-valuenow', '12');
        expect(endTraveller).toHaveAttribute('aria-label', 'Min value: B, Max value: M');
        expect(startTraveller).toHaveAttribute('aria-label', 'Start date');
      });

      test('should fall back to the generated label for the start traveller when only the end ariaLabel is given', () => {
        const { startTraveller, endTraveller } = renderBrush({
          ariaLabel: { end: 'End date' },
        });

        expect(startTraveller).toHaveAttribute('aria-label', 'Min value: A, Max value: N');
        expect(endTraveller).toHaveAttribute('aria-label', 'End date');

        fireEvent.keyDown(endTraveller, { key: 'ArrowLeft' });
        expect(endTraveller).toHaveAttribute('aria-label', 'End date');
        expect(endTraveller).toHaveAttribute('aria-valuenow', '12');
        expect(startTraveller).toHaveAttribute('aria-label', 'Min value: A, Max value: M');

        fireEvent.keyDown(startTraveller, { key: 'ArrowRight' });
        expect(startTraveller).toHaveAttribute('aria-valuenow', '1');
        expect(startTraveller).toHaveAttribute('aria-label', 'Min value: B, Max value: M');
        expect(endTraveller).toHaveAttribute('aria-label', 'End date');
      });

      test('should generate the same labels for both travellers when no ariaLabel is given', () => {
        const { startTraveller, endTraveller } = renderBrush();

        expect(startTraveller).toHaveAttribute('aria-label', 'Min value: A, Max value: N');
        expect(endTraveller).toHaveAttribute('aria-label', 'Min value: A, Max value: N');

        fireEvent.keyDown(startTraveller, { key: 'ArrowRight' });
        expect(startTraveller).toHaveAttribute('aria-valuenow', '1');
        expect(startTraveller).toHaveAttribute('aria-valuetext', 'B');
        expect(startTraveller).toHaveAttribute('aria-label', 'Min value: B, Max value: N');
        expect(endTraveller).toHaveAttribute('aria-label', 'Min value: B, Max value: N');

        fireEvent.keyDown(endTraveller, { key: 'ArrowLeft' });
        expect(endTraveller).toHaveAttribute('aria-valuenow', '12');
        expect(endTraveller).toHaveAttribute('aria-valuetext', 'M');
        expect(startTraveller).toHaveAttribute('aria-label', 'Min value: B, Max value: M');
        expect(endTraveller).toHaveAttribute('aria-label', 'Min value: B, Max value: M');
      });

      test('should label the travellers with the dataKey value when the data has no name', () => {
        const { container } = render(
          <BarChart width={400} height={100} data={[{ value: 1 }, { value: 2 }]}>
            <Brush dataKey="value" />
          </BarChart>,
        );
        const traveller = container.querySelector('.recharts-brush-traveller');

        expect(traveller).toHaveAttribute('aria-label', 'Min value: 1, Max value: 2');
        expect(traveller).toHaveAttribute('aria-valuetext', '1');
      });

      test('should omit the traveller labels when the data has no value for the dataKey', () => {
        // `name` takes precedence over the dataKey, so this case needs data without it
        const { container } = render(
          <BarChart width={400} height={100} data={[{ value: 1 }, { value: 2 }]}>
            <Brush dataKey="missing" />
          </BarChart>,
        );
        const traveller = container.querySelector('.recharts-brush-traveller');

        expect(traveller).not.toHaveAttribute('aria-label');
        expect(traveller).not.toHaveAttribute('aria-valuetext');
      });
    });
  });

  describe('dy props', () => {
    it('should added its given y value', () => {
      const { container } = render(
        <BarChart width={400} height={100} data={data}>
          <Brush dataKey="value" x={100} y={50} dy={30} width={400} height={40} />
        </BarChart>,
      );

      expectBrush(container, {
        height: '40',
        width: '400',
        x: '100',
        y: '80',
      });
    });

    it('should added its automatically calculated y value', () => {
      const { container } = render(
        <BarChart width={400} height={100} data={data} margin={{ top: 0, bottom: 0 }}>
          <Brush dataKey="value" x={100} dy={30} width={400} height={40} />
        </BarChart>,
      );

      expectBrush(container, {
        height: '40',
        width: '400',
        x: '100',
        y: '90',
      });
    });
  });
  describe('when the selection is the first data point only', () => {
    const singlePointData = [{ value: 10 }, { value: 200 }, { value: 300 }, { value: 400 }];

    it('should compute the axis domain from the selected point alone', () => {
      const { container } = render(
        <BarChart width={400} height={300} data={singlePointData}>
          <YAxis />
          <Bar dataKey="value" stackId="stack" />
          <Brush startIndex={0} endIndex={0} />
        </BarChart>,
      );

      expectYAxisTicks(container, [
        { textContent: '0', x: '57', y: '255' },
        { textContent: '3', x: '57', y: '192.5' },
        { textContent: '6', x: '57', y: '130' },
        { textContent: '9', x: '57', y: '67.5' },
        { textContent: '12', x: '57', y: '5' },
      ]);
    });
  });
});
