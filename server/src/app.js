import express from 'express';
import routes from './routes/index.js';

const app = express();

// All API routes live under /api/v1 (approved API structure).
app.use('/api/v1', routes);

export default app;