import React from 'react';
import { createSelectorTestCase } from '../../helper/createSelectorTestCase';
import { LineChart, Tooltip } from '../../../src';
import { TooltipSettingsState } from '../../../src/state/tooltipSlice';
import { expectLastCalledWith } from '../../helper/expectLastCalledWith';

describe('Tooltip state integration', () => {
  describe('with explicit settings', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart width={1} height={1}>
        <Tooltip
          shared
          eventType="closest"
          activationRadius={40}
          trigger="click"
          axisId="my-axis-id"
          active
          defaultIndex={4}
        />
        {children}
      </LineChart>
    ));

    test('should publish its settings to Redux store', () => {
      const { spy } = renderTestCase(state => state.tooltip.settings);
      const expected: TooltipSettingsState = {
        axisId: 'my-axis-id',
        shared: true,
        eventType: 'closest',
        activationRadius: 40,
        trigger: 'click',
        active: true,
        defaultIndex: '4',
      };
      expectLastCalledWith(spy, expected);
    });
  });

  describe('with default settings', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart width={1} height={1}>
        <Tooltip />
        {children}
      </LineChart>
    ));

    test('should publish its settings to Redux store', () => {
      const { spy } = renderTestCase(state => state.tooltip.settings);
      const expected: TooltipSettingsState = {
        active: undefined,
        axisId: 0,
        defaultIndex: undefined,
        shared: undefined,
        eventType: undefined,
        activationRadius: 24,
        trigger: 'hover',
      };
      expectLastCalledWith(spy, expected);
    });
  });

  describe('with implicit settings', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart width={1} height={1}>
        {children}
      </LineChart>
    ));

    test('should read initial settings from Redux store', () => {
      const { spy } = renderTestCase(state => state.tooltip.settings);
      const expected: TooltipSettingsState = {
        active: false,
        axisId: 0,
        defaultIndex: undefined,
        shared: undefined,
        eventType: undefined,
        activationRadius: 24,
        trigger: 'hover',
      };
      expectLastCalledWith(spy, expected);
    });
  });
});
