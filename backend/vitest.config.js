import { defineConfig } from "vitest/config";
import { loadEnv } from "vite";

// Carga las variables del .env de la raíz del proyecto (DB_USER, DB_PASSWORD, DB_NAME)
// para que los tests de integración puedan conectarse a PostgreSQL.
export default defineConfig(({ mode }) => ({
  test: {
    env: loadEnv(mode, "..", ""),
  },
}));
