import * as React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Brush,
  ErrorBar,
  Line,
  LineChart,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZoomAndPan,
} from 'recharts';

/*
 * Charts with a lot of data, for `npm run perf-report`. They have no screenshots.
 * See "Measuring performance" in DEVELOPING.md.
 */

type LargeDataProps = {
  /** How many data points the chart has. */
  points?: number;
};

type SeriesProps = LargeDataProps & { children?: React.ReactNode };

const DEFAULT_POINTS = 2000;

/** The same data in every run: a wave with some irregularity on top. */
const makeData = (points: number) =>
  Array.from({ length: points }, (_, i) => ({
    name: `#${i}`,
    x: i,
    value: 50 + 40 * Math.sin(i / 7) + ((i * 7919) % 13),
  }));

const useData = (points: number) => React.useMemo(() => makeData(points), [points]);

const size = { width: 800, height: 400 };

/** Starts with a tenth of the data selected. */
const renderBrush = (points: number) => {
  const startIndex = Math.floor(points * 0.45);
  return <Brush dataKey="name" startIndex={startIndex} endIndex={startIndex + Math.floor(points * 0.1)} />;
};

type LineSeriesProps = SeriesProps & { dot?: boolean; errorBar?: React.ReactNode };

const LineSeries = ({ points = DEFAULT_POINTS, dot = false, errorBar, children }: LineSeriesProps) => (
  <LineChart {...size} data={useData(points)}>
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Line dataKey="value" dot={dot} isAnimationActive={false}>
      {errorBar}
    </Line>
    {children}
  </LineChart>
);

const AreaSeries = ({ points = DEFAULT_POINTS, children }: SeriesProps) => (
  <AreaChart {...size} data={useData(points)}>
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Area dataKey="value" isAnimationActive={false} />
    {children}
  </AreaChart>
);

const BarSeries = ({ points = DEFAULT_POINTS, children }: SeriesProps) => (
  <BarChart {...size} data={useData(points)}>
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="value" isAnimationActive={false} />
    {children}
  </BarChart>
);

const ScatterSeries = ({ points = DEFAULT_POINTS, children }: SeriesProps) => (
  <ScatterChart {...size} data={useData(points)}>
    <XAxis type="number" dataKey="x" domain={['dataMin', 'dataMax']} />
    <YAxis />
    <Tooltip />
    <Scatter dataKey="value" isAnimationActive={false} />
    {children}
  </ScatterChart>
);

export const LargeLine = ({ points }: LargeDataProps) => <LineSeries points={points} />;

export const LargeBar = ({ points }: LargeDataProps) => <BarSeries points={points} />;

export const LargeScatter = ({ points }: LargeDataProps) => <ScatterSeries points={points} />;

const UNUSED_COLUMNS = Object.fromEntries(Array.from({ length: 100 }, (_, i) => [`column${i}`, i]));

/** Every row has many more columns than the chart shows, like the rows of a spreadsheet or a database. */
export const LargeBarWithWideRows = ({ points = DEFAULT_POINTS }: LargeDataProps) => {
  const data = React.useMemo(() => makeData(points).map(row => ({ ...row, ...UNUSED_COLUMNS })), [points]);
  return (
    <BarChart {...size} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="value" isAnimationActive={false} />
    </BarChart>
  );
};

export const LargeLineWithBrush = ({ points = DEFAULT_POINTS }: LargeDataProps) => (
  <LineSeries points={points}>{renderBrush(points)}</LineSeries>
);

export const LargeLineWithDotsAndBrush = ({ points = DEFAULT_POINTS }: LargeDataProps) => (
  <LineSeries points={points} dot>
    {renderBrush(points)}
  </LineSeries>
);

export const LargeBarWithBrush = ({ points = DEFAULT_POINTS }: LargeDataProps) => (
  <BarSeries points={points}>{renderBrush(points)}</BarSeries>
);

export const LargeScatterWithBrush = ({ points = DEFAULT_POINTS }: LargeDataProps) => (
  <ScatterSeries points={points}>{renderBrush(points)}</ScatterSeries>
);

export const LargeLineWithDotsAndZoom = ({ points }: LargeDataProps) => (
  <LineSeries points={points} dot>
    <ZoomAndPan />
  </LineSeries>
);

export const LargeLineWithErrorBarsAndZoom = ({ points }: LargeDataProps) => (
  <LineSeries points={points} errorBar={<ErrorBar dataKey={() => 5} isAnimationActive={false} />}>
    <ZoomAndPan />
  </LineSeries>
);

export const LargeAreaWithZoom = ({ points }: LargeDataProps) => (
  <AreaSeries points={points}>
    <ZoomAndPan />
  </AreaSeries>
);

export const LargeBarWithZoom = ({ points }: LargeDataProps) => (
  <BarSeries points={points}>
    <ZoomAndPan />
  </BarSeries>
);

export const LargeScatterWithZoom = ({ points }: LargeDataProps) => (
  <ScatterSeries points={points}>
    <ZoomAndPan />
  </ScatterSeries>
);
