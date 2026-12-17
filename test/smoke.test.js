import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

const skipSmoke = process.env.SKIP_SMOKE === '1';

if (!skipSmoke) {
    test('GET /health returns 200 and JSON ok', async () => {
        const { createApp } = await import('../server/app.js');
        const app = createApp();
        const server = http.createServer(app);
        await new Promise((resolve, reject) => {
            server.listen(0, '127.0.0.1', resolve);
            server.on('error', reject);
        });
        const addr = server.address();
        const port = typeof addr === 'object' && addr ? addr.port : 0;
        try {
            const res = await fetch(`http://127.0.0.1:${port}/health`);
            assert.equal(res.status, 200);
            const body = await res.json();
            assert.equal(body.ok, true);
            assert.equal(body.service, 'ceerelite-api');
        } finally {
            await new Promise((resolve, reject) => {
                server.close((err) => (err ? reject(err) : resolve()));
            });
        }
    });

    test('unknown route returns 404 JSON', async () => {
        const { createApp } = await import('../server/app.js');
        const app = createApp();
        const server = http.createServer(app);
        await new Promise((resolve, reject) => {
            server.listen(0, '127.0.0.1', resolve);
            server.on('error', reject);
        });
        const port = server.address().port;
        try {
            const res = await fetch(`http://127.0.0.1:${port}/api/ruta-inexistente-smoke`);
            assert.equal(res.status, 404);
            const body = await res.json();
            assert.equal(body.error, 'Not Found');
        } finally {
            await new Promise((resolve, reject) => {
                server.close((err) => (err ? reject(err) : resolve()));
            });
        }
    });

    test('GET /health/db returns 200 when DB pool is up', async () => {
        const { createApp } = await import('../server/app.js');
        const app = createApp();
        const server = http.createServer(app);
        await new Promise((resolve, reject) => {
            server.listen(0, '127.0.0.1', resolve);
            server.on('error', reject);
        });
        const addr = server.address();
        const port = typeof addr === 'object' && addr ? addr.port : 0;
        try {
            const res = await fetch(`http://127.0.0.1:${port}/health/db`);
            assert.equal(res.status, 200);
            const body = await res.json();
            assert.equal(body.ok, true);
            assert.equal(body.db, true);
        } finally {
            await new Promise((resolve, reject) => {
                server.close((err) => (err ? reject(err) : resolve()));
            });
        }
    });
} else {
    test('smoke omitido (SKIP_SMOKE=1)', () => {
        assert.ok(true);
    });
}
