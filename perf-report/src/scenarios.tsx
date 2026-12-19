import { ReactElement, ReactNode } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Brush,
  Line,
  LineChart,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZoomAndPan,
} from 'recharts';
import { dragBrush, hover, hoverSymbols, panZoomed, ZoomHandle } from './interactions.tsx';

/*
 * The charts that `npm run perf-report` measures. See "Measuring performance" in DEVELOPING.md.
 *
 * Both sides of a comparison run these same scenarios, so import from 'recharts' only. A scenario for a
 * new feature fails on a base that does not have the feature yet, and the report says so.
 */

/** What a user does with the chart. Every step has to change something that is visible in the document. */
export type Interaction = {
  /** Runs once, after the first render, and is not measured. */
  readonly prepare?: () => void;
  /** @param index counts the steps from 1 */
  readonly step: (index: number) => void;
};

export type Scenario = {
  /** `<chart>/<interaction>`, so that `--filter` can pick either. */
  readonly name: string;
  readonly render: (data: ReadonlyArray<DataPoint>) => ReactElement;
  /** Leave out to measure only the first render. Every scenario measures that. */
  readonly interaction?: Interaction;
};

export type DataPoint = { readonly name: string; readonly x: number; readonly value: number };

/** The same data in every run: a wave with some irregularity on top. */
export function makeData(points: number): ReadonlyArray<DataPoint> {
  return Array.from({ length: points }, (_, i) => ({
    name: `#${i}`,
    x: i,
    value: 50 + 40 * Math.sin(i / 7) + ((i * 7919) % 13),
  }));
}

const size = { width: 800, height: 400 };

/*
 * Animations are off in all series. They would spread the cost of a change over many frames, and how
 * many frames there are depends on the speed of the computer.
 */
type SeriesChart = (data: ReadonlyArray<DataPoint>, children: ReactNode) => ReactElement;

const lineChart: SeriesChart = (data, children) => (
  <LineChart {...size} data={data}>
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip isAnimationActive={false} />
    <Line dataKey="value" dot={false} isAnimationActive={false} />
    {children}
  </LineChart>
);

const lineChartWithDots: SeriesChart = (data, children) => (
  <LineChart {...size} data={data}>
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip isAnimationActive={false} />
    <Line dataKey="value" dot isAnimationActive={false} />
    {children}
  </LineChart>
);

const areaChart: SeriesChart = (data, children) => (
  <AreaChart {...size} data={data}>
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip isAnimationActive={false} />
    <Area dataKey="value" isAnimationActive={false} />
    {children}
  </AreaChart>
);

const barChart: SeriesChart = (data, children) => (
  <BarChart {...size} data={data}>
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip isAnimationActive={false} />
    <Bar dataKey="value" isAnimationActive={false} />
    {children}
  </BarChart>
);

const scatterChart: SeriesChart = (data, children) => (
  <ScatterChart {...size} data={data}>
    <XAxis type="number" dataKey="x" domain={['dataMin', 'dataMax']} />
    <YAxis />
    <Tooltip isAnimationActive={false} />
    <Scatter dataKey="value" isAnimationActive={false} />
    {children}
  </ScatterChart>
);

const withHover = (name: string, chart: SeriesChart, interaction = hover): Scenario => ({
  name: `${name}/hover`,
  render: data => chart(data, null),
  interaction,
});

/** Selects a tenth of the data. */
const withBrush = (name: string, chart: SeriesChart): Scenario => ({
  name: `${name}/brush`,
  render: data => {
    const startIndex = Math.floor(data.length * 0.45);
    return chart(
      data,
      <Brush dataKey="name" startIndex={startIndex} endIndex={startIndex + Math.floor(data.length * 0.1)} />,
    );
  },
  interaction: dragBrush,
});

const withZoom = (name: string, chart: SeriesChart): Scenario => ({
  name: `${name}/zoom`,
  render: data =>
    chart(
      data,
      <>
        <ZoomAndPan />
        <ZoomHandle />
      </>,
    ),
  interaction: panZoomed,
});

export const scenarios: ReadonlyArray<Scenario> = [
  withHover('line', lineChart),
  withHover('bar', barChart),
  withHover('scatter', scatterChart, hoverSymbols),
  withBrush('line', lineChart),
  withBrush('line-dots', lineChartWithDots),
  withBrush('bar', barChart),
  withBrush('scatter', scatterChart),
  withZoom('line-dots', lineChartWithDots),
  withZoom('area', areaChart),
  withZoom('bar', barChart),
  withZoom('scatter', scatterChart),
];
