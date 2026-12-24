import { randomUUID } from 'node:crypto';
import * as repository from '../repositories/plants.repository.js';

function error(status, message) {
    return Object.assign(new Error(message), { status });
}

export async function getAll(query) {
    const allowed = ['location', 'search', 'sort', 'order', 'page', 'limit'];

    for (const key of Object.keys(query)) {
        if (!allowed.includes(key) || typeof query[key] !== 'string') {
            throw error(400, `Invalid query parameter: ${key}`);
        }
    }

    const {
        location = '',
        search = '',
        sort = 'name',
        order = 'asc',
        page = '1',
        limit = '10'
    } = query;

    if (!['name', 'species', 'location', 'wateringInterval'].includes(sort)) {
        throw error(400, 'Invalid sorting field');
    }

    if (!['asc', 'desc'].includes(order)) {
        throw error(400, 'Invalid sorting order');
    }

    if (!/^[1-9]\d*$/.test(page) || !/^[1-9]\d*$/.test(limit) ||
        !Number.isSafeInteger(Number(page)) ||
        !Number.isSafeInteger(Number(limit)) || Number(limit) > 100) {
        throw error(400, 'Invalid pagination');
    }

    let plants = await repository.getAll();

    if (location) {
        plants = plants.filter(p =>
            p.location.toLowerCase() === location.toLowerCase()
        );
    }

    if (search) {
        plants = plants.filter(p =>
            [p.name, p.species, p.location].some(value =>
                value.toLowerCase().includes(search.toLowerCase())
            )
        );
    }

    plants.sort((a, b) => {
        const result = typeof a[sort] === 'number'
            ? a[sort] - b[sort]
            : a[sort].localeCompare(b[sort]);

        return order === 'asc' ? result : -result;
    });

    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    const totalItems = plants.length;

    return {
        data: plants.slice((pageNumber - 1) * limitNumber, pageNumber * limitNumber),
        pagination: {
            page: pageNumber,
            limit: limitNumber,
            totalItems,
            totalPages: Math.ceil(totalItems / limitNumber)
        }
    };
}

export async function getStats() {
    const plants = await repository.getAll();

    return {
        total: plants.length,
        healthy: plants.filter(p => p.isHealthy).length,
        needsCare: plants.filter(p => !p.isHealthy).length
    };
}

export async function getById(id) {
    const plant = await repository.getById(id);

    if (!plant) throw error(404, `Plant with ID ${id} does not exist`);

    return plant;
}

export async function create(data) {
    return repository.create({
        id: randomUUID(),
        ...data
    });
}

export async function update(id, data, partial) {
    const existing = await getById(id);

    return repository.update(id, partial ? { ...existing, ...data } : data);
}

export async function remove(id) {
    await getById(id);
    await repository.remove(id);
}