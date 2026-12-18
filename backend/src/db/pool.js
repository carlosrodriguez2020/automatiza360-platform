import pg from "pg";

// Un "pool" es un grupo de conexiones a PostgreSQL que se reutilizan.
// Abrir una conexión por petición sería lento; el pool evita eso.
// Los valores salen de variables de entorno (el .env de la raíz), nunca van escritos en el código.
export function createPool() {
  return new pg.Pool({
    host: process.env.DB_HOST ?? "localhost",
    port: Number(process.env.DB_PORT ?? 5432),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });
}
