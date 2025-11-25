import express, { Express } from 'express';
import cors from 'cors';
import { connectDB } from './database/connect';
import baseRouter from './routes/index';
import { errorHandler } from './middlewares/errorHandler';

const app: Express = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get('/', (_, res) => res.send('API is running'));
app.use('/api', baseRouter);

app.use(errorHandler);

export default app;
