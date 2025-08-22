export function countBy<T>(arr: T[], keyFn: (item: T) => string | number): Record<string, number> {
  return arr.reduce((acc, item) => {
    const k = String(keyFn(item));
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
}
