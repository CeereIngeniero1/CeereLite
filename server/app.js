import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import session from 'express-session';
import jwt from 'jsonwebtoken';
import fs from 'fs';

import authRoutes from './routes/loginRoutes.js';
import infoEmpresaRoutes from './routes/infoEmpresaRoutes.js';

import listasAgendarCompromisosRoutes from './routes/Agenda/listasAgendarCompromisosRoutes.js';

import listasRoutes from './routes/Evolucion/listasRoutes.js';
import loadDataRoutes from './routes/Evolucion/loadDataRoutes.js';
import listasRipsRoutes from './routes/Evolucion/listasRipsRoutes.js';
import InsertRipsRoutes from './routes/Evolucion/InsertRipsRoutes.js';
import loadFechasRoutes from './routes/Evolucion/loadFechasRoutes.js';
import imagesRoutes from './routes/Evolucion/imagesRoutes.js';
import citasRoutes from './routes/Agenda/citasRoutes.js';
import evolucionesRoutes from './routes/Evolucion/evolucionesRoutes.js';
import listasRipsDefecto from './routes/Evolucion/listasRipsDefecto.js';
import EndPointsRipsDefectoRoutes from './routes/Evolucion/EndPointsRipsDefectoRoutes.js';
import CargarFormatos from './routes/Evolucion/Formatos/CargarFormatos.js';

import usuariosRoutes from './routes/usuariosRoutes.js';
import InsertarCompromisoRoutes from './routes/Agenda/InsertarCompromisoRoutes.js';

import EmpresaRoutes from './routes/Relacionador_Rips/EmpresaRoutes.js';
import infoPacientesRoutes from './routes/Relacionador_Rips/infoPacientesRoutes.js';
import descargarArchivosRIPSRoutes from './routes/Relacionador_Rips/descargarArchivosRIPSRoutes.js';
import descargarXMLSporAPIFacturatechRoutes from './routes/Relacionador_Rips/descargarXMLSporAPIFacturatechRoutes.js';

import DatosFactura from './routes/Facturacion/DatosFactura.js';
import InsertarFactura from './routes/Facturacion/InsertarFactura.js';
import CargarResoluciones from './routes/Facturacion/Resolucion/CargarResoluciones.js';
import CrearResolucion from './routes/Facturacion/Resolucion/CrearResolucion.js';
import ConsultarProductos from './routes/Facturacion/Productos/ConsultarProductos.js';

import CargarInformacionParaModalRoutes from './routes/Usuarios/CargarInformacionParaModalRoutes.js';

import ApiMinisterio from './routes/Api/ApiMinisterio.js';

import ConsultarParaEnvio from './routes/EnvioMinisterio/ConsultarParaEnvio.js';

import ListasRIPS from './routes/Evolucion/ListasRIPS/ListasRIPSRoutes.js';

import { poolPromise } from './db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'secretKey';
const SESSION_SECRET = process.env.SESSION_SECRET || 'secretKey';
const BODY_JSON_LIMIT = process.env.BODY_JSON_LIMIT || '10mb';
const STATIC_IMAGES_PATH = process.env.STATIC_IMAGES_PATH || 'C:/CeereSio/Foto Entidad';

/**
 * Factory para tests y para server.js (evita listen al importar).
 */
export function createApp() {
    const app = express();
    app.use(cors());
    app.use(bodyParser.json({ limit: BODY_JSON_LIMIT }));

    app.use(session({
        secret: SESSION_SECRET,
        resave: false,
        saveUninitialized: true,
        cookie: { secure: false }
    }));

    if (STATIC_IMAGES_PATH && fs.existsSync(STATIC_IMAGES_PATH)) {
        app.use('/images', express.static(STATIC_IMAGES_PATH));
    } else {
        console.warn('[server] STATIC_IMAGES_PATH no existe o no está definida; /images deshabilitado:', STATIC_IMAGES_PATH);
    }

    const authenticateToken = (req, res, next) => {
        const token = req.headers['authorization'];
        if (!token) {
            console.log('Token no proporcionado');
            return res.status(401).json({ error: 'Token no proporcionado' });
        }

        jwt.verify(token, JWT_SECRET, (err, user) => {
            if (err) {
                console.error('Error al verificar el token:', err.message);
                return res.status(403).json({ error: 'Token inválido' });
            }

            console.log('Token autenticado');
            req.user = user;
            next();
        });
    };

    app.get('/health', (req, res) => {
        res.status(200).json({ ok: true, service: 'ceerelite-api', ts: new Date().toISOString() });
    });

    app.get('/health/db', async (req, res) => {
        try {
            const pool = await poolPromise;
            await pool.request().query('SELECT 1 AS ok');
            res.status(200).json({
                ok: true,
                db: true,
                server: process.env.DB_SERVER || 'localhost',
                catalog: process.env.DB_NAME || null,
                ts: new Date().toISOString(),
            });
        } catch (err) {
            console.error('[health/db]', err.message);
            res.status(503).json({
                ok: false,
                db: false,
                error: err.message,
                ts: new Date().toISOString(),
            });
        }
    });

    app.get('/api/protected', authenticateToken, (req, res) => {
        res.json({ message: 'Acceso permitido', user: req.user });
    });

    app.use('/api', authRoutes);
    app.use('/api/listas', listasRoutes);
    app.use('/api/datos', loadDataRoutes);
    app.use('/api/listas/Rips', listasRipsRoutes);
    app.use('/api/Rips', listasRipsDefecto);
    app.use('/api', InsertRipsRoutes);
    app.use('/api', loadFechasRoutes);
    app.use('/api', imagesRoutes);
    app.use('/api', citasRoutes);
    app.use('/api', evolucionesRoutes);
    app.use('/api', infoEmpresaRoutes);
    app.use('/api', usuariosRoutes);
    app.use('/api', listasAgendarCompromisosRoutes);
    app.use('/api', CargarInformacionParaModalRoutes);
    app.use('/api', InsertarCompromisoRoutes);
    app.use('/api/Rips', EndPointsRipsDefectoRoutes);
    app.use('/api/evolucion/formatos', CargarFormatos);
    app.use('/api', EmpresaRoutes);
    app.use('/api', infoPacientesRoutes);
    app.use('/api', descargarArchivosRIPSRoutes);
    app.use('/XMLS', descargarXMLSporAPIFacturatechRoutes);
    app.use('/api/facturacion', DatosFactura);
    app.use('/api/facturacion', InsertarFactura);
    app.use('/api/resolucion', CargarResoluciones);
    app.use('/api/resolucion', CrearResolucion);
    app.use('/api/productos', ConsultarProductos);
    app.use('/api', ApiMinisterio);
    app.use('/api', ConsultarParaEnvio);
    app.use('/api/Rips/', ListasRIPS);

    app.use((req, res) => {
        res.status(404).json({ error: 'Not Found', path: req.originalUrl });
    });

    // eslint-disable-next-line no-unused-vars
    app.use((err, req, res, next) => {
        console.error('[server] Error no manejado:', err);
        const status = err.statusCode || err.status || 500;
        const message = err.message || 'Internal Server Error';
        res.status(status).json({ error: message });
    });

    return app;
}

export { JWT_SECRET };
