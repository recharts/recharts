import { describe, expect, it } from 'vitest';
import { combineTooltipEventType } from '../../../src/state/selectors/selectTooltipEventType';

describe('combineTooltipEventType', () => {
  it('uses the chart default when neither shared nor eventType is set', () => {
    expect(combineTooltipEventType(undefined, undefined, 'axis', ['axis', 'item'])).toBe('axis');
  });

  it('maps shared to axis or item', () => {
    expect(combineTooltipEventType(true, undefined, 'item', ['axis', 'item'])).toBe('axis');
    expect(combineTooltipEventType(false, undefined, 'axis', ['axis', 'item'])).toBe('item');
  });

  it('prefers eventType over shared', () => {
    expect(combineTooltipEventType(true, 'closest', 'axis', ['axis', 'closest'])).toBe('closest');
    expect(combineTooltipEventType(false, 'axis', 'axis', ['axis', 'item'])).toBe('axis');
  });

  it('uses the chart default when the chart does not allow the requested event type', () => {
    expect(combineTooltipEventType(undefined, 'closest', 'axis', ['axis', 'item'])).toBe('axis');
    expect(combineTooltipEventType(false, undefined, 'axis', ['axis'])).toBe('axis');
    expect(combineTooltipEventType(undefined, 'closest', 'axis', undefined)).toBe('axis');
  });
});
