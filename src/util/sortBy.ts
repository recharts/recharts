import get from 'es-toolkit/compat/get';

/**
 * Picks the value to sort by: a function of the item, or a property name or path such as `'value'` or `'payload.x'`.
 */
type SortCriterion<T> = ((item: T) => unknown) | string | number;

/**
 * Same order as lodash: plain values first, then symbols, `null`, `undefined` and `NaN`.
 */
function getPriority(value: unknown): number {
  if (typeof value === 'symbol') {
    return 1;
  }
  if (value === null) {
    return 2;
  }
  if (value === undefined) {
    return 3;
  }
  if (typeof value === 'number' && Number.isNaN(value)) {
    return 4;
  }
  return 0;
}

function compareValues(a: unknown, b: unknown): number {
  if (a === b) {
    return 0;
  }
  const aPriority = getPriority(a);
  const bPriority = getPriority(b);
  if (aPriority === 0 && bPriority === 0) {
    // @ts-expect-error lodash compares mixed values with < and > too, so we keep that behaviour
    if (a < b) {
      return -1;
    }
    // @ts-expect-error same as above
    if (a > b) {
      return 1;
    }
  }
  return aPriority - bPriority;
}

function getSortValue<T>(item: T, criterion: SortCriterion<T>): unknown {
  if (item == null) {
    return undefined;
  }
  return typeof criterion === 'function' ? criterion(item) : get(item, criterion);
}

/**
 * Returns a new array sorted ascending by one or more criteria, without changing the input.
 * Ties keep their original order, and values are ordered the same way as lodash's `sortBy`,
 * which Recharts used before, so `itemSorter` props behave as they did.
 *
 * Unlike lodash, it does not accept objects or `[key, value]` pairs as criteria.
 *
 * @param items the array to sort; `null` and `undefined` give an empty array
 * @param criteria a criterion, or an array of them where later ones break ties of earlier ones
 * @returns a new sorted array
 */
export function sortBy<T>(
  items: ReadonlyArray<T> | null | undefined,
  criteria: SortCriterion<T> | ReadonlyArray<SortCriterion<T>>,
): T[] {
  if (items == null) {
    return [];
  }
  const criteriaList: ReadonlyArray<SortCriterion<T>> = Array.isArray(criteria) ? criteria : [criteria];
  return items
    .map(item => ({ item, values: criteriaList.map(criterion => getSortValue(item, criterion)) }))
    .sort((a, b) => {
      for (let i = 0; i < a.values.length; i++) {
        const result = compareValues(a.values[i], b.values[i]);
        if (result !== 0) {
          return result;
        }
      }
      return 0;
    })
    .map(({ item }) => item);
}
