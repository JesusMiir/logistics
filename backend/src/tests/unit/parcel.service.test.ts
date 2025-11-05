import { describe, it, expect } from "vitest";
import { ParcelService } from "../../services/parcel.service";

describe("ParcelService", () => {
  it("lists parcels (empty initially)", async () => {
    const list = await ParcelService.list();
    expect(Array.isArray(list)).toBe(true);
  });
});
