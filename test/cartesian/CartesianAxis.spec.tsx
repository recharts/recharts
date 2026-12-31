import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { scaleLinear } from 'victory-vendor/d3-scale';
import { CartesianAxis, CartesianAxisProps, CustomScaleDefinition, Surface } from '../../src';
import { TickItem } from '../../src/util/types';

const CustomizeLabel = ({ x, y }: any) => (
  <text data-testid="customized-label" x={x} y={y}>
    test
  </text>
);

const CustomizedTick = ({ x, y, className }: any) => (
  <text data-testid="customized-tick" x={x} y={y} className={className}>
    test
  </text>
);

const exampleScale: CustomScaleDefinition<number> = scaleLinear();

describe('<CartesianAxis />', () => {
  const ticks: ReadonlyArray<TickItem> = [
    { value: 10, coordinate: 50, index: 0, offset: 0 },
    { value: 1000, coordinate: 100, index: 1, offset: 0 },
    { value: 20, coordinate: 150, index: 2, offset: 0 },
    { value: 40, coordinate: 200, index: 3, offset: 0 },
    { value: 90, coordinate: 250, index: 4, offset: 0 },
  ];

  it('Renders 5 ticks in simple CartesianAxis', () => {
    const { container } = render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="bottom"
          y={100}
          width={400}
          height={50}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          label="test"
          scale={exampleScale}
        />
      </Surface>,
    );

    expect(container.querySelectorAll('.recharts-cartesian-axis-tick')).toHaveLength(5);
    expect(container.querySelectorAll('.recharts-label')).toHaveLength(1);
  });

  it('Renders no ticks in simple CartesianAxis', () => {
    const { container } = render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="bottom"
          y={100}
          width={400}
          height={50}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={[]}
          label="test"
          scale={exampleScale}
        />
      </Surface>,
    );

    expect(container.querySelectorAll('.recharts-cartesian-axis-tick')).toHaveLength(0);
  });

  it('Renders ticks when interval="preserveStartEnd"', () => {
    const { container } = render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="bottom"
          y={100}
          width={400}
          height={50}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          label="test"
          interval="preserveStartEnd"
          scale={exampleScale}
        />
      </Surface>,
    );

    expect(container.querySelectorAll('.recharts-cartesian-axis-tick')).toHaveLength(5);
  });

  it('gets font states from its ComputedStyle', () => {
    const myStyle = { fontSize: '14px', letterSpacing: '0.5em' };
    const computedStyle = Object.assign(document.createElement('span').style, myStyle);

    vi.spyOn(window, 'getComputedStyle').mockReturnValue(computedStyle);

    render(
      <Surface width={500} height={500}>
        <CartesianAxis
          data-testid="hellooo"
          orientation="bottom"
          y={100}
          width={400}
          height={50}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          label="test"
          interval="preserveStartEnd"
          scale={exampleScale}
        />
      </Surface>,
    );

    const container: HTMLSpanElement | null = document.querySelector('#recharts_measurement_span');

    expect(container?.style).toMatchObject(myStyle);
  });

  it('Renders ticks when interval="preserveStart"', () => {
    const { container } = render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="bottom"
          y={100}
          width={400}
          height={50}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          label="test"
          interval="preserveStart"
          scale={exampleScale}
        />
      </Surface>,
    );

    expect(container.querySelectorAll('.recharts-cartesian-axis-tick')).toHaveLength(5);
  });

  it('Renders 5 ticks in a CartesianAxis which has orientation top', () => {
    const { container } = render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="top"
          y={100}
          width={400}
          height={50}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          label="top"
          scale={exampleScale}
        />
      </Surface>,
    );

    expect(container.querySelectorAll('.recharts-cartesian-axis-tick')).toHaveLength(5);
    expect(container.querySelectorAll('.recharts-label')).toHaveLength(1);
  });

  it('Renders 5 ticks in a CartesianAxis which has orientation left', () => {
    const { container } = render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="left"
          y={100}
          width={50}
          height={400}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          label="left"
          scale={exampleScale}
        />
      </Surface>,
    );

    expect(container.querySelectorAll('.recharts-cartesian-axis-tick')).toHaveLength(5);
    expect(container.querySelectorAll('.recharts-label')).toHaveLength(1);
  });

  it('Renders 5 ticks in a CartesianAxis which has orientation right', () => {
    const { container } = render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="right"
          y={100}
          width={50}
          height={400}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          label="right"
          scale={exampleScale}
        />
      </Surface>,
    );

    expect(container.querySelectorAll('.recharts-cartesian-axis-tick')).toHaveLength(5);
    expect(container.querySelectorAll('.recharts-label')).toHaveLength(1);
  });

  it('Renders label when label is a function', () => {
    const { container } = render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="left"
          y={100}
          width={50}
          height={400}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          label={CustomizeLabel}
          scale={exampleScale}
        />
      </Surface>,
    );

    expect(container.querySelectorAll('.recharts-cartesian-axis-tick')).toHaveLength(5);
    expect(screen.getAllByTestId('customized-label')).toHaveLength(1);
  });

  it('Renders label when label is a react element', () => {
    const { container } = render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="right"
          y={100}
          width={50}
          height={400}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          label={<CustomizeLabel />}
          scale={exampleScale}
        />
      </Surface>,
    );

    expect(container.querySelectorAll('.recharts-cartesian-axis-tick')).toHaveLength(5);
    expect(screen.getAllByTestId('customized-label')).toHaveLength(1);
  });

  it('Render customized ticks when tick is set to be a ReactElement', () => {
    render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="bottom"
          y={100}
          width={400}
          height={50}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          tick={<CustomizedTick />}
          interval={0}
          scale={exampleScale}
        />
      </Surface>,
    );

    expect(screen.getAllByTestId('customized-tick')).toHaveLength(ticks.length);
  });

  it('Render customized ticks when ticks is an array of strings and interval is 0', () => {
    render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="bottom"
          y={100}
          width={400}
          height={50}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          tick={<CustomizedTick />}
          interval={0}
          scale={exampleScale}
        />
      </Surface>,
    );

    expect(screen.getAllByTestId('customized-tick')).toHaveLength(ticks.length);
  });

  it('Render customized ticks when tick is set to be a function', () => {
    render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="bottom"
          y={100}
          width={400}
          height={50}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          tick={CustomizedTick}
          interval={0}
          scale={exampleScale}
        />
      </Surface>,
    );

    expect(screen.getAllByTestId('customized-tick')).toHaveLength(ticks.length);
  });

  it('Renders no ticks when tick is set to false', () => {
    const { container } = render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="bottom"
          y={100}
          width={400}
          height={50}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          tick={false}
          scale={exampleScale}
        />
      </Surface>,
    );

    expect(container.querySelectorAll('.recharts-cartesian-axis-tick')).toHaveLength(0);
  });

  it('Renders additional classname when passed via tick options', () => {
    const { container } = render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="bottom"
          y={100}
          width={400}
          height={50}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          tick={{ className: 'custom' }}
          label="test"
          scale={exampleScale}
        />
      </Surface>,
    );

    expect(container.querySelectorAll('.recharts-cartesian-axis-tick-value.custom')).toHaveLength(ticks.length);
  });

  it('Renders with merged className when customized tick is provided', () => {
    render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="bottom"
          y={100}
          width={400}
          height={50}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          tick={CustomizedTick}
          interval={0}
        />
      </Surface>,
    );

    const tickElements = screen.getAllByTestId('customized-tick');

    expect(tickElements).toHaveLength(ticks.length);

    tickElements.forEach(element => {
      expect(element).toHaveClass('recharts-cartesian-axis-tick-value');
    });
  });

  it('Respects user-provided textAnchor prop on horizontal axis', () => {
    const { container } = render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="bottom"
          y={100}
          width={400}
          height={50}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          textAnchor="start"
          scale={exampleScale}
        />
      </Surface>,
    );

    const tickTexts = container.querySelectorAll('.recharts-cartesian-axis-tick-value');
    expect(tickTexts).toHaveLength(5);
    tickTexts.forEach(text => {
      expect(text).toHaveAttribute('text-anchor', 'start');
    });
  });

  it('Uses default textAnchor when not provided', () => {
    const { container } = render(
      <Surface width={500} height={500}>
        <CartesianAxis
          orientation="bottom"
          y={100}
          width={400}
          height={50}
          viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
          ticks={ticks}
          scale={exampleScale}
        />
      </Surface>,
    );

    const tickTexts = container.querySelectorAll('.recharts-cartesian-axis-tick-value');
    expect(tickTexts).toHaveLength(5);
    tickTexts.forEach(text => {
      expect(text).toHaveAttribute('text-anchor', 'middle');
    });
  });

  describe('verticalAnchor', () => {
    const renderAxis = (props: Partial<CartesianAxisProps>) => {
      const { container } = render(
        <Surface width={500} height={500}>
          <CartesianAxis
            orientation="bottom"
            y={100}
            width={400}
            height={50}
            viewBox={{ x: 0, y: 0, width: 500, height: 500 }}
            ticks={ticks}
            {...props}
          />
        </Surface>,
      );
      const tspans = Array.from(container.querySelectorAll('.recharts-cartesian-axis-tick-value tspan'));
      expect(tspans).toHaveLength(ticks.length);
      return { container, dy: new Set(tspans.map(tspan => tspan.getAttribute('dy'))) };
    };

    it.each([
      { orientation: 'bottom', mirror: false, dy: '0.71em' },
      { orientation: 'bottom', mirror: true, dy: '0em' },
      { orientation: 'top', mirror: false, dy: '0em' },
      { orientation: 'top', mirror: true, dy: '0.71em' },
      { orientation: 'left', mirror: false, dy: '0.355em' },
      { orientation: 'right', mirror: false, dy: '0.355em' },
    ] as const)(
      'is calculated when orientation=$orientation mirror=$mirror and no prop is set',
      ({ orientation, mirror, dy }) => {
        expect(renderAxis({ orientation, mirror }).dy).toEqual(new Set([dy]));
      },
    );

    it.each([
      { verticalAnchor: 'start', dy: '0.71em' },
      { verticalAnchor: 'middle', dy: '0.355em' },
      { verticalAnchor: 'end', dy: '0em' },
    ] as const)(
      'uses verticalAnchor=$verticalAnchor from the axis and from the tick object',
      ({ verticalAnchor, dy }) => {
        expect(renderAxis({ verticalAnchor }).dy).toEqual(new Set([dy]));
        expect(renderAxis({ tick: { verticalAnchor } }).dy).toEqual(new Set([dy]));
      },
    );

    it('prefers the tick object over the axis prop', () => {
      expect(renderAxis({ verticalAnchor: 'end', tick: { verticalAnchor: 'middle' } }).dy).toEqual(
        new Set(['0.355em']),
      );
    });

    it('uses the axis prop when the tick object does not set verticalAnchor', () => {
      expect(renderAxis({ verticalAnchor: 'middle', tick: { fill: 'red' } }).dy).toEqual(new Set(['0.355em']));
    });

    it('does not add the prop to DOM elements', () => {
      const { container } = renderAxis({ verticalAnchor: 'middle', tick: { verticalAnchor: 'middle' } });
      expect(container.innerHTML.toLowerCase()).not.toContain('verticalanchor');
    });
  });
});
