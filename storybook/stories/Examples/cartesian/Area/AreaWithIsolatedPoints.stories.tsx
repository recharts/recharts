import React, { type ReactNode } from 'react';
import { Area, AreaChart, Dot, type DotItemDotProps, XAxis, YAxis } from '../../../../../src';

export default {
  title: 'Examples/cartesian/Area/Isolated Points',
};

const data = [
  { day: 'Jun 1', reading: 8 },
  { day: 'Jun 2', reading: null },
  { day: 'Jun 3', reading: 12 },
  { day: 'Jun 4', reading: 16 },
  { day: 'Jun 5', reading: null },
  { day: 'Jun 6', reading: 0 },
  { day: 'Jun 7', reading: null },
  { day: 'Jun 8', reading: 9 },
  { day: 'Jun 9', reading: 13 },
  { day: 'Jun 10', reading: null },
  { day: 'Jun 11', reading: 15 },
];

function renderIsolatedDot({ cx, cy, index, points, stroke }: DotItemDotProps): ReactNode {
  if (cx == null || cy == null) {
    return null;
  }

  // A missing neighbor, including either end of the series, has no y-coordinate.
  if (points[index - 1]?.y != null || points[index + 1]?.y != null) {
    return null;
  }

  return <Dot cx={cx} cy={cy} r={4} fill={stroke} />;
}

export const IsolatedPoints = {
  parameters: {
    docs: {
      description: {
        story:
          'Keep gaps in an area chart while showing a dot for each reading that has no immediate neighbor on either side.',
      },
    },
  },
  render: () => (
    <AreaChart width={640} height={300} data={data}>
      <XAxis dataKey="day" />
      <YAxis />
      <Area
        dataKey="reading"
        stroke="#2563eb"
        fill="#2563eb"
        fillOpacity={0.2}
        connectNulls={false}
        dot={renderIsolatedDot}
        isAnimationActive={false}
      />
    </AreaChart>
  ),
};
