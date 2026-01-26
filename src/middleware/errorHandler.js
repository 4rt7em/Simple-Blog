// src/middleware/errorHandler.js

export function errorHandler(err, req, res, next) {
  console.error(err); // log not for a clients
  res.status(500).json({ message: 'Internal server error' });
}
