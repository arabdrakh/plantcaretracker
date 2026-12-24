import { appendFile, mkdir } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';

export default function logger(req, res, next) {
    req.requestId = randomUUID();
    const start = Date.now();

    res.on('finish', () => {
        const log = `${new Date().toISOString()} | ${req.method} ${req.originalUrl} | ${res.statusCode} | ${Date.now() - start}ms\n`;

        mkdir('logs', { recursive: true })
            .then(() => appendFile('logs/requests.log', log))
            .catch(console.error);
    });

    next();
}