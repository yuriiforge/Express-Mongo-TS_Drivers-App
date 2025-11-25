import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';

export const validate =
  (schema: any) => (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        res.status(400).json({ errors: err.message });
      } else {
        next(err);
      }
    }
  };
