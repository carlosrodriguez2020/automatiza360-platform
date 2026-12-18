// Repositorio de leads: el ÚNICO lugar que conoce el SQL de la tabla "leads".
// Las rutas no escriben SQL; piden cosas a este módulo (create, list, findById).
//
// IMPORTANTE: los valores SIEMPRE van como parámetros ($1, $2...), nunca pegados al texto del SQL.
// Así PostgreSQL los trata como datos y es imposible la inyección SQL
// (por ejemplo el nombre "Robert'); DROP TABLE leads;--" se guarda como texto inofensivo).

const COLUMNS = "id, name, email, message, score, subscribed, created_at";

// Convierte una fila de la base (snake_case) al formato de la API (camelCase).
function toLead(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    message: row.message,
    score: row.score,
    subscribed: row.subscribed,
    createdAt: row.created_at,
  };
}

export function createLeadRepository(pool) {
  return {
    async create({ name, email, message, subscribed }) {
      const { rows } = await pool.query(
        `INSERT INTO leads (name, email, message, subscribed)
         VALUES ($1, $2, $3, $4)
         RETURNING ${COLUMNS}`,
        [name, email, message, subscribed]
      );
      return toLead(rows[0]);
    },

    async list({ page, limit }) {
      const offset = (page - 1) * limit;
      const [data, count] = await Promise.all([
        pool.query(
          `SELECT ${COLUMNS} FROM leads
           ORDER BY created_at DESC, id DESC
           LIMIT $1 OFFSET $2`,
          [limit, offset]
        ),
        pool.query("SELECT COUNT(*)::int AS total FROM leads"),
      ]);
      return { data: data.rows.map(toLead), total: count.rows[0].total };
    },

    async findById(id) {
      const { rows } = await pool.query(`SELECT ${COLUMNS} FROM leads WHERE id = $1`, [id]);
      return rows[0] ? toLead(rows[0]) : null;
    },
  };
}
