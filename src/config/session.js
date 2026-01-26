// src/config/session.js
import session from 'express-session';
import pgSession from 'connect-pg-simple';
import pool from '../../db.js';

const PgStore = pgSession(session);

export const sessionMiddleware = session({
  store: new PgStore({
    pool,
    tableName: 'session'
  }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,

  cookie: {
  httpOnly: true,        // JS cannot access cookie
  sameSite: 'lax',       // CSRF protection
  secure: false,         // true when HTTPS is enabled
  maxAge: 1000 * 60 * 60 // 1 hour
}

});
