import { DataNotFound, PermissionError, ValidationError, CustomError } from '../errors/customError.js';

const errorHandler = (err, req, res, next) => {
  const { message } = err || {};

  if (err instanceof DataNotFound) {
    return res.status(404).json({ error: message });
  }

  if (err instanceof PermissionError) {
    return res.status(403).json({ error: message });
  }

  if (err instanceof ValidationError) {
    return res.status(422).json({ error: message });
  }

  if (err instanceof CustomError) {
    return res.status(400).json({ error: message });
  }

  return res.status(500).json({ error: message || 'Internal Server Error' });
};

export default errorHandler; 