import {
  BarChart,
  Bar,
  Brush,
  ReferenceLine,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AnimationMatchByProp,
  BarRectangleItem,
  createHorizontalChart,
  DataIndexRange,
  Margin,
} from 'recharts';
import { generateMockData, MockDataType, RechartsDevtools } from '@recharts/devtools';
import { CSSProperties, useState } from 'react';

// #region Sample data
const data: ReadonlyArray<MockDataType> = generateMockData(40, 7843);
const Typed = createHorizontalChart<MockDataType>()({
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Brush,
});

// Custom animation matching function for more natural feeling animations
const animationMatch: AnimationMatchByProp<BarRectangleItem<MockDataType>> = item => item.payload?.label ?? '';
const chartStyle: CSSProperties = { width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 };
const margin: Margin = {
  top: 5,
  right: 0,
  left: 0,
  bottom: 5,
};
const legendWrapperStyle: CSSProperties = { lineHeight: '40px' };

// #endregion
const BrushBarChart = () => {
  const [lastDrag, setLastDrag] = useState<DataIndexRange>();

  return (
    <>
      <Typed.BarChart style={chartStyle} responsive data={data} margin={margin}>
        <CartesianGrid />
        <Typed.XAxis dataKey="label" />
        <Typed.YAxis width="auto" niceTicks="snap125" />
        <Tooltip />
        <Legend position="top" wrapperStyle={legendWrapperStyle} />
        <ReferenceLine y={0} />
        <Typed.Brush dataKey="label" height={30} stroke="#8884d8" onDragEnd={setLastDrag} />
        <Typed.Bar dataKey="x" animationMatchBy={animationMatch} />
        <Typed.Bar dataKey="y" animationMatchBy={animationMatch} />
        <RechartsDevtools />
      </Typed.BarChart>
      {lastDrag && (
        <output>
          Last drag selected {data[lastDrag.startIndex]?.label} to {data[lastDrag.endIndex]?.label}
        </output>
      )}
    </>
  );
};

export default BrushBarChart;
