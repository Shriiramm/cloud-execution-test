function assertNonEmpty(values: readonly number[], fn: string): void {
  if (values.length === 0) {
    throw new Error(`${fn}: cannot compute on an empty array`);
  }
}

export function mean(values: readonly number[]): number {
  assertNonEmpty(values, "mean");
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

export function median(values: readonly number[]): number {
  assertNonEmpty(values, "median");
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1]! + sorted[mid]!) / 2
    : sorted[mid]!;
}

/** Percentile with linear interpolation between closest ranks; p in [0, 100]. */
export function percentile(values: readonly number[], p: number): number {
  assertNonEmpty(values, "percentile");
  if (!Number.isFinite(p) || p < 0 || p > 100) {
    throw new Error(`percentile: p must be between 0 and 100, got ${p}`);
  }
  const sorted = [...values].sort((a, b) => a - b);
  const rank = (p / 100) * (sorted.length - 1);
  const lo = Math.floor(rank);
  const hi = Math.ceil(rank);
  const frac = rank - lo;
  return sorted[lo]! + (sorted[hi]! - sorted[lo]!) * frac;
}
