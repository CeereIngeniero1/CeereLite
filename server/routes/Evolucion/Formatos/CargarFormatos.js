import { Router } from 'express';

const router = Router();

// Obtener lista de archivos .html
router.get('/formatos', (req, res) => {
    return res.status(410).json({ error: 'Historia Clínica Formato deshabilitada' });
});

// Obtener contenido de archivo seleccionado
router.get('/formatos/:fileName', (req, res) => {
    return res.status(410).json({ error: 'Historia Clínica Formato deshabilitada' });
});

router.post('/insertar', async (req, res) => {
    return res.status(410).json({ error: 'Historia Clínica Formato deshabilitada' });
});

router.get('/formato-archivo', (req, res) => {
    return res.status(410).json({ error: 'Historia Clínica Formato deshabilitada' });
});

export default router;
