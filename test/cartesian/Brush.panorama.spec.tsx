import React from 'react';
import { describe, it } from 'vitest';
import { Bar, BarChart, Brush, Line, LineChart } from '../../src';
import { RechartsRootState } from '../../src/state/store';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { expectLastCalledWith } from '../helper/expectLastCalledWith';

const data = [{ v: 1 }, { v: 2 }, { v: 3 }];

describe('Brush with a panorama chart', () => {
  const renderTestCase = createSelectorTestCase(({ children }) => (
    <BarChart
      width={400}
      height={300}
      data={data}
      barGap={17}
      barCategoryGap="30%"
      syncId="abc"
      stackOffset="expand"
      throttleDelay={50}
      throttledEvents={['mousemove']}
    >
      <Bar dataKey="v" isAnimationActive={false} />
      <Brush>
        <LineChart>
          <Line dataKey="v" isAnimationActive={false} />
        </LineChart>
      </Brush>
      {children}
    </BarChart>
  ));

  it.each([
    ['barGap', 17],
    ['barCategoryGap', '30%'],
    ['syncId', 'abc'],
    ['stackOffset', 'expand'],
  ] as const)('should keep the main chart %s in the store', (key, expected) => {
    const { spy } = renderTestCase((state: RechartsRootState) => state.rootProps[key]);

    expectLastCalledWith(spy, expected);
  });

  it('should keep the main chart event settings in the store', () => {
    const { spy: delaySpy } = renderTestCase((state: RechartsRootState) => state.eventSettings.throttleDelay);
    expectLastCalledWith(delaySpy, 50);
  });

  it('should keep the main chart throttled events in the store', () => {
    const { spy } = renderTestCase((state: RechartsRootState) => state.eventSettings.throttledEvents);
    expectLastCalledWith(spy, ['mousemove']);
  });
});
