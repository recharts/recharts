import { Bar, BarChart, Tooltip } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

const data = [
  { name: 'Page A', uv: 590 },
  { name: 'Page B', uv: 290 },
  { name: 'Page C', uv: 868 },
];

const showNothing = () => null;

export default function BarChartClickable() {
  return (
    <BarChart width={550} height={240} data={data}>
      <Tooltip trigger="click" content={showNothing} cursor={false} shared={false} />
      <Bar dataKey="uv" stackId="a" fill="green" activeBar={{ stroke: 'black', strokeWidth: 7 }} />
      <RechartsDevtools />
    </BarChart>
  );
}
