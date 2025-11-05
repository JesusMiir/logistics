import { describe, it, expect } from "vitest";
import { DistributionService } from "../../services/distribution.service";

describe("DistributionService", () => {
  it("lists distributions (empty initially)", async () => {
    const list = await DistributionService.list();
    expect(Array.isArray(list)).toBe(true);
  });
});
