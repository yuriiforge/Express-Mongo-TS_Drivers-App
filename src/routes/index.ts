import { Router, Request, Response } from 'express';
import driverRoutes from './drivers_route';

const router: Router = Router();

router.use('/drivers', driverRoutes);

export default router;
