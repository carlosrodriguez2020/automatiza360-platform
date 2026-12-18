// Repositorio FALSO en memoria, con la misma interfaz que el real.
// Se usa en los tests de las rutas para no depender de PostgreSQL: rápidos y sin Docker.
export function createFakeLeadRepository(initial = []) {
  const leads = [...initial];
  let nextId = leads.reduce((max, l) => Math.max(max, l.id), 0) + 1;

  return {
    async create({ name, email, message, subscribed }) {
      const lead = { id: nextId++, name, email, message, score: null, subscribed, createdAt: new Date().toISOString() };
      leads.unshift(lead); // los más nuevos primero, igual que el ORDER BY real
      return lead;
    },

    async list({ page, limit }) {
      const start = (page - 1) * limit;
      return { data: leads.slice(start, start + limit), total: leads.length };
    },

    async findById(id) {
      return leads.find((l) => l.id === id) ?? null;
    },
  };
}
