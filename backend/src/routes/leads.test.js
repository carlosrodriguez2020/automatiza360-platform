import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "../app.js";
import { createFakeLeadRepository } from "../testing/fakeLeadRepository.js";

const validLead = { name: "Laura Martínez", email: "laura@empresa.com", message: "Hola", subscribed: true };

let app;
beforeEach(() => {
  // Repositorio vacío y nuevo en cada test: los tests no se influyen entre sí.
  app = createApp({ leadRepository: createFakeLeadRepository() });
});

describe("POST /api/leads", () => {
  it("creates a lead and responds 201", async () => {
    const res = await request(app).post("/api/leads").send(validLead);

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ id: 1, name: "Laura Martínez", email: "laura@empresa.com", message: "Hola", subscribed: true, score: null });
    expect(res.body.createdAt).toBeDefined();
  });

  it("applies defaults when optional fields are missing", async () => {
    const res = await request(app).post("/api/leads").send({ name: "Pedro", email: "pedro@x.com" });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ message: null, subscribed: false });
  });

  it("responds 400 with one error per invalid field", async () => {
    const res = await request(app).post("/api/leads").send({ name: "", email: "nope" });

    expect(res.status).toBe(400);
    expect(Object.keys(res.body.errors).sort()).toEqual(["email", "name"]);
  });

  it("responds 400 when the body is empty", async () => {
    const res = await request(app).post("/api/leads");

    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty("name");
    expect(res.body.errors).toHaveProperty("email");
  });

  it("does not create anything when validation fails", async () => {
    await request(app).post("/api/leads").send({ name: "x", email: "bad" });
    const list = await request(app).get("/api/leads");

    expect(list.body.total).toBe(0);
  });
});

describe("GET /api/leads", () => {
  it("responds with an empty page when there are no leads", async () => {
    const res = await request(app).get("/api/leads");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: [], page: 1, limit: 10, total: 0 });
  });

  it("lists leads newest first", async () => {
    await request(app).post("/api/leads").send({ ...validLead, name: "First" });
    await request(app).post("/api/leads").send({ ...validLead, name: "Second" });

    const res = await request(app).get("/api/leads");

    expect(res.body.total).toBe(2);
    expect(res.body.data.map((l) => l.name)).toEqual(["Second", "First"]);
  });

  it("paginates with page and limit", async () => {
    for (let i = 1; i <= 5; i++) {
      await request(app).post("/api/leads").send({ ...validLead, name: `Lead ${i}` });
    }

    const res = await request(app).get("/api/leads?page=2&limit=2");

    expect(res.body).toMatchObject({ page: 2, limit: 2, total: 5 });
    expect(res.body.data.map((l) => l.name)).toEqual(["Lead 3", "Lead 2"]);
  });

  it.each([
    ["page=0", "page"],
    ["page=abc", "page"],
    ["page=-1", "page"],
    ["limit=0", "limit"],
    ["limit=51", "limit"],
    ["limit=1.5", "limit"],
  ])("responds 400 for %s", async (query, field) => {
    const res = await request(app).get(`/api/leads?${query}`);

    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty(field);
  });

  it("accepts limit=50 (upper limit)", async () => {
    const res = await request(app).get("/api/leads?limit=50");

    expect(res.status).toBe(200);
  });
});

describe("GET /api/leads/:id", () => {
  it("returns the lead", async () => {
    await request(app).post("/api/leads").send(validLead);

    const res = await request(app).get("/api/leads/1");

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ id: 1, email: "laura@empresa.com" });
  });

  it("responds 404 when the lead does not exist", async () => {
    const res = await request(app).get("/api/leads/999");

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "Lead not found" });
  });

  it.each(["abc", "0", "-5", "1.5"])("responds 400 for invalid id %j", async (id) => {
    const res = await request(app).get(`/api/leads/${id}`);

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "Invalid id" });
  });
});
