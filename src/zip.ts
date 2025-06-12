export function zip<A, B>(a: A[], b: B[]): [A, B][] {
  const len = Math.min(a.length, b.length);
  return Array.from({ length: len }, (_, i) => [a[i], b[i]]);
}

export function unzip<A, B>(pairs: [A, B][]): [A[], B[]] {
  return [pairs.map(p => p[0]), pairs.map(p => p[1])];
}
