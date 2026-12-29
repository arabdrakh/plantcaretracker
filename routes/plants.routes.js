import { Router } from 'express';
import {
  stats,
  list,
  getById,
  create,
  replace,
  patch,
  remove
} from '../controllers/plants.controller.js';
import validatePlant from '../middleware/validatePlant.js';

const router = Router();

router.get('/stats', stats);
router.get('/', list);
router.get('/:id', getById);
router.post('/', validatePlant, create);
router.put('/:id', validatePlant, replace);
router.patch('/:id', validatePlant, patch);
router.delete('/:id', remove);

export default router;