import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "./app.js";
import { createFakeLeadRepository } from "./testing/fakeLeadRepository.js";

const app = createApp({ leadRepository: createFakeLeadRepository() });

describe("GET /api/health", () => {
  it("responds 200 with status ok", async () => {
    const res = await request(app).get("/api/health");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });
});

describe("unknown routes and bad requests", () => {
  it("responds 404 in JSON for an unknown route", async () => {
    const res = await request(app).get("/api/nope");

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "Not found" });
  });

  it("responds 400 for malformed JSON", async () => {
    const res = await request(app)
      .post("/api/leads")
      .set("Content-Type", "application/json")
      .send('{"name": "broken"');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "Invalid JSON" });
  });
});
