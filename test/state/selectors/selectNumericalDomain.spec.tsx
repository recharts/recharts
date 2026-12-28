import React from 'react';
import { RechartsRootState } from '../../../src/state/store';
import { selectNumericalDomain } from '../../../src/state/selectors/axisSelectors';
import { defaultAxisId } from '../../../src/state/cartesianAxisSlice';
import {
  assertStableBetweenRenders,
  shouldReturnFromInitialState,
  shouldReturnUndefinedOutOfContext,
} from '../../helper/selectorTestHelpers';
import { createSelectorTestCase } from '../../helper/createSelectorTestCase';
import { Area, AreaChart, Bar, BarChart, XAxis, YAxis } from '../../../src';
import { PageData } from '../../_data';

describe('selectNumericalDomain', () => {
  const selector = (state: RechartsRootState) => selectNumericalDomain(state, 'xAxis', defaultAxisId, false);

  shouldReturnUndefinedOutOfContext(selector);
  shouldReturnFromInitialState(selector, undefined);

  it('should be stable between renders', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart data={PageData} width={100} height={100}>
        <Bar dataKey="uv" />
        <XAxis dataKey="name" />
        {children}
      </BarChart>
    ));

    assertStableBetweenRenders(renderTestCase, selector);
  });

  describe('when values are ranges', () => {
    const selectYAxisDomain = (state: RechartsRootState) => selectNumericalDomain(state, 'yAxis', defaultAxisId, false);

    const descending = [
      { name: 'a', range: [95, 67] },
      { name: 'b', range: [30, 13] },
    ];
    const negativeDescending = [
      { name: 'a', range: [-12, -95] },
      { name: 'b', range: [-5, -11] },
    ];

    it.each([
      { name: 'positive', data: descending, expected: [13, 95] },
      { name: 'negative', data: negativeDescending, expected: [-95, -5] },
    ])('should include both ends of descending $name ranges in a Bar', ({ data, expected }) => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <BarChart data={data} width={100} height={100}>
          <Bar dataKey="range" />
          <XAxis dataKey="name" />
          <YAxis domain={['dataMin', 'dataMax']} />
          {children}
        </BarChart>
      ));

      const { spy } = renderTestCase(selectYAxisDomain);
      expect(spy).toHaveBeenLastCalledWith(expected);
    });

    it('should include both ends of descending ranges in an Area', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <AreaChart data={descending} width={100} height={100}>
          <Area dataKey="range" />
          <XAxis dataKey="name" />
          <YAxis domain={['dataMin', 'dataMax']} />
          {children}
        </AreaChart>
      ));

      const { spy } = renderTestCase(selectYAxisDomain);
      expect(spy).toHaveBeenLastCalledWith([13, 95]);
    });
  });
});
