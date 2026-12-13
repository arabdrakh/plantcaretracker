
import { appendFile, mkdir } from 'node:fs/promises';

const LOG_FILE = new URL('../logs/requests.log', import.meta.url);

export function attachLogger(req, res) {
    const start = Date.now();

    res.on('finish', async () => {
        const message = `[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} ${Date.now() - start}ms`;
        console.log(message);

        try {
            await mkdir(new URL('../logs/', import.meta.url), { recursive: true });
            await appendFile(LOG_FILE, message + '\n');
        } catch (error) {
            console.error('Logging error:', error);
        }
    });
}
