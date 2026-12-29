import * as React from 'react';
import { Bar, BarChart, BarStack, XAxis, YAxis } from '../../src';

const online = [
  { month: 'Jan', sales: 40 },
  { month: 'Feb', sales: 30 },
  { month: 'Mar', sales: 20 },
];

const inStore = [
  { month: 'Mar', sales: 25 },
  { month: 'Jan', sales: 15 },
  { month: 'Feb', sales: 35 },
];

// Has no February
const phone = [
  { month: 'Mar', sales: 15 },
  { month: 'Jan', sales: 20 },
];

/*
 * Each Bar lists the months in a different order, and one of them has no February.
 * The outer corners of each month must be rounded, and the edges between the segments must be straight.
 */
const stack = (
  <BarStack radius={20}>
    <Bar name="Online" data={online} dataKey="sales" fill="#8884d8" isAnimationActive={false} />
    <Bar name="In store" data={inStore} dataKey="sales" fill="#82ca9d" isAnimationActive={false} />
    <Bar name="Phone" data={phone} dataKey="sales" fill="#ffc658" isAnimationActive={false} />
  </BarStack>
);

export const BarStackWithOwnDataInDifferentOrder = () => (
  <BarChart width={500} height={300}>
    <XAxis dataKey="month" allowDuplicatedCategory={false} />
    <YAxis />
    {stack}
  </BarChart>
);

export const VerticalBarStackWithOwnDataInDifferentOrder = () => (
  <BarChart width={500} height={300} layout="vertical">
    <XAxis type="number" />
    <YAxis type="category" dataKey="month" allowDuplicatedCategory={false} />
    {stack}
  </BarChart>
);
