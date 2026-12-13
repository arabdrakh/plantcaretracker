
import { readFile } from 'node:fs/promises';
import { getAll, getById, create } from './storage.js';

export async function handleRequest(req, res) {
    try {
        const url = new URL(req.url, 'http://localhost');
        const path = url.pathname;
        const pages = {
            '/': ['index.html', 'text/html'],
            '/style.css': ['style.css', 'text/css'],
            '/app.js': ['app.js', 'text/javascript']
        };

        if (req.method === 'GET' && pages[path]) {
            const [file, type] = pages[path];
            const data = await readFile(new URL(`../public/${file}`, import.meta.url));
            res.writeHead(200, { 'Content-Type': `${type}; charset=utf-8` });
            return res.end(data);
        }

        if (req.method === 'GET' && path === '/api/plants') {
            let plants = await getAll();
            const location = url.searchParams.get('location');
            if (location) plants = plants.filter(p => p.location.toLowerCase() === location.toLowerCase());
            return sendJSON(res, 200, plants);
        }

        if (req.method === 'GET' && path.startsWith('/api/plants/')) {
            const plant = await getById(path.split('/')[3]);
            return plant ? sendJSON(res, 200, plant) : sendJSON(res, 404, { error: 'Plant not found' });
        }

        if (req.method === 'POST' && path === '/api/plants') {
            let body = '';
            for await (const chunk of req) body += chunk;

            let data;
            try {
                data = JSON.parse(body);
            } catch {
                return sendJSON(res, 400, { error: 'Invalid JSON' });
            }

            const { name, species, location, wateringInterval, isHealthy } = data || {};

            if (typeof name !== 'string' || !name.trim() ||
                typeof species !== 'string' || !species.trim() ||
                typeof location !== 'string' || !location.trim() ||
                !Number.isInteger(wateringInterval) || wateringInterval <= 0 ||
                typeof isHealthy !== 'boolean') {
                return sendJSON(res, 400, { error: 'Invalid plant data' });
            }

            const plant = await create({
                name: name.trim(),
                species: species.trim(),
                location: location.trim(),
                wateringInterval,
                isHealthy
            });
            return sendJSON(res, 201, plant);
        }

        if (path === '/api/plants' || path.startsWith('/api/plants/')) {
            res.setHeader('Allow', path === '/api/plants' ? 'GET, POST' : 'GET');
            return sendJSON(res, 405, { error: 'Method Not Allowed' });
        }

        if (path.startsWith('/api')) return sendJSON(res, 404, { error: 'API route not found' });

        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>404 - Page Not Found</h1>');

    } catch (error) {
        console.error('Server error:', error);
        if (!res.headersSent) sendJSON(res, 500, { error: 'Internal Server Error' });
        else if (!res.writableEnded) res.end();
    }
}

function sendJSON(res, status, data) {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
}
