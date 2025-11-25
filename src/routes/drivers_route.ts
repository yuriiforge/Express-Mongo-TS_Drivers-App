import { Router, Request, Response } from 'express';
import DriverController from '../controllers/drivers_controller';
import { validate } from '../middlewares/validate';
import { createDriverSchema } from '../validators/driver.schema';

const router: Router = Router();
const driverController = new DriverController();

router.post(
  '/',
  validate(createDriverSchema),
  (req: Request, res: Response) => {
    driverController.create(req, res);
  }
);
router.get('/', (req, res) => driverController.getAll(req, res));
router.get('/:id', (req, res) => driverController.getOne(req, res));
router.patch('/:id', (req, res) => driverController.update(req, res));
router.delete('/:id', (req, res) => driverController.delete(req, res));

router.get('/', (req, res, next) => driverController.index(req, res, next));

export default router;
