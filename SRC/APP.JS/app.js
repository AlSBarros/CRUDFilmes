import cors from 'cors';
import { json } from 'express';
import filmesRoutes from '../ROUTES/routes.js';

const app = express();

// Middlewares
app.use(cors());
app.use(json());

app.use('/api/v1/filmes', filmesRoutes);

export default app;