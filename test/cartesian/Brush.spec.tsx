import React, { useState } from 'react';
import { describe, expect, test, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import {
  Bar,
  BarChart,
  Brush,
  BrushProps,
  ComposedChart,
  Customized,
  Line,
  LineChart,
  ReferenceLine,
  YAxis,
} from '../../src';
import { assertNotNull } from '../helper/assertNotNull';
import { useAppSelector } from '../../src/state/hooks';
import { selectAxisRangeWithReverse, selectDisplayedData } from '../../src/state/selectors/axisSelectors';
import { pageData } from '../../storybook/stories/data';
import { useViewBox } from '../../src/context/chartLayoutContext';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { selectChartDataWithIndexes } from '../../src/state/selectors/dataSelectors';
import { useIsPanorama } from '../../src/context/PanoramaContext';
import { expectBrush } from '../helper/expectBrush';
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

    it('should render two lines, one for the big chart another in the panorama', () => {
      const { container } = renderTestCase();

      const dotsInPanorama = selectAllDotsInPanorama(container);
      expect(dotsInPanorama).toHaveLength(data.length);

      const dotsInMainChart = selectAllDotsInMainChart(container);
      expect(dotsInMainChart).toHaveLength(data.length);
    });

    it('should hide dots in the main chart after moving the slider, but keep all dots in the panorama visible', () => {
      const { container, spy } = renderTestCase(selectChartDataWithIndexes);

      expectLastCalledWith(spy, {
        chartData: data,
        dataStartIndex: 0,
        dataEndIndex: data.length - 1,
        computedData: undefined,
      });

      const slider = container.querySelector('.recharts-brush-traveller') as SVGRectElement;
      fireEvent.mouseDown(slider);
      fireEvent.mouseMove(slider, { clientX: 200 });
      fireEvent.mouseUp(slider);

      expectLastCalledWith(spy, {
        chartData: data,
        dataStartIndex: 6,
        dataEndIndex: data.length - 1,
        computedData: undefined,
      });

      const dotsInPanorama = selectAllDotsInPanorama(container);
      expect(dotsInPanorama).toHaveLength(data.length);

      const dotsInMainChart = selectAllDotsInMainChart(container);
      expect(dotsInMainChart).toHaveLength(data.length - 6);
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

    expect(sourceHandle.getAttribute('x')).toBe('205');
    expect(source.getAttribute('aria-valuenow')).not.toBe('0');
    expect(target.getAttribute('aria-valuenow')).toBe(source.getAttribute('aria-valuenow'));
    expect(targetHandle.getAttribute('x')).not.toBe(startX);

    fireEvent.mouseUp(window);
    expect(sourceHandle.getAttribute('x')).toBe('205');

    const syncedX = targetHandle.getAttribute('x');
    rerender(<SynchronizedCharts />);
    expect(sourceHandle.getAttribute('x')).toBe('205');
    expect(targetHandle.getAttribute('x')).toBe(syncedX);
    expect(onTargetChange).not.toHaveBeenCalled();
  });

  test.each(['focus', 'hover'] as const)('defers controlled handle position updates until %s ends', interaction => {
    const onChange = vi.fn();
    const chart = (startIndex: number, endIndex: number) => (
      <LineChart width={400} height={100} data={data}>
        <Line dataKey="value" isAnimationActive={false} />
        <Brush dataKey="name" startIndex={startIndex} endIndex={endIndex} onChange={onChange} />
      </LineChart>
    );
    const { container, rerender } = render(chart(0, 13));
    const [start, end] = container.querySelectorAll('.recharts-brush-traveller');
    assertNotNull(start);
    assertNotNull(end);
    const startHandle = start.querySelector('rect');
    const endHandle = end.querySelector('rect');
    assertNotNull(startHandle);
    assertNotNull(endHandle);
    const previousStartX = startHandle.getAttribute('x');
    const previousEndX = endHandle.getAttribute('x');

    if (interaction === 'focus') {
      fireEvent.focus(start);
    } else {
      fireEvent.mouseEnter(start);
    }

    rerender(chart(2, 9));
    expect(startHandle.getAttribute('x')).toBe(previousStartX);
    expect(endHandle.getAttribute('x')).toBe(previousEndX);

    if (interaction === 'focus') {
      fireEvent.blur(start);
    } else {
      fireEvent.mouseLeave(start);
    }

    expect(Number(startHandle.getAttribute('x'))).toBeGreaterThan(Number(previousStartX));
    expect(Number(endHandle.getAttribute('x'))).toBeLessThan(Number(previousEndX));
    expect(onChange).not.toHaveBeenCalled();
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
      fireEvent.mouseMove(traveller, { clientX: 30 });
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

    test('Travellers should move by one step with the keyboard after being dragged past each other', () => {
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

      // drag the left traveller past the right one, so the dragged traveller now holds the end index
      fireEvent.mouseDown(leftTraveller);
      fireEvent.mouseMove(leftTraveller, { clientX: 250 });
      fireEvent.mouseUp(leftTraveller);
      expectLastCalledWith(onChange, { startIndex: 6, endIndex: 10 });

      fireEvent.keyDown(leftTraveller, { key: 'ArrowLeft' });
      expectLastCalledWith(onChange, { startIndex: 6, endIndex: 9 });

      fireEvent.keyDown(leftTraveller, { key: 'ArrowRight' });
      fireEvent.keyDown(leftTraveller, { key: 'ArrowRight' });
      expectLastCalledWith(onChange, { startIndex: 6, endIndex: 11 });

      // the other traveller now holds the start index
      fireEvent.keyDown(rightTraveller, { key: 'ArrowLeft' });
      expectLastCalledWith(onChange, { startIndex: 5, endIndex: 11 });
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

      // drag the left traveller past the right one, so the dragged traveller now holds the end index
      fireEvent.mouseDown(leftTraveller);
      fireEvent.mouseMove(leftTraveller, { clientX: 250 });
      fireEvent.mouseUp(leftTraveller);
      expect(valuesOf(leftTraveller)).toEqual(['11', 'L']);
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
      expect(startIndexes).toEqual([1, 3, 4, 6]);
      // Same selection as the uncontrolled Brush dragged by the same distance (see 'with panorama').
      expect(selectedRange).toHaveTextContent(`6-${data.length - 1}`);
    });
  });

  describe('panorama and state integration', () => {
    it('should select data from the parent chart', () => {
      const rootDataSpy = vi.fn();
      const panoramaDataSpy = vi.fn();

      const RootComp = (): null => {
        const isPanorama = useIsPanorama();
        rootDataSpy(useAppSelector(state => selectDisplayedData(state, 'xAxis', 0, isPanorama)));
        return null;
      };

      const PanoramaComp = (): null => {
        const isPanorama = useIsPanorama();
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
        panoramaViewBoxSpy(useViewBox());
        panoramaYAxisRangeSpy(useAppSelector(state => selectAxisRangeWithReverse(state, 'yAxis', 0, true)));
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
      const { spy, container } = renderTestCase(selectChartDataWithIndexes);

      expectLastCalledWith(spy, {
        chartData: data,
        dataStartIndex: 2,
        dataEndIndex: 5,
        computedData: undefined,
      });

      // Simulate a parent re-render that creates a brand new array instance
      // (e.g. a fresh fetch or a non-memoized map) with the same length.
      const button = container.querySelector('button') as HTMLButtonElement;
      act(() => {
        fireEvent.click(button);
        vi.runOnlyPendingTimers();
      });

      const lastCall = spy.mock.calls[spy.mock.calls.length - 1][0];
      expect(lastCall.chartData).not.toBe(data);
      expect(lastCall.dataStartIndex).toBe(2);
      expect(lastCall.dataEndIndex).toBe(5);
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
