import * as repo from '../repositories/plants.repository.js';
import * as categoriesRepo from '../repositories/categories.repository.js';

export async function listCategories() {
  return categoriesRepo.findAllCategories();
}

export async function listPlants(query = {}) {
  const search = query.search?.trim() || undefined;
  const categoryId = query.categoryId
    ? Number(query.categoryId)
    : undefined;

  let plants = await repo.findAllPlants({ search, categoryId });

  if (query.sort === 'name') {
    plants.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (query.sort === 'watering') {
    plants.sort((a, b) => a.watering_days - b.watering_days);
  }

  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.max(1, Number(query.limit) || plants.length || 10);
  const total = plants.length;

  return {
    data: plants.slice((page - 1) * limit, page * limit),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit))
    }
  };
}

export async function getPlant(id) {
  return repo.findPlantById(id);
}

export async function createPlant(data) {
  return repo.createPlant(data);
}

export async function replacePlant(id, data) {
  return repo.updatePlant(id, data);
}

export async function patchPlant(id, data) {
  return repo.updatePlant(id, data);
}

export async function removePlant(id) {
  return repo.deletePlant(id);
}