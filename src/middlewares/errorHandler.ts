import { ErrorRequestHandler } from 'express';

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  console.error(err);

  if (err.code === 11000) {
    return res.status(409).json({ error: 'Driver email already exists' });
  }

  if (err.name === 'ValidationError') {
    return res.status(422).json(err);
  }

  res.status(500).json({ error: 'Internal server error' });
};
