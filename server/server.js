import 'dotenv/config';
import { createApp } from './app.js';
import { poolPromise } from './db.js';

const app = createApp();
const PORT = process.env.PORT || 3001;

async function startServer() {
    try {
        const pool = await poolPromise;
        await pool.request().query('SELECT 1 AS ok');
        console.log('[DB] Conexion verificada correctamente.');

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en el puerto ${PORT}`);
            console.log(`Health DB: http://localhost:${PORT}/health/db`);
        });
    } catch (error) {
        console.error('[DB] No fue posible verificar la conexion a la base de datos:', error.message);
        process.exit(1);
    }
}

startServer();
