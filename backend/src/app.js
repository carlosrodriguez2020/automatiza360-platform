import express from "express";
import cors from "cors";

// createApp() arma la aplicación SIN levantar el servidor.
// Separarlo de server.js permite que los tests (Supertest) usen la app sin abrir un puerto.
export function createApp() {
  const app = express();

  app.use(cors());          // permite que el frontend (otro puerto) llame a esta API
  app.use(express.json());  // convierte el body JSON en req.body

  app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" });
  });

  return app;
}
