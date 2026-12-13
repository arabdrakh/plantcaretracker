
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { handleRequest } from './modules/router.js';
import { logRequest } from './modules/logger.js';

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    logRequest(req, res, Date.now());

    try {
        const url = new URL(req.url, 'http://localhost');

        const pages = {
            '/': ['index.html', 'text/html'],
            '/style.css': ['style.css', 'text/css'],
            '/app.js': ['app.js', 'text/javascript']
        };

        if (req.method === 'GET' && pages[url.pathname]) {
            const [file, type] = pages[url.pathname];
            const data = await readFile(
                new URL(`./public/${file}`, import.meta.url)
            );

            res.writeHead(200, {
                'Content-Type': `${type}; charset=utf-8`
            });
            return res.end(data);
        }

        if (await handleRequest(req, res) !== false) return;

        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>404 - Page Not Found</h1>');

    } catch (error) {
        console.error('Server error:', error);

        if (!res.headersSent) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Internal Server Error' }));
        }
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
