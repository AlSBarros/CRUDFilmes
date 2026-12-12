import cors from 'cors';
import express from 'express';
import filmesRoutes from '../ROUTES/routes.js';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

app.use('/api/v1/filmes', filmesRoutes);

export default app;