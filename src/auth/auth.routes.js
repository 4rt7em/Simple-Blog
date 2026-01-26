// src/auth/auth.routes.js

import { Router } from 'express';
import { login, logout, register } from './auth.controller.js';

export const authRouter = Router();

authRouter.post('/login', login);
authRouter.post('/register', register);
authRouter.post('/logout', logout);
