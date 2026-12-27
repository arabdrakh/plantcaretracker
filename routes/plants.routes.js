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

const router = Router();

router.get('/stats', stats);
router.get('/', list);
router.get('/:id', getById);
router.post('/', create);
router.put('/:id', replace);
router.patch('/:id', patch);
router.delete('/:id', remove);

export default router;