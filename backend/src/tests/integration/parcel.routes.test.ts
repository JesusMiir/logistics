import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "../../app";

describe("GET /api/parcel", () => {
  it("returns 200 and list", async () => {
    const res = await request(app).get("/api/parcel");
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("success", true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});
