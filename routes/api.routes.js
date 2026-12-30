import { Router } from 'express';
import plants from './plants.routes.js';
import categories from './categories.routes.js';
import { external } from '../controllers/plants.controller.js';

const router = Router();

router.use('/plants', plants);
router.use('/categories', categories);
router.get('/external', external);

export default router;
