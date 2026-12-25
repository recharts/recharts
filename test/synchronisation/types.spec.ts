import { describe, expectTypeOf, it } from 'vitest';
import { MouseHandlerDataParam } from '../../src/synchronisation/types';
import { TooltipIndex } from '../../src/state/tooltipSlice';

describe('MouseHandlerDataParam', () => {
  it('types activeIndex and activeTooltipIndex as the string index that is actually delivered', () => {
    expectTypeOf<MouseHandlerDataParam['activeIndex']>().toEqualTypeOf<TooltipIndex | undefined>();
    expectTypeOf<MouseHandlerDataParam['activeTooltipIndex']>().toEqualTypeOf<TooltipIndex | undefined>();

    const delivered: MouseHandlerDataParam = {
      activeTooltipIndex: '0',
      isTooltipActive: true,
      activeIndex: '0',
      activeLabel: undefined,
      activeDataKey: undefined,
      activeCoordinate: undefined,
    };
    expectTypeOf(delivered.activeIndex).toEqualTypeOf<TooltipIndex | undefined>();

    const numericIndex: MouseHandlerDataParam = {
      // @ts-expect-error activeTooltipIndex is delivered as a string, never as a number
      activeTooltipIndex: 0,
      isTooltipActive: true,
      // @ts-expect-error activeIndex is delivered as a string, never as a number
      activeIndex: 0,
      activeLabel: undefined,
      activeDataKey: undefined,
      activeCoordinate: undefined,
    };
    expectTypeOf(numericIndex).toEqualTypeOf<MouseHandlerDataParam>();
  });
});
