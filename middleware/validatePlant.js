const fields = ['name', 'species', 'location', 'wateringInterval', 'isHealthy'];

export default function validatePlant(req, res, next) {
    const data = req.body;
    const partial = req.method === 'PATCH';
    const details = [];

    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return res.status(400).json({
            error: 'Validation failed',
            details: [{ field: 'body', message: 'Invalid request body' }]
        });
    }

    for (const key of Object.keys(data)) {
        if (!fields.includes(key)) {
            details.push({ field: key, message: 'Field is not allowed' });
        }
    }

    for (const field of fields) {
        if (!partial && !(field in data)) {
            details.push({ field, message: `${field} is required` });
        }
    }

    if (partial && Object.keys(data).length === 0) {
        details.push({ field: 'body', message: 'No fields to update' });
    }

    for (const field of ['name', 'species', 'location']) {
        if (field in data &&
            (typeof data[field] !== 'string' || !data[field].trim())) {
            details.push({ field, message: `${field} must be a non-empty string` });
        }
    }

    if ('wateringInterval' in data &&
        (!Number.isInteger(data.wateringInterval) ||
         data.wateringInterval < 1 || data.wateringInterval > 365)) {
        details.push({
            field: 'wateringInterval',
            message: 'Watering interval must be an integer from 1 to 365'
        });
    }

    if ('isHealthy' in data && typeof data.isHealthy !== 'boolean') {
        details.push({
            field: 'isHealthy',
            message: 'isHealthy must be a boolean'
        });
    }

    if (details.length) {
        return res.status(400).json({ error: 'Validation failed', details });
    }

    next();
}