// src/middleware/securityHeaders.js

export function securityHeaders(req, res, next) {
  // Prevent MIME-type sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff');

  // Prevent clickjacking
  res.setHeader('X-Frame-Options', 'DENY');

  // Basic Content Security Policy (for backend APIs)
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'"
  );

  // Do not send referrer information
  res.setHeader('Referrer-Policy', 'no-referrer');

  next();
}
