import { Area, AreaChart } from 'recharts';

const data = [{ val: 1 }, { val: 3 }, { val: 2 }, { val: 4 }];

const AreaChartNavExample = () => {
  return (
    <AreaChart style={{ aspectRatio: 2 * 1.618 }} responsive data={data}>
      <Area type="monotone" dataKey="val" strokeWidth={2} dot={false} />
    </AreaChart>
  );
};

export default AreaChartNavExample;
