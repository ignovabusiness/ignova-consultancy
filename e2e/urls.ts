/** Where the two test sites are served (e2e/sites.mjs): E2E_PORT and the port after it, 3300 and 3301 by default. */
export const PORT = Number(process.env.E2E_PORT ?? 3300);
export const REAL = `http://localhost:${PORT}`;
export const SAMPLE = `http://localhost:${PORT + 1}`;
