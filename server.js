import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { handleRequest } from './modules/router.js';
import { logRequest } from './modules/logger.js';

const PORT = process.env.PORT || 3000;
const files = { '/': 'index.html', '/style.css': 'style.css', '/app.js': 'app.js' };

http.createServer(async (req, res) => {
    logRequest(req, res, Date.now());
    try {
        const url = new URL(req.url, 'http://localhost');
        if (req.method === 'GET' && files[url.pathname]) {
            const file = files[url.pathname];
            const data = await readFile(new URL(`./public/${file}`, import.meta.url));
            res.writeHead(200, { 'Content-Type': file.endsWith('.html') ? 'text/html' : file.endsWith('.css') ? 'text/css' : 'text/javascript' });
            return res.end(data);
        }
        if (await handleRequest(req, res) !== false) return;
        res.writeHead(404); res.end('<h1>404 - Page Not Found</h1>');
    } catch (error) {
        console.error(error);
        if (!res.headersSent) { res.writeHead(500); res.end('{"error":"Internal Server Error"}'); }
    }
}).listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
