import express, { Express, NextFunction, Request, Response } from 'express';
import cors from 'cors';
import { connectDB } from './database/connect';
import baseRouter from './routes/index';
import driverRouter from './routes/drivers_route';
import { errorHandler } from './middlewares/errorHandler';

const app: Express = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get('/', (_, res) => res.send('API is running'));
app.use('/api', baseRouter);

app.use(errorHandler);

export default app;
