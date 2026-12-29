import React, { useState } from 'react';
import { Args, StoryObj } from '@storybook/react-vite';
import {
  ComposedChart,
  Area,
  ResponsiveContainer,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
  AreaChart,
  CartesianGrid,
} from '../../../../src';
import { pageData } from '../../data';
import { getStoryArgsFromArgsTypesObject } from '../../API/props/utils';
import { ComposedChartArgs } from '../../API/arg-types/ComposedChartArgs';

export default {
  component: ComposedChart,
};

export const AreaChartWithAccessibilityLayer: StoryObj = {
  render: (args: Args) => {
    return (
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart
          margin={{
            top: 20,
            right: 20,
            bottom: 20,
            left: 20,
          }}
          data={pageData}
        >
          <Area isAnimationActive={false} dataKey="uv" {...args} />
          {/* All further components are added to show the interaction with the Area properties */}
          <Legend />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>
    );
  },
  args: getStoryArgsFromArgsTypesObject(ComposedChartArgs),
  parameters: {
    docs: {
      description: {
        story: 'You can tab to this chart. From there, you can use the arrow keys to navigate along the chart.',
      },
    },
  },
};

export const AccessibleWithButton = {
  render: () => {
    const [toggle, setToggle] = useState(true);

    return (
      <div>
        <button type="button" onClick={() => setToggle(!toggle)}>
          Toggle Tooltip
        </button>

        <AreaChart
          width={500}
          height={400}
          data={pageData}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Area type="monotone" dataKey="uv" stackId="1" stroke="#8884d8" fill="#8884d8" />
          <Area type="monotone" dataKey="pv" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
          <Area type="monotone" dataKey="amt" stackId="1" stroke="#ffc658" fill="#ffc658" />
          {toggle && <Tooltip />}
        </AreaChart>
      </div>
    );
  },
  args: {},
};

export const ThrottledKeyboardNavigation: StoryObj = {
  render: () => (
    <div>
      <p>
        Press Right twice, then tab to the next chart and press Right. Only the focused chart should show a tooltip.
      </p>
      {['uv', 'pv'].map(dataKey => (
        <AreaChart
          key={dataKey}
          width={440}
          height={200}
          data={pageData}
          throttleDelay={1000}
          throttledEvents={['keydown']}
        >
          <XAxis dataKey="name" />
          <YAxis />
          <Area dataKey={dataKey} isAnimationActive={false} />
          <Tooltip isAnimationActive={false} />
        </AreaChart>
      ))}
    </div>
  ),
};
