import React from 'react';
import { describe, expect, it } from 'vitest';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Brush,
  CartesianGrid,
  ComposedChart,
  createCentricChart,
  createHorizontalChart,
  createRadialChart,
  createVerticalChart,
  DefaultTooltipContent,
  Funnel,
  FunnelChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from '../../src';
import { selectChartLayout } from '../../src/context/chartLayoutContext';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';

type ExampleDataPoint = { value: number; name: string };
const data: ReadonlyArray<ExampleDataPoint> = [
  { value: 100, name: 'a' },
  { value: 80, name: 'b' },
];

describe('Chart Helpers', () => {
  describe('createHorizontalChart', () => {
    it('should return the same component references at runtime, but no others', () => {
      const components = createHorizontalChart<ExampleDataPoint, string, number>()({
        AreaChart,
        Area,
        XAxis,
        YAxis,
      });
      expect(components.AreaChart).toBeDefined();
      expect(components.Area).toBe(Area);
      expect(components.XAxis).toBe(XAxis);
      expect(components.YAxis).toBe(YAxis);
      // @ts-expect-error Only the provided components should be available on the returned object
      expect(components.Bar).toBeUndefined();
      // @ts-expect-error Only the provided components should be available on the returned object
      expect(components.Scatter).toBeUndefined();
      // @ts-expect-error Only the provided components should be available on the returned object
      expect(components.Line).toBeUndefined();
      // @ts-expect-error Only the provided components should be available on the returned object
      expect(components.Pie).toBeUndefined();
      // on the other hand, all the chart elements should be available even if not provided, since they are all aliases to the same component anyway
      expect(components.BarChart).toBeDefined();
      expect(components.ComposedChart).toBeDefined();
      expect(components.LineChart).toBeDefined();
      expect(components.ScatterChart).toBeDefined();
      // @ts-expect-error except! Funnel chart. Funnels in Recharts are only vertical, so the FunnelChart component should not be included in the returned object since it cannot be used in a horizontal chart
      expect(components.FunnelChart).toBeUndefined();
    });

    it('should accept all supported cartesian chart components except Funnel and FunnelChart', () => {
      const components = createHorizontalChart<ExampleDataPoint, string, number>()({
        AreaChart,
        BarChart,
        ComposedChart,
        LineChart,
        ScatterChart,
        Area,
        Bar,
        Line,
        Scatter,
        XAxis,
        YAxis,
      });

      expect(components.AreaChart).toBeDefined();
      expect(components.BarChart).toBe(BarChart);
      expect(components.ComposedChart).toBe(ComposedChart);
      expect(components.LineChart).toBe(LineChart);
      expect(components.ScatterChart).toBe(ScatterChart);
      expect(components.Area).toBe(Area);
      expect(components.Bar).toBe(Bar);
      expect(components.Line).toBe(Line);
      expect(components.Scatter).toBe(Scatter);
      expect(components.XAxis).toBe(XAxis);
      expect(components.YAxis).toBe(YAxis);
    });

    it('should not accept FunnelChart because funnels can only be vertical', () => {
      // @ts-expect-error FunnelChart should not be accepted in a horizontal chart since funnels can only be vertical
      const components = createHorizontalChart<ExampleDataPoint, string, number>()({
        FunnelChart,
      });

      // @ts-expect-error FunnelChart should not be accepted in a horizontal chart since funnels can only be vertical
      expect(components.FunnelChart).toBeDefined();
    });

    it('should not accept Funnel because funnels can only be vertical', () => {
      // @ts-expect-error Funnel should not be accepted in a horizontal chart since funnels can only be vertical
      const components = createHorizontalChart<ExampleDataPoint, string, number>()({
        Funnel,
      });

      // @ts-expect-error Funnel should not be accepted in a horizontal chart since funnels can only be vertical
      expect(components.Funnel).toBeDefined();
    });

    it('should set layout to horizontal and prevent overriding', () => {
      const Typed = createHorizontalChart<ExampleDataPoint, string, number>()({
        Area,
      });

      const renderTestCase = createSelectorTestCase(({ children }) => (
        <Typed.AreaChart data={data} width={400} height={400}>
          <Typed.Area dataKey="value" isAnimationActive={false} />
          {children}
        </Typed.AreaChart>
      ));

      const { spy } = renderTestCase(selectChartLayout);

      expect(spy).toHaveBeenLastCalledWith('horizontal');

      const invalidLayoutChart = (
        // @ts-expect-error layout should be omitted and enforced by the wrapper
        <Typed.AreaChart layout="vertical" data={data} width={400} height={400}>
          <Typed.Area dataKey="value" isAnimationActive={false} />
        </Typed.AreaChart>
      );
      expect(invalidLayoutChart).toBeDefined();
    });

    it('should show error when dataKey does not match the returned component context', () => {
      const Typed = createHorizontalChart<ExampleDataPoint, string, number>()({
        Area,
      });

      const invalidKeyChart = (
        <Typed.AreaChart data={data} width={400} height={400}>
          {/* @ts-expect-error "invalidValue" is not a key of ExampleDataPoint */}
          <Typed.Area dataKey="invalidValue" isAnimationActive={false} />
        </Typed.AreaChart>
      );
      expect(invalidKeyChart).toBeDefined();
    });

    it('should show error when data type does not match the returned component context', () => {
      const Typed = createHorizontalChart<ExampleDataPoint, string, number>()({
        Area,
      });

      const differentData = [{ name: 100, value: 'a' }];

      const invalidTypeChart = (
        // @ts-expect-error data types do not match the defined context for Typed.AreaChart and Typed.Area
        <Typed.AreaChart data={differentData} width={400} height={400}>
          <Typed.Area dataKey="value" isAnimationActive={false} />
        </Typed.AreaChart>
      );
      expect(invalidTypeChart).toBeDefined();
    });

    it('should type the Bar payload in event handlers and shapes with TData', () => {
      const Typed = createHorizontalChart<ExampleDataPoint, string, number>()({
        Bar,
      });

      const validChart = (
        <Typed.BarChart data={data} width={400} height={400}>
          <Typed.Bar
            dataKey="value"
            onClick={entry => entry.payload?.name.toUpperCase()}
            shape={props => <rect name={props.payload?.name} />}
            animationMatchBy={item => item.payload?.name ?? null}
          />
        </Typed.BarChart>
      );
      expect(validChart).toBeDefined();

      const invalidChart = (
        <Typed.BarChart data={data} width={400} height={400}>
          <Typed.Bar
            dataKey="value"
            // @ts-expect-error the payload has no such property
            onClick={entry => entry.payload?.nonexistent}
          />
          <Typed.Bar
            dataKey="value"
            // @ts-expect-error the payload has no such property
            animationMatchBy={item => item.payload?.nonexistent}
          />
        </Typed.BarChart>
      );
      expect(invalidChart).toBeDefined();
    });

    it('should type Tooltip formatter with TNumerical value and TData key name', () => {
      const Typed = createHorizontalChart<ExampleDataPoint, string, number>()({
        Area,
        XAxis,
        Tooltip,
      });

      expect(Typed.Tooltip).toBe(Tooltip);

      // formatter receives (value: number, name: 'value' | 'name', ...) — correct types compile without errors
      const validChart = (
        <Typed.AreaChart data={data} width={400} height={400}>
          <Typed.XAxis dataKey="name" />
          <Typed.Area dataKey="value" isAnimationActive={false} />
          <Typed.Tooltip
            formatter={(value: number | undefined, name: 'value' | 'name' | undefined) => `${name}: ${value}`}
          />
        </Typed.AreaChart>
      );
      expect(validChart).toBeDefined();

      // formatter with wrong value type should produce a type error
      const invalidFormatterChart = (
        <Typed.AreaChart data={data} width={400} height={400}>
          <Typed.Tooltip
            // @ts-expect-error value should be number, not string
            formatter={(value: string) => value}
          />
        </Typed.AreaChart>
      );
      expect(invalidFormatterChart).toBeDefined();
    });

    it('should type Brush dataKey with TData and TCategorical', () => {
      const Typed = createHorizontalChart<ExampleDataPoint, string, number>()({
        BarChart,
        Bar,
        XAxis,
        Brush,
      });

      expect(Typed.Brush).toBe(Brush);

      const validChart = (
        <Typed.BarChart data={data} width={400} height={400}>
          <Typed.XAxis dataKey="name" />
          <Typed.Bar dataKey="value" isAnimationActive={false} />
          <Typed.Brush dataKey="name" />
          <Typed.Brush dataKey={(entry: ExampleDataPoint) => entry.name} />
        </Typed.BarChart>
      );
      expect(validChart).toBeDefined();

      const invalidChart = (
        <Typed.BarChart data={data} width={400} height={400}>
          {/* @ts-expect-error dataKey must be a key of ExampleDataPoint */}
          <Typed.Brush dataKey="nonexistent" />
          {/* @ts-expect-error dataKey must point to a TCategorical (string) value */}
          <Typed.Brush dataKey="value" />
          {/* @ts-expect-error dataKey function must accept ExampleDataPoint and return TCategorical */}
          <Typed.Brush dataKey={(entry: ExampleDataPoint) => entry.value} />
        </Typed.BarChart>
      );
      expect(invalidChart).toBeDefined();
    });

    it('should type the payload entries in Tooltip callbacks with TNumerical value', () => {
      const Typed = createHorizontalChart<ExampleDataPoint, string, number>()({
        Area,
        Tooltip,
      });

      const validChart = (
        <Typed.AreaChart data={data} width={400} height={400}>
          <Typed.Area dataKey="value" isAnimationActive={false} />
          <Typed.Tooltip
            content={props => props.payload[0]?.value?.toFixed(2)}
            formatter={(_value, _name, item) => item.value?.toFixed(2)}
            itemSorter={item => item.value}
            labelFormatter={(_label, payload) => payload[0]?.value?.toFixed(2)}
          />
        </Typed.AreaChart>
      );
      expect(validChart).toBeDefined();
    });

    it('should accept the content props of a typed Tooltip in DefaultTooltipContent', () => {
      const Typed = createHorizontalChart<ExampleDataPoint, string, number>()({
        Area,
        Tooltip,
      });

      const validChart = (
        <Typed.AreaChart data={data} width={400} height={400}>
          <Typed.Area dataKey="value" isAnimationActive={false} />
          <Typed.Tooltip content={props => <DefaultTooltipContent {...props} />} />
        </Typed.AreaChart>
      );
      expect(validChart).toBeDefined();
    });

    it('should type Area, Bar, and Line formatter with TNumerical value', () => {
      const Typed = createHorizontalChart<ExampleDataPoint, string, number>()({
        Area,
        Bar,
        Line,
      });

      const validChart = (
        <Typed.ComposedChart data={data} width={400} height={400}>
          <Typed.Area dataKey="value" formatter={value => value?.toFixed(2)} />
          <Typed.Bar dataKey="value" formatter={value => value?.toFixed(2)} />
          <Typed.Line dataKey="value" formatter={value => value?.toFixed(2)} />
        </Typed.ComposedChart>
      );
      expect(validChart).toBeDefined();

      const invalidFormatterChart = (
        <Typed.ComposedChart data={data} width={400} height={400}>
          <Typed.Area
            dataKey="value"
            // @ts-expect-error value should be number, not string
            formatter={(value: string) => value}
          />
          <Typed.Bar
            dataKey="value"
            // @ts-expect-error value should be number, not string
            formatter={(value: string) => value}
          />
          <Typed.Line
            dataKey="value"
            // @ts-expect-error value should be number, not string
            formatter={(value: string) => value}
          />
        </Typed.ComposedChart>
      );
      expect(invalidFormatterChart).toBeDefined();
    });

    it('should type the item of Area, Bar, and Line formatter with TNumerical value, but not the payload', () => {
      const Typed = createHorizontalChart<ExampleDataPoint, string, number>()({
        Area,
        Bar,
        Line,
      });

      const validChart = (
        <Typed.ComposedChart data={data} width={400} height={400}>
          <Typed.Area dataKey="value" formatter={(_value, _name, item) => item.value?.toFixed(2)} />
          <Typed.Bar dataKey="value" formatter={(_value, _name, item) => item.value?.toFixed(2)} />
          <Typed.Line dataKey="value" formatter={(_value, _name, item) => item.value?.toFixed(2)} />
        </Typed.ComposedChart>
      );
      expect(validChart).toBeDefined();

      const invalidPayloadChart = (
        <Typed.ComposedChart data={data} width={400} height={400}>
          <Typed.Area
            dataKey="value"
            // @ts-expect-error payload holds the entries of all graphical items, not only the ones of this Area
            formatter={(_value, _name, _item, _index, payload) => payload[0]?.value?.toFixed(2)}
          />
          <Typed.Bar
            dataKey="value"
            // @ts-expect-error payload holds the entries of all graphical items, not only the ones of this Bar
            formatter={(_value, _name, _item, _index, payload) => payload[0]?.value?.toFixed(2)}
          />
          <Typed.Line
            dataKey="value"
            // @ts-expect-error payload holds the entries of all graphical items, not only the ones of this Line
            formatter={(_value, _name, _item, _index, payload) => payload[0]?.value?.toFixed(2)}
          />
        </Typed.ComposedChart>
      );
      expect(invalidPayloadChart).toBeDefined();
    });
  });

  describe('createVerticalChart', () => {
    it('should include all chart components, PLUS FunnelChart because funnels can only be vertical', () => {
      const components = createVerticalChart<ExampleDataPoint, number, string>()({
        Area,
        Funnel,
      });
      expect(components.AreaChart).toBeDefined();
      expect(components.BarChart).toBeDefined();
      expect(components.ComposedChart).toBeDefined();
      expect(components.FunnelChart).toBeDefined();
      expect(components.LineChart).toBeDefined();
      expect(components.ScatterChart).toBeDefined();
      expect(components.Area).toBe(Area);
      // @ts-expect-error Only the provided components should be available on the returned object
      expect(components.Bar).toBeUndefined();
      expect(components.Funnel).toBe(Funnel);
      // @ts-expect-error Only the provided components should be available on the returned object
      expect(components.Line).toBeUndefined();
      // @ts-expect-error Only the provided components should be available on the returned object
      expect(components.Scatter).toBeUndefined();
      // @ts-expect-error Only the provided components should be available on the returned object
      expect(components.XAxis).toBeUndefined();
      // @ts-expect-error Only the provided components should be available on the returned object
      expect(components.YAxis).toBeUndefined();
    });

    it('should set layout to vertical and prevent overriding', () => {
      const Typed = createVerticalChart<ExampleDataPoint, number, string>()({
        Area,
      });

      const renderTestCase = createSelectorTestCase(({ children }) => (
        <Typed.AreaChart data={data} width={400} height={400}>
          <Typed.Area dataKey="name" isAnimationActive={false} />
          {children}
        </Typed.AreaChart>
      ));

      const { spy } = renderTestCase(selectChartLayout);

      expect(spy).toHaveBeenLastCalledWith('vertical');

      const invalidLayoutChart = (
        // @ts-expect-error layout should be omitted and enforced by the wrapper
        <Typed.AreaChart layout="horizontal" data={data} width={400} height={400}>
          <Typed.Area dataKey="name" isAnimationActive={false} />
        </Typed.AreaChart>
      );
      expect(invalidLayoutChart).toBeDefined();
    });

    it('should type Brush dataKey with TData and TCategorical', () => {
      const Typed = createVerticalChart<ExampleDataPoint, string, number>()({
        Brush,
      });

      expect(Typed.Brush).toBe(Brush);

      const chart = (
        <Typed.BarChart data={data} width={400} height={400}>
          <Typed.Brush dataKey="name" />
          {/* @ts-expect-error dataKey must point to a TCategorical (string) value */}
          <Typed.Brush dataKey="value" />
        </Typed.BarChart>
      );
      expect(chart).toBeDefined();
    });
  });

  describe('createCentricChart', () => {
    it('should not accept RadialBar, RadialBarChart, Pie, or PieChart as they are radial only', () => {
      // @ts-expect-error RadialBar should not be accepted in a centric chart
      const components1 = createCentricChart<ExampleDataPoint, string, number>()({ RadialBar });
      // @ts-expect-error RadialBarChart should not be accepted
      const components2 = createCentricChart<ExampleDataPoint, string, number>()({ RadialBarChart });
      // @ts-expect-error Pie should not be accepted
      const components3 = createCentricChart<ExampleDataPoint, string, number>()({ Pie });
      // @ts-expect-error PieChart should not be accepted
      const components4 = createCentricChart<ExampleDataPoint, string, number>()({ PieChart });

      // @ts-expect-error natively omitted type
      expect(components1.RadialBar).toBeDefined();
      // @ts-expect-error natively omitted type
      expect(components2.RadialBarChart).toBeDefined();
      // @ts-expect-error natively omitted type
      expect(components3.Pie).toBeDefined();
      // @ts-expect-error natively omitted type
      expect(components4.PieChart).toBeDefined();
    });

    it('should set layout to centric and prevent overriding', () => {
      const Typed = createCentricChart<ExampleDataPoint, string, number>()({
        Radar,
      });

      const renderTestCase = createSelectorTestCase(({ children }) => (
        <Typed.RadarChart data={data} width={400} height={400}>
          <Typed.Radar dataKey="value" isAnimationActive={false} />
          {children}
        </Typed.RadarChart>
      ));

      const { spy } = renderTestCase(selectChartLayout);

      expect(spy).toHaveBeenLastCalledWith('centric');

      const invalidLayoutChart = (
        // @ts-expect-error layout should be omitted and enforced by the wrapper
        <Typed.RadarChart layout="horizontal" data={data} width={400} height={400}>
          <Typed.Radar dataKey="value" isAnimationActive={false} />
        </Typed.RadarChart>
      );

      expect(invalidLayoutChart).toBeDefined();
    });
  });

  describe('createRadialChart', () => {
    it('should not accept Radar or RadarChart as they are centric only', () => {
      // @ts-expect-error Radar should not be accepted in a radial chart
      const components1 = createRadialChart<ExampleDataPoint, string, number>()({ Radar });
      // @ts-expect-error RadarChart should not be accepted
      const components2 = createRadialChart<ExampleDataPoint, string, number>()({ RadarChart });

      // @ts-expect-error natively omitted type
      expect(components1.Radar).toBeDefined();
      // @ts-expect-error natively omitted type
      expect(components2.RadarChart).toBeDefined();
    });

    it('should set layout to radial and prevent overriding', () => {
      const Typed = createRadialChart<ExampleDataPoint, string, number>()({
        RadialBar,
      });

      const renderTestCase = createSelectorTestCase(({ children }) => (
        <Typed.RadialBarChart data={data} width={400} height={400}>
          <Typed.RadialBar dataKey="value" isAnimationActive={false} />
          {children}
        </Typed.RadialBarChart>
      ));

      const { spy } = renderTestCase(selectChartLayout);

      expect(spy).toHaveBeenLastCalledWith('radial');

      const invalidLayoutChart = (
        // @ts-expect-error layout should be omitted and enforced by the wrapper
        <Typed.RadialBarChart layout="centric" data={data} width={400} height={400}>
          <Typed.RadialBar dataKey="value" isAnimationActive={false} />
        </Typed.RadialBarChart>
      );
      expect(invalidLayoutChart).toBeDefined();
    });
  });

  describe('untracked components', () => {
    it('should render standard components seamlessly alongside Typed charts', () => {
      const Typed = createHorizontalChart<ExampleDataPoint, string, number>()({
        Area,
        XAxis,
      });

      const renderTestCase = createSelectorTestCase(({ children }) => (
        <Typed.AreaChart data={data} width={400} height={400}>
          <CartesianGrid strokeDasharray="3 3" />
          <Tooltip />
          <Typed.XAxis dataKey="name" />
          <Typed.Area dataKey="value" isAnimationActive={false} />
          {children}
        </Typed.AreaChart>
      ));

      const { spy } = renderTestCase(selectChartLayout);

      expect(spy).toHaveBeenLastCalledWith('horizontal');
    });
  });
});
