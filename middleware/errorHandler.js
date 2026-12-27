export function errorHandler(err, req, res, next) {
  console.error('Unhandled error:', err.code || '', err.message);

  if (err.code === '23505') {
    return res.status(409).json({ error: 'Duplicate value already exists' });
  }

  if (err.code === '23503') {
    return res.status(400).json({ error: 'Referenced category does not exist' });
  }

  if (err.status) {
    return res.status(err.status).json({ error: err.message });
  }

  res.status(500).json({ error: 'Internal server error' });
}
