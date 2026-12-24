import { describe, it, expect } from 'vitest';
import { createRechartsStore } from '../../src/state/store';
import {
  addLegendPayload,
  LegendRegistration,
  removeLegend,
  removeLegendPayload,
  setLegend,
} from '../../src/state/legendSlice';
import { LegendPayload } from '../../src/component/DefaultLegendContent';

describe('legendSlice', () => {
  it('should add and remove legend payload from state', () => {
    const store = createRechartsStore();
    expect(store.getState().legend.payload).toHaveLength(0);

    const payload1: ReadonlyArray<LegendPayload> = [{ dataKey: 'key', value: 'value' }];
    const payload2: ReadonlyArray<LegendPayload> = [{ dataKey: 'key', value: 'value' }];
    store.dispatch(addLegendPayload(payload1));
    expect(store.getState().legend.payload).toHaveLength(1);

    store.dispatch(addLegendPayload(payload2));
    expect(store.getState().legend.payload).toHaveLength(2);

    store.dispatch(removeLegendPayload(payload1));
    expect(store.getState().legend.payload).toHaveLength(1);

    store.dispatch(removeLegendPayload(payload2));
    expect(store.getState().legend.payload).toHaveLength(0);

    store.dispatch(removeLegendPayload(payload1));
    expect(store.getState().legend.payload).toHaveLength(0);
  });

  it('should keep every legend separately, and remove only the one with matching ID', () => {
    const store = createRechartsStore();
    const top: LegendRegistration = {
      settings: { layout: 'horizontal', align: 'center', verticalAlign: 'top' },
      size: { width: 10, height: 20 },
    };
    const right: LegendRegistration = {
      settings: { layout: 'vertical', align: 'right', verticalAlign: 'middle' },
      size: { width: 30, height: 40 },
    };
    store.dispatch(setLegend({ id: 'a', ...top }));
    store.dispatch(setLegend({ id: 'b', ...right }));
    expect(store.getState().legend.legends).toEqual({ a: top, b: right });

    store.dispatch(removeLegend('a'));
    expect(store.getState().legend.legends).toEqual({ b: right });
  });
});
