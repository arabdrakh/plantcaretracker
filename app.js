import express from 'express';
import plants from './routes/plants.routes.js';
import categories from './routes/categories.routes.js';
import { external } from './controllers/plants.controller.js';
import logger from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notFound.js';

export const app = express();
app.use(logger);
app.use(express.json());
app.use(express.static('public'));
app.use('/api/plants', plants);
app.use('/api/categories', categories);
app.get('/api/external', external);
app.use(notFound);
app.use(errorHandler);
