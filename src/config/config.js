/** API base para llamadas HTTP desde el frontend (Vite: prefijo VITE_). */
export const servidor = import.meta.env.VITE_API_HOST ?? 'localhost';
export const port = Number(import.meta.env.VITE_API_PORT ?? 3001);
