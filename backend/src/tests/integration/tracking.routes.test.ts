import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "../../app";

describe("GET /api/tracking/parcel/:parcelId", () => {
  it("returns 200 and list for parcel", async () => {
    const res = await request(app).get(
      "/api/tracking/parcel/00000000-0000-0000-0000-000000000000"
    );
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});
