import { appendFile, mkdir } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';

export default function logger(req, res, next) {
    req.requestId = randomUUID();
    const start = Date.now();
    res.on('finish', async () => {
        const line = `${new Date().toISOString()} ${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms`;
        console.log(line);
        try {
            await mkdir('logs', { recursive: true });
            await appendFile('logs/requests.log', line + '\n');
        } catch (err) {
            console.error(err);
        }
    });
    next();
}