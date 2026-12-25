import { Line, LineChart } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

const data = [
  { x: 1, y: 1 },
  { x: 2, y: 4 },
];

export default function StaticDimensionChart() {
  return (
    <LineChart width={200} height={200} data={data}>
      <Line dataKey="y" />
      <RechartsDevtools />
    </LineChart>
  );
}
