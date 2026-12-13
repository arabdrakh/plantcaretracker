
import http from 'node:http';
import { attachLogger } from './modules/logger.js';
import { handleRequest } from './modules/router.js';

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer((req, res) => {
    attachLogger(req, res);
    handleRequest(req, res);
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
