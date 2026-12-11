import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  createHorizontalChart,
  ZoomAndPan,
  Margin,
} from 'recharts';
import { generateMockData, MockDataType, RechartsDevtools } from '@recharts/devtools';
import { CSSProperties } from 'react';

const data = generateMockData(6, 298905);

const Typed = createHorizontalChart<MockDataType, string, number>()({ Area, AreaChart, XAxis, YAxis, Tooltip });

const margin: Margin = {
  top: 10,
  right: 0,
  left: 0,
  bottom: 0,
};
const wideChartStyle: CSSProperties = { gridColumn: '1/span 2' };

const SynchronizedAreaChart = () => {
  return (
    <div
      style={{ width: '100%', display: 'grid', gridTemplateColumns: '30% 70%', gridTemplateRows: 'repeat(2, 20vh)' }}
    >
      <Typed.AreaChart responsive data={data} syncId="anyId" margin={margin}>
        <CartesianGrid />
        <Typed.XAxis dataKey="label" />
        <Typed.YAxis width="auto" />
        <Typed.Tooltip />
        <Typed.Area type="monotone" dataKey="x" />
        <ZoomAndPan />
        <RechartsDevtools />
      </Typed.AreaChart>

      <Typed.AreaChart responsive data={data} syncId="anyId" margin={margin}>
        <CartesianGrid />
        <Typed.XAxis dataKey="label" />
        <Typed.YAxis width="auto" />
        <Typed.Tooltip />
        <Typed.Area type="monotone" dataKey="y" animationBegin={200} animationDuration={1300} />
        <ZoomAndPan />
      </Typed.AreaChart>

      <Typed.AreaChart style={wideChartStyle} responsive data={data} syncId="anyId" margin={margin}>
        <CartesianGrid />
        <Typed.XAxis dataKey="label" />
        <Typed.YAxis width="auto" />
        <Typed.Tooltip />
        <Typed.Area
          type="monotone"
          dataKey="z"
          strokeWidth={4}
          strokeDasharray="16 16"
          animationBegin={400}
          animationDuration={1100}
        />
        <ZoomAndPan />
      </Typed.AreaChart>
    </div>
  );
};

export default SynchronizedAreaChart;
