import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

const data = [
  { views: 0, signups: 0 },
  { views: 600_000, signups: 75 },
  { views: 1_200_000, signups: 195 },
  { views: 1_800_000, signups: 240 },
  { views: 2_400_000, signups: 410 },
];

const chartStyle = { width: '100%', aspectRatio: 1.618, maxWidth: 700 };
const ticks = data.map(entry => entry.views);
const compact = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumSignificantDigits: 3,
});

export default function CompactAxisTicks() {
  return (
    <LineChart style={chartStyle} responsive data={data}>
      <CartesianGrid />
      <XAxis type="number" dataKey="views" ticks={ticks} tickFormatter={compact.format} />
      <YAxis width="auto" />
      <Tooltip />
      <Line dataKey="signups" isAnimationActive={false} />
      <RechartsDevtools />
    </LineChart>
  );
}
