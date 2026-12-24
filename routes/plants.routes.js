import { Router } from 'express';
import * as controller from '../controllers/plants.controller.js';
import validatePlant from '../middleware/validatePLant.js';

const router = Router();

router.route('/')
    .get(controller.getAll)
    .post(validatePlant, controller.create);

router.get('/stats', controller.getStats);

router.route('/:id')
    .get(controller.getById)
    .put(validatePlant, controller.replace)
    .patch(validatePlant, controller.update)
    .delete(controller.remove);

export default router;