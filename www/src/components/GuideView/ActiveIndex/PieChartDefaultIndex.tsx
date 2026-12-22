import { Pie, PieChart, Tooltip } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

const data = [
  { name: 'Page A', uv: 590 },
  { name: 'Page B', uv: 590 },
  { name: 'Page C', uv: 868 },
];

export default function PieChartDefaultIndex({ isAnimationActive = true }: { isAnimationActive?: boolean }) {
  return (
    <PieChart width={400} height={400}>
      <Pie
        activeShape={{
          fill: 'red',
        }}
        data={data}
        dataKey="uv"
        isAnimationActive={isAnimationActive}
      />
      <Tooltip defaultIndex={2} />
      <RechartsDevtools />
    </PieChart>
  );
}
