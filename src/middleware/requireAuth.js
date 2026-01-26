//src/middleware/requireAuth.js
export function requireAuth(req, res, next) {
  if(!req.session.user){
     console.warn(`Unauthorized access attempt to ${req.originalUrl}`);
    return res.status(401).json({message: 'Unauthorized'})
  }
  next();
}