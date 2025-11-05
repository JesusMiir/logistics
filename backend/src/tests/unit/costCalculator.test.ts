import { describe, it, expect } from "vitest";
import { calculateParcelCost } from "../../utils/costCalculator";

describe("calculateParcelCost", () => {
  it("computes cost with weight surcharge", () => {
    expect(calculateParcelCost(5, 3)).toBe(8);
  });
});
