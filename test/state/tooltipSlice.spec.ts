import { describe, expect, it } from 'vitest';
import { initialState, setSyncInteraction, tooltipReducer, TooltipSyncState } from '../../src/state/tooltipSlice';

describe('tooltipSlice', () => {
  describe('setSyncInteraction', () => {
    const syncInteraction: TooltipSyncState = {
      active: true,
      coordinate: { x: 10, y: 20 },
      dataKey: 'value',
      index: '1',
      label: 'Beta',
      sourceViewBox: { x: 0, y: 0, width: 100, height: 100 },
      graphicalItemId: undefined,
      activationCount: 2,
    };

    it('should keep the activation count when another chart clears the interaction', () => {
      const received = tooltipReducer(initialState, setSyncInteraction(syncInteraction));
      const cleared = tooltipReducer(
        received,
        setSyncInteraction({ ...syncInteraction, active: false, index: null, activationCount: undefined }),
      );
      expect(cleared.syncInteraction.active).toBe(false);
      expect(cleared.syncInteraction.activationCount).toBe(2);
    });

    it('should not modify the action because synchronised charts share it', () => {
      const received = tooltipReducer(initialState, setSyncInteraction(syncInteraction));
      const action = setSyncInteraction({ ...syncInteraction, index: '2', activationCount: 1 });
      const next = tooltipReducer(received, action);
      expect(next.syncInteraction.index).toBe('2');
      expect(next.syncInteraction.activationCount).toBe(2);
      expect(action.payload.activationCount).toBe(1);
    });
  });
});
