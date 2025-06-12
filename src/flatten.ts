/**
 * Recursively flatten a nested array.
 */
export function flatten<T>(arr: (T | T[])[]): T[] {
  const result: T[] = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flatten(item as (T | T[])[]));
    } else {
      result.push(item);
    }
  }
  return result;
}
