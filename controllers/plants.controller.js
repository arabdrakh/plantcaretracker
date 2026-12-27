import * as plantsService from '../services/plants.service.js';
import { searchExternalPlants } from '../services/external.service.js';

function parsePositiveId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) return null;
  return id;
}

export async function list(req, res, next) {
  try {
    const plants = await plantsService.listPlants(req.query);
    res.json(plants);
  } catch (err) {
    next(err);
  }
}

export async function getById(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid ID' });

    const plant = await plantsService.getPlant(id);
    if (!plant) return res.status(404).json({ error: 'Plant not found' });
    res.json(plant);
  } catch (err) {
    next(err);
  }
}

export async function create(req, res, next) {
  try {
    const created = await plantsService.createPlant(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function replace(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid ID' });

    const updated = await plantsService.replacePlant(id, req.body);
    if (!updated) return res.status(404).json({ error: 'Plant not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function patch(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid ID' });

    const updated = await plantsService.patchPlant(id, req.body);
    if (!updated) return res.status(404).json({ error: 'Plant not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function remove(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid ID' });

    const deleted = await plantsService.removePlant(id);
    if (!deleted) return res.status(404).json({ error: 'Plant not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
export async function stats(req, res, next) {
  try {
    const plants = await plantsService.listPlants({ limit: 10000 });
    const allPlants = plants.data;

    res.json({
      total: allPlants.length,
      healthy: allPlants.filter(plant => plant.isHealthy).length,
      needsCare: allPlants.filter(plant => !plant.isHealthy).length
    });
  } catch (err) {
    next(err);
  }
}

export async function external(req, res, next) {
  try {
    const results = await searchExternalPlants(req.query.query);
    res.json(results);
  } catch (err) {
    next(err);
  }
}