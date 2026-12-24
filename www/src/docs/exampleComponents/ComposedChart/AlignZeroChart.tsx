import {
  AlignZero,
  AlignZeroProps,
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

const data = [
  { quarter: 'Q1', profit: -22, orders: 310 },
  { quarter: 'Q2', profit: -8, orders: 480 },
  { quarter: 'Q3', profit: 31, orders: 620 },
  { quarter: 'Q4', profit: 74, orders: 890 },
];

const chartStyle = { width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 };
const yAxisIds: AlignZeroProps['axisIds'] = ['profit', 'orders'];

const AlignZeroChart = () => {
  return (
    <ComposedChart style={chartStyle} responsive data={data}>
      <CartesianGrid yAxisId="profit" />
      <XAxis dataKey="quarter" />
      <YAxis yAxisId="profit" width="auto" />
      <YAxis yAxisId="orders" orientation="right" width="auto" />
      <AlignZero axisIds={yAxisIds} />
      <Tooltip />
      <Legend />
      <Bar yAxisId="profit" dataKey="profit" />
      <Line yAxisId="orders" dataKey="orders" />
      <RechartsDevtools />
    </ComposedChart>
  );
};

export default AlignZeroChart;
