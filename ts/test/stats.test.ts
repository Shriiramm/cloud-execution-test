import { describe, it, expect } from "vitest";
import { mean, median, percentile } from "../src/stats";

describe("mean", () => {
  it("computes the mean", () => expect(mean([1, 2, 3, 4])).toBe(2.5));
  it("handles one value", () => expect(mean([7])).toBe(7));
  it("throws on empty", () => expect(() => mean([])).toThrow(/empty array/));
});

describe("median", () => {
  it("odd count", () => expect(median([3, 1, 2])).toBe(2));
  it("even count", () => expect(median([4, 1, 3, 2])).toBe(2.5));
  it("one value", () => expect(median([5])).toBe(5));
  it("does not mutate input", () => {
    const xs = [3, 1, 2];
    median(xs);
    expect(xs).toEqual([3, 1, 2]);
  });
  it("throws on empty", () => expect(() => median([])).toThrow(/empty array/));
});

describe("percentile", () => {
  const xs = [10, 20, 30, 40, 50];
  it("p=0 is the min", () => expect(percentile(xs, 0)).toBe(10));
  it("p=100 is the max", () => expect(percentile(xs, 100)).toBe(50));
  it("p=50 equals the median", () => expect(percentile(xs, 50)).toBe(30));
  it("interpolates linearly", () => expect(percentile(xs, 10)).toBeCloseTo(14));
  it("interpolates on even count", () => expect(percentile([1, 2, 3, 4], 50)).toBe(2.5));
  it("one value at any p", () => {
    expect(percentile([9], 0)).toBe(9);
    expect(percentile([9], 37)).toBe(9);
    expect(percentile([9], 100)).toBe(9);
  });
  it("throws on empty", () => expect(() => percentile([], 50)).toThrow(/empty array/));
  it("throws on out-of-range p", () => {
    expect(() => percentile(xs, -1)).toThrow(/between 0 and 100/);
    expect(() => percentile(xs, 101)).toThrow(/between 0 and 100/);
  });
});
