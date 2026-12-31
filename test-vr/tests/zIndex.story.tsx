import * as React from 'react';
import { Area, Bar, Brush, CartesianGrid, ComposedChart, Line, Tooltip, XAxis, YAxis } from '../../src';
import { PageData } from '../../test/_data';

export const BarAndLineWithoutZIndex = () => {
  return (
    <ComposedChart width={500} height={300} data={PageData} style={{ backgroundColor: '#F8F3FF' }}>
      <Line
        type="natural"
        dataKey="uv"
        stroke="#FFB3AB"
        strokeWidth={3}
        label={{ fill: '#2B2B2B' }}
        isAnimationActive={false}
      />
      <Bar
        dataKey="uv"
        fill="#C8B6FF"
        background
        label={{ fill: '#2B2B2B', position: 'insideBottom' }}
        isAnimationActive={false}
      />
      <Tooltip defaultIndex={1} />
      <CartesianGrid verticalFill={['#ccc', '#aaa']} />
      <YAxis dataKey="uv" fill="#C8B6FF" />
      <XAxis dataKey="name" fill="#FFDFBA" />
    </ComposedChart>
  );
};

export const BrushOverPlot = ({ zIndex }: { zIndex: number }) => {
  return (
    <ComposedChart width={500} height={300} data={PageData}>
      <XAxis dataKey="name" />
      <YAxis />
      <Bar dataKey="uv" fill="#C8B6FF" isAnimationActive={false} />
      <Line dataKey="pv" stroke="#FF6F61" strokeWidth={3} isAnimationActive={false} />
      <Brush dataKey="name" y={120} height={60} startIndex={1} endIndex={4} zIndex={zIndex} alwaysShowText>
        <Area dataKey="uv" fill="#2A9D8F" stroke="#2A9D8F" isAnimationActive={false} />
      </Brush>
    </ComposedChart>
  );
};
