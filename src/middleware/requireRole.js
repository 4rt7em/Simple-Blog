// src/middleware/requireRole.js

export function requireRole(role) {
  return (req, res, next) => {
    if (!req.session.user || !req.session.user.role || req.session.user.role !== role) {
       console.warn(
        `Forbidden access attempt by user ${
          req.session.user?.id ?? 'unknown'
        }`
      );
  return res.status(403).json({ message: 'Forbidden' });
}
    next();
  };
}
