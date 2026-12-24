import * as service from '../services/plants.service.js';

export async function getAll(req, res) {
    res.json(await service.getAll(req.query));
}

export async function getById(req, res) {
    res.json(await service.getById(req.params.id));
}

export async function create(req, res) {
    const plant = await service.create(req.body);
    res.status(201).json(plant);
}

export async function replace(req, res) {
    res.json(await service.update(req.params.id, req.body, false));
}

export async function update(req, res) {
    res.json(await service.update(req.params.id, req.body, true));
}

export async function remove(req, res) {
    await service.remove(req.params.id);
    res.status(204).end();
}
export async function getStats(req, res) {
    res.json(await service.getStats());
}