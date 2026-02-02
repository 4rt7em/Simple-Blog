// src/middleware/errorHandler.js

export function errorHandler(err, req, res, next) {
  console.error(err); //log not for a clients

  if (err.message === 'Post not found') {
    return res.status(404).json({ message: err.message });
  }

  if (err.message === 'Forbidden') {
    return res.status(403).json({ message: err.message });
  }

  res.status(500).json({ message: 'Internal server error' });
}

