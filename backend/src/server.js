import { createApp } from "./app.js";
import { createPool } from "./db/pool.js";
import { createLeadRepository } from "./repositories/leadRepository.js";

const PORT = process.env.PORT ?? 3000;

const pool = createPool();
const app = createApp({ leadRepository: createLeadRepository(pool) });

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
