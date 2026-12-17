# CeereLite — Desarrollo y operación

## Requisitos

- Node.js 18+
- SQL Server accesible desde la máquina del backend
- npm (el proyecto usa `package-lock.json`)

## Configuración

1. Copia [`.env.example`](../.env.example) a `.env` en la raíz del proyecto.
2. Completa variables de base de datos (`DB_*`), `JWT_SECRET`, `SESSION_SECRET`.
3. Para el frontend en build/dev, define `VITE_API_HOST` y `VITE_API_PORT` si el API no está en `localhost:3001`.

## Comandos

| Comando | Descripción |
|--------|-------------|
| `npm install` | Dependencias |
| `npm run dev` | Frontend Vite (puerto por defecto 5173) |
| `npm run dev:server` o `npm run deve` | API Express con nodemon (`server/server.js`) |
| `npm start` | API en producción local (`node server/server.js`) |
| `npm run build` | Build del frontend a `dist/` |
| `npm run lint` | ESLint |
| `npm run test:smoke` | Smoke del API (`SKIP_SMOKE=1` en CI sin SQL Server; localmente omitir variable para pruebas con DB) |

Para ejecutar smoke reales contra la base de datos, no definas `SKIP_SMOKE` y asegúrate de tener `.env` válido.

## Salud del API

- `GET /health` — el servidor responde (no comprueba SQL Server).
- `GET /health/db` — ejecuta `SELECT 1` en el pool; si ves `db: true` y `catalog` con el nombre de tu BD, la conexión activa es correcta. Si falla, respuesta `503` con `error`.

## Estructura breve

- `src/` — React (Vite)
- `server/` — Express, rutas en `server/routes/`
- Variables públicas del cliente: solo prefijo `VITE_*` (Vite)

## Notas

- Rutas estáticas de imágenes: `STATIC_IMAGES_PATH` (debe existir en disco para montar `/images`).
- Llamadas internas del servidor a sí mismo: `INTERNAL_API_BASE_URL` (por defecto `http://127.0.0.1:<PORT>`).
