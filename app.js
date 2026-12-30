import express from 'express';
import api from './routes/api.routes.js';
import logger from './middleware/logger.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

export const app = express();
app.use(logger);
app.use(express.json());
app.use(express.static('public'));
app.use('/api', api);
app.use(notFound);
app.use(errorHandler);
