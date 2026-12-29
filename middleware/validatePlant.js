const text = value => typeof value === 'string' && value.trim() && !value.includes('\0');
const rules = {
    name: text,
    species: text,
    location: text,
    wateringInterval: value => Number.isInteger(value) && value >= 1 && value <= 365,
    isHealthy: value => typeof value === 'boolean',
    category_id: value => Number.isInteger(value) && value >= 1 && value <= 2147483647
};

const messages = {
    wateringInterval: 'Watering interval must be an integer from 1 to 365',
    isHealthy: 'isHealthy must be a boolean',
    category_id: 'Category ID must be a positive integer'
};

export default function validatePlant(req, res, next) {
    const data = req.body;
    const details = [];
    if (!data || Array.isArray(data) || typeof data !== 'object' || !Object.keys(data).length) {
        details.push({ field: 'body', message: 'Submit a non-empty object' });
    } else {
        for (const field of Object.keys(data)) {
            if (!Object.hasOwn(rules, field)) details.push({ field, message: 'Field is not allowed' });
            else if (!rules[field](data[field])) details.push({ field, message: messages[field] || `${field} must be a non-empty string` });
            else if (typeof data[field] === 'string') data[field] = data[field].trim();
        }
        if (req.method !== 'PATCH') {
            for (const field of Object.keys(rules)) {
                if (!Object.hasOwn(data, field)) details.push({ field, message: `${field} is required` });
            }
        }
    }
    if (details.length) return res.status(400).json({ error: 'Validation failed', details });
    next();
}
