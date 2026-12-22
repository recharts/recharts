import { Line, LineChart, ResponsiveContainer } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

const data = [
  { x: 1, y: 1 },
  { x: 2, y: 4 },
];

export default function ResponsiveContainerResponsiveChart() {
  return (
    <div style={{ height: '400px' }}>
      <ResponsiveContainer width="100%" maxHeight={400}>
        <LineChart data={data}>
          <Line dataKey="y" />
          <RechartsDevtools />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
