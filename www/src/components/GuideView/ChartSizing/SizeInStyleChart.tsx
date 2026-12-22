import { Line, LineChart } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

const data = [
  { x: 1, y: 1 },
  { x: 2, y: 4 },
];

export default function SizeInStyleChart() {
  return (
    <LineChart
      style={{
        width: '100%',
        maxWidth: '400px',
        maxHeight: '80vh',
        aspectRatio: 1.618,
      }}
      responsive
      data={data}
    >
      <Line dataKey="y" />
      <RechartsDevtools />
    </LineChart>
  );
}
