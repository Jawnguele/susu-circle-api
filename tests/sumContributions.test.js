import { describe, expect, it } from "vitest";
import { sumContributions } from "../utils/sumContributions.js";

describe("sumContributions", () => {
  it("adds the amounts", () => {
    expect(sumContributions([{ amount: 200 }, { amount: 50 }])).toBe(250);
  });
  it("is 0 for an empty list", () => {
    expect(sumContributions([])).toBe(0);
  });
  it("is exact with pesewas", () => {
    expect(sumContributions([{ amount: 0.1 }, { amount: 0.2 }])).toBe(0.3);
  });
});
