-- Se ejecuta automáticamente la primera vez que se crea el contenedor de Postgres.
CREATE TABLE IF NOT EXISTS leads (
    id         SERIAL PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(150) NOT NULL,
    message    TEXT,
    score      VARCHAR(10),            -- frio / templado / caliente (lo calculará el servicio Java)
    subscribed BOOLEAN NOT NULL DEFAULT FALSE,  -- ¿aceptó suscribirse a novedades?
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_leads_email ON leads (email);
