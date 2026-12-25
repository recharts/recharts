import { ReactNode } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceLine,
  ReferenceTooltip,
  ReferenceTooltipProps,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

const data = [
  { hour: 8, latency: 120 },
  { hour: 9, latency: 135 },
  { hour: 10, latency: 180 },
  { hour: 11, latency: 310 },
  { hour: 12, latency: 260 },
  { hour: 13, latency: 150 },
  { hour: 14, latency: 140 },
  { hour: 15, latency: 125 },
];

type Incident = { hour: number; tooltip: ReferenceTooltipProps };

const incidents: ReadonlyArray<Incident> = [
  { hour: 11, tooltip: { value: 'Rollback started', color: '#1f6feb' } },
  { hour: 13, tooltip: { value: 'Rollback finished', color: '#1f6feb' } },
];

const chartStyle = { width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 };
const chartMargin = { top: 20, right: 20, bottom: 10, left: 10 };
const xDomain = ['dataMin', 'dataMax'];
const formatHour = (hour: ReactNode) => `${hour}:00`;

const LineChartWithReferenceTooltips = ({ isAnimationActive = true }: { isAnimationActive?: boolean }) => (
  <LineChart style={chartStyle} responsive data={data} margin={chartMargin}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="hour" type="number" domain={xDomain} tickCount={8} unit="h" />
    <YAxis width="auto" unit=" ms" />
    <Tooltip labelFormatter={formatHour} />
    <ReferenceArea x1={10} x2={12} fill="#8884d8" fillOpacity={0.2}>
      <ReferenceTooltip name="Deployment" value="version 2.4" color="#8884d8" />
    </ReferenceArea>
    <ReferenceLine y={250} stroke="#d0451b" strokeDasharray="6 4">
      <ReferenceTooltip name="Limit" value={250} unit=" ms" color="#d0451b" />
    </ReferenceLine>
    <Line dataKey="latency" stroke="#2f7d4f" unit=" ms" isAnimationActive={isAnimationActive} />
    {incidents.map(({ hour, tooltip }) => (
      <ReferenceLine key={hour} x={hour} stroke="#1f6feb">
        <ReferenceTooltip {...tooltip} />
      </ReferenceLine>
    ))}
    <RechartsDevtools />
  </LineChart>
);

export default LineChartWithReferenceTooltips;
