import { StatusCodes } from 'http-status-codes';
import { logError } from '../utils/logger.js';

// eslint-disable-next-line no-unused-vars
export const notFound = (req, res, next) => {
  res.status(StatusCodes.NOT_FOUND).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
};

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
  logError(err.message, { stack: err.stack, path: req.originalUrl });

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Something went wrong',
    details: err.details || null
  });
};

