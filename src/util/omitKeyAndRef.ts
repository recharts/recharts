/**
 * Removes `key` and `ref` from props that include the fields of a data entry.
 *
 * React reserves both names. A `ref` string from the data makes React throw, which unmounts the whole chart,
 * and a `key` replaces the key that Recharts sets. The data entry itself, with both fields, stays available
 * through `payload` and in the event handlers.
 *
 * @param props props that include a data entry; not modified
 * @returns props that are safe to spread on a React element
 */
export function omitKeyAndRef<T extends object>(props: T): T {
  if (!('key' in props) && !('ref' in props)) {
    return props;
  }
  const result = { ...props };
  Reflect.deleteProperty(result, 'key');
  Reflect.deleteProperty(result, 'ref');
  return result;
}
