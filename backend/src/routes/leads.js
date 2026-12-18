import { Router } from "express";
import { validateLead } from "../validators/lead.js";

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

// Convierte "3" en 3. Devuelve null si no es un entero (por ejemplo "abc" o "1.5").
function toInt(value) {
  return /^\d+$/.test(String(value)) ? Number(value) : null;
}

export function createLeadsRouter(leadRepository) {
  const router = Router();

  // POST /api/leads -> crea un lead
  router.post("/", async (req, res) => {
    const { errors, data } = validateLead(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ errors });
    }
    const lead = await leadRepository.create(data);
    res.status(201).json(lead);
  });

  // GET /api/leads?page=1&limit=10 -> lista paginada
  router.get("/", async (req, res) => {
    const page = req.query.page === undefined ? 1 : toInt(req.query.page);
    const limit = req.query.limit === undefined ? DEFAULT_LIMIT : toInt(req.query.limit);

    const errors = {};
    if (page === null || page < 1) errors.page = "page must be an integer >= 1";
    if (limit === null || limit < 1 || limit > MAX_LIMIT) errors.limit = `limit must be an integer between 1 and ${MAX_LIMIT}`;
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ errors });
    }

    const { data, total } = await leadRepository.list({ page, limit });
    res.json({ data, page, limit, total });
  });

  // GET /api/leads/:id -> un lead
  router.get("/:id", async (req, res) => {
    const id = toInt(req.params.id);
    if (id === null || id < 1) {
      return res.status(400).json({ error: "Invalid id" });
    }
    const lead = await leadRepository.findById(id);
    if (!lead) {
      return res.status(404).json({ error: "Lead not found" });
    }
    res.json(lead);
  });

  return router;
}
