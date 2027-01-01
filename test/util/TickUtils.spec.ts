import { findTickByIndex, isVisible } from '../../src/util/TickUtils';
import { TickItem } from '../../src/util/types';

describe('isVisible', () => {
  test.each([
    { sign: 1, position: 50, size: 10, start: 0, end: 100 },
    { sign: 1, position: 50, size: 50, start: 0, end: 100 },
    { sign: 1, position: 50, size: 100, start: 0, end: 100 },
    { sign: 0, position: 50, size: 10, start: 0, end: 100 },
    { sign: 0, position: 50, size: 50, start: 0, end: 100 },
    { sign: 0, position: 50, size: 100, start: 0, end: 100 },
  ])('is returns true if tick is inside limits: (%o)', ({ sign, position, size, start, end }) => {
    expect(isVisible(sign, position, () => size, start, end)).toBeTruthy();
  });

  test.each([
    { sign: -1, position: 50, size: 10, start: 0, end: 100 },
    { sign: -1, position: 50, size: 50, start: 0, end: 100 },
    { sign: -1, position: 50, size: 100, start: 0, end: 100 },
    { sign: 1, position: 50, size: 101, start: 0, end: 100 },
    { sign: 1, position: 10, size: 10_000, start: 50, end: 100 },
    { sign: 1, position: 110, size: 10_000, start: 50, end: 100 },
    { sign: -1, position: 50, size: 101, start: 0, end: 100 },
    { sign: -1, position: 10, size: 10_000, start: 50, end: 100 },
    { sign: -1, position: 110, size: 10_000, start: 50, end: 100 },
  ])('is returns false if tick is outside limits: (%o)', ({ sign, position, size, start, end }) => {
    expect(isVisible(sign, position, () => size, start, end)).toBeFalsy();
  });
});

describe('findTickByIndex', () => {
  const createTicks = (indexes: ReadonlyArray<number>): ReadonlyArray<TickItem> =>
    indexes.map(index => ({ index, coordinate: index * 10, value: `tick ${index}` }));

  it('should find ticks by their index when some indexes have no tick', () => {
    const ticks = createTicks([0, 2, 5]);
    expect(findTickByIndex(ticks, 0)).toBe(ticks[0]);
    expect(findTickByIndex(ticks, 2)).toBe(ticks[1]);
    expect(findTickByIndex(ticks, 5)).toBe(ticks[2]);
  });

  it.each([1, 3, 6, -1, NaN])('should return undefined for index %s that has no tick', index => {
    expect(findTickByIndex(createTicks([0, 2, 5]), index)).toBe(undefined);
  });

  it('should return undefined when there are no ticks', () => {
    expect(findTickByIndex(undefined, 0)).toBe(undefined);
    expect(findTickByIndex([], 0)).toBe(undefined);
  });

  it('should not reuse the ticks of another array', () => {
    const before = createTicks([1, 2]);
    const after = createTicks([1, 2]);
    expect(findTickByIndex(before, 1)).toBe(before[0]);
    expect(findTickByIndex(after, 1)).toBe(after[0]);
  });

  it('should scan the ticks only once for many indexes', () => {
    const ticks = createTicks([3, 4, 5]);
    const map = vi.spyOn(ticks, 'map');
    const find = vi.spyOn(ticks, 'find');
    [0, 1, 2, 3, 4, 5].forEach(index => findTickByIndex(ticks, index));
    expect(map).toHaveBeenCalledTimes(1);
    expect(find).not.toHaveBeenCalled();
  });
});
