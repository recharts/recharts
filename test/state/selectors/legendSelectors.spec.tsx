import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';

import { LegendRegistration } from '../../../src/state/legendSlice';
import { BarChart, Legend, LegendPayload } from '../../../src';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import {
  shouldReturnFromInitialState,
  shouldReturnUndefinedOutOfContext,
  useAppSelectorWithStableTest,
} from '../../helper/selectorTestHelpers';
import { selectAllLegends, selectLegendPayload } from '../../../src/state/selectors/legendSelectors';
import { Size } from '../../../src/util/types';

describe('selectAllLegends', () => {
  shouldReturnUndefinedOutOfContext(selectAllLegends);
  shouldReturnFromInitialState(selectAllLegends, {});

  it('should return settings and size of each Legend', () => {
    const legendsSpy = vi.fn();
    const Comp = (): null => {
      legendsSpy(useAppSelectorWithStableTest(selectAllLegends));
      return null;
    };
    mockGetBoundingClientRect({ width: 17, height: 71 });
    render(
      <BarChart width={100} height={100}>
        <Legend align="left" layout="vertical" verticalAlign="top" />
        <Legend position="right" offset={5} />
        <Comp />
      </BarChart>,
    );
    const size: Size = { width: 17, height: 71 };
    const lastLegends: Record<string, LegendRegistration> = legendsSpy.mock.lastCall?.[0];
    expect(Object.values(lastLegends)).toEqual([
      { settings: { align: 'left', layout: 'vertical', verticalAlign: 'top', position: undefined, offset: 0 }, size },
      {
        settings: { align: 'center', layout: 'vertical', verticalAlign: 'bottom', position: 'right', offset: 5 },
        size,
      },
    ]);
  });
});

describe('selectLegendPayload', () => {
  shouldReturnUndefinedOutOfContext(selectLegendPayload);
  shouldReturnFromInitialState(selectLegendPayload, []);

  it('should return Legend payload', () => {
    const legendPayloadSpy = vi.fn();
    const Comp = (): null => {
      const legend = useAppSelectorWithStableTest(selectLegendPayload);
      legendPayloadSpy(legend);
      return null;
    };
    mockGetBoundingClientRect({ width: 17, height: 71 });
    render(
      <BarChart width={100} height={100}>
        <Legend align="left" layout="vertical" verticalAlign="top" />
        <Comp />
      </BarChart>,
    );
    const expected: ReadonlyArray<LegendPayload> = [];
    expect(legendPayloadSpy).toHaveBeenLastCalledWith(expected);
    expect(legendPayloadSpy).toHaveBeenCalledTimes(1);
  });
});
