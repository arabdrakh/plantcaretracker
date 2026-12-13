import { getAll, getById, create } from './storage.js';

export async function handleRequest(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const pathname = url.pathname;

  if (req.method === 'GET' && pathname === '/api/plants') {
    let plants = await getAll();

    const location = url.searchParams.get('location');

    if (location) {
      plants = plants.filter(
        plant => plant.location.toLowerCase() === location.toLowerCase()
      );
    }

    return sendJSON(res, 200, plants);
  }

  if (
    req.method === 'GET' &&
    pathname.startsWith('/api/plants/')
  ) {
    const id = pathname.split('/')[3];
    const plant = await getById(id);

    if (!plant) {
      return sendJSON(res, 404, {
        error: `Plant with id ${id} not found`
      });
    }

    return sendJSON(res, 200, plant);
  }

  if (req.method === 'POST' && pathname === '/api/plants') {
    let body = '';

    for await (const chunk of req) {
      body += chunk;
    }

    let data;

    try {
      data = JSON.parse(body);
    } catch {
      return sendJSON(res, 400, {
        error: 'Invalid JSON'
      });
    }

    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return sendJSON(res, 400, {
        error: 'Request body must be a JSON object'
      });
    }

    const {
      name,
      species,
      location,
      wateringInterval,
      isHealthy
    } = data;

    if (
      typeof name !== 'string' || !name.trim() ||
      typeof species !== 'string' || !species.trim() ||
      typeof location !== 'string' || !location.trim() ||
      typeof wateringInterval !== 'number' ||
      !Number.isInteger(wateringInterval) ||
      wateringInterval <= 0 ||
      typeof isHealthy !== 'boolean'
    ) {
      return sendJSON(res, 400, {
        error: 'Invalid plant data. Check all required fields.'
      });
    }

    const newPlant = await create({
      name: name.trim(),
      species: species.trim(),
      location: location.trim(),
      wateringInterval,
      isHealthy
    });

    return sendJSON(res, 201, newPlant);
  }

  if (
    pathname === '/api/plants' ||
    pathname.startsWith('/api/plants/')
  ) {
    const allowedMethods = pathname === '/api/plants'
      ? 'GET, POST'
      : 'GET';

    res.writeHead(405, {
      'Content-Type': 'application/json',
      'Allow': allowedMethods
    });

    return res.end(JSON.stringify({
      error: 'Method Not Allowed'
    }));
  }

  if (pathname.startsWith('/api')) {
    return sendJSON(res, 404, {
      error: 'API route not found'
    });
  }

  return false;
}

function sendJSON(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json'
  });

  res.end(JSON.stringify(data));
}
