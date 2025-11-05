import { describe, it, expect } from "vitest";
import { estimateDeliveryDays } from "../../utils/deliveryEstimator";

describe("estimateDeliveryDays", () => {
  it("reduces days for express and adds for international", () => {
    expect(estimateDeliveryDays(5, true, true)).toBe(7);
  });
});
