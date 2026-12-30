import * as service from '../services/plants.service.js';
import { searchExternalPlants } from '../services/external.service.js';

export async function list(req, res) {
    res.json(await service.listPlants(req.query));
}

export async function getById(req, res) {
    const plant = await service.getPlant(Number(req.params.id));
    if (!plant) return res.status(404).json({ error: 'Plant not found' });
    res.json(plant);
}

export async function create(req, res) {
    res.status(201).json(await service.createPlant(req.body));
}

export async function update(req, res) {
    const plant = await service.updatePlant(Number(req.params.id), req.body);
    if (!plant) return res.status(404).json({ error: 'Plant not found' });
    res.json(plant);
}

export const replace = update;
export const patch = update;

export async function remove(req, res) {
    if (!await service.removePlant(Number(req.params.id))) return res.status(404).json({ error: 'Plant not found' });
    res.sendStatus(204);
}

export async function stats(req, res) {
    res.json(await service.getStats());
}

export async function categories(req, res) {
    res.json(await service.listCategories());
}

export async function external(req, res) {
    res.json(await searchExternalPlants(req.query.query));
}
