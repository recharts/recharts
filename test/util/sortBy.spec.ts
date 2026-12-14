import { describe, it, expect } from 'vitest';
import compatSortBy from 'es-toolkit/compat/sortBy';
import { sortBy } from '../../src/util/sortBy';

const symbol = Symbol('s');

const items = [
  { id: 1, value: 3, name: 'b', nested: { x: 2 } },
  { id: 2, value: undefined, name: 'a', nested: { x: 1 } },
  { id: 3, value: 1, name: 'c', nested: {} },
  { id: 4, value: null, name: 'a', nested: { x: 3 } },
  { id: 5, value: NaN, name: 'd', nested: { x: 0 } },
  { id: 6, value: 1, name: 'a', nested: { x: 1 } },
  { id: 7, value: '2', name: 'e', nested: { x: '1' } },
  { id: 8, value: symbol, name: 'f', nested: null },
  { id: 9, value: 3, name: 'b', nested: { x: 2 } },
];

const ids = (array: ReadonlyArray<{ id: number }>) => array.map(item => item.id);

describe('sortBy', () => {
  it('should return an empty array for null and undefined', () => {
    expect(sortBy(null, 'value')).toEqual([]);
    expect(sortBy(undefined, 'value')).toEqual([]);
  });

  it('should not change the input array', () => {
    const input = [3, 1, 2];
    const result = sortBy(input, n => n);
    expect(result).toEqual([1, 2, 3]);
    expect(input).toEqual([3, 1, 2]);
    expect(result).not.toBe(input);
  });

  it.each([
    ['a property name', 'value'],
    ['another property name', 'name'],
    ['a property path', 'nested.x'],
    ['a missing property', 'missing'],
    ['an empty string', ''],
  ])('should order the same as lodash when sorting by %s', (_, criterion) => {
    expect(ids(sortBy(items, criterion))).toEqual(ids(compatSortBy(items, criterion)));
  });

  it('should order the same as lodash when sorting by a function', () => {
    const criterion = (item: (typeof items)[number]) => item.value;
    expect(ids(sortBy(items, criterion))).toEqual(ids(compatSortBy(items, criterion)));
  });

  it('should order the same as lodash with several criteria', () => {
    const criteria = ['name', (item: (typeof items)[number]) => item.id * -1];
    expect(ids(sortBy(items, criteria))).toEqual(ids(compatSortBy(items, criteria)));
  });

  it('should keep the original order of equal items', () => {
    expect(ids(sortBy(items, 'name'))).toEqual([2, 4, 6, 1, 9, 3, 5, 7, 8]);
  });

  it('should skip the function for null and undefined items, like lodash', () => {
    const input = [2, null, 1, undefined];
    const criterion = (n: number | null | undefined) => n?.toFixed();
    expect(sortBy(input, criterion)).toEqual(compatSortBy(input, criterion));
  });
});
