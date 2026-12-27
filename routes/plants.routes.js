import { Router } from 'express';
import * as plantsController from '../controllers/plants.controller.js';

const router = Router();
router.get('/', plantsController.list);
router.get('/:id', plantsController.getById);
router.post('/', plantsController.create);
router.put('/:id', plantsController.replace);
router.patch('/:id', plantsController.patch);
router.delete('/:id', plantsController.remove);
export default router;