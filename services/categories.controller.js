import * as plantsService from '../services/plants.service.js';

export async function list(req, res, next) {
  try {
    const categories = await plantsService.listCategories();
    res.json(categories);
  } catch (err) {
    next(err);
  }
}
