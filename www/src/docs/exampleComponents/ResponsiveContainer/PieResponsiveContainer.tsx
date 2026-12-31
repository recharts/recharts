import { ResponsiveContainer, PieChart, Pie } from 'recharts';

// #region Sample data
const data = [
  { name: 'Group A', value: 400 },
  { name: 'Group B', value: 300 },
  { name: 'Group C', value: 300 },
  { name: 'Group D', value: 200 },
];

// #endregion
const Example = () => {
  return (
    <div style={{ height: 'clamp(180px, 50vw, 300px)' }}>
      <ResponsiveContainer height="100%" aspect={1.5}>
        <PieChart>
          <Pie dataKey="value" data={data} outerRadius="65%" label />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Example;
