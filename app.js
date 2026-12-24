import express from 'express';
import plantsRoutes from './routes/plants.routes.js';
import logger from './middleware/logger.js';
import { notFound, methodNotAllowed } from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(logger);
app.use(express.json());
app.use(express.static('public'));

app.use('/api/plants', plantsRoutes);
app.use('/api/plants', methodNotAllowed);

app.use(notFound);
app.use(errorHandler);

export default app;