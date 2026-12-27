import * as plantsRepo from '../repositories/plants.repository.js';
import * as categoriesRepo from '../repositories/categories.repository.js';

export async function listCategories() {
  return categoriesRepo.findAllCategories();
}

export async function listPlants(query = {}) {
  const search = query.search?.trim() || undefined;
  const categoryId =
    query.categoryId !== undefined && query.categoryId !== ''
      ? Number(query.categoryId)
      : undefined;

  let items = await plantsRepo.findAllPlants({ search, categoryId });

  // Сортировка и пагинация могут оставаться в сервисе (по условию Assignment 3)
  if (query.sort === 'name') {
    items = [...items].sort((a, b) => a.name.localeCompare(b.name));
  } else if (query.sort === 'watering') {
    items = [...items].sort((a, b) => a.watering_days - b.watering_days);
  }

  const page = Math.max(1, Number(query.page) || 1);
  const limit = query.limit ? Math.max(1, Number(query.limit)) : items.length;
  const start = (page - 1) * limit;

  return items.slice(start, start + limit);
}

export async function getPlant(id) {
  return plantsRepo.findPlantById(id);
}

export async function createPlant(payload) {
  return plantsRepo.createPlant(payload);
}

export async function replacePlant(id, payload) {
  return plantsRepo.updatePlant(id, {
    name: payload.name,
    watering_days: payload.watering_days,
    light_level: payload.light_level ?? 'medium',
    category_id: payload.category_id,
  });
}

export async function patchPlant(id, payload) {
  return plantsRepo.updatePlant(id, payload);
}

export async function removePlant(id) {
  return plantsRepo.deletePlant(id);
}
