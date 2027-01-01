import { Area, AreaChart, createHorizontalChart, Tooltip, XAxis, YAxis } from 'recharts';

const data = [
  { day: 'Mon', orders: 44, returns: 3 },
  { day: 'Tue', orders: 72, returns: 2 },
  { day: 'Wed', orders: 53, returns: 5 },
  { day: 'Thu', orders: 68, returns: 3 },
  { day: 'Fri', orders: 85, returns: 4 },
];
const metrics = ['orders', 'returns'] as const;
const chartStyle = { width: '100%', height: 180 };
const throttledEvents = ['keydown'] as const;
const Typed = createHorizontalChart<(typeof data)[number], string, number>()({ AreaChart, Area, XAxis, YAxis });

export default function ThrottledKeyboardNavigation() {
  return (
    <div style={{ width: '100%', maxWidth: 620 }}>
      {metrics.map(metric => (
        <Typed.AreaChart
          key={metric}
          aria-label={metric}
          responsive
          style={chartStyle}
          data={data}
          throttleDelay={1000}
          throttledEvents={throttledEvents}
        >
          <Typed.XAxis dataKey="day" />
          <Typed.YAxis width="auto" />
          <Typed.Area dataKey={metric} isAnimationActive={false} />
          <Tooltip isAnimationActive={false} />
        </Typed.AreaChart>
      ))}
    </div>
  );
}
