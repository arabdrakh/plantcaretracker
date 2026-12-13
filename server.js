import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { handleRequest } from './modules/router.js';
import { logRequest } from './modules/logger.js';

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const startTime = Date.now();

  logRequest(req, res, startTime);

  try {
    const url = new URL(req.url, 'http://localhost');

    if (req.method === 'GET' && url.pathname === '/') {
      const html = await readFile(
        new URL('./public/index.html', import.meta.url)
      );

      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
      });

      return res.end(html);
    }

    const staticFiles = {
      '/style.css': {
        path: './public/style.css',
        type: 'text/css'
      },
      '/app.js': {
        path: './public/app.js',
        type: 'text/javascript'
      }
    };

    if (req.method === 'GET' && staticFiles[url.pathname]) {
      const file = staticFiles[url.pathname];
      const content = await readFile(
        new URL(file.path, import.meta.url)
      );

      res.writeHead(200, {
        'Content-Type': `${file.type}; charset=utf-8`
      });

      return res.end(content);
    }

    const handled = await handleRequest(req, res);

    if (handled !== false) {
      return;
    }

    res.writeHead(404, {
      'Content-Type': 'text/html; charset=utf-8'
    });

    res.end('<h1>404 - Page Not Found</h1>');

  } catch (error) {
    console.error('Server error:', error);

    if (!res.headersSent) {
      res.writeHead(500, {
        'Content-Type': 'application/json'
      });

      res.end(JSON.stringify({
        error: 'Internal Server Error'
      }));
    }
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
