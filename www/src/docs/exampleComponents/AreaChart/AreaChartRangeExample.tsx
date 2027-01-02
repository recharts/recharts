import { Area, AreaChart, Tooltip, XAxis, YAxis } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

// #region Sample data
const rangeData = [
  { day: '05-01', temperature: [-1, 10] },
  { day: '05-02', temperature: [2, 15] },
  { day: '05-03', temperature: [3, 12] },
  { day: '05-04', temperature: [4, 12] },
  { day: '05-05', temperature: [12, 16] },
  { day: '05-06', temperature: [5, 16] },
  { day: '05-07', temperature: [3, 12] },
  { day: '05-08', temperature: [0, 8] },
  { day: '05-09', temperature: [-3, 5] },
];

// #endregion
const chartStyle = { width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 };
const chartMargin = {
  top: 20,
  right: 0,
  bottom: 20,
  left: 0,
};

const AreaChartRangeExample = ({ isAnimationActive = true }) => (
  <AreaChart style={chartStyle} responsive data={rangeData} margin={chartMargin}>
    <XAxis dataKey="day" />
    <YAxis width="auto" />
    <Area dataKey="temperature" isAnimationActive={isAnimationActive} />
    <Tooltip />
    <RechartsDevtools />
  </AreaChart>
);

export default AreaChartRangeExample;
