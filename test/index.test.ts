import { describe, expect, it, vi } from "vitest";

import { every } from "../src/index.js";

describe("every", () => {
  it("checks indexes and short-circuits", () => {
    const predicate = vi.fn<(value: number, index: number) => boolean>(
      (value: number, index: number) => value < 2 && index === 0,
    );
    expect(every([1, 2, 3], predicate)).toBe(false);
    expect(predicate).toHaveBeenCalledTimes(2);
  });
  it("returns true for all matches and empty input", () => {
    expect(every([1, 2], (value) => value > 0)).toBe(true);
    expect(every([], () => false)).toBe(true);
  });
});
