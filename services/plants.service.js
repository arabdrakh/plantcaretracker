import * as repo from '../repositories/plants.repository.js';
import * as categoriesRepo from '../repositories/categories.repository.js';

export async function listCategories() {
  return categoriesRepo.findAllCategories();
}

export async function listPlants(query = {}) {
  const search = typeof query.search === 'string' ? query.search.trim() : undefined;
  const location = typeof query.location === 'string' ? query.location.trim() : undefined;
  const categoryId = typeof query.categoryId === 'string' && query.categoryId
    ? Number(query.categoryId)
    : undefined;
  const sort = typeof query.sort === 'string' ? query.sort : 'name';
  const order = query.order === 'desc' ? 'desc' : 'asc';
  const allPlants = await repo.findAllPlants({ search, location, categoryId, sort, order });

  const requestedPage = Number(query.page);
  const requestedLimit = Number(query.limit);
  const page = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const limit = Number.isInteger(requestedLimit) && requestedLimit > 0
    ? Math.min(requestedLimit, 100)
    : (allPlants.length || 10);
  const total = allPlants.length;

  return {
    data: allPlants.slice((page - 1) * limit, page * limit),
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

export async function updatePlant(id, data) {
  return repo.updatePlant(id, data);
}

export async function patchPlant(id, data) {
  return repo.updatePlant(id, data);
}

export async function getStats() {
  return repo.getPlantStats();
}

export async function removePlant(id) {
  return repo.deletePlant(id);
}
