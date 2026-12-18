import express from "express";
import cors from "cors";
import { createLeadsRouter } from "./routes/leads.js";

// createApp() arma la aplicación SIN levantar el servidor y SIN crear la conexión a la base.
// Recibe el repositorio desde fuera (inyección de dependencias): en producción es el real
// (PostgreSQL) y en los tests puede ser uno falso en memoria.
export function createApp({ leadRepository }) {
  const app = express();

  app.use(cors());          // permite que el frontend (otro puerto) llame a esta API
  app.use(express.json());  // convierte el body JSON en req.body

  app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" });
  });

  app.use("/api/leads", createLeadsRouter(leadRepository));

  // Ruta inexistente -> 404 en JSON (en vez de la página HTML por defecto de Express)
  app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  // Manejo de errores: siempre responde JSON y nunca filtra detalles internos al cliente.
  // (los 4 parámetros son lo que identifica a Express este middleware como manejador de errores)
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
      return res.status(400).json({ error: "Invalid JSON" });
    }
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  });

  return app;
}
