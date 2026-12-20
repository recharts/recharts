import {
  CartesianGrid,
  Line,
  LineChart,
  useChartWidth,
  useXAxisIds,
  useYAxisIds,
  useYAxisTicks,
  XAxis,
  YAxis,
} from 'recharts';
import type { AxisId } from 'recharts';

const data = [
  { month: 'January', revenue: 40, orders: 120 },
  { month: 'February', revenue: 70, orders: 180 },
  { month: 'March', revenue: 55, orders: 150 },
  { month: 'April', revenue: 90, orders: 240 },
];

const chartStyle = { width: '100%', maxWidth: 500, aspectRatio: 1.8 };
const chartMargin = { top: 30, right: 45, left: 45, bottom: 10 };
const revenueDomain: [number, number] = [0, 100];
const ordersDomain: [number, number] = [0, 300];

function TopTickLabel({ yAxisId, x }: { yAxisId: AxisId; x: number }) {
  const ticks = useYAxisTicks(yAxisId);
  const topTick = [...(ticks ?? [])].sort((a, b) => a.coordinate - b.coordinate)[0];

  return topTick ? (
    <text x={x} y={topTick.coordinate} textAnchor="middle" dominantBaseline="middle">
      {topTick.value}
    </text>
  ) : null;
}

function LabelsForEveryAxis() {
  const xAxisIds = useXAxisIds();
  const yAxisIds = useYAxisIds();
  const chartWidth = useChartWidth() ?? 0;

  return (
    <>
      {yAxisIds?.map((id, index) => (
        <TopTickLabel key={id} yAxisId={id} x={index === 0 ? 55 : chartWidth - 55} />
      ))}
      <text x={chartWidth / 2} y={18} textAnchor="middle">
        {xAxisIds?.length} X axis, {yAxisIds?.length} Y axes
      </text>
    </>
  );
}

export default function AxisIdsExample() {
  return (
    <LineChart responsive style={chartStyle} data={data} margin={chartMargin}>
      <CartesianGrid />
      <XAxis dataKey="month" />
      <YAxis yAxisId="revenue" domain={revenueDomain} />
      <YAxis yAxisId="orders" domain={ordersDomain} orientation="right" />
      <Line yAxisId="revenue" dataKey="revenue" stroke="#8884d8" />
      <Line yAxisId="orders" dataKey="orders" stroke="#82ca9d" />
      <LabelsForEveryAxis />
    </LineChart>
  );
}
