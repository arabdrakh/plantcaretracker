import express from 'express';
import { logger } from './middleware/logger.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';
import plantsRouter from './routes/plants.routes.js';
import categoriesRouter from './routes/categories.routes.js';
import { external } from './controllers/plants.controller.js';

export const app = express();

app.use(express.json());
app.use(logger);
app.use(express.static('public'));

app.use('/api/plants', plantsRouter);
app.use('/api/categories', categoriesRouter);
app.get('/api/external', external);

app.use(notFound);
app.use(errorHandler);