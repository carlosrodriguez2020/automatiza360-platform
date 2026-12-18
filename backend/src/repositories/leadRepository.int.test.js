// TEST DE INTEGRACIÓN: usa la base de datos PostgreSQL REAL (Docker debe estar corriendo).
// Se ejecuta con:  npm run test:integration
// Solo toca filas con email "@itest.local" y las borra al terminar.
import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import { createPool } from "../db/pool.js";
import { createLeadRepository } from "./leadRepository.js";

let pool;
let repo;

const lead = (overrides = {}) => ({ name: "Test User", email: "user@itest.local", message: null, subscribed: false, ...overrides });

const cleanup = () => pool.query("DELETE FROM leads WHERE email LIKE '%@itest.local'");

beforeAll(() => {
  pool = createPool();
  repo = createLeadRepository(pool);
});

beforeEach(cleanup);

afterAll(async () => {
  await cleanup();
  await pool.end();
});

describe("leadRepository (PostgreSQL)", () => {
  it("creates a lead and returns it with id, defaults and camelCase fields", async () => {
    const created = await repo.create(lead({ name: "María", message: "Hola", subscribed: true }));

    expect(created.id).toBeGreaterThan(0);
    expect(created).toMatchObject({ name: "María", email: "user@itest.local", message: "Hola", subscribed: true, score: null });
    expect(new Date(created.createdAt).getTime()).not.toBeNaN();
  });

  it("really persists the row in the database (verified with plain SQL)", async () => {
    const created = await repo.create(lead({ email: "persist@itest.local" }));

    const { rows } = await pool.query("SELECT name, email FROM leads WHERE id = $1", [created.id]);

    expect(rows).toEqual([{ name: "Test User", email: "persist@itest.local" }]);
  });

  it("stores SQL-injection-like text as plain text and keeps the table", async () => {
    const evil = "Robert'); DROP TABLE leads;--";

    const created = await repo.create(lead({ name: evil, email: "evil@itest.local" }));
    const found = await repo.findById(created.id);

    expect(found.name).toBe(evil);
    const { rows } = await pool.query("SELECT to_regclass('public.leads') AS t");
    expect(rows[0].t).not.toBeNull(); // la tabla sigue existiendo
  });

  it("stores accents, quotes and 1000-character messages", async () => {
    const message = "¿Cuánto cuesta? \"automatización\" & CRM " + "x".repeat(900);

    const created = await repo.create(lead({ email: "chars@itest.local", message }));

    expect((await repo.findById(created.id)).message).toBe(message);
  });

  it("findById returns null when the lead does not exist", async () => {
    expect(await repo.findById(2147483647)).toBeNull();
  });

  it("list returns newest first and respects limit and offset", async () => {
    const a = await repo.create(lead({ name: "A", email: "a@itest.local" }));
    const b = await repo.create(lead({ name: "B", email: "b@itest.local" }));
    const c = await repo.create(lead({ name: "C", email: "c@itest.local" }));

    const page1 = await repo.list({ page: 1, limit: 2 });
    const page2 = await repo.list({ page: 2, limit: 2 });

    // Hay más filas en la tabla (seed.sql), así que solo comprobamos el orden relativo de las nuestras.
    expect(page1.data).toHaveLength(2);
    expect(page1.data[0].id).toBe(c.id);
    expect(page1.data[1].id).toBe(b.id);
    expect(page2.data[0].id).toBe(a.id);
    expect(page1.total).toBeGreaterThanOrEqual(3);
  });

  it("rejects a name longer than 100 characters (database constraint)", async () => {
    await expect(repo.create(lead({ name: "A".repeat(101), email: "long@itest.local" }))).rejects.toThrow();
  });
});
