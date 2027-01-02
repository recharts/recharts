import TinyBarChart from './TinyBarChart';
import WorkLogExample from './WorkLogExample';
import SimpleBarChart from './SimpleBarChart';
import StackedBarChart from './StackedBarChart';
import MixBarChart from './MixBarChart';
import CustomShapeBarChart from './CustomShapeBarChart';
import PositiveAndNegativeBarChart from './PositiveAndNegativeBarChart';
import BrushBarChart from './BrushBarChart';
import BarChartWithCustomizedEvent from './BarChartWithCustomizedEvent';
import BarChartWithMinHeight from './BarChartWithMinHeight';
import BarChartStackedBySign from './BarChartStackedBySign';
import BiaxialBarChart from './BiaxialBarChart';
import BarChartHasBackground from './BarChartHasBackground';
import BarChartWithMultiXAxis from './BarChartWithMultiXAxis';
import tinyBarChartSource from './TinyBarChart?raw';
import workLogExampleSource from './WorkLogExample?raw';
import simpleBarChartSource from './SimpleBarChart?raw';
import stackedBarChartSource from './StackedBarChart?raw';
import mixBarChartSource from './MixBarChart?raw';
import customShapeBarChartSource from './CustomShapeBarChart?raw';
import positiveAndNegativeBarChartSource from './PositiveAndNegativeBarChart?raw';
import brushBarChartSource from './BrushBarChart?raw';
import barChartWithCustomizedEventSource from './BarChartWithCustomizedEvent?raw';
import barChartWithMinHeightSource from './BarChartWithMinHeight?raw';
import barChartStackedBySignSource from './BarChartStackedBySign?raw';
import biaxialBarChartSource from './BiaxialBarChart?raw';
import barChartHasBackgroundSource from './BarChartHasBackground?raw';
import barChartWithMultiXAxisSource from './BarChartWithMultiXAxis?raw';
import BarChartWithLabelBackground from './BarChartWithLabelBackground';
import BarChartWithPatternFill from './BarChartWithPatternFill';
import barChartWithPatternFillSource from './BarChartWithPatternFill?raw';
import BarChartWithThemePatterns from './BarChartWithThemePatterns';
import barChartWithThemePatternsSource from './BarChartWithThemePatterns?raw';
import barChartWithLabelBackgroundSource from './BarChartWithLabelBackground?raw';
import { ChartExample } from '../types.ts';
import BarChartNavExample from './BarChartNavExample';
import RangedStackedBarChart from './RangedStackedBarChart';
import rangedStackedBarChartSource from './RangedStackedBarChart?raw';
import PopulationPyramidExample from './PopulationPyramidExample';
import populationPyramidExampleSource from './PopulationPyramidExample?raw';
import TimelineExample from './TimelineExample';
import timelineExampleSource from './TimelineExample?raw';
import CandlestickExample from './CandlestickExample';
import candlestickExampleSource from './CandlestickExample?raw';
import BoxPlotExample from './BoxPlotExample';
import boxPlotExampleSource from './BoxPlotExample?raw';
import { LinkToApi } from '../../../components/Shared/LinkToApi.tsx';
import AnimatedBarWidthExample from './AnimatedBarWidthExample';
import animatedBarWidthSource from './AnimatedBarWidthExample?raw';
import WaterfallExample from './WaterfallExample';
import waterfallExampleSource from './WaterfallExample?raw';
import BarChartRangeExample from './BarChartRangeExample';
import barChartRangeExampleSource from './BarChartRangeExample?raw';
import AnimatedBarTimeSeriesExample, {
  animatedBarTimeSeriesDefaultState,
  animatedBarTimeSeriesLevers,
} from './AnimatedBarTimeSeriesExample.tsx';
import AnimatedBarTimeSeriesExampleSource from './AnimatedBarTimeSeriesExample.tsx?raw';
import ScrollAnimateBarChart from './ScrollAnimateBarChart.tsx';
import ScrollAnimateBarChartSource from './ScrollAnimateBarChart.tsx?raw';
import StackedBarChartWithHorizontalLine from './StackedBarChartWithHorizontalLine.tsx';
import StackedBarChartWithHorizontalLineSource from './StackedBarChartWithHorizontalLine.tsx?raw';

export { BarChartNavExample };

export const barChartExamples = {
  SimpleBarChart: {
    Component: SimpleBarChart,
    sourceCode: simpleBarChartSource,
    name: 'Simple Bar Chart',
  },
  StackedBarChart: {
    Component: StackedBarChart,
    sourceCode: stackedBarChartSource,
    name: 'Stacked Bar Chart',
  },
  PopulationPyramid: {
    Component: PopulationPyramidExample,
    sourceCode: populationPyramidExampleSource,
    name: 'Population Pyramid',
  },
  TimelineExample: {
    // https://github.com/recharts/recharts/issues/6034
    Component: TimelineExample,
    sourceCode: timelineExampleSource,
    name: 'Timeline',
    description: (
      <article>
        <p>
          <code>{'radius={number}'}</code> prop on a <code>Bar</code> component will round all edges of the Rectangle.
        </p>
        <p>
          Stacked ranged charts are available since Recharts 3.6. So you can provide the ranges directly as arrays of
          two numbers.
        </p>
        <p>
          This example also demonstrates the use of <code>shape</code> prop instead of <code>Cell</code>.
        </p>
      </article>
    ),
  },
  Candlestick: {
    Component: CandlestickExample,
    sourceCode: candlestickExampleSource,
    name: 'Candlestick',
    description: (
      <>
        Candlestick chart is used to represent stock price movements. This example uses <LinkToApi>Bar</LinkToApi> and{' '}
        <LinkToApi>ErrorBar</LinkToApi> to render a candlestick chart with custom <LinkToApi>Tooltip</LinkToApi>.
      </>
    ),
  },
  BoxPlot: {
    Component: BoxPlotExample,
    sourceCode: boxPlotExampleSource,
    name: 'Box Plot',
    description: (
      <>
        Box plot charts summarize data distribution with quartiles and whiskers. This example uses{' '}
        <LinkToApi>Bar</LinkToApi> and <LinkToApi>ErrorBar</LinkToApi> with a custom bar <code>shape</code> for the
        median line.
      </>
    ),
  },
  AnimatedBarWidthExample: {
    Component: AnimatedBarWidthExample,
    sourceCode: animatedBarWidthSource,
    name: 'Animated Bar Width',
  },
  Waterfall: {
    Component: WaterfallExample,
    sourceCode: waterfallExampleSource,
    name: 'Waterfall',
    description: (
      <article>
        <p>
          Waterfall charts show how sequential positive or negative values contribute to a running total. Each bar
          starts where the previous one ended.
        </p>
        <p>
          This example uses range values (<code>[low, high]</code> arrays) on a <LinkToApi>Bar</LinkToApi> component and
          a custom <code>shape</code> to color bars based on whether they represent gains, losses, or totals.
        </p>
        <p>
          The <code>computeWaterfallData</code> helper function is defined inline to transform raw data into the range
          format that Recharts expects.
        </p>
      </article>
    ),
  },
  AnimatedBarTimeSeriesExample: {
    Component: AnimatedBarTimeSeriesExample,
    sourceCode: AnimatedBarTimeSeriesExampleSource,
    defaultControlsState: animatedBarTimeSeriesDefaultState,
    levers: animatedBarTimeSeriesLevers,
    name: 'Animated Bar series',
    description: 'Start streaming to move the window forward and compare the matching and interpolation strategies.',
    defaultTool: 'controls',
  },
  MixBarChart: {
    Component: MixBarChart,
    sourceCode: mixBarChartSource,
    name: 'Mix Bar Chart',
    description:
      'This example shows stacked and non-stacked bars in the same chart. Also includes live Legend: mouse hover on legend items to highlight corresponding bars, and click to lock the highlight.',
  },
  CustomShapeBarChart: {
    Component: CustomShapeBarChart,
    sourceCode: customShapeBarChartSource,
    name: 'Custom Shape Bar Chart',
  },
  PositiveAndNegativeBarChart: {
    Component: PositiveAndNegativeBarChart,
    sourceCode: positiveAndNegativeBarChartSource,
    name: 'Positive and Negative Bar Chart',
  },
  BrushBarChart: {
    Component: BrushBarChart,
    sourceCode: brushBarChartSource,
    name: 'Brush Bar Chart',
  },
  BarChartWithCustomizedEvent: {
    Component: BarChartWithCustomizedEvent,
    sourceCode: barChartWithCustomizedEventSource,
    name: 'Bar Chart With Customized Event',
  },
  BarChartWithMinHeight: {
    Component: BarChartWithMinHeight,
    sourceCode: barChartWithMinHeightSource,
    name: 'Bar Chart With Min Height',
  },
  BarChartStackedBySign: {
    Component: BarChartStackedBySign,
    sourceCode: barChartStackedBySignSource,
    name: 'Bar Chart Stacked By Sign',
  },
  BiaxialBarChart: {
    Component: BiaxialBarChart,
    sourceCode: biaxialBarChartSource,
    name: 'Biaxial Bar Chart',
  },
  BarChartHasBackground: {
    Component: BarChartHasBackground,
    sourceCode: barChartHasBackgroundSource,
    name: 'Bar Chart with background',
  },
  BarChartWithLabelBackground: {
    Component: BarChartWithLabelBackground,
    sourceCode: barChartWithLabelBackgroundSource,
    name: 'Bar Chart with label background',
    description: (
      <>
        The <code>background</code> prop of <LinkToApi>LabelList</LinkToApi> draws a rounded rectangle behind each
        label, which keeps labels readable on top of the bars. Set it to <code>true</code> for the default style, or
        pass <code>TextBackgroundProps</code> to customize the rectangle.
      </>
    ),
  },
  BarChartWithPatternFill: {
    Component: BarChartWithPatternFill,
    sourceCode: barChartWithPatternFillSource,
    name: 'Bar Chart with gradient and pattern fill',
    description: (
      <>
        The <code>fill</code> prop of <LinkToApi>Bar</LinkToApi> accepts a fill object with a <code>definition</code>: a
        component that renders an SVG paint server. <code>linearGradient</code> and <code>pattern</code> make one from
        the built-in <code>gradients</code> and <code>patterns</code>, or from your own values. For full control, write
        the component yourself. Recharts renders it with a unique ID, draws the same fill in Legend icons, and Tooltip
        keeps showing the solid color. Patterns tell the series apart without relying on color alone.
      </>
    ),
  },
  BarChartWithThemePatterns: {
    Component: BarChartWithThemePatterns,
    sourceCode: barChartWithThemePatternsSource,
    name: 'Bar Chart with patterns from the theme',
    description: (
      <>
        The <code>fill</code> of a theme entry can be a fill object, the same as the <code>fill</code> of a Bar. Here
        every entry of the active theme keeps its color and gets one of the built-in <code>patterns</code>, so the Bars
        tell their series apart without relying on color alone, and without setting any <code>fill</code> themselves.
      </>
    ),
  },
  BarChartWithMultiXAxis: {
    Component: BarChartWithMultiXAxis,
    sourceCode: barChartWithMultiXAxisSource,
    name: 'Bar Chart With Multi X Axis',
  },
  RangedStackedBarChart: {
    Component: RangedStackedBarChart,
    sourceCode: rangedStackedBarChartSource,
    name: 'Ranged Stacked Bar Chart',
    description: (
      <article>
        <p>If you define stacked bar data as ranges, Recharts will use those ranges as-is without any calculations.</p>
        <p>
          The ranges can be connected, disconnected, or overlapping depending on your use case (e.g., timeline of
          events).
        </p>
        <p>BarStack component allows you to set radius for rounded corners on the entire stack.</p>
        <p>These features are available since Recharts 3.6.</p>
      </article>
    ),
  },
  BarChartRangeExample: {
    Component: BarChartRangeExample,
    sourceCode: barChartRangeExampleSource,
    name: 'Ranged Bar Chart',
  },
  WorkLogExample: {
    Component: WorkLogExample,
    sourceCode: workLogExampleSource,
    name: 'Center Bars in Each Category',
  },
  TinyBarChart: {
    Component: TinyBarChart,
    sourceCode: tinyBarChartSource,
    name: 'Tiny Bar Chart',
  },
  ScrollAnimateBarChart: {
    Component: ScrollAnimateBarChart,
    sourceCode: ScrollAnimateBarChartSource,
    name: 'Animate by Scroll',
    description: (
      <p>
        This example uses new components introduced in 3.9 to animate the chart based on the scroll position. The
        animation controller is provided by a custom function that listens to the window scroll event and updates the
        animation time.
      </p>
    ),
  },
  StackedBarChartWithHorizontalLine: {
    Component: StackedBarChartWithHorizontalLine,
    sourceCode: StackedBarChartWithHorizontalLineSource,
    name: 'Stacked Bar Chart with Horizontal Line',
    description: (
      <p>
        This example shows a stacked bar chart with a horizontal line indicating a threshold.
        <br />
        The chart uses the <strong>Bar</strong> component to create the bars, and the <strong>ReferenceLine</strong>
        component to create the horizontal line.
        <br />
        The <strong>LabelList</strong> component is used to display the total value of the bars above the threshold.
      </p>
    ),
  },
} satisfies Record<string, ChartExample>;
