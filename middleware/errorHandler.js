export function errorHandler(err, req, res, next) {
    console.error(err);
    if (err.code === '23505') return res.status(409).json({ error: 'Plant or category already exists' });
    if (err.code === '23503') return res.status(400).json({ error: 'Category does not exist' });
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON' });
    if (err.status === 400 || err.status === 404 || err.status === 502) {
        return res.status(err.status).json({ error: err.message });
    }
    res.status(500).json({ error: 'Internal Server Error' });
}
