import * as categoriesRepo from '../repositories/categories.repository.js';

export async function list(req, res, next) {
  try {
    const categories = await categoriesRepo.findAllCategories();
    res.json(categories);
  } catch (err) {
    next(err);
  }
}