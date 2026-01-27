import express from 'express';

import dotenv from 'dotenv';
import { checkDbConnection } from './db.js';
import { sessionMiddleware } from './src/config/session.js';
import { postsRouter } from './src/post/post.controller.js';
import { authRouter } from './src/auth/auth.routes.js';
import { errorHandler } from './src/middleware/errorHandler.js';

import { securityHeaders } from './src/middleware/securityHeaders.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

async function setupApp() {
  await checkDbConnection(); // stop server if DB is down

  app.use(express.json());

  // session middleware come before routes
  app.use(sessionMiddleware);

  // security headers (global)
  app.use(securityHeaders);

  // authentication routes
  app.use('/auth', authRouter);

  // posts routes
  app.use('/api/posts', postsRouter);

  // 404 handler
  app.use((req, res) => {
    res.status(404).json({ message: 'Not Found' });
  });

  // global error handler
  app.use(errorHandler);

  return app;
}

//run server only if not testing
if (process.env.NODE_ENV !== 'test') {
  setupApp().then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  });
}

export { setupApp };
