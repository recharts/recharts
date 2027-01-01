import React from 'react';
import { describe, expect, it, Mock, test, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Bar, BarChart, Brush, DotProps, IfOverflow, LineChart, ReferenceDot, XAxis, YAxis } from '../../src';
import { useAppSelector } from '../../src/state/hooks';
import { selectReferenceDotsByAxis } from '../../src/state/selectors/axisSelectors';
import { assertNotNull } from '../helper/assertNotNull';
import { userEventSetup } from '../helper/userEventSetup';
import { expectLastCalledWith } from '../helper/expectLastCalledWith';

describe('<ReferenceDot />', () => {
  const data = [
    { name: '201102', uv: -6.11, pv: 0 },
    { name: '201103', uv: 0.39, pv: 0 },
    { name: '201104', uv: -1.37, pv: 0 },
    { name: '201105', uv: 1.16, pv: 0 },
    { name: '201106', uv: 1.29, pv: 0 },
    { name: '201107', uv: 0.09, pv: 0 },
    { name: '201108', uv: 0.53, pv: 0 },
    { name: '201109', uv: 2.52, pv: 0 },
    { name: '201110', uv: 0.79, pv: 0 },
    { name: '201111', uv: 2.94, pv: 0 },
    { name: '201112', uv: 4.3, pv: 0 },
  ];

  test('Render 1 dot and 1 label in ReferenceDot', () => {
    const { container } = render(
      <BarChart
        width={1100}
        height={250}
        barGap={2}
        barSize={6}
        data={data}
        margin={{ top: 20, right: 60, bottom: 0, left: 20 }}
      >
        <XAxis dataKey="name" />
        <YAxis tickCount={7} />
        <Bar dataKey="uv" />
        <ReferenceDot x="201106" y={3} stroke="#666" label="201106" />
      </BarChart>,
    );
    expect(container.querySelectorAll('.recharts-reference-dot .recharts-reference-dot-dot')).toHaveLength(1);
    const labels = container.querySelectorAll('.recharts-label');
    expect(labels).toHaveLength(1);
    const label = labels[0];
    expect
      .soft(label.getAttributeNames().sort())
      .toEqual(['class', 'direction', 'offset', 'style', 'text-anchor', 'unicode-bidi', 'x', 'y']);
    expect(label.getAttribute('x')).toEqual('472.72727272727275');
    expect(label.getAttribute('y')).toEqual('86.66666666666667');
    expect(label).toHaveStyle({ fill: '#808080' });
    expect(label.getAttribute('class')).toEqual('recharts-text recharts-label');
    expect(label.getAttribute('text-anchor')).toEqual('middle');
    expect(label.textContent).toEqual('201106');
  });

  test("Don't render any dot or label when reference dot is outside domain in ReferenceDot", () => {
    const { container } = render(
      <BarChart
        width={1100}
        height={250}
        barGap={2}
        barSize={6}
        data={data}
        margin={{ top: 20, right: 60, bottom: 0, left: 20 }}
      >
        <XAxis dataKey="name" />
        <YAxis tickCount={7} orientation="right" />
        <Bar dataKey="uv" />
        <ReferenceDot x="201106" y={20} stroke="#666" label="201106" />
      </BarChart>,
    );
    expect(container.querySelectorAll('.recharts-reference-dot-dot')).toHaveLength(0);
    expect(container.querySelectorAll('.recharts-label')).toHaveLength(0);
  });

  test("Don't render any dot or label when x is not defined", () => {
    const { container } = render(
      <BarChart
        width={1100}
        height={250}
        barGap={2}
        barSize={6}
        data={data}
        margin={{ top: 20, right: 60, bottom: 0, left: 20 }}
      >
        <XAxis dataKey="name" />
        <YAxis tickCount={7} />
        <Bar dataKey="uv" />
        <ReferenceDot y={3} stroke="#666" label="201106" />
      </BarChart>,
    );
    expect(container.querySelectorAll('.recharts-reference-dot-dot')).toHaveLength(0);
    expect(container.querySelectorAll('.recharts-label')).toHaveLength(0);
  });

  test("Don't render any dot or label when y is not defined", () => {
    const { container } = render(
      <BarChart
        width={1100}
        height={250}
        barGap={2}
        barSize={6}
        data={data}
        margin={{ top: 20, right: 60, bottom: 0, left: 20 }}
      >
        <XAxis dataKey="name" />
        <YAxis tickCount={7} />
        <Bar dataKey="uv" />
        <ReferenceDot x="201104" stroke="#666" label="201106" />
      </BarChart>,
    );
    expect(container.querySelectorAll('.recharts-reference-dot-dot')).toHaveLength(0);
    expect(container.querySelectorAll('.recharts-label')).toHaveLength(0);
  });

  it('should render dot and label even when yAxis is not present', () => {
    const { container } = render(
      <BarChart
        width={1100}
        height={250}
        barGap={2}
        barSize={6}
        data={data}
        margin={{ top: 20, right: 60, bottom: 0, left: 20 }}
      >
        <XAxis dataKey="name" />
        <Bar dataKey="uv" />
        <ReferenceDot x="201104" y={3} stroke="#666" label="201106" />
      </BarChart>,
    );
    expect(container.querySelectorAll('.recharts-reference-dot-dot')).toHaveLength(1);
    expect(container.querySelectorAll('.recharts-label')).toHaveLength(1);
  });

  it('adds a clipPath attribute when ifOverflow is "hidden"', () => {
    const { container } = render(
      <BarChart
        width={1100}
        height={250}
        barGap={2}
        barSize={6}
        data={data}
        margin={{ top: 20, right: 60, bottom: 0, left: 20 }}
      >
        <XAxis dataKey="name" />
        <YAxis tickCount={7} />
        <Bar dataKey="uv" />
        <ReferenceDot x="201106" y={20} stroke="#666" label="201106" ifOverflow="hidden" />
      </BarChart>,
    );
    expect(container.querySelectorAll('.recharts-reference-dot-dot')[0].getAttribute('clip-path')).toMatch(
      /url\(#recharts(\d+)-clip\)/,
    );
  });

  test('Render 1 line and 1 label when ifOverflow is `extendDomain` in ReferenceDot', () => {
    const { container } = render(
      <BarChart
        width={1100}
        height={250}
        barGap={2}
        barSize={6}
        data={data}
        margin={{ top: 20, right: 60, bottom: 0, left: 20 }}
      >
        <XAxis dataKey="name" />
        <YAxis tickCount={7} />
        <Bar dataKey="uv" />
        <ReferenceDot x="201106" y={20} stroke="#666" label="201106" ifOverflow="extendDomain" />
      </BarChart>,
    );
    expect(container.querySelectorAll('.recharts-reference-dot-dot')).toHaveLength(1);
    expect(container.querySelectorAll('.recharts-label')).toHaveLength(1);
  });

  test('Render custom label when label is set to be a react element', () => {
    const Label = ({ text }: { text: string }) => <text className="customized-label">{text}</text>;
    render(
      <BarChart
        width={1100}
        height={250}
        barGap={2}
        barSize={6}
        data={data}
        margin={{ top: 20, right: 60, bottom: 0, left: 20 }}
      >
        <XAxis dataKey="name" />
        <YAxis tickCount={7} />
        <Bar dataKey="uv" />
        <ReferenceDot x="201106" y={20} stroke="#666" label={<Label text="Custom Text" />} ifOverflow="extendDomain" />
      </BarChart>,
    );
    expect(screen.findByText('Custom Text')).toBeTruthy();
  });

  test('Render custom label when label is set to be a function', () => {
    const renderLabel = () => <text className="customized-label">Custom Text</text>;

    render(
      <BarChart
        width={1100}
        height={250}
        barGap={2}
        barSize={6}
        data={data}
        margin={{ top: 20, right: 60, bottom: 0, left: 20 }}
      >
        <XAxis dataKey="name" />
        <YAxis tickCount={7} />
        <Bar dataKey="uv" />
        <ReferenceDot x="201106" y={20} stroke="#666" label={renderLabel} ifOverflow="extendDomain" />
      </BarChart>,
    );
    expect(screen.findByText('Custom Text')).toBeTruthy();
  });

  test("Don't render any label when label is a plain object", () => {
    const { container } = render(
      <BarChart
        width={1100}
        height={250}
        barGap={2}
        barSize={6}
        data={data}
        margin={{ top: 20, right: 60, bottom: 0, left: 20 }}
      >
        <XAxis dataKey="name" />
        <YAxis tickCount={7} />
        <Bar dataKey="uv" />
        <ReferenceDot x="201106" y={20} stroke="#666" ifOverflow="extendDomain" />
      </BarChart>,
    );
    expect(container.querySelectorAll('.recharts-label')).toHaveLength(0);
  });

  test("Don't render any dot when x or y is not specified", () => {
    const { container } = render(
      <BarChart
        width={1100}
        height={250}
        barGap={2}
        barSize={6}
        data={data}
        margin={{ top: 20, right: 60, bottom: 0, left: 20 }}
      >
        <XAxis dataKey="name" />
        <YAxis tickCount={7} />
        <Bar dataKey="uv" />
        <ReferenceDot x="201106" stroke="#666" ifOverflow="extendDomain" />
        <ReferenceDot y={20} stroke="#666" ifOverflow="extendDomain" />
      </BarChart>,
    );
    expect(container.querySelectorAll('.recharts-reference-dot-dot')).toHaveLength(0);
  });

  describe('shape as a React Element', () => {
    it('should render whatever the shape returns, and pass in extra sneaky props', () => {
      const { container } = render(
        <BarChart
          width={1100}
          height={250}
          barGap={2}
          barSize={6}
          data={data}
          margin={{ top: 20, right: 60, bottom: 0, left: 20 }}
        >
          <XAxis dataKey="name" />
          <YAxis tickCount={7} />
          <Bar dataKey="uv" />
          <ReferenceDot
            x="201106"
            y={20}
            stroke="#666"
            fill="#999"
            r={6}
            fillOpacity="0.3"
            shape={<circle className="custom-dot" />}
            ifOverflow="extendDomain"
          />
        </BarChart>,
      );
      const myCustomDot = container.querySelector('.custom-dot');
      assertNotNull(myCustomDot);
      expect(myCustomDot).toBeInTheDocument();
      expect
        .soft(myCustomDot.getAttributeNames().sort())
        .toEqual(['class', 'cx', 'cy', 'fill', 'fill-opacity', 'r', 'stroke', 'stroke-width', 'x', 'y']);
      expect.soft(myCustomDot.getAttribute('fill')).toEqual('#999');
      expect.soft(myCustomDot.getAttribute('r')).toEqual('6');
      expect.soft(myCustomDot.getAttribute('cx')).toEqual('472.72727272727275');
      expect.soft(myCustomDot.getAttribute('cy')).toEqual('20');
      expect.soft(myCustomDot.getAttribute('stroke')).toEqual('#666');
      expect.soft(myCustomDot.getAttribute('stroke-width')).toEqual('1');
      expect.soft(myCustomDot.getAttribute('fill-opacity')).toEqual('0.3');
      expect.soft(myCustomDot.getAttribute('class')).toEqual('custom-dot');
      expect.soft(myCustomDot.getAttribute('x')).toEqual('201106');
      expect.soft(myCustomDot.getAttribute('y')).toEqual('20');
    });
  });

  describe('shape as a React Component', () => {
    it('should render whatever the Component returns, and pass in props', () => {
      const Shape = (props: unknown) => {
        expect(props).toEqual({
          clipPath: undefined,
          cx: 472.72727272727275,
          cy: 20,
          fill: '#999',
          fillOpacity: '0.3',
          r: 6,
          stroke: '#666',
          strokeWidth: 1,
          x: '201106',
          y: 20,
        });
        return <circle className="custom-dot" />;
      };
      const { container } = render(
        <BarChart
          width={1100}
          height={250}
          barGap={2}
          barSize={6}
          data={data}
          margin={{ top: 20, right: 60, bottom: 0, left: 20 }}
        >
          <XAxis dataKey="name" />
          <YAxis tickCount={7} />
          <Bar dataKey="uv" />
          <ReferenceDot
            x="201106"
            y={20}
            stroke="#666"
            fill="#999"
            r={6}
            fillOpacity="0.3"
            shape={Shape}
            ifOverflow="extendDomain"
          />
        </BarChart>,
      );
      const myCustomDot = container.querySelector('.custom-dot');
      assertNotNull(myCustomDot);
      expect(myCustomDot).toBeInTheDocument();
      expect.soft(myCustomDot.getAttributeNames().sort()).toEqual(['class']);
      expect.soft(myCustomDot.getAttribute('class')).toEqual('custom-dot');
    });
  });

  describe('events', () => {
    it('should fire event handlers when provided', async () => {
      const userEvent = userEventSetup();
      const onClick: Mock<(dotProps: DotProps, e: React.MouseEvent) => void> = vi.fn();
      const onMouseEnter: Mock<(dotProps: DotProps, e: React.MouseEvent) => void> = vi.fn();
      const onMouseLeave: Mock<(dotProps: DotProps, e: React.MouseEvent) => void> = vi.fn();
      const onMouseOver: Mock<(dotProps: DotProps, e: React.MouseEvent) => void> = vi.fn();
      const onMouseOut: Mock<(dotProps: DotProps, e: React.MouseEvent) => void> = vi.fn();
      const onMouseMove: Mock<(dotProps: DotProps, e: React.MouseEvent) => void> = vi.fn();
      const onTouchStart: Mock<(dotProps: DotProps, e: React.TouchEvent) => void> = vi.fn();
      const onTouchMove: Mock<(dotProps: DotProps, e: React.TouchEvent) => void> = vi.fn();
      const onTouchEnd: Mock<(dotProps: DotProps, e: React.TouchEvent) => void> = vi.fn();

      const { container } = render(
        <LineChart width={100} height={100} data={[{ x: 1, y: 1 }]}>
          <YAxis dataKey="y" />
          <XAxis dataKey="x" />
          <ReferenceDot
            x={1}
            y={1}
            r={3}
            onClick={onClick}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onMouseOver={onMouseOver}
            onMouseOut={onMouseOut}
            onMouseMove={onMouseMove}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          />
        </LineChart>,
      );

      const dot = container.querySelector('.recharts-reference-dot .recharts-dot');
      assertNotNull(dot);

      await userEvent.click(dot);
      expect(onClick).toHaveBeenCalledTimes(1);
      const expectedDotProps: DotProps = {
        className: 'recharts-reference-dot-dot',
        clipPath: undefined,
        cx: 80,
        cy: 5,
        fill: '#fff',
        fillOpacity: 1,
        onClick,
        onMouseEnter,
        onMouseLeave,
        onMouseMove,
        onMouseOut,
        onMouseOver,
        onTouchEnd,
        onTouchMove,
        onTouchStart,
        r: 3,
        stroke: '#ccc',
        strokeWidth: 1,
        x: 1,
        y: 1,
      };
      expectLastCalledWith(onClick, expectedDotProps, expect.objectContaining({ type: 'click' }));

      await userEvent.hover(dot);
      expect(onMouseEnter).toHaveBeenCalledTimes(1);
      expect(onMouseEnter).toHaveBeenLastCalledWith(expectedDotProps, expect.objectContaining({ type: 'mouseenter' }));
      expect(onMouseOver).toHaveBeenCalledTimes(1);
      expect(onMouseOver).toHaveBeenLastCalledWith(expectedDotProps, expect.objectContaining({ type: 'mouseover' }));

      await userEvent.unhover(dot);
      expect(onMouseLeave).toHaveBeenCalledTimes(1);
      expect(onMouseLeave).toHaveBeenLastCalledWith(expectedDotProps, expect.objectContaining({ type: 'mouseleave' }));
      expect(onMouseOut).toHaveBeenCalledTimes(1);
      expect(onMouseOut).toHaveBeenLastCalledWith(expectedDotProps, expect.objectContaining({ type: 'mouseout' }));

      await userEvent.pointer({ target: dot, keys: '[MouseMove]' });
      expect(onMouseMove).toHaveBeenCalledTimes(1);
      expect(onMouseMove).toHaveBeenLastCalledWith(expectedDotProps, expect.objectContaining({ type: 'mousemove' }));

      fireEvent.touchStart(dot);
      expect(onTouchStart).toHaveBeenCalledTimes(1);
      expect(onTouchStart).toHaveBeenLastCalledWith(expectedDotProps, expect.objectContaining({ type: 'touchstart' }));

      fireEvent.touchMove(dot);
      expect(onTouchMove).toHaveBeenCalledTimes(1);
      expect(onTouchMove).toHaveBeenLastCalledWith(expectedDotProps, expect.objectContaining({ type: 'touchmove' }));

      fireEvent.touchEnd(dot);
      expect(onTouchEnd).toHaveBeenCalledTimes(1);
      expect(onTouchEnd).toHaveBeenLastCalledWith(expectedDotProps, expect.objectContaining({ type: 'touchend' }));
    });
  });

  describe('state integration', () => {
    it('should report its settings to Redux state, and remove it after removing from DOM', () => {
      const dotSpy = vi.fn();
      const Comp = (): null => {
        dotSpy(useAppSelector(state => selectReferenceDotsByAxis(state, 'yAxis', 0)));
        return null;
      };
      const { rerender } = render(
        <LineChart width={100} height={100}>
          <YAxis />
          <XAxis />
          <ReferenceDot x={1} y="categorical data item" r={3} ifOverflow="extendDomain" />
          <Comp />
        </LineChart>,
      );

      expect(dotSpy).toHaveBeenLastCalledWith([
        {
          x: 1,
          y: 'categorical data item',
          r: 3,
          xAxisId: 0,
          yAxisId: 0,
          ifOverflow: 'extendDomain',
        },
      ]);
      expect(dotSpy).toHaveBeenCalledTimes(3);

      rerender(
        <LineChart width={100} height={100}>
          <YAxis />
          <XAxis />
          <Comp />
        </LineChart>,
      );

      expect(dotSpy).toHaveBeenLastCalledWith([]);
      expect(dotSpy).toHaveBeenCalledTimes(5);
    });
  });

  describe('when a coordinate is not a category on the axis', () => {
    test.each(['discard', 'hidden', 'visible', 'extendDomain'] satisfies ReadonlyArray<IfOverflow>)(
      'should not render a dot when x is not on the XAxis and ifOverflow=%s',
      ifOverflow => {
        const { container } = render(
          <BarChart width={400} height={300} data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
            <XAxis dataKey="name" />
            <YAxis />
            <Bar dataKey="uv" isAnimationActive={false} />
            <ReferenceDot x="201201" y={0} ifOverflow={ifOverflow} />
          </BarChart>,
        );
        expect(container.querySelectorAll('.recharts-reference-dot-dot')).toHaveLength(0);
      },
    );

    /*
     * A Brush zooms the axis instead of slicing the data, so the category is still on the axis but
     * outside of the plot. `hidden` clips the element away; `visible` and `extendDomain` draw it.
     */
    test.each(['discard'] satisfies ReadonlyArray<IfOverflow>)(
      'should not render a dot when x is outside the brushed range and ifOverflow=%s',
      ifOverflow => {
        const { container } = render(
          <BarChart width={400} height={300} data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Bar dataKey="uv" isAnimationActive={false} />
            <ReferenceDot x="201102" y={0} ifOverflow={ifOverflow} />
            <Brush dataKey="name" startIndex={4} endIndex={8} />
          </BarChart>,
        );
        expect(container.querySelectorAll('.recharts-reference-dot-dot')).toHaveLength(0);
      },
    );

    test.each(['discard', 'hidden', 'visible', 'extendDomain'] satisfies ReadonlyArray<IfOverflow>)(
      'should not render a dot when y is not a category on the YAxis and ifOverflow=%s',
      ifOverflow => {
        const { container } = render(
          <BarChart
            width={400}
            height={300}
            data={data}
            layout="vertical"
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          >
            <XAxis type="number" />
            <YAxis type="category" dataKey="name" />
            <Bar dataKey="uv" isAnimationActive={false} />
            <ReferenceDot x={0} y="201201" ifOverflow={ifOverflow} />
          </BarChart>,
        );
        expect(container.querySelectorAll('.recharts-reference-dot-dot')).toHaveLength(0);
      },
    );

    it('should still render a dot when both coordinates are on the axes', () => {
      const { container } = render(
        <BarChart width={400} height={300} data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Bar dataKey="uv" isAnimationActive={false} />
          <ReferenceDot x="201106" y={0} />
          <Brush dataKey="name" startIndex={4} endIndex={8} />
        </BarChart>,
      );
      expect(container.querySelectorAll('.recharts-reference-dot-dot')).toHaveLength(1);
    });

    it('should still render a dot when a numeric coordinate is outside the domain and ifOverflow is visible', () => {
      const { container } = render(
        <BarChart width={400} height={300} data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Bar dataKey="uv" isAnimationActive={false} />
          <ReferenceDot x="201106" y={20} ifOverflow="visible" />
        </BarChart>,
      );
      const dot = container.querySelector('.recharts-reference-dot-dot');
      expect(dot).not.toBeNull();
      expect(Number(dot?.getAttribute('cx'))).toBeGreaterThan(0);
    });
  });
});
