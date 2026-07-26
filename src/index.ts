/** Returns false on the first non-matching value and stops consuming. */
export function every<T>(
  iterable: Iterable<T>,
  predicate: (value: T, index: number) => boolean,
): boolean {
  let index = 0;
  for (const value of iterable) {
    if (!predicate(value, index)) return false;
    index += 1;
  }
  return true;
}
