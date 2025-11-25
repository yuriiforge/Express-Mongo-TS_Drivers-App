import { Request, Response, NextFunction } from 'express';
import { Driver } from '../models/driver';

class DriverController {
  async index(req: Request, res: Response, next: NextFunction) {
    try {
      const { lng, lat, maxDistance } = req.query;

      if (!lng || !lat || !maxDistance) {
        return res.status(400).json({ error: 'Missing required query params' });
      }

      const nearbyDrivers = await Driver.aggregate([
        {
          $geoNear: {
            near: {
              type: 'Point',
              coordinates: [
                parseFloat(lng as string),
                parseFloat(lat as string),
              ],
            },
            spherical: true,
            maxDistance: 200000,
            distanceField: 'dist',
          },
        },
      ]);

      res.status(200).json(nearbyDrivers);
    } catch (err) {
      next(err);
    }
  }

  async create(req: Request, res: Response): Promise<void> {
    const data = req.body;

    const newDriver = await Driver.create(data);

    res.status(201).json(newDriver);
  }

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const drivers = await Driver.find();
      res.status(200).json(drivers);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getOne(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const driver = await Driver.findById(id);
      if (!driver) {
        res.status(404).json({ error: 'Driver not found' });
        return;
      }
      res.status(200).json(driver);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const data = req.body;

      const updatedDriver = await Driver.findByIdAndUpdate(id, data, {
        new: true, // return the updated document
        runValidators: true, // enforce schema validation
      });

      if (!updatedDriver) {
        res.status(404).json({ error: 'Driver not found' });
        return;
      }

      res.status(200).json(updatedDriver);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const deletedDriver = await Driver.findByIdAndDelete(id);

      if (!deletedDriver) {
        res.status(404).json({ error: 'Driver not found' });
        return;
      }

      res.status(200).json({ message: 'Driver deleted successfully' });
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export default DriverController;
