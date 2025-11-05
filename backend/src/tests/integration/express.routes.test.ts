import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "../../app";

describe("GET /api/express", () => {
  it("returns 200 and list", async () => {
    const res = await request(app).get("/api/express");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });
});
